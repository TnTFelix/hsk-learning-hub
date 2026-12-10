/**
 * Cloudflare Worker: Secure Gemini API Proxy, Admin Auth & User Account/Sync API
 * Holds GEMINI_API_KEY and ADMIN_PASSWORD strictly as server-side secrets,
 * and persists user accounts + learning progress in Cloudflare D1 (env.DB).
 */

const ALLOWED_MODELS = new Set([
  'gemini-3.8-flash',
  'gemini-3.7-flash',
  'gemini-3.6-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.1-pro-preview',
  'gemini-2.5-flash',
  'gemini-2.5-pro',
]);
const ADMIN_ONLY_MODELS = new Set(['gemini-3.1-pro-preview', 'gemini-2.5-pro']);
const ALLOWED_TTS_VOICES = new Set(['Kore', 'Aoede', 'Puck', 'Charon', 'Fenrir', 'Leda', 'Orus', 'Zephyr']);
const MAX_BODY_BYTES = 131072; // 128 KB
const MAX_PROGRESS_BYTES = 262144; // 256 KB
const ADMIN_TOKEN_TTL_MS = 86400000; // 24 hours
const USER_TOKEN_TTL_MS = 7 * 86400000; // 7 days
const PBKDF2_ITERATIONS = 100000; // Cloudflare Workers hard ceiling
const DEFAULT_AI_DAILY_LIMIT = 20;
const DEFAULT_ALLOWED_ORIGINS = ['https://tntfelix.github.io'];
const DEFAULT_ADMIN_USERNAME = '0896639403';
const MODEL_ROUTE_RE = /^\/v1beta\/models\/([a-zA-Z0-9._-]+):generateContent$/;
const ADMIN_USER_RESET_RE = /^\/admin\/users\/([a-zA-Z0-9-]+)\/reset-password$/;
const ADMIN_USER_ID_RE = /^\/admin\/users\/([a-zA-Z0-9-]+)$/;
const ADMIN_CONTENT_REVIEW_ID_RE = /^\/admin\/content-reviews\/([a-zA-Z0-9-]+)$/;
const ADMIN_CMS_ITEM_ID_RE = /^\/admin\/cms\/items\/([a-zA-Z0-9-]+)$/;
const ADMIN_KNOWLEDGE_ID_RE = /^\/admin\/knowledge\/([a-zA-Z0-9_-]+)$/;
const ADMIN_CONTENT_REPORT_ID_RE = /^\/admin\/content-reports\/([a-zA-Z0-9-]+)$/;
const REPORT_ITEM_TYPES = new Set(['pinyin', 'vocab', 'grammar', 'listening', 'reading', 'mock', 'knowledge']);
const REPORT_ERROR_TYPES = new Set(['pinyin_tone', 'meaning', 'example', 'segments', 'audio', 'answer_key', 'source', 'other']);
const REPORT_STATUSES = new Set(['open', 'triaged', 'fixed', 'dismissed']);
const CMS_STATUSES = new Set(['draft', 'validated', 'in_review', 'approved', 'published', 'archived', 'reviewed', 'rejected']);
const GLOBAL_CACHE_FEATURES = new Set(['ai_tutor_vocab', 'ai_tutor_grammar', 'ai_tutor_mock']);
const GLOBAL_CACHE_KEY_RE = /^g:(vocab|grammar|mock):[a-zA-Z0-9_-]{4,80}$/;
const USER_CACHE_KEY_RE = /^u:[a-zA-Z0-9:_-]{4,100}$/;
const USER_MISTAKE_ID_RE = /^\/user\/mistakes\/([a-zA-Z0-9-]+)$/;
const USER_JOURNAL_ID_RE = /^\/user\/journals\/([a-zA-Z0-9-]+)$/;
const USERNAME_RE = /^[a-z0-9_]{3,24}$/;
const RESERVED_USERNAMES = new Set([
  'admin',
  'administrator',
  'root',
  'system',
  'mod',
  'moderator',
  'guest',
  'khach',
  '0896639403',
]);

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();
const rateLimitStore = new Map();

function getClientIp(request) {
  const cfIp = request.headers.get('CF-Connecting-IP');
  if (cfIp) return cfIp.trim();
  const xff = request.headers.get('X-Forwarded-For');
  if (xff) return xff.split(',')[0].trim();
  return 'unknown';
}

function checkRateLimit(key, limit, windowMs = 60000) {
  const now = Date.now();
  if (rateLimitStore.size > 2000) {
    for (const [k, entry] of rateLimitStore.entries()) {
      if (now >= entry.resetAt) rateLimitStore.delete(k);
    }
  }
  const existing = rateLimitStore.get(key);
  if (!existing || now >= existing.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (existing.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }
  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

function rateLimitResponse(retryAfterSec, corsHeaders) {
  return new Response(
    JSON.stringify({
      ok: false,
      error: { message: 'Bạn thao tác quá nhanh, vui lòng thử lại sau ít giây.' },
    }),
    {
      status: 429,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Retry-After': String(retryAfterSec || 10),
        ...corsHeaders,
      },
    }
  );
}

function getAllowedOrigins(env) {
  const extra = String(env?.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]);
}

function isOriginAllowed(origin, env) {
  if (!origin) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) {
    return true;
  }
  if (/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.pages\.dev$/i.test(origin)) {
    return true;
  }
  return getAllowedOrigins(env).has(origin);
}

function buildCorsHeaders(origin, allowed) {
  const headers = {
    'Access-Control-Allow-Methods': 'GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, Range, X-Admin-Scope, X-AI-Feature, X-AI-Cache-Key, X-AI-Cache-Scope',
    'Access-Control-Expose-Headers':
      'Accept-Ranges, Content-Range, Content-Length, X-AI-Quota-Remaining, X-AI-Quota-Limit, X-AI-Quota-Used, X-AI-Quota-Exceeded, X-AI-Cache, X-AI-Cache-Scope',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
  if (origin && allowed) {
    headers['Access-Control-Allow-Origin'] = origin;
  } else if (!origin) {
    headers['Access-Control-Allow-Origin'] = '*';
  }
  return headers;
}

function jsonResponse(body, status, corsHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders,
    },
  });
}

async function sha256Hex(str) {
  const digest = new Uint8Array(
    await crypto.subtle.digest('SHA-256', textEncoder.encode(String(str ?? '')))
  );
  let hex = '';
  for (let i = 0; i < digest.length; i += 1) {
    hex += digest[i].toString(16).padStart(2, '0');
  }
  return hex;
}

function isRefererOriginAllowed(referer, env) {
  if (!referer) return false;
  try {
    const refOrigin = new URL(referer).origin;
    return Boolean(refOrigin && refOrigin !== 'null' && isOriginAllowed(refOrigin, env));
  } catch (_) {
    return false;
  }
}

async function timingSafeEqual(a, b) {
  const digestA = new Uint8Array(
    await crypto.subtle.digest('SHA-256', textEncoder.encode(String(a ?? '')))
  );
  const digestB = new Uint8Array(
    await crypto.subtle.digest('SHA-256', textEncoder.encode(String(b ?? '')))
  );
  let diff = 0;
  for (let i = 0; i < digestA.length; i += 1) {
    diff |= digestA[i] ^ digestB[i];
  }
  return diff === 0;
}

function base64UrlEncode(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlDecode(str) {
  const normalized = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
  const pad = normalized.length % 4 ? '='.repeat(4 - (normalized.length % 4)) : '';
  const bin = atob(normalized + pad);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

function extractBearerToken(request) {
  const authHeader = request.headers.get('Authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

function getAdminUsername(env) {
  return String(env?.ADMIN_USERNAME || DEFAULT_ADMIN_USERNAME).trim().toLowerCase();
}

async function requireAdmin(request, env) {
  const adminPassword = String(env?.ADMIN_PASSWORD || '').trim();
  if (!adminPassword) return null;
  const token = extractBearerToken(request);
  return token ? verifyAdminToken(token, adminPassword) : null;
}

function summarizeUserState(stateJson) {
  const empty = {
    activeLevel: 1,
    streak: 0,
    masteredVocab: 0,
    masteredGrammar: 0,
    examsCount: 0,
    mistakesCount: 0,
  };
  if (!stateJson || typeof stateJson !== 'string') return empty;
  try {
    const s = JSON.parse(stateJson);
    if (!s || typeof s !== 'object') return empty;
    const srsVals = s.srs && typeof s.srs === 'object' ? Object.values(s.srs) : [];
    const grammarVals =
      s.masteredGrammar && typeof s.masteredGrammar === 'object'
        ? Object.values(s.masteredGrammar)
        : [];
    let examsCount = 0;
    if (s.mockScores && typeof s.mockScores === 'object') {
      for (const val of Object.values(s.mockScores)) {
        examsCount += Array.isArray(val) ? val.length : val ? 1 : 0;
      }
    }
    return {
      activeLevel: Number(s.activeLevel) || 1,
      streak: Number(s.streak?.count) || 0,
      masteredVocab: srsVals.filter((rec) => rec && rec.level === 'mastered').length,
      masteredGrammar: grammarVals.filter((v) => Boolean(v)).length,
      examsCount,
      mistakesCount: Array.isArray(s.mistakes) ? s.mistakes.length : 0,
    };
  } catch (_) {
    return empty;
  }
}

function getUserTokenSecret(env) {
  const explicit = String(env?.AUTH_SECRET || '').trim();
  if (explicit) return explicit;
  const adminPass = String(env?.ADMIN_PASSWORD || '').trim();
  return adminPass ? `hsk-user-token-v1:${adminPass}` : '';
}

async function importHmacKey(secret) {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(String(secret)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function signPayload(payloadObj, secret) {
  const payloadB64 = base64UrlEncode(textEncoder.encode(JSON.stringify(payloadObj)));
  const key = await importHmacKey(secret);
  const sigBuf = await crypto.subtle.sign('HMAC', key, textEncoder.encode(payloadB64));
  const sigB64 = base64UrlEncode(new Uint8Array(sigBuf));
  return `${payloadB64}.${sigB64}`;
}

async function verifySignedPayload(token, secret) {
  const parts = String(token || '').split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const key = await importHmacKey(secret);
    const sigBytes = base64UrlDecode(sigB64);
    const validSig = await crypto.subtle.verify(
      'HMAC',
      key,
      sigBytes,
      textEncoder.encode(payloadB64)
    );
    if (!validSig) return null;
    const payload = JSON.parse(textDecoder.decode(base64UrlDecode(payloadB64)));
    if (!payload || Number(payload.exp) <= Date.now()) {
      return null;
    }
    return payload;
  } catch (_) {
    return null;
  }
}

async function signAdminToken(secret) {
  const now = Date.now();
  const expiresAt = now + ADMIN_TOKEN_TTL_MS;
  const token = await signPayload(
    {
      role: 'admin',
      iat: now,
      exp: expiresAt,
      jti: crypto.randomUUID(),
    },
    secret
  );
  return { token, expiresAt };
}

async function verifyAdminToken(token, secret) {
  const payload = await verifySignedPayload(token, secret);
  if (!payload || payload.role !== 'admin') return null;
  return payload;
}

async function signUserToken(user, secret) {
  const now = Date.now();
  const expiresAt = now + USER_TOKEN_TTL_MS;
  const token = await signPayload(
    {
      sub: user.id,
      username: user.username,
      displayName: user.display_name || user.displayName || user.username,
      role: user.role || 'user',
      tv: Number(user.token_version ?? user.tokenVersion ?? 1),
      iat: now,
      exp: expiresAt,
      jti: crypto.randomUUID(),
    },
    secret
  );
  return { token, expiresAt };
}

async function verifyUserToken(token, secret) {
  const payload = await verifySignedPayload(token, secret);
  if (!payload || !payload.sub || !payload.username || payload.role === 'admin') {
    return null;
  }
  return payload;
}

async function requireActiveUser(request, env) {
  const secret = getUserTokenSecret(env);
  if (!secret || !env?.DB) return null;
  const token = extractBearerToken(request);
  if (!token) return null;
  const payload = await verifyUserToken(token, secret);
  if (!payload) return null;

  const row = await env.DB.prepare(
    'SELECT id, username, display_name, role, token_version FROM users WHERE id = ?'
  )
    .bind(payload.sub)
    .first();
  if (!row) return null;
  if (Number(row.token_version || 1) !== Number(payload.tv || 1)) {
    return null;
  }

  return {
    payload,
    user: {
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      role: row.role || 'user',
      token_version: Number(row.token_version || 1),
    },
  };
}

async function hashPassword(password, existingSaltB64 = '') {
  let saltBytes;
  let saltB64;
  if (existingSaltB64) {
    saltB64 = existingSaltB64;
    saltBytes = base64UrlDecode(existingSaltB64);
  } else {
    saltBytes = new Uint8Array(16);
    crypto.getRandomValues(saltBytes);
    saltB64 = base64UrlEncode(saltBytes);
  }

  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    textEncoder.encode(String(password)),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      hash: 'SHA-256',
      salt: saltBytes,
      iterations: PBKDF2_ITERATIONS,
    },
    keyMaterial,
    256
  );
  return {
    hash: base64UrlEncode(new Uint8Array(derivedBits)),
    salt: saltB64,
  };
}

async function verifyPassword(password, storedHash, storedSalt) {
  if (!storedHash || !storedSalt) return false;
  const { hash } = await hashPassword(password, storedSalt);
  return timingSafeEqual(hash, storedHash);
}

async function readJsonBody(request, maxBytes = MAX_BODY_BYTES) {
  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > maxBytes) {
    return { error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.', status: 413 };
  }
  let buf;
  try {
    buf = await request.arrayBuffer();
  } catch (_) {
    return { error: 'Không thể đọc nội dung request.', status: 400 };
  }
  if (buf.byteLength > maxBytes) {
    return { error: 'Dữ liệu gửi lên vượt quá giới hạn cho phép.', status: 413 };
  }
  try {
    return { data: JSON.parse(textDecoder.decode(buf)) };
  } catch (_) {
    return { error: 'Dữ liệu JSON không hợp lệ.', status: 400 };
  }
}

async function logAdminAudit(env, adminActor, action, targetType, targetId, detail) {
  if (!env?.DB) return;
  try {
    await env.DB.prepare(
      'INSERT INTO admin_audit_logs (id, admin_actor, action, target_type, target_id, detail_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    )
      .bind(
        crypto.randomUUID(),
        String(adminActor || 'admin'),
        String(action || ''),
        targetType ? String(targetType) : null,
        targetId ? String(targetId) : null,
        detail ? JSON.stringify(detail).slice(0, 4000) : null,
        Date.now()
      )
      .run();
  } catch (_) {}
}

async function logAiUsage(env, actorId, actorRole, feature, model, statusCode, latencyMs) {
  if (!env?.DB) return;
  try {
    await env.DB.prepare(
      'INSERT INTO ai_usage_logs (id, actor_id, actor_role, feature, model, status_code, latency_ms, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    )
      .bind(
        crypto.randomUUID(),
        String(actorId || 'unknown'),
        String(actorRole || 'user'),
        String(feature || 'general').slice(0, 64),
        String(model || '').slice(0, 64),
        Number(statusCode) || 0,
        Math.max(0, Math.round(Number(latencyMs) || 0)),
        Date.now()
      )
      .run();
  } catch (_) {}
}

function getAiDailyLimit(env) {
  const parsed = Number(env?.AI_DAILY_LIMIT);
  if (Number.isFinite(parsed) && parsed > 0) return Math.floor(parsed);
  return DEFAULT_AI_DAILY_LIMIT;
}

function getVnDateKey(nowMs = Date.now()) {
  return new Date(nowMs + 7 * 3600000).toISOString().slice(0, 10);
}

async function getUserAiQuota(env, userId) {
  const limit = getAiDailyLimit(env);
  const dateKey = getVnDateKey();
  if (!env?.DB || !userId) {
    return { dateKey, used: 0, limit, remaining: limit };
  }
  const row = await env.DB.prepare(
    'SELECT used_count, daily_limit FROM ai_daily_quotas WHERE user_id = ? AND date_key = ? LIMIT 1'
  )
    .bind(userId, dateKey)
    .first();
  const used = Math.max(0, Number(row?.used_count) || 0);
  const effectiveLimit = Math.max(1, Number(row?.daily_limit) || limit);
  return {
    dateKey,
    used,
    limit: effectiveLimit,
    remaining: Math.max(0, effectiveLimit - used),
  };
}

async function consumeUserAiQuota(env, userId) {
  const limit = getAiDailyLimit(env);
  const dateKey = getVnDateKey();
  const now = Date.now();
  if (!env?.DB || !userId) {
    return { allowed: true, dateKey, used: 0, limit, remaining: limit };
  }
  await env.DB.prepare(
    'INSERT OR IGNORE INTO ai_daily_quotas (user_id, date_key, used_count, daily_limit, updated_at) VALUES (?, ?, 0, ?, ?)'
  )
    .bind(userId, dateKey, limit, now)
    .run();

  const updateRes = await env.DB.prepare(
    'UPDATE ai_daily_quotas SET used_count = used_count + 1, daily_limit = ?, updated_at = ? WHERE user_id = ? AND date_key = ? AND used_count < ?'
  )
    .bind(limit, now, userId, dateKey, limit)
    .run();

  const updated = await getUserAiQuota(env, userId);
  const allowed = Number(updateRes?.meta?.changes || 0) > 0;
  return {
    allowed,
    dateKey: updated.dateKey,
    used: updated.used,
    limit: updated.limit,
    remaining: updated.remaining,
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowed = isOriginAllowed(origin, env);
    const corsHeaders = buildCorsHeaders(origin, allowed);

    if (origin && !allowed) {
      return jsonResponse({ error: { message: 'Origin not allowed' } }, 403, corsHeaders);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (request.method === 'GET' && (url.pathname === '/' || url.pathname === '/health')) {
      return jsonResponse(
        {
          ok: true,
          service: 'hsk-gemini-proxy',
          colo: request.cf?.colo || '',
          schemaVersion: 8,
          aiDailyLimit: getAiDailyLimit(env),
          features: ['ai-quota', 'ai-cache', 'ai-cache-isolation', 'cms', 'knowledge', 'knowledge-cms', 'contracts', 'journals', 'recovery-plans', 'self-delete', 'content-reports'],
          configured: Boolean(env?.GEMINI_API_KEY && String(env.GEMINI_API_KEY).trim()),
          adminConfigured: Boolean(env?.ADMIN_PASSWORD && String(env.ADMIN_PASSWORD).trim()),
          authSecretConfigured: Boolean(env?.AUTH_SECRET && String(env.AUTH_SECRET).trim()),
          dbConfigured: Boolean(env?.DB),
          r2AudioConfigured: Boolean(env?.AUDIO_BUCKET),
          allowedModels: Array.from(ALLOWED_MODELS),
        },
        200,
        corsHeaders
      );
    }

    if (url.pathname.startsWith('/audio/')) {
      if (request.method !== 'GET' && request.method !== 'HEAD') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      let key = '';
      try {
        key = decodeURIComponent(url.pathname.slice('/audio/'.length)).replace(/^\/+/, '');
      } catch (_) {
        return jsonResponse({ error: { message: 'Invalid audio key' } }, 400, corsHeaders);
      }
      if (!key || key.includes('..') || !/^[a-z0-9/_-]+\.mp3$/i.test(key)) {
        return jsonResponse({ error: { message: 'Invalid audio path' } }, 400, corsHeaders);
      }
      if (!env?.AUDIO_BUCKET) {
        return jsonResponse(
          { ok: false, error: { message: 'R2 bucket hsk-hub-audio chưa được bật/gắn vào Worker.' } },
          503,
          corsHeaders
        );
      }

      const baseHeaders = {
        'Content-Type': 'audio/mpeg',
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
        ...corsHeaders,
      };

      if (request.method === 'HEAD') {
        const headObj = await env.AUDIO_BUCKET.head(key);
        if (!headObj) {
          return jsonResponse({ error: { message: 'Audio not found' } }, 404, corsHeaders);
        }
        if (headObj.httpEtag) baseHeaders.ETag = headObj.httpEtag;
        baseHeaders['Content-Length'] = String(headObj.size);
        return new Response(null, { status: 200, headers: baseHeaders });
      }

      const rangeHeader = request.headers.get('Range');
      if (rangeHeader) {
        const rangeMatch = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
        if (!rangeMatch) {
          return new Response(null, { status: 416, headers: baseHeaders });
        }
        const headObj = await env.AUDIO_BUCKET.head(key);
        if (!headObj) {
          return jsonResponse({ error: { message: 'Audio not found' } }, 404, corsHeaders);
        }
        const totalSize = Number(headObj.size) || 0;
        let start = rangeMatch[1] ? Number(rangeMatch[1]) : NaN;
        let end = rangeMatch[2] ? Number(rangeMatch[2]) : NaN;

        if (Number.isNaN(start) && !Number.isNaN(end)) {
          const suffixLen = Math.min(totalSize, Math.max(0, end));
          start = Math.max(0, totalSize - suffixLen);
          end = totalSize - 1;
        } else {
          if (Number.isNaN(start)) start = 0;
          if (Number.isNaN(end) || end >= totalSize) end = totalSize - 1;
        }

        if (totalSize <= 0 || start < 0 || start >= totalSize || end < start) {
          return new Response(null, {
            status: 416,
            headers: { ...baseHeaders, 'Content-Range': `bytes */${totalSize}` },
          });
        }

        const length = end - start + 1;
        const obj = await env.AUDIO_BUCKET.get(key, { range: { offset: start, length } });
        if (!obj) {
          return jsonResponse({ error: { message: 'Audio not found' } }, 404, corsHeaders);
        }
        if (obj.httpEtag) baseHeaders.ETag = obj.httpEtag;
        return new Response(obj.body, {
          status: 206,
          headers: {
            ...baseHeaders,
            'Content-Range': `bytes ${start}-${end}/${totalSize}`,
            'Content-Length': String(length),
          },
        });
      }

      const obj = await env.AUDIO_BUCKET.get(key);
      if (!obj) {
        return jsonResponse({ error: { message: 'Audio not found' } }, 404, corsHeaders);
      }
      if (obj.httpEtag) baseHeaders.ETag = obj.httpEtag;
      baseHeaders['Content-Length'] = String(obj.size);
      return new Response(obj.body, { status: 200, headers: baseHeaders });
    }

    if (url.pathname === '/tts') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const rl = checkRateLimit(`tts:${getClientIp(request)}`, 60, 60000);
      if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec, corsHeaders);
      const text = String(url.searchParams.get('text') || '')
        .normalize('NFC')
        .replace(/\s+/g, ' ')
        .trim();
      const rawLang = String(url.searchParams.get('lang') || 'zh-CN').trim();
      const lang = /^[a-zA-Z-]{2,10}$/.test(rawLang) ? rawLang : 'zh-CN';
      const rawVoice = String(url.searchParams.get('voice') || 'Kore').trim();
      const voice = ALLOWED_TTS_VOICES.has(rawVoice) ? rawVoice : 'Kore';
      if (!text || text.length > 200) {
        return jsonResponse(
          { ok: false, error: { message: 'Tham số text phải từ 1 đến 200 ký tự.' } },
          400,
          corsHeaders
        );
      }

      // Check Cloudflare edge cache first using canonical normalized params only (ignores cache-buster params)
      const edgeCache = typeof caches !== 'undefined' && caches.default ? caches.default : null;
      const cacheKeyUrl = new URL('https://tts-cache.internal/tts');
      cacheKeyUrl.searchParams.set('v', 'gemini-tts-2');
      cacheKeyUrl.searchParams.set('lang', lang);
      cacheKeyUrl.searchParams.set('voice', voice);
      cacheKeyUrl.searchParams.set('text', text);
      const cacheReq = new Request(cacheKeyUrl.toString(), { method: 'GET' });
      if (edgeCache) {
        try {
          const cachedRes = await edgeCache.match(cacheReq);
          if (cachedRes) {
            const cloned = new Response(cachedRes.body, cachedRes);
            Object.entries(corsHeaders).forEach(([k, v]) => cloned.headers.set(k, v));
            cloned.headers.set('X-TTS-Cache', 'HIT');
            return cloned;
          }
        } catch (_) {}
      }

      // Gate uncached live TTS synthesis against abusive direct non-browser/unauthorized quota drain
      const ttsAdmin = await requireAdmin(request, env);
      const ttsUser = ttsAdmin ? null : await requireActiveUser(request, env);
      const isAuthedTts = Boolean(ttsAdmin || ttsUser);
      const hasAllowedBrowserOrigin = Boolean(
        (origin && isOriginAllowed(origin, env)) ||
          isRefererOriginAllowed(request.headers.get('Referer') || '', env)
      );
      if (!isAuthedTts && (!hasAllowedBrowserOrigin || String(env?.TTS_REQUIRE_AUTH || '') === '1')) {
        return jsonResponse(
          {
            ok: false,
            error: { message: 'Yêu cầu xác thực hoặc truy cập từ ứng dụng HSK Hub để tạo giọng đọc TTS.' },
          },
          401,
          corsHeaders
        );
      }
      const clientIp = getClientIp(request);
      const ttsActorKey = isAuthedTts ? (ttsAdmin ? 'admin' : `u:${ttsUser.user.id}`) : `ip:${clientIp}`;
      const ttsLiveMinRl = checkRateLimit(`tts-live:${ttsActorKey}`, isAuthedTts ? 30 : 12, 60000);
      if (!ttsLiveMinRl.allowed) return rateLimitResponse(ttsLiveMinRl.retryAfterSec, corsHeaders);
      if (!isAuthedTts) {
        const ttsLiveHrRl = checkRateLimit(`tts-live-hr:${clientIp}`, 40, 3600000);
        if (!ttsLiveHrRl.allowed) return rateLimitResponse(ttsLiveHrRl.retryAfterSec, corsHeaders);
      }

      const geminiKey = String(env?.GEMINI_API_KEY || '').trim();
      if (geminiKey) {
        const ttsModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];
        const speechStyle =
          text.length <= 4
            ? 'Speak clearly with standard Mandarin Chinese pronunciation, accurate tones, warm and natural.'
            : 'Speak in warm, expressive, natural conversational Mandarin Chinese with clear phrasing and accurate tones.';
        for (let mIdx = 0; mIdx < ttsModels.length; mIdx += 1) {
          try {
            const gRes = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
              method: 'POST',
              headers: {
                'x-goog-api-key': geminiKey,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                model: ttsModels[mIdx],
                input: [
                  {
                    type: 'user_input',
                    content: [
                      {
                        type: 'text',
                        text,
                        annotations: [
                          {
                            type: 'speech_metadata',
                            style: speechStyle,
                          },
                        ],
                      },
                    ],
                  },
                ],
                response_format: { type: 'audio' },
                generation_config: {
                  speech_config: [{ voice }],
                },
              }),
            });
            if (!gRes.ok) continue;
            const gData = await gRes.json();
            let audioB64 = '';
            let audioMime = 'audio/wav';
            const steps = Array.isArray(gData?.steps) ? gData.steps : [];
            for (let s = steps.length - 1; s >= 0; s -= 1) {
              const step = steps[s];
              if (step?.type !== 'model_output' || !Array.isArray(step.content)) continue;
              for (let c = step.content.length - 1; c >= 0; c -= 1) {
                const blk = step.content[c];
                if (blk?.type === 'audio' && blk?.data) {
                  audioB64 = blk.data;
                  if (blk.mime_type) audioMime = blk.mime_type;
                  break;
                }
              }
              if (audioB64) break;
            }
            if (!audioB64 && Array.isArray(gData?.outputs)) {
              for (let o = gData.outputs.length - 1; o >= 0; o -= 1) {
                const out = gData.outputs[o];
                if (out?.type === 'audio' && out?.data) {
                  audioB64 = out.data;
                  if (out.mime_type) audioMime = out.mime_type;
                  break;
                }
              }
            }
            if (!audioB64) continue;

            const binStr = atob(audioB64);
            const bytes = new Uint8Array(binStr.length);
            for (let b = 0; b < binStr.length; b += 1) {
              bytes[b] = binStr.charCodeAt(b);
            }
            const resHeaders = {
              'Content-Type': audioMime,
              'Cache-Control': 'public, max-age=86400',
              'Cross-Origin-Resource-Policy': 'cross-origin',
              'X-TTS-Provider': ttsModels[mIdx],
              ...corsHeaders,
            };
            const outRes = new Response(bytes, { status: 200, headers: resHeaders });
            if (edgeCache) {
              try {
                await edgeCache.put(cacheReq, outRes.clone());
              } catch (_) {}
            }
            return outRes;
          } catch (_) {}
        }
      }

      const upstreamCandidates = [
        `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${encodeURIComponent(
          lang
        )}&q=${encodeURIComponent(text)}`,
        `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(text)}&le=zh`,
      ];

      for (let i = 0; i < upstreamCandidates.length; i += 1) {
        try {
          const upstream = await fetch(upstreamCandidates[i], {
            method: 'GET',
            headers: {
              'User-Agent':
                'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36',
            },
          });
          if (!upstream.ok) continue;
          const ct = (upstream.headers.get('Content-Type') || '').toLowerCase();
          if (ct && !ct.includes('audio') && !ct.includes('octet-stream')) continue;
          const audioBuf = await upstream.arrayBuffer();
          if (!audioBuf || audioBuf.byteLength < 100) continue;

          return new Response(audioBuf, {
            status: 200,
            headers: {
              'Content-Type': 'audio/mpeg',
              'Cache-Control': 'public, max-age=86400',
              'Cross-Origin-Resource-Policy': 'cross-origin',
              'X-TTS-Provider': 'legacy-tts',
              ...corsHeaders,
            },
          });
        } catch (_) {}
      }

      return jsonResponse(
        { ok: false, error: { message: 'Không thể tạo âm thanh phát âm lúc này.' } },
        502,
        corsHeaders
      );
    }

    if (url.pathname === '/auth/admin') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const rl = checkRateLimit(`auth:${getClientIp(request)}`, 15, 60000);
      if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec, corsHeaders);
      const adminPassword = String(env?.ADMIN_PASSWORD || '').trim();
      if (!adminPassword) {
        return jsonResponse(
          { ok: false, error: { message: 'Worker chưa cấu hình secret ADMIN_PASSWORD.' } },
          500,
          corsHeaders
        );
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const supplied = String(parsed.data?.password || '');
      if (!supplied || !(await timingSafeEqual(supplied, adminPassword))) {
        return jsonResponse(
          { ok: false, error: { message: 'Mật khẩu Admin không đúng.' } },
          401,
          corsHeaders
        );
      }
      const { token, expiresAt } = await signAdminToken(adminPassword);
      return jsonResponse({ ok: true, role: 'admin', token, expiresAt }, 200, corsHeaders);
    }

    if (url.pathname === '/auth/verify') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPassword = String(env?.ADMIN_PASSWORD || '').trim();
      if (!adminPassword) {
        return jsonResponse({ ok: false, role: 'user' }, 401, corsHeaders);
      }
      const token = extractBearerToken(request);
      const payload = await verifyAdminToken(token, adminPassword);
      if (!payload) {
        return jsonResponse({ ok: false, role: 'user' }, 401, corsHeaders);
      }
      return jsonResponse(
        { ok: true, role: 'admin', expiresAt: payload.exp },
        200,
        corsHeaders
      );
    }

    // ------------------------------------------------------------------------
    // User Registration, Login, Session Verify, Change Password & Progress Sync
    // ------------------------------------------------------------------------
    if (url.pathname === '/auth/register') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const rl = checkRateLimit(`auth:${getClientIp(request)}`, 15, 60000);
      if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec, corsHeaders);
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }
      const secret = getUserTokenSecret(env);
      if (!secret) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa cấu hình khóa xác thực.' } },
          500,
          corsHeaders
        );
      }

      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }

      const username = String(parsed.data?.username || '').trim().toLowerCase();
      const rawDisplayName = String(parsed.data?.displayName || '').trim();
      const displayName = rawDisplayName || username;
      const password = String(parsed.data?.password || '');

      if (!USERNAME_RE.test(username)) {
        return jsonResponse(
          {
            ok: false,
            error: {
              message: 'Tên đăng nhập dài 3–24 ký tự, chỉ gồm chữ thường a-z, số 0-9 hoặc dấu _.',
            },
          },
          400,
          corsHeaders
        );
      }
      if (RESERVED_USERNAMES.has(username) || username === getAdminUsername(env)) {
        return jsonResponse(
          { ok: false, error: { message: 'Tên đăng nhập này được hệ thống bảo lưu.' } },
          400,
          corsHeaders
        );
      }
      if (displayName.length < 1 || displayName.length > 40) {
        return jsonResponse(
          { ok: false, error: { message: 'Tên hiển thị dài từ 1 đến 40 ký tự.' } },
          400,
          corsHeaders
        );
      }
      if (password.length < 6 || password.length > 128) {
        return jsonResponse(
          { ok: false, error: { message: 'Mật khẩu phải có từ 6 đến 128 ký tự.' } },
          400,
          corsHeaders
        );
      }

      try {
        const existing = await env.DB.prepare('SELECT id FROM users WHERE username = ?')
          .bind(username)
          .first();
        if (existing) {
          return jsonResponse(
            { ok: false, error: { message: 'Tên đăng nhập đã được sử dụng.' } },
            409,
            corsHeaders
          );
        }

        const userId = crypto.randomUUID();
        const now = Date.now();
        const { hash, salt } = await hashPassword(password);

        await env.DB.prepare(
          'INSERT INTO users (id, username, display_name, password_hash, password_salt, role, token_version, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
        )
          .bind(userId, username, displayName, hash, salt, 'user', 1, now, now)
          .run();

        const userObj = { id: userId, username, displayName, role: 'user' };
        const { token, expiresAt } = await signUserToken({ ...userObj, token_version: 1 }, secret);
        return jsonResponse({ ok: true, token, expiresAt, user: userObj }, 201, corsHeaders);
      } catch (err) {
        const msg = String(err?.message || '');
        if (/UNIQUE/i.test(msg)) {
          return jsonResponse(
            { ok: false, error: { message: 'Tên đăng nhập đã được sử dụng.' } },
            409,
            corsHeaders
          );
        }
        return jsonResponse(
          { ok: false, error: { message: 'Không thể tạo tài khoản lúc này. Vui lòng thử lại.' } },
          500,
          corsHeaders
        );
      }
    }

    if (url.pathname === '/auth/login') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const rl = checkRateLimit(`auth:${getClientIp(request)}`, 15, 60000);
      if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec, corsHeaders);
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }

      const username = String(parsed.data?.username || '').trim().toLowerCase();
      const password = String(parsed.data?.password || '');

      if (!username || !password) {
        return jsonResponse(
          { ok: false, error: { message: 'Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu.' } },
          400,
          corsHeaders
        );
      }

      // Cho phép đăng nhập trực tiếp tài khoản Admin qua form đăng nhập chung
      const adminUsername = getAdminUsername(env);
      if (username === adminUsername) {
        const adminPassword = String(env?.ADMIN_PASSWORD || '').trim();
        if (!adminPassword || !(await timingSafeEqual(password, adminPassword))) {
          return jsonResponse(
            { ok: false, error: { message: 'Tên đăng nhập hoặc mật khẩu không đúng.' } },
            401,
            corsHeaders
          );
        }
        const { token, expiresAt } = await signAdminToken(adminPassword);
        return jsonResponse(
          {
            ok: true,
            role: 'admin',
            token,
            expiresAt,
            user: { id: 'admin', username: adminUsername, displayName: 'Admin', role: 'admin' },
          },
          200,
          corsHeaders
        );
      }

      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }
      const secret = getUserTokenSecret(env);
      if (!secret) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa cấu hình khóa xác thực.' } },
          500,
          corsHeaders
        );
      }

      const row = await env.DB.prepare(
        'SELECT id, username, display_name, password_hash, password_salt, role, token_version FROM users WHERE username = ?'
      )
        .bind(username)
        .first();

      if (!row || !(await verifyPassword(password, row.password_hash, row.password_salt))) {
        return jsonResponse(
          { ok: false, error: { message: 'Tên đăng nhập hoặc mật khẩu không đúng.' } },
          401,
          corsHeaders
        );
      }

      const userObj = {
        id: row.id,
        username: row.username,
        displayName: row.display_name,
        role: row.role || 'user',
      };
      const { token, expiresAt } = await signUserToken(
        { ...userObj, token_version: Number(row.token_version || 1) },
        secret
      );
      return jsonResponse(
        { ok: true, role: userObj.role, token, expiresAt, user: userObj },
        200,
        corsHeaders
      );
    }

    if (url.pathname === '/auth/me') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (active) {
        return jsonResponse(
          {
            ok: true,
            user: {
              id: active.user.id,
              username: active.user.username,
              displayName: active.user.displayName,
              role: active.user.role,
            },
            expiresAt: active.payload.exp,
          },
          200,
          corsHeaders
        );
      }

      const adminPayload = await requireAdmin(request, env);
      if (adminPayload) {
        return jsonResponse(
          {
            ok: true,
            user: { id: 'admin', username: getAdminUsername(env), displayName: 'Admin', role: 'admin' },
            expiresAt: adminPayload.exp,
          },
          200,
          corsHeaders
        );
      }

      return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập đã hết hạn.' } }, 401, corsHeaders);
    }

    if (url.pathname === '/auth/logout') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (active && env?.DB) {
        await env.DB.prepare(
          'UPDATE users SET token_version = COALESCE(token_version, 1) + 1, updated_at = ? WHERE id = ?'
        )
          .bind(Date.now(), active.user.id)
          .run();
      }
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    if (url.pathname === '/auth/change-password') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }
      const secret = getUserTokenSecret(env);
      const active = await requireActiveUser(request, env);
      if (!active || !secret) {
        return jsonResponse(
          { ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } },
          401,
          corsHeaders
        );
      }

      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const currentPassword = String(parsed.data?.currentPassword || '');
      const newPassword = String(parsed.data?.newPassword || '');

      if (!currentPassword) {
        return jsonResponse(
          { ok: false, error: { message: 'Vui lòng nhập mật khẩu hiện tại.' } },
          400,
          corsHeaders
        );
      }
      if (newPassword.length < 6 || newPassword.length > 128) {
        return jsonResponse(
          { ok: false, error: { message: 'Mật khẩu mới phải có từ 6 đến 128 ký tự.' } },
          400,
          corsHeaders
        );
      }

      const row = await env.DB.prepare(
        'SELECT id, username, display_name, role, password_hash, password_salt, token_version FROM users WHERE id = ?'
      )
        .bind(active.user.id)
        .first();
      if (!row) {
        return jsonResponse(
          { ok: false, error: { message: 'Không tìm thấy tài khoản.' } },
          404,
          corsHeaders
        );
      }
      if (!(await verifyPassword(currentPassword, row.password_hash, row.password_salt))) {
        return jsonResponse(
          { ok: false, error: { message: 'Mật khẩu hiện tại không đúng.' } },
          401,
          corsHeaders
        );
      }

      const nextTokenVersion = Number(row.token_version || 1) + 1;
      const { hash, salt } = await hashPassword(newPassword);
      await env.DB.prepare(
        'UPDATE users SET password_hash = ?, password_salt = ?, token_version = ?, updated_at = ? WHERE id = ?'
      )
        .bind(hash, salt, nextTokenVersion, Date.now(), row.id)
        .run();

      const { token: newToken, expiresAt: newExpiresAt } = await signUserToken(
        {
          id: row.id,
          username: row.username,
          display_name: row.display_name,
          role: row.role || 'user',
          token_version: nextTokenVersion,
        },
        secret
      );

      return jsonResponse({ ok: true, token: newToken, expiresAt: newExpiresAt }, 200, corsHeaders);
    }

    if (url.pathname === '/auth/delete-account') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const password = String(parsed.data?.password || '');
      if (!password) {
        return jsonResponse({ ok: false, error: { message: 'Vui lòng nhập mật khẩu để xác nhận xóa tài khoản.' } }, 400, corsHeaders);
      }
      const row = await env.DB.prepare(
        'SELECT id, username, password_hash, password_salt FROM users WHERE id = ? LIMIT 1'
      )
        .bind(active.user.id)
        .first();
      if (!row) {
        return jsonResponse({ ok: false, error: { message: 'Tài khoản không tồn tại.' } }, 404, corsHeaders);
      }
      const valid = await verifyPassword(password, row.password_hash, row.password_salt);
      if (!valid) {
        return jsonResponse({ ok: false, error: { message: 'Mật khẩu xác nhận không đúng.' } }, 401, corsHeaders);
      }
      const uid = row.id;
      const cleanupStatements = [
        'DELETE FROM ai_user_cache WHERE user_id = ?',
        'DELETE FROM recovery_plans WHERE user_id = ?',
        'DELETE FROM learning_journals WHERE user_id = ?',
        'DELETE FROM learning_contracts WHERE user_id = ?',
        'DELETE FROM ai_daily_quotas WHERE user_id = ?',
        'DELETE FROM user_mistakes WHERE user_id = ?',
        'DELETE FROM srs_reviews WHERE user_id = ?',
        'DELETE FROM study_sessions WHERE user_id = ?',
        'DELETE FROM placement_attempts WHERE user_id = ?',
        'DELETE FROM user_profiles WHERE user_id = ?',
        'DELETE FROM user_progress WHERE user_id = ?',
        'DELETE FROM users WHERE id = ?',
      ];
      for (const sql of cleanupStatements) {
        try {
          await env.DB.prepare(sql).bind(uid).run();
        } catch (_) {}
      }
      return jsonResponse({ ok: true, deletedUsername: row.username }, 200, corsHeaders);
    }

    if (url.pathname === '/user/progress') {
      if (request.method !== 'GET' && request.method !== 'PUT') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse(
          { ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } },
          401,
          corsHeaders
        );
      }

      if (request.method === 'GET') {
        const row = await env.DB.prepare(
          'SELECT state_json, updated_at FROM user_progress WHERE user_id = ?'
        )
          .bind(active.user.id)
          .first();
        if (!row) {
          return jsonResponse({ ok: true, state: null, updatedAt: null }, 200, corsHeaders);
        }
        try {
          return jsonResponse(
            { ok: true, state: JSON.parse(row.state_json), updatedAt: row.updated_at },
            200,
            corsHeaders
          );
        } catch (_) {
          return jsonResponse({ ok: true, state: null, updatedAt: row.updated_at }, 200, corsHeaders);
        }
      }

      // PUT /user/progress (supports both full `{ state }` and chunked `{ delta }`)
      const parsed = await readJsonBody(request, MAX_PROGRESS_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }

      if (parsed.data?.delta && typeof parsed.data.delta === 'object' && !Array.isArray(parsed.data.delta)) {
        const delta = parsed.data.delta;
        const row = await env.DB.prepare('SELECT state_json FROM user_progress WHERE user_id = ?')
          .bind(active.user.id)
          .first();
        let existing = {};
        if (row?.state_json) {
          try {
            const p = JSON.parse(row.state_json);
            if (p && typeof p === 'object') existing = p;
          } catch (_) {}
        }

        const mergedSrs =
          existing.srs && typeof existing.srs === 'object' && !Array.isArray(existing.srs)
            ? { ...existing.srs }
            : {};
        const deltaSrs = delta.srs && typeof delta.srs === 'object' && !Array.isArray(delta.srs) ? delta.srs : {};
        let srsMergedCount = 0;
        const readLastRated = (rec) => {
          if (Array.isArray(rec)) return Number(rec[4]) || 0;
          if (rec && typeof rec === 'object') return Number(rec.lastRated) || 0;
          return 0;
        };
        for (const [k, v] of Object.entries(deltaSrs)) {
          if (!k || (!Array.isArray(v) && (!v || typeof v !== 'object'))) continue;
          const prev = mergedSrs[k];
          if (!prev || readLastRated(v) >= readLastRated(prev)) {
            mergedSrs[k] = v;
            srsMergedCount += 1;
          }
        }

        const nextMerged = {
          ...existing,
          srs: mergedSrs,
          srsFormat: delta.srsFormat || existing.srsFormat || 'compact-v1',
          updatedAt: Number(delta.updatedAt) || Date.now(),
        };

        if (delta.meta && typeof delta.meta === 'object' && !Array.isArray(delta.meta)) {
          const m = delta.meta;
          if (m.activeLevel !== undefined) nextMerged.activeLevel = m.activeLevel;
          if (m.activeTopic !== undefined) nextMerged.activeTopic = m.activeTopic;
          if (m.hidePinyin !== undefined) nextMerged.hidePinyin = Boolean(m.hidePinyin);
          if (m.hideMeaning !== undefined) nextMerged.hideMeaning = Boolean(m.hideMeaning);
          if (m.profile && typeof m.profile === 'object') nextMerged.profile = m.profile;
          if (m.streak && typeof m.streak === 'object') nextMerged.streak = m.streak;
          if (Array.isArray(m.placementHistory)) nextMerged.placementHistory = m.placementHistory;
          if (m.masteredGrammar && typeof m.masteredGrammar === 'object') {
            nextMerged.masteredGrammar = { ...(existing.masteredGrammar || {}), ...m.masteredGrammar };
          }
          if (m.completedLessons && typeof m.completedLessons === 'object') {
            nextMerged.completedLessons = { ...(existing.completedLessons || {}), ...m.completedLessons };
          }
          if (m.studyLog && typeof m.studyLog === 'object') {
            nextMerged.studyLog = { ...(existing.studyLog || {}), ...m.studyLog };
          }
          if (m.mockScores && typeof m.mockScores === 'object') nextMerged.mockScores = m.mockScores;
          if (Array.isArray(m.mistakes)) nextMerged.mistakes = m.mistakes;
          if (m.deletedMistakeIds && typeof m.deletedMistakeIds === 'object') {
            nextMerged.deletedMistakeIds = { ...(existing.deletedMistakeIds || {}), ...m.deletedMistakeIds };
          }
          if (m.writingHistory && typeof m.writingHistory === 'object') {
            nextMerged.writingHistory = { ...(existing.writingHistory || {}), ...m.writingHistory };
          }
          if (m.readingHistory && typeof m.readingHistory === 'object') {
            nextMerged.readingHistory = { ...(existing.readingHistory || {}), ...m.readingHistory };
          }
          if (m.libraryBookmarks && typeof m.libraryBookmarks === 'object') {
            nextMerged.libraryBookmarks = { ...(existing.libraryBookmarks || {}), ...m.libraryBookmarks };
          }
          if (m.libraryRead && typeof m.libraryRead === 'object') {
            nextMerged.libraryRead = { ...(existing.libraryRead || {}), ...m.libraryRead };
          }
          if (m.contract && typeof m.contract === 'object') nextMerged.contract = m.contract;
          if (Array.isArray(m.journals)) nextMerged.journals = m.journals;
          if (m.customContent && typeof m.customContent === 'object') nextMerged.customContent = m.customContent;
          if (m.notifications && typeof m.notifications === 'object') nextMerged.notifications = m.notifications;
        }

        const stateJson = JSON.stringify(nextMerged);
        const updatedAt = Date.now();
        await env.DB.prepare(
          'INSERT INTO user_progress (user_id, state_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET state_json = excluded.state_json, updated_at = excluded.updated_at'
        )
          .bind(active.user.id, stateJson, updatedAt)
          .run();

        return jsonResponse({ ok: true, updatedAt, mode: 'delta', srsMergedCount }, 200, corsHeaders);
      }

      const nextState = parsed.data?.state;
      if (!nextState || typeof nextState !== 'object' || Array.isArray(nextState)) {
        return jsonResponse(
          { ok: false, error: { message: 'Trường state hoặc delta không hợp lệ.' } },
          400,
          corsHeaders
        );
      }

      const stateJson = JSON.stringify(nextState);
      if (textEncoder.encode(stateJson).byteLength > MAX_PROGRESS_BYTES) {
        return jsonResponse(
          { ok: false, error: { message: 'Dữ liệu đồng bộ vượt quá 256 KB.' } },
          413,
          corsHeaders
        );
      }

      const updatedAt = Date.now();
      await env.DB.prepare(
        'INSERT INTO user_progress (user_id, state_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET state_json = excluded.state_json, updated_at = excluded.updated_at'
      )
        .bind(active.user.id, stateJson, updatedAt)
        .run();

      return jsonResponse({ ok: true, updatedAt }, 200, corsHeaders);
    }

    // ------------------------------------------------------------------------
    // P1.1 Normalized User Profile, Placement, Sessions, SRS Reviews & Mistakes
    // ------------------------------------------------------------------------
    if (url.pathname === '/user/profile') {
      if (request.method !== 'GET' && request.method !== 'PUT') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      if (request.method === 'GET') {
        const row = await env.DB.prepare(
          'SELECT current_level, target_level, daily_goal_minutes, daily_goal_cards, weekly_goal_days, learning_focus, onboarding_completed, updated_at FROM user_profiles WHERE user_id = ?'
        )
          .bind(active.user.id)
          .first();
        return jsonResponse(
          {
            ok: true,
            profile: row
              ? {
                  currentLevel: Number(row.current_level) || 1,
                  targetLevel: Number(row.target_level) || 3,
                  dailyGoalMinutes: Number(row.daily_goal_minutes) || 20,
                  dailyGoalCards: Number(row.daily_goal_cards) || 20,
                  weeklyGoalDays: Number(row.weekly_goal_days) || 5,
                  learningFocus: row.learning_focus || 'balanced',
                  onboardingCompleted: Boolean(row.onboarding_completed),
                  updatedAt: row.updated_at,
                }
              : null,
          },
          200,
          corsHeaders
        );
      }

      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const p = parsed.data || {};
      const currentLevel = Math.min(6, Math.max(1, Number(p.currentLevel) || 1));
      const targetLevel = Math.min(6, Math.max(currentLevel, Number(p.targetLevel) || 3));
      const dailyGoalMinutes = Math.min(180, Math.max(5, Number(p.dailyGoalMinutes) || 20));
      const dailyGoalCards = Math.min(200, Math.max(5, Number(p.dailyGoalCards) || 20));
      const weeklyGoalDays = Math.min(7, Math.max(1, Number(p.weeklyGoalDays) || 5));
      const learningFocus = ['balanced', 'vocab', 'listening', 'reading', 'writing', 'exam'].includes(p.learningFocus)
        ? p.learningFocus
        : 'balanced';
      const onboardingCompleted = p.onboardingCompleted ? 1 : 0;
      const now = Date.now();

      await env.DB.prepare(
        `INSERT INTO user_profiles (user_id, current_level, target_level, daily_goal_minutes, daily_goal_cards, weekly_goal_days, learning_focus, onboarding_completed, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id) DO UPDATE SET
           current_level = excluded.current_level,
           target_level = excluded.target_level,
           daily_goal_minutes = excluded.daily_goal_minutes,
           daily_goal_cards = excluded.daily_goal_cards,
           weekly_goal_days = excluded.weekly_goal_days,
           learning_focus = excluded.learning_focus,
           onboarding_completed = excluded.onboarding_completed,
           updated_at = excluded.updated_at`
      )
        .bind(
          active.user.id,
          currentLevel,
          targetLevel,
          dailyGoalMinutes,
          dailyGoalCards,
          weeklyGoalDays,
          learningFocus,
          onboardingCompleted,
          now
        )
        .run();

      return jsonResponse({ ok: true, updatedAt: now }, 200, corsHeaders);
    }

    if (url.pathname === '/user/placement') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, recommended_level, score, total, breakdown_json, created_at FROM placement_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 10'
        )
          .bind(active.user.id)
          .all();
        const attempts = (res?.results || []).map((r) => ({
          id: r.id,
          recommendedLevel: r.recommended_level,
          score: r.score,
          total: r.total,
          breakdown: (() => {
            try {
              return JSON.parse(r.breakdown_json || '{}');
            } catch (_) {
              return {};
            }
          })(),
          createdAt: r.created_at,
        }));
        return jsonResponse({ ok: true, attempts }, 200, corsHeaders);
      }

      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const recommendedLevel = Math.min(6, Math.max(1, Number(d.recommendedLevel) || 1));
      const score = Math.max(0, Number(d.score) || 0);
      const total = Math.max(1, Number(d.total) || 12);
      const now = Date.now();
      const attemptId = crypto.randomUUID();
      await env.DB.prepare(
        'INSERT INTO placement_attempts (id, user_id, recommended_level, score, total, breakdown_json, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(
          attemptId,
          active.user.id,
          recommendedLevel,
          score,
          total,
          JSON.stringify(d.breakdown || {}).slice(0, 8000),
          now
        )
        .run();

      await env.DB.prepare(
        `INSERT INTO user_profiles (user_id, current_level, target_level, daily_goal_minutes, daily_goal_cards, weekly_goal_days, learning_focus, onboarding_completed, updated_at)
         VALUES (?, ?, ?, 20, 20, 5, 'balanced', 1, ?)
         ON CONFLICT(user_id) DO UPDATE SET current_level = excluded.current_level, onboarding_completed = 1, updated_at = excluded.updated_at`
      )
        .bind(active.user.id, recommendedLevel, Math.min(6, Math.max(recommendedLevel, recommendedLevel + 1)), now)
        .run();

      return jsonResponse({ ok: true, id: attemptId, recommendedLevel, createdAt: now }, 201, corsHeaders);
    }

    if (url.pathname === '/user/sessions') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const skill = String(d.skill || 'vocab').slice(0, 32);
      const level = Math.min(6, Math.max(1, Number(d.level) || 1));
      const durationSec = Math.min(7200, Math.max(0, Math.round(Number(d.durationSec) || 0)));
      const itemsCount = Math.min(500, Math.max(0, Math.round(Number(d.itemsCount) || 0)));
      const accuracy = Math.min(1, Math.max(0, Number(d.accuracy) || 0));
      const now = Date.now();
      const id = crypto.randomUUID();
      await env.DB.prepare(
        'INSERT INTO study_sessions (id, user_id, skill, level, duration_sec, items_count, accuracy, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(id, active.user.id, skill, level, durationSec, itemsCount, accuracy, now)
        .run();
      return jsonResponse({ ok: true, id, createdAt: now }, 201, corsHeaders);
    }

    if (url.pathname === '/user/srs-review') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const vocabId = String(d.vocabId || '').trim().slice(0, 64);
      const facet = ['meaning', 'reading', 'listening', 'usage'].includes(d.facet) ? d.facet : 'meaning';
      const rating = ['forgot', 'vague', 'mastered'].includes(d.rating) ? d.rating : 'vague';
      const intervalDays = Math.max(0, Number(d.intervalDays) || 0);
      if (!vocabId) {
        return jsonResponse({ ok: false, error: { message: 'Thiếu vocabId.' } }, 400, corsHeaders);
      }
      const now = Date.now();
      const id = crypto.randomUUID();
      await env.DB.prepare(
        'INSERT INTO srs_reviews (id, user_id, vocab_id, facet, rating, interval_days, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(id, active.user.id, vocabId, facet, rating, intervalDays, now)
        .run();
      return jsonResponse({ ok: true, id, createdAt: now }, 201, corsHeaders);
    }

    if (url.pathname === '/user/mistakes') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at FROM user_mistakes WHERE user_id = ? ORDER BY updated_at DESC LIMIT 200'
        )
          .bind(active.user.id)
          .all();
        return jsonResponse({ ok: true, mistakes: res?.results || [] }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const now = Date.now();
      const sqlUpsertMistake = `INSERT INTO user_mistakes (id, user_id, category, skill, level, prompt, correct_answer, user_answer, resolved, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
         ON CONFLICT(user_id, id) DO UPDATE SET category = excluded.category, skill = excluded.skill, level = excluded.level, prompt = excluded.prompt, correct_answer = excluded.correct_answer, user_answer = excluded.user_answer, resolved = 0, updated_at = excluded.updated_at`;

      if (Array.isArray(d.mistakes)) {
        const items = d.mistakes.slice(0, 100);
        const stmts = [];
        for (const item of items) {
          if (!item || typeof item !== 'object') continue;
          const mPrompt = String(item.prompt || '').slice(0, 1000);
          if (!mPrompt) continue;
          const mId = String(item.id || crypto.randomUUID()).slice(0, 80);
          const mCat = String(item.category || 'vocab').slice(0, 32);
          const mSkill = String(item.skill || 'reading').slice(0, 32);
          const mLevel = Math.min(6, Math.max(1, Number(item.level) || 1));
          stmts.push(
            env.DB.prepare(sqlUpsertMistake).bind(
              mId,
              active.user.id,
              mCat,
              mSkill,
              mLevel,
              mPrompt,
              String(item.correctAnswer || '').slice(0, 500),
              String(item.userAnswer || '').slice(0, 500),
              now,
              now
            )
          );
        }
        if (!stmts.length) {
          return jsonResponse({ ok: false, error: { message: 'Danh sách lỗi sai trống hoặc không hợp lệ.' } }, 400, corsHeaders);
        }
        await env.DB.batch(stmts);
        return jsonResponse({ ok: true, count: stmts.length, updatedAt: now }, 201, corsHeaders);
      }

      const id = String(d.id || crypto.randomUUID()).slice(0, 80);
      const category = String(d.category || 'vocab').slice(0, 32);
      const skill = String(d.skill || 'reading').slice(0, 32);
      const level = Math.min(6, Math.max(1, Number(d.level) || 1));
      const prompt = String(d.prompt || '').slice(0, 1000);
      if (!prompt) {
        return jsonResponse({ ok: false, error: { message: 'Thiếu nội dung câu hỏi lỗi sai.' } }, 400, corsHeaders);
      }
      await env.DB.prepare(sqlUpsertMistake)
        .bind(
          id,
          active.user.id,
          category,
          skill,
          level,
          prompt,
          String(d.correctAnswer || '').slice(0, 500),
          String(d.userAnswer || '').slice(0, 500),
          now,
          now
        )
        .run();
      return jsonResponse({ ok: true, id, updatedAt: now }, 201, corsHeaders);
    }

    const userMistakeMatch = url.pathname.match(USER_MISTAKE_ID_RE);
    if (userMistakeMatch) {
      if (request.method !== 'PUT' && request.method !== 'DELETE') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      const mistakeId = userMistakeMatch[1];
      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM user_mistakes WHERE id = ? AND user_id = ?')
          .bind(mistakeId, active.user.id)
          .run();
        return jsonResponse({ ok: true }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const resolved = parsed.data?.resolved ? 1 : 0;
      await env.DB.prepare('UPDATE user_mistakes SET resolved = ?, updated_at = ? WHERE id = ? AND user_id = ?')
        .bind(resolved, Date.now(), mistakeId, active.user.id)
        .run();
      return jsonResponse({ ok: true, resolved: Boolean(resolved) }, 200, corsHeaders);
    }

    if (url.pathname === '/user/analytics') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' } }, 401, corsHeaders);
      }
      const since30d = Date.now() - 30 * 86400000;
      const since7d = Date.now() - 7 * 86400000;
      const [sessionsRes, reviewsRes, mistakesRes, placementRes] = await Promise.all([
        env.DB.prepare(
          'SELECT skill, level, duration_sec, items_count, accuracy, created_at FROM study_sessions WHERE user_id = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 200'
        )
          .bind(active.user.id, since30d)
          .all(),
        env.DB.prepare(
          'SELECT facet, rating, COUNT(*) AS cnt FROM srs_reviews WHERE user_id = ? AND created_at >= ? GROUP BY facet, rating'
        )
          .bind(active.user.id, since7d)
          .all(),
        env.DB.prepare(
          'SELECT category, COUNT(*) AS cnt FROM user_mistakes WHERE user_id = ? AND resolved = 0 GROUP BY category'
        )
          .bind(active.user.id)
          .all(),
        env.DB.prepare(
          'SELECT recommended_level, score, total, created_at FROM placement_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 1'
        )
          .bind(active.user.id)
          .first(),
      ]);

      const sessions = sessionsRes?.results || [];
      const srsBreakdown7d = reviewsRes?.results || [];
      let totalReviews7d = 0;
      let passedReviews7d = 0;
      srsBreakdown7d.forEach((row) => {
        const cnt = Number(row.cnt) || 0;
        totalReviews7d += cnt;
        if (row.rating !== 'forgot') passedReviews7d += cnt;
      });
      const retentionRate7d = totalReviews7d ? Math.round((passedReviews7d / totalReviews7d) * 100) : null;
      const totalStudyMinutes30d = Math.round(
        sessions.reduce((acc, s) => acc + (Number(s.duration_sec) || 0), 0) / 60
      );

      return jsonResponse(
        {
          ok: true,
          sessions,
          srsBreakdown7d,
          totalReviews7d,
          retentionRate7d,
          totalStudyMinutes30d,
          mistakeCategories: mistakesRes?.results || [],
          latestPlacement: placementRes || null,
        },
        200,
        corsHeaders
      );
    }

    if (url.pathname === '/user/ai-quota') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminActor = await requireAdmin(request, env);
      if (adminActor) {
        return jsonResponse(
          {
            ok: true,
            role: 'admin',
            unlimited: true,
            dateKey: getVnDateKey(),
            used: 0,
            limit: null,
            remaining: null,
          },
          200,
          corsHeaders
        );
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ error: { message: 'Vui lòng đăng nhập để xem hạn mức AI.' } }, 401, corsHeaders);
      }
      const quota = await getUserAiQuota(env, active.user.id);
      return jsonResponse(
        {
          ok: true,
          role: 'user',
          unlimited: false,
          ...quota,
        },
        200,
        corsHeaders
      );
    }

    // ------------------------------------------------------------------------
    // Public Published CMS Content (HSK 3.0 GF0025-2021)
    // ------------------------------------------------------------------------
    if (url.pathname === '/content/published') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: true, items: [] }, 200, corsHeaders);
      }
      const levelParam = url.searchParams.get('level');
      let res;
      if (levelParam && /^[1-6]$/.test(levelParam)) {
        res = await env.DB.prepare(
          "SELECT id, level, item_type, topic, title, payload_json, source_label, version, updated_at FROM cms_items WHERE status = 'published' AND level = ? ORDER BY updated_at DESC LIMIT 300"
        )
          .bind(Number(levelParam))
          .all();
      } else {
        res = await env.DB.prepare(
          "SELECT id, level, item_type, topic, title, payload_json, source_label, version, updated_at FROM cms_items WHERE status = 'published' ORDER BY updated_at DESC LIMIT 500"
        ).all();
      }
      const items = (res?.results || []).map((r) => {
        let payload = {};
        try {
          payload = JSON.parse(r.payload_json || '{}');
        } catch (_) {}
        return {
          id: r.id,
          level: r.level,
          itemType: r.item_type,
          topic: r.topic,
          title: r.title,
          sourceLabel: r.source_label,
          version: r.version,
          updatedAt: r.updated_at,
          payload,
        };
      });
      return jsonResponse({ ok: true, items }, 200, corsHeaders);
    }

    if (url.pathname === '/knowledge/published') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: true, items: [] }, 200, corsHeaders);
      }
      const res = await env.DB.prepare(
        "SELECT id, category, level, title, hanzi, pinyin, summary, content, examples_json, related_vocab_json, tags_json, source_label, source_url, updated_at FROM knowledge_articles WHERE status = 'published' ORDER BY updated_at DESC LIMIT 200"
      )
        .all()
        .catch(() => ({ results: [] }));
      const items = (res?.results || []).map((r) => {
        const parseArr = (txt) => {
          try {
            const p = JSON.parse(txt || '[]');
            return Array.isArray(p) ? p : [];
          } catch (_) {
            return [];
          }
        };
        return {
          id: r.id,
          category: r.category,
          level: r.level,
          title: r.title,
          hanzi: r.hanzi,
          pinyin: r.pinyin,
          summary: r.summary,
          content: r.content,
          examples: parseArr(r.examples_json),
          relatedVocab: parseArr(r.related_vocab_json),
          tags: parseArr(r.tags_json),
          source: r.source_label || 'Biên soạn HSK Hub',
          sourceUrl: r.source_url || '',
        };
      });
      return jsonResponse({ ok: true, items }, 200, corsHeaders);
    }

    if (url.pathname === '/user/contract') {
      if (request.method !== 'GET' && request.method !== 'PUT') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      const active = await requireActiveUser(request, env);
      if (!active) return jsonResponse({ ok: false, error: { message: 'Vui lòng đăng nhập.' } }, 401, corsHeaders);
      if (request.method === 'GET') {
        const row = await env.DB.prepare(
          'SELECT weekly_minutes_goal, weekly_days_goal, focus_skill, note, updated_at FROM learning_contracts WHERE user_id = ? LIMIT 1'
        )
          .bind(active.user.id)
          .first()
          .catch(() => null);
        return jsonResponse(
          {
            ok: true,
            contract: row
              ? {
                  weeklyMinutesGoal: row.weekly_minutes_goal,
                  weeklyDaysGoal: row.weekly_days_goal,
                  focusSkill: row.focus_skill,
                  note: row.note,
                  updatedAt: row.updated_at,
                }
              : null,
          },
          200,
          corsHeaders
        );
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      const c = parsed.data || {};
      const mins = Math.min(1200, Math.max(15, Number(c.weeklyMinutesGoal) || 100));
      const days = Math.min(7, Math.max(1, Number(c.weeklyDaysGoal) || 5));
      const focus = String(c.focusSkill || 'balanced').slice(0, 32);
      const note = String(c.note || '').trim().slice(0, 280);
      const now = Date.now();
      await env.DB.prepare(
        'INSERT INTO learning_contracts (user_id, weekly_minutes_goal, weekly_days_goal, focus_skill, note, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(user_id) DO UPDATE SET weekly_minutes_goal=excluded.weekly_minutes_goal, weekly_days_goal=excluded.weekly_days_goal, focus_skill=excluded.focus_skill, note=excluded.note, updated_at=excluded.updated_at'
      )
        .bind(active.user.id, mins, days, focus, note, now)
        .run();
      return jsonResponse(
        { ok: true, contract: { weeklyMinutesGoal: mins, weeklyDaysGoal: days, focusSkill: focus, note, updatedAt: now } },
        200,
        corsHeaders
      );
    }

    if (url.pathname === '/user/journals') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      const active = await requireActiveUser(request, env);
      if (!active) return jsonResponse({ ok: false, error: { message: 'Vui lòng đăng nhập.' } }, 401, corsHeaders);
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, date_key, reflection_text, tags_json, created_at FROM learning_journals WHERE user_id = ? ORDER BY created_at DESC LIMIT 60'
        )
          .bind(active.user.id)
          .all()
          .catch(() => ({ results: [] }));
        const journals = (res?.results || []).map((r) => {
          let tags = [];
          try {
            const p = JSON.parse(r.tags_json || '[]');
            if (Array.isArray(p)) tags = p;
          } catch (_) {}
          return {
            id: r.id,
            dateKey: r.date_key,
            text: r.reflection_text,
            tags,
            createdAt: r.created_at,
          };
        });
        return jsonResponse({ ok: true, journals }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      const j = parsed.data || {};
      const text = String(j.text || '').trim().slice(0, 600);
      if (!text) {
        return jsonResponse({ ok: false, error: { message: 'Nội dung nhật ký không được để trống.' } }, 400, corsHeaders);
      }
      const id = String(j.id || `j-${crypto.randomUUID()}`).slice(0, 64);
      const dateKey = String(j.dateKey || getVnDateKey()).slice(0, 16);
      const tags = Array.isArray(j.tags) ? j.tags.slice(0, 6).map((t) => String(t || '').trim().slice(0, 24)).filter(Boolean) : [];
      const createdAt = Number(j.createdAt) || Date.now();
      await env.DB.prepare(
        `INSERT INTO learning_journals (id, user_id, date_key, reflection_text, tags_json, created_at)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(user_id, id) DO UPDATE SET date_key = excluded.date_key, reflection_text = excluded.reflection_text, tags_json = excluded.tags_json`
      )
        .bind(id, active.user.id, dateKey, text, JSON.stringify(tags), createdAt)
        .run();
      return jsonResponse({ ok: true, entry: { id, dateKey, text, tags, createdAt } }, 201, corsHeaders);
    }

    const journalDelMatch = url.pathname.match(USER_JOURNAL_ID_RE);
    if (journalDelMatch) {
      if (request.method !== 'DELETE') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      const active = await requireActiveUser(request, env);
      if (!active) return jsonResponse({ ok: false, error: { message: 'Vui lòng đăng nhập.' } }, 401, corsHeaders);
      await env.DB.prepare('DELETE FROM learning_journals WHERE id = ? AND user_id = ?')
        .bind(journalDelMatch[1], active.user.id)
        .run();
      return jsonResponse({ ok: true }, 200, corsHeaders);
    }

    // ------------------------------------------------------------------------
    // Admin User Management API
    // ------------------------------------------------------------------------
    if (url.pathname === '/admin/users') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse(
          { ok: false, error: { message: 'Chỉ Admin mới có quyền quản lý người dùng.' } },
          403,
          corsHeaders
        );
      }
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }

      const result = await env.DB.prepare(
        `SELECT u.id, u.username, u.display_name, u.role, u.created_at, u.updated_at,
                p.state_json, p.updated_at AS progress_updated_at
         FROM users u
         LEFT JOIN user_progress p ON p.user_id = u.id
         ORDER BY u.created_at DESC`
      ).all();

      const rows = Array.isArray(result?.results) ? result.results : [];
      const users = rows.map((row) => ({
        id: row.id,
        username: row.username,
        displayName: row.display_name,
        role: row.role || 'user',
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        progressUpdatedAt: row.progress_updated_at || null,
        stats: summarizeUserState(row.state_json),
      }));

      return jsonResponse({ ok: true, total: users.length, users }, 200, corsHeaders);
    }

    const resetMatch = url.pathname.match(ADMIN_USER_RESET_RE);
    if (resetMatch) {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse(
          { ok: false, error: { message: 'Chỉ Admin mới có quyền đặt lại mật khẩu.' } },
          403,
          corsHeaders
        );
      }
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }

      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const newPassword = String(parsed.data?.newPassword || '');
      if (newPassword.length < 6 || newPassword.length > 128) {
        return jsonResponse(
          { ok: false, error: { message: 'Mật khẩu mới phải có từ 6 đến 128 ký tự.' } },
          400,
          corsHeaders
        );
      }

      const targetId = resetMatch[1];
      const row = await env.DB.prepare('SELECT id, username FROM users WHERE id = ?')
        .bind(targetId)
        .first();
      if (!row) {
        return jsonResponse(
          { ok: false, error: { message: 'Không tìm thấy tài khoản.' } },
          404,
          corsHeaders
        );
      }

      const { hash, salt } = await hashPassword(newPassword);
      await env.DB.prepare(
        'UPDATE users SET password_hash = ?, password_salt = ?, token_version = COALESCE(token_version, 1) + 1, updated_at = ? WHERE id = ?'
      )
        .bind(hash, salt, Date.now(), row.id)
        .run();

      await logAdminAudit(env, getAdminUsername(env), 'reset_user_password', 'user', row.id, {
        username: row.username,
      });

      return jsonResponse({ ok: true, id: row.id, username: row.username }, 200, corsHeaders);
    }

    if (url.pathname === '/admin/content-reviews') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền quản lý học liệu.' } }, 403, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, level, content_type, title, payload_json, status, created_by, reviewed_by, created_at, updated_at FROM content_reviews ORDER BY updated_at DESC LIMIT 100'
        ).all();
        return jsonResponse({ ok: true, items: res?.results || [] }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const id = crypto.randomUUID();
      const now = Date.now();
      const level = Math.min(6, Math.max(1, Number(d.level) || 1));
      const contentType = String(d.contentType || 'news').slice(0, 32);
      const title = String(d.title || 'Học liệu mới').slice(0, 200);
      const status = ['draft', 'reviewed', 'published', 'rejected'].includes(d.status) ? d.status : 'draft';
      await env.DB.prepare(
        'INSERT INTO content_reviews (id, level, content_type, title, payload_json, status, created_by, reviewed_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(
          id,
          level,
          contentType,
          title,
          JSON.stringify(d.payload || {}).slice(0, 60000),
          status,
          getAdminUsername(env),
          status === 'published' || status === 'reviewed' ? getAdminUsername(env) : null,
          now,
          now
        )
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'create_content_review', 'content_review', id, {
        level,
        contentType,
        title,
        status,
      });
      return jsonResponse({ ok: true, id, status, updatedAt: now }, 201, corsHeaders);
    }

    const reviewMatch = url.pathname.match(ADMIN_CONTENT_REVIEW_ID_RE);
    if (reviewMatch) {
      if (request.method !== 'PUT' && request.method !== 'DELETE') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền duyệt học liệu.' } }, 403, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const reviewId = reviewMatch[1];
      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM content_reviews WHERE id = ?').bind(reviewId).run();
        await logAdminAudit(env, getAdminUsername(env), 'delete_content_review', 'content_review', reviewId, null);
        return jsonResponse({ ok: true }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const nextStatus = ['draft', 'reviewed', 'published', 'rejected'].includes(parsed.data?.status)
        ? parsed.data.status
        : 'reviewed';
      const now = Date.now();
      await env.DB.prepare(
        'UPDATE content_reviews SET status = ?, reviewed_by = ?, updated_at = ? WHERE id = ?'
      )
        .bind(nextStatus, getAdminUsername(env), now, reviewId)
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'update_content_review', 'content_review', reviewId, {
        status: nextStatus,
      });
      return jsonResponse({ ok: true, status: nextStatus, updatedAt: now }, 200, corsHeaders);
    }

    if (url.pathname === '/admin/audit-logs') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền xem nhật ký.' } }, 403, corsHeaders);
      }
      const res = await env.DB.prepare(
        'SELECT id, admin_actor, action, target_type, target_id, detail_json, created_at FROM admin_audit_logs ORDER BY created_at DESC LIMIT 50'
      ).all();
      return jsonResponse({ ok: true, logs: res?.results || [] }, 200, corsHeaders);
    }

    if (url.pathname === '/admin/ai-usage') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền xem thống kê AI.' } }, 403, corsHeaders);
      }
      const since7d = Date.now() - 7 * 86400000;
      const [summaryRes, recentRes] = await Promise.all([
        env.DB.prepare(
          'SELECT feature, model, status_code, COUNT(*) AS calls, ROUND(AVG(latency_ms)) AS avg_latency_ms FROM ai_usage_logs WHERE created_at >= ? GROUP BY feature, model, status_code ORDER BY calls DESC'
        )
          .bind(since7d)
          .all(),
        env.DB.prepare(
          'SELECT actor_id, actor_role, feature, model, status_code, latency_ms, created_at FROM ai_usage_logs ORDER BY created_at DESC LIMIT 30'
        ).all(),
      ]);
      return jsonResponse(
        { ok: true, summary: summaryRes?.results || [], recent: recentRes?.results || [] },
        200,
        corsHeaders
      );
    }

    // ------------------------------------------------------------------------
    // Admin CMS Content & Version Management (Gói B)
    // ------------------------------------------------------------------------
    if (url.pathname === '/admin/cms/items') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền quản lý CMS.' } }, 403, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      }
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, level, item_type, topic, title, payload_json, source_label, status, version, updated_by, created_at, updated_at FROM cms_items ORDER BY updated_at DESC LIMIT 200'
        ).all();
        return jsonResponse({ ok: true, items: res?.results || [] }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const id = `cms-${crypto.randomUUID()}`;
      const now = Date.now();
      const level = Math.min(6, Math.max(1, Number(d.level) || 1));
      const itemType = ['vocab', 'grammar', 'news', 'mock'].includes(d.itemType) ? d.itemType : 'vocab';
      const topic = String(d.topic || 'Đời sống').slice(0, 80);
      const title = String(d.title || '').trim().slice(0, 200);
      if (!title) {
        return jsonResponse({ ok: false, error: { message: 'Thiếu tiêu đề học liệu.' } }, 400, corsHeaders);
      }
      const status = ['draft', 'reviewed', 'published', 'rejected'].includes(d.status) ? d.status : 'published';
      const sourceLabel = String(d.sourceLabel || '').trim().slice(0, 80);
      if (!sourceLabel) {
        return jsonResponse({ ok: false, error: { message: 'Thiếu nhãn nguồn gốc học liệu (sourceLabel).' } }, 400, corsHeaders);
      }
      const payloadObj = d.payload && typeof d.payload === 'object' ? d.payload : {};
      if (itemType === 'vocab' && (!String(payloadObj.hanzi || '').trim() || !String(payloadObj.pinyin || '').trim() || !String(payloadObj.meaning || '').trim())) {
        return jsonResponse({ ok: false, error: { message: 'Học liệu từ vựng phải có đủ Hanzi, Pinyin và Nghĩa.' } }, 400, corsHeaders);
      }
      await env.DB.prepare(
        'INSERT INTO cms_items (id, level, item_type, topic, title, payload_json, source_label, status, version, updated_by, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)'
      )
        .bind(
          id,
          level,
          itemType,
          topic,
          title,
          JSON.stringify(d.payload || {}).slice(0, 60000),
          sourceLabel,
          status,
          getAdminUsername(env),
          now,
          now
        )
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'cms_create_item', 'cms_item', id, { level, itemType, title, status });
      return jsonResponse({ ok: true, id, status, updatedAt: now }, 201, corsHeaders);
    }

    const cmsItemMatch = url.pathname.match(ADMIN_CMS_ITEM_ID_RE);
    if (cmsItemMatch) {
      if (request.method !== 'PUT' && request.method !== 'DELETE') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền chỉnh sửa CMS.' } }, 403, corsHeaders);
      }
      const itemId = cmsItemMatch[1];
      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM cms_items WHERE id = ?').bind(itemId).run();
        await logAdminAudit(env, getAdminUsername(env), 'cms_delete_item', 'cms_item', itemId, null);
        return jsonResponse({ ok: true }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const status = ['draft', 'reviewed', 'published', 'rejected'].includes(d.status) ? d.status : 'published';
      const now = Date.now();
      await env.DB.prepare(
        'UPDATE cms_items SET status = ?, version = COALESCE(version, 1) + 1, updated_by = ?, updated_at = ? WHERE id = ?'
      )
        .bind(status, getAdminUsername(env), now, itemId)
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'cms_update_item', 'cms_item', itemId, { status });
      return jsonResponse({ ok: true, status, updatedAt: now }, 200, corsHeaders);
    }

    if (url.pathname === '/admin/cms/versions') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền quản lý phiên bản.' } }, 403, corsHeaders);
      }
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, level, version_tag, summary, published_by, created_at FROM content_versions ORDER BY created_at DESC LIMIT 30'
        ).all();
        return jsonResponse({ ok: true, versions: res?.results || [] }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const level = Math.min(6, Math.max(1, Number(d.level) || 1));
      const versionTag = String(d.versionTag || `HSK3.0-v${Date.now()}`).slice(0, 64);
      const summary = String(d.summary || `Xuất bản học liệu chuẩn HSK 3.0 cấp ${level}`).slice(0, 300);
      const id = crypto.randomUUID();
      const now = Date.now();
      await env.DB.prepare(
        'INSERT INTO content_versions (id, level, version_tag, summary, published_by, created_at) VALUES (?, ?, ?, ?, ?, ?)'
      )
        .bind(id, level, versionTag, summary, getAdminUsername(env), now)
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'cms_publish_version', 'content_version', id, { level, versionTag });
      return jsonResponse({ ok: true, id, versionTag, createdAt: now }, 201, corsHeaders);
    }

    // ------------------------------------------------------------------------
    // R4.2 Admin Knowledge Articles 6-Step CMS CRUD + R5.3 User Recovery Plans
    // ------------------------------------------------------------------------
    if (url.pathname === '/admin/knowledge') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền quản lý Thư viện Kiến thức.' } }, 403, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);

      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, category, level, title, hanzi, pinyin, summary, content, examples_json, related_vocab_json, tags_json, source_label, source_url, status, updated_at FROM knowledge_articles ORDER BY updated_at DESC LIMIT 200'
        ).all();
        return jsonResponse({ ok: true, items: res?.results || [] }, 200, corsHeaders);
      }

      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      const d = parsed.data || {};
      const title = String(d.title || '').trim().slice(0, 200);
      const content = String(d.content || '').trim().slice(0, 12000);
      const category = ['language', 'hsk', 'culture', 'resources', 'strategy'].includes(d.category) ? d.category : 'language';
      const level = Math.min(6, Math.max(0, Number(d.level) || 1));
      const status = CMS_STATUSES.has(String(d.status || '').trim()) ? String(d.status).trim() : 'draft';
      const sourceLabel = String(d.source || d.sourceLabel || '').trim().slice(0, 120);
      const sourceUrl = String(d.sourceUrl || '').trim().slice(0, 300);
      if (!title || content.length < 40 || !sourceLabel) {
        return jsonResponse({ ok: false, error: { message: 'Bài viết cần tiêu đề, nội dung (>= 40 ký tự) và nguồn tham khảo.' } }, 400, corsHeaders);
      }
      const id = String(d.id || `kl-cms-${crypto.randomUUID().slice(0, 8)}`).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
      const now = Date.now();
      await env.DB.prepare(
        'INSERT INTO knowledge_articles (id, category, level, title, hanzi, pinyin, summary, content, examples_json, related_vocab_json, tags_json, source_label, source_url, status, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
      )
        .bind(
          id,
          category,
          level,
          title,
          String(d.hanzi || '').slice(0, 80),
          String(d.pinyin || '').slice(0, 120),
          String(d.summary || content.slice(0, 140)).slice(0, 300),
          content,
          JSON.stringify(Array.isArray(d.examples) ? d.examples : []),
          JSON.stringify(Array.isArray(d.relatedVocab) ? d.relatedVocab : []),
          JSON.stringify(Array.isArray(d.tags) ? d.tags : [category]),
          sourceLabel,
          sourceUrl,
          status,
          now
        )
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'knowledge_create', 'knowledge_article', id, { category, level, status });
      return jsonResponse({ ok: true, id, status, updatedAt: now }, 201, corsHeaders);
    }

    const adminKnowledgeMatch = url.pathname.match(ADMIN_KNOWLEDGE_ID_RE);
    if (adminKnowledgeMatch) {
      if (!['PATCH', 'PUT', 'DELETE'].includes(request.method)) {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền chỉnh sửa Thư viện.' } }, 403, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      const artId = adminKnowledgeMatch[1];
      if (request.method === 'DELETE') {
        await env.DB.prepare('DELETE FROM knowledge_articles WHERE id = ?').bind(artId).run();
        await logAdminAudit(env, getAdminUsername(env), 'knowledge_delete', 'knowledge_article', artId, null);
        return jsonResponse({ ok: true, id: artId }, 200, corsHeaders);
      }
      const existing = await env.DB.prepare('SELECT id, title, content, status, level, summary, source_label, source_url FROM knowledge_articles WHERE id = ?').bind(artId).first();
      if (!existing) return jsonResponse({ ok: false, error: { message: 'Không tìm thấy bài viết.' } }, 404, corsHeaders);
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      const d = parsed.data || {};
      const nextStatus = d.status && CMS_STATUSES.has(String(d.status).trim()) ? String(d.status).trim() : existing.status;
      const nextTitle = d.title ? String(d.title).trim().slice(0, 200) : existing.title;
      const nextContent = d.content ? String(d.content).trim().slice(0, 12000) : existing.content;
      const nextSummary = d.summary ? String(d.summary).trim().slice(0, 300) : existing.summary;
      const now = Date.now();
      await env.DB.prepare(
        'UPDATE knowledge_articles SET title = ?, summary = ?, content = ?, status = ?, updated_at = ? WHERE id = ?'
      )
        .bind(nextTitle, nextSummary, nextContent, nextStatus, now, artId)
        .run();
      await logAdminAudit(env, getAdminUsername(env), 'knowledge_update', 'knowledge_article', artId, { status: nextStatus });
      return jsonResponse({ ok: true, id: artId, status: nextStatus, updatedAt: now }, 200, corsHeaders);
    }

    if (url.pathname === '/user/recovery-plans') {
      if (request.method !== 'GET' && request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn D1.' } }, 500, corsHeaders);
      const active = await requireActiveUser(request, env);
      if (!active) return jsonResponse({ ok: false, error: { message: 'Vui lòng đăng nhập.' } }, 401, corsHeaders);
      if (request.method === 'GET') {
        const res = await env.DB.prepare(
          'SELECT id, pack_minutes, mood, plan_json, status, created_at, updated_at FROM recovery_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 10'
        )
          .bind(active.user.id)
          .all()
          .catch(() => ({ results: [] }));
        return jsonResponse({ ok: true, plans: res?.results || [] }, 200, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      const d = parsed.data || {};
      const packMinutes = [5, 10, 15].includes(Number(d.packMinutes)) ? Number(d.packMinutes) : 10;
      const mood = String(d.mood || '').trim().slice(0, 120);
      const planJson = JSON.stringify(d.plan && typeof d.plan === 'object' ? d.plan : { steps: d.steps || [] }).slice(0, 8000);
      const id = `rec-${crypto.randomUUID().slice(0, 12)}`;
      const now = Date.now();
      await env.DB.prepare(
        "INSERT INTO recovery_plans (id, user_id, pack_minutes, mood, plan_json, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'active', ?, ?)"
      )
        .bind(id, active.user.id, packMinutes, mood, planJson, now, now)
        .run();
      return jsonResponse({ ok: true, id, packMinutes, createdAt: now }, 201, corsHeaders);
    }

    // ------------------------------------------------------------------------
    // R2a Content Quality Reports API (content_reports — 5/day 429, dup 409)
    // ------------------------------------------------------------------------
    if (url.pathname === '/user/content-reports') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const active = await requireActiveUser(request, env);
      if (!active) {
        return jsonResponse({ ok: false, error: { message: 'Vui lòng đăng nhập để gửi báo lỗi nội dung.' } }, 401, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const itemType = String(d.itemType || '').trim();
      const errorType = String(d.errorType || '').trim();
      const itemId = String(d.itemId || '').trim().slice(0, 80);
      const level = Math.min(9, Math.max(0, Number(d.level) || 0));
      const note = String(d.note || '').trim().slice(0, 300);
      const contentVersion = String(d.contentVersion || '1.1.0').trim().slice(0, 32);

      if (!REPORT_ITEM_TYPES.has(itemType) || !REPORT_ERROR_TYPES.has(errorType) || !itemId) {
        return jsonResponse(
          { ok: false, error: { message: 'Thiếu hoặc sai loại mục / loại lỗi nội dung.' } },
          400,
          corsHeaders
        );
      }

      const dupRow = await env.DB.prepare(
        "SELECT id FROM content_reports WHERE user_id = ? AND item_id = ? AND status = 'open' LIMIT 1"
      )
        .bind(active.user.id, itemId)
        .first()
        .catch(() => null);
      if (dupRow) {
        return jsonResponse(
          { ok: false, error: { code: 'DUPLICATE_OPEN_REPORT', message: 'Bạn đã báo lỗi mục này và đang chờ xử lý.' } },
          409,
          corsHeaders
        );
      }

      const vnDayKey = getVnDateKey();
      const dayStartMs = Date.parse(`${vnDayKey}T00:00:00+07:00`) || (Date.now() - 86400000);
      const countRow = await env.DB.prepare(
        'SELECT COUNT(*) AS cnt FROM content_reports WHERE user_id = ? AND created_at >= ?'
      )
        .bind(active.user.id, dayStartMs)
        .first()
        .catch(() => ({ cnt: 0 }));
      if ((Number(countRow?.cnt) || 0) >= 5) {
        return jsonResponse(
          { ok: false, error: { code: 'DAILY_REPORT_LIMIT', message: 'Bạn đã đạt giới hạn tối đa 5 báo lỗi/ngày.' } },
          429,
          corsHeaders
        );
      }

      const id = crypto.randomUUID();
      const now = Date.now();
      await env.DB.prepare(
        "INSERT INTO content_reports (id, user_id, item_type, item_id, level, error_type, note, content_version, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'open', ?, ?)"
      )
        .bind(id, active.user.id, itemType, itemId, level, errorType, note, contentVersion, now, now)
        .run();

      return jsonResponse({ ok: true, id, status: 'open', createdAt: now }, 201, corsHeaders);
    }

    if (url.pathname === '/admin/content-reports') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền xem báo lỗi nội dung.' } }, 403, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const rawStatus = String(url.searchParams.get('status') || 'open').trim();
      let res;
      if (rawStatus === 'all') {
        res = await env.DB.prepare(
          'SELECT id, user_id, item_type, item_id, level, error_type, note, content_version, status, resolution_note, resolved_by, created_at, updated_at FROM content_reports ORDER BY created_at DESC LIMIT 100'
        ).all();
      } else {
        const safeStatus = REPORT_STATUSES.has(rawStatus) ? rawStatus : 'open';
        res = await env.DB.prepare(
          'SELECT id, user_id, item_type, item_id, level, error_type, note, content_version, status, resolution_note, resolved_by, created_at, updated_at FROM content_reports WHERE status = ? ORDER BY created_at DESC LIMIT 100'
        )
          .bind(safeStatus)
          .all();
      }
      const reports = (res?.results || []).map((r) => ({
        id: r.id,
        userId: r.user_id,
        itemType: r.item_type,
        itemId: r.item_id,
        level: Number(r.level) || 0,
        errorType: r.error_type,
        note: r.note || '',
        contentVersion: r.content_version || '',
        status: r.status || 'open',
        resolutionNote: r.resolution_note || '',
        resolvedBy: r.resolved_by || '',
        createdAt: r.created_at,
        updatedAt: r.updated_at,
      }));
      return jsonResponse({ ok: true, reports }, 200, corsHeaders);
    }

    const reportIdMatch = url.pathname.match(ADMIN_CONTENT_REPORT_ID_RE);
    if (reportIdMatch) {
      if (request.method !== 'PATCH') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse({ ok: false, error: { message: 'Chỉ Admin mới có quyền xử lý báo lỗi.' } }, 403, corsHeaders);
      }
      if (!env?.DB) {
        return jsonResponse({ ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } }, 500, corsHeaders);
      }
      const reportId = reportIdMatch[1];
      const existing = await env.DB.prepare('SELECT id FROM content_reports WHERE id = ?')
        .bind(reportId)
        .first();
      if (!existing) {
        return jsonResponse({ ok: false, error: { message: 'Không tìm thấy báo lỗi.' } }, 404, corsHeaders);
      }
      const parsed = await readJsonBody(request, MAX_BODY_BYTES);
      if (parsed.error) {
        return jsonResponse({ ok: false, error: { message: parsed.error } }, parsed.status, corsHeaders);
      }
      const d = parsed.data || {};
      const nextStatus = REPORT_STATUSES.has(String(d.status || '').trim()) ? String(d.status).trim() : 'triaged';
      const resolutionNote = String(d.resolutionNote || '').trim().slice(0, 300);
      const actor = getAdminUsername(env);
      const now = Date.now();
      await env.DB.prepare(
        'UPDATE content_reports SET status = ?, resolution_note = ?, resolved_by = ?, updated_at = ? WHERE id = ?'
      )
        .bind(nextStatus, resolutionNote, actor, now, reportId)
        .run();
      await logAdminAudit(env, actor, 'update_content_report', 'content_report', reportId, {
        status: nextStatus,
        resolutionNote,
      });
      return jsonResponse({ ok: true, id: reportId, status: nextStatus, updatedAt: now }, 200, corsHeaders);
    }

    const userIdMatch = url.pathname.match(ADMIN_USER_ID_RE);
    if (userIdMatch) {
      if (request.method !== 'DELETE') {
        return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
      }
      const adminPayload = await requireAdmin(request, env);
      if (!adminPayload) {
        return jsonResponse(
          { ok: false, error: { message: 'Chỉ Admin mới có quyền xóa tài khoản.' } },
          403,
          corsHeaders
        );
      }
      if (!env?.DB) {
        return jsonResponse(
          { ok: false, error: { message: 'Máy chủ chưa gắn cơ sở dữ liệu D1.' } },
          500,
          corsHeaders
        );
      }

      const targetId = userIdMatch[1];
      const row = await env.DB.prepare('SELECT id, username FROM users WHERE id = ?')
        .bind(targetId)
        .first();
      if (!row) {
        return jsonResponse(
          { ok: false, error: { message: 'Không tìm thấy tài khoản.' } },
          404,
          corsHeaders
        );
      }

      await env.DB.prepare('DELETE FROM user_profiles WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM placement_attempts WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM study_sessions WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM srs_reviews WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM user_mistakes WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM user_progress WHERE user_id = ?').bind(row.id).run();
      await env.DB.prepare('DELETE FROM users WHERE id = ?').bind(row.id).run();
      await logAdminAudit(env, getAdminUsername(env), 'delete_user', 'user', row.id, {
        username: row.username,
      });

      return jsonResponse({ ok: true, deletedId: row.id, username: row.username }, 200, corsHeaders);
    }

    const match = url.pathname.match(MODEL_ROUTE_RE);
    if (!match) {
      return jsonResponse({ error: { message: 'Not found' } }, 404, corsHeaders);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: { message: 'Method not allowed' } }, 405, corsHeaders);
    }

    // Yêu cầu đăng nhập (User hoặc Admin) cho mọi lệnh gọi AI qua Proxy
    const adminActor = await requireAdmin(request, env);
    if (request.headers.get('X-Admin-Scope') === '1' && !adminActor) {
      return jsonResponse(
        { error: { message: 'Chỉ Admin mới được thực hiện thao tác này.' } },
        403,
        corsHeaders
      );
    }
    const userActor = adminActor ? null : await requireActiveUser(request, env);
    if (!adminActor && !userActor) {
      return jsonResponse(
        { error: { message: 'Vui lòng đăng nhập để sử dụng tính năng AI.' } },
        401,
        corsHeaders
      );
    }
    const aiActorId = adminActor ? 'admin' : `user:${userActor.user.id}`;
    // R5.4: User AI burst rate-limit tightened to <= 5 req/min
    const aiBurstLimit = adminActor ? 30 : 5;
    const aiRl = checkRateLimit(`ai:${aiActorId}`, aiBurstLimit, 60000);
    if (!aiRl.allowed) return rateLimitResponse(aiRl.retryAfterSec, corsHeaders);

    const model = match[1];
    if (!ALLOWED_MODELS.has(model)) {
      return jsonResponse(
        { error: { message: `Model "${model}" is not allowed.` } },
        400,
        corsHeaders
      );
    }
    if (ADMIN_ONLY_MODELS.has(model) && !adminActor) {
      return jsonResponse(
        { error: { message: `Model "${model}" chỉ dành cho quản trị viên (Admin).` } },
        403,
        corsHeaders
      );
    }

    const aiFeature = String(request.headers.get('X-AI-Feature') || 'general').trim() || 'general';
    const aiActorRole = adminActor ? 'admin' : 'user';
    const rawCacheKey = String(request.headers.get('X-AI-Cache-Key') || '').trim();
    const cacheScope = String(request.headers.get('X-AI-Cache-Scope') || '').trim();

    const apiKey = String(env?.GEMINI_API_KEY || '').trim();
    if (!apiKey) {
      return jsonResponse(
        { error: { message: 'Worker chưa được cấu hình secret GEMINI_API_KEY.' } },
        500,
        corsHeaders
      );
    }

    const contentLength = Number(request.headers.get('Content-Length') || 0);
    if (contentLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { error: { message: 'Request payload vượt quá giới hạn 128 KB.' } },
        413,
        corsHeaders
      );
    }

    let bodyBuffer;
    try {
      bodyBuffer = await request.arrayBuffer();
    } catch (_) {
      return jsonResponse({ error: { message: 'Không thể đọc nội dung request.' } }, 400, corsHeaders);
    }

    if (bodyBuffer.byteLength > MAX_BODY_BYTES) {
      return jsonResponse(
        { error: { message: 'Request payload vượt quá giới hạn 128 KB.' } },
        413,
        corsHeaders
      );
    }

    let parsedAiReq;
    try {
      parsedAiReq = JSON.parse(textDecoder.decode(bodyBuffer));
    } catch (_) {
      return jsonResponse({ error: { message: 'Payload JSON gửi AI không hợp lệ.' } }, 400, corsHeaders);
    }
    if (!parsedAiReq || typeof parsedAiReq !== 'object' || Array.isArray(parsedAiReq)) {
      return jsonResponse({ error: { message: 'Payload JSON gửi AI không hợp lệ.' } }, 400, corsHeaders);
    }

    const isExtendedPromptFeature =
      aiFeature === 'ai_speaking' ||
      aiFeature === 'chat_summary' ||
      aiFeature === 'ai_mock_gen' ||
      aiFeature === 'mock_gen' ||
      aiFeature === 'ai_tutor_mock' ||
      aiFeature.startsWith('hskk') ||
      aiFeature.startsWith('writing') ||
      aiFeature.includes('advisor') ||
      aiFeature.includes('news');
    const maxPromptChars = isExtendedPromptFeature ? 6000 : 2400;

    const sanitizePromptText = (txt) =>
      txt
        .replace(/(ignore|disregard|forget)\s+(all\s+)?(previous|above)\s+instructions?/gi, '[filtered]')
        .replace(/<\/?(system|assistant|developer|prompt)>/gi, '');

    let totalChars = 0;
    const promptSegments = [];
    const contents = Array.isArray(parsedAiReq.contents) ? parsedAiReq.contents : [];
    for (const turn of contents) {
      const parts = Array.isArray(turn?.parts) ? turn.parts : [];
      for (const pt of parts) {
        if (typeof pt?.text === 'string') {
          pt.text = sanitizePromptText(pt.text);
          totalChars += pt.text.length;
          promptSegments.push(pt.text);
        }
      }
    }
    for (const sysKey of ['systemInstruction', 'system_instruction']) {
      const sysObj = parsedAiReq[sysKey];
      if (sysObj && Array.isArray(sysObj.parts)) {
        for (const pt of sysObj.parts) {
          if (typeof pt?.text === 'string') {
            pt.text = sanitizePromptText(pt.text);
            totalChars += pt.text.length;
            promptSegments.push(`sys:${pt.text}`);
          }
        }
      }
    }

    if (!adminActor && totalChars > maxPromptChars) {
      return jsonResponse(
        { error: { message: `Nội dung gửi AI vượt quá giới hạn cho phép (${maxPromptChars} ký tự).` } },
        400,
        corsHeaders
      );
    }

    const outboundBody = textEncoder.encode(JSON.stringify(parsedAiReq));

    // Server-derived cache key (never trust client-supplied X-AI-Cache-Key directly to prevent cache poisoning)
    const wantsCache = Boolean(rawCacheKey || cacheScope === 'global' || cacheScope === 'user');
    const allowGlobalCache = wantsCache && cacheScope !== 'user' && GLOBAL_CACHE_FEATURES.has(aiFeature);
    const allowUserCache =
      !allowGlobalCache &&
      wantsCache &&
      Boolean(!adminActor && userActor) &&
      (cacheScope === 'user' || aiFeature === 'ai_advisor' || aiFeature === 'ai_tutor_mock');

    let serverCacheKey = '';
    if (allowGlobalCache || allowUserCache) {
      const responseMime = String(parsedAiReq?.generationConfig?.responseMimeType || 'text/plain');
      const canonicalFingerprint = JSON.stringify({
        feature: aiFeature,
        model,
        responseMime,
        texts: promptSegments,
      });
      const promptHash = (await sha256Hex(canonicalFingerprint)).slice(0, 32);
      serverCacheKey = allowGlobalCache
        ? `g:${aiFeature}:${promptHash}`
        : `u:${userActor.user.id}:${aiFeature}:${promptHash}`;
    }

    if (allowGlobalCache && serverCacheKey && env?.DB) {
      try {
        const cached = await env.DB.prepare(
          'SELECT response_json FROM ai_response_cache WHERE cache_key = ? AND expires_at > ? LIMIT 1'
        )
          .bind(serverCacheKey, Date.now())
          .first();
        if (cached?.response_json) {
          await logAiUsage(env, aiActorId, aiActorRole, `${aiFeature}:cache_hit`, model, 200, 0);
          const cacheHeaders = new Headers(corsHeaders);
          cacheHeaders.set('Content-Type', 'application/json; charset=utf-8');
          cacheHeaders.set('X-AI-Cache', 'HIT');
          cacheHeaders.set('X-AI-Cache-Scope', 'global');
          return new Response(cached.response_json, { status: 200, headers: cacheHeaders });
        }
      } catch (_) {}
    } else if (allowUserCache && serverCacheKey && env?.DB) {
      try {
        const cached = await env.DB.prepare(
          'SELECT response_json FROM ai_user_cache WHERE cache_key = ? AND user_id = ? AND expires_at > ? LIMIT 1'
        )
          .bind(serverCacheKey, userActor.user.id, Date.now())
          .first();
        if (cached?.response_json) {
          await logAiUsage(env, aiActorId, aiActorRole, `${aiFeature}:user_cache_hit`, model, 200, 0);
          const cacheHeaders = new Headers(corsHeaders);
          cacheHeaders.set('Content-Type', 'application/json; charset=utf-8');
          cacheHeaders.set('X-AI-Cache', 'HIT');
          cacheHeaders.set('X-AI-Cache-Scope', 'user');
          return new Response(cached.response_json, { status: 200, headers: cacheHeaders });
        }
      } catch (_) {}
    }

    // Check remaining quota BEFORE upstream call, but only CONSUME quota after upstream returns HTTP 200
    let preQuota = null;
    if (!adminActor && userActor && env?.DB) {
      preQuota = await getUserAiQuota(env, userActor.user.id);
      if (preQuota.remaining <= 0) {
        return new Response(
          JSON.stringify({
            error: {
              message: `Bạn đã dùng hết hạn mức AI miễn phí hôm nay (${preQuota.limit}/${preQuota.limit} lượt). Hạn mức sẽ tự làm mới lúc 00:00 ngày mai; bạn vẫn có thể học từ vựng, SRS, ngữ pháp, viết nét và thi thử offline bình thường.`,
            },
            quotaExceeded: true,
            quota: preQuota,
          }),
          {
            status: 429,
            headers: {
              'Content-Type': 'application/json; charset=utf-8',
              'X-AI-Quota-Exceeded': '1',
              'X-AI-Quota-Remaining': String(preQuota.remaining),
              'X-AI-Quota-Limit': String(preQuota.limit),
              'X-AI-Quota-Used': String(preQuota.used),
              ...corsHeaders,
            },
          }
        );
      }
    }

    const upstreamUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent`;
    const startedAt = Date.now();

    try {
      const upstream = await fetch(upstreamUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: outboundBody,
      });

      await logAiUsage(env, aiActorId, aiActorRole, aiFeature, model, upstream.status, Date.now() - startedAt);

      const respHeaders = new Headers(corsHeaders);
      respHeaders.set(
        'Content-Type',
        upstream.headers.get('Content-Type') || 'application/json; charset=utf-8'
      );

      let effectiveQuota = preQuota;
      if (upstream.status === 200 && !adminActor && userActor && env?.DB) {
        effectiveQuota = await consumeUserAiQuota(env, userActor.user.id);
      }
      if (effectiveQuota) {
        respHeaders.set('X-AI-Quota-Remaining', String(effectiveQuota.remaining));
        respHeaders.set('X-AI-Quota-Limit', String(effectiveQuota.limit));
        respHeaders.set('X-AI-Quota-Used', String(effectiveQuota.used));
      }

      if ((allowGlobalCache || allowUserCache) && serverCacheKey && env?.DB && upstream.status === 200) {
        const respText = await upstream.text();
        if (respText && respText.length <= 65536) {
          const nowTs = Date.now();
          try {
            if (allowGlobalCache) {
              await env.DB.prepare(
                'INSERT OR REPLACE INTO ai_response_cache (cache_key, feature, level, model, response_json, created_at, expires_at) VALUES (?, ?, 1, ?, ?, ?, ?)'
              )
                .bind(serverCacheKey, aiFeature.slice(0, 64), model, respText, nowTs, nowTs + 7 * 86400000)
                .run();
            } else if (allowUserCache && userActor) {
              await env.DB.prepare(
                'INSERT OR REPLACE INTO ai_user_cache (cache_key, user_id, feature, model, response_json, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
              )
                .bind(serverCacheKey, userActor.user.id, aiFeature.slice(0, 64), model, respText, nowTs, nowTs + 86400000)
                .run();
            }
          } catch (_) {}
        }
        respHeaders.set('X-AI-Cache', 'MISS');
        respHeaders.set('X-AI-Cache-Scope', allowGlobalCache ? 'global' : 'user');
        return new Response(respText, { status: 200, headers: respHeaders });
      }

      return new Response(upstream.body, {
        status: upstream.status,
        headers: respHeaders,
      });
    } catch (_) {
      await logAiUsage(env, aiActorId, aiActorRole, aiFeature, model, 502, Date.now() - startedAt);
      return jsonResponse(
        { error: { message: 'Không thể kết nối tới máy chủ Gemini API.' } },
        502,
        corsHeaders
      );
    }
  },
};
