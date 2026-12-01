/* ==========================================================================
   HSK Learning & Practice Hub — Core SRS, State Normalization & Sync Merge
   Pure zero-build UMD module (Browser globalThis.HSKCore + Node CommonJS)
   ========================================================================== */

(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKCore = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (root) {
  'use strict';

  const DAY_MS = 86400000;

  function resolveLegacyIdMap(legacyIdMap) {
    if (legacyIdMap && typeof legacyIdMap === 'object') return legacyIdMap;
    if (root && root.HSK_LEGACY_VOCAB_ID_MAP && typeof root.HSK_LEGACY_VOCAB_ID_MAP === 'object') {
      return root.HSK_LEGACY_VOCAB_ID_MAP;
    }
    return {};
  }

  function getDefaultState() {
    return {
      activeLevel: 1,
      activeTopic: 'all',
      hidePinyin: false,
      hideMeaning: false,
      streak: { count: 0, lastStudyDate: null },
      srs: {},
      masteredGrammar: {},
      mockScores: {},
      mistakes: [],
      deletedMistakeIds: {},
      customContent: {},
      chatSessions: {},
      updatedAt: 0,
    };
  }

  function normalizeDeletedMistakes(rawMap) {
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return {};
    const entries = Object.entries(rawMap)
      .filter(([k, ts]) => k && Number(ts) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 200);
    return Object.fromEntries(entries.map(([k, ts]) => [k, Number(ts)]));
  }

  function migrateSrsRecords(rawSrs, legacyIdMap) {
    if (!rawSrs || typeof rawSrs !== 'object' || Array.isArray(rawSrs)) return {};
    const map = resolveLegacyIdMap(legacyIdMap);
    const out = {};
    Object.entries(rawSrs).forEach(([k, v]) => {
      if (!v || typeof v !== 'object') return;
      const targetKey = map[k] || k;
      const prev = out[targetKey];
      if (!prev || (Number(v.lastRated) || 0) >= (Number(prev.lastRated) || 0)) {
        out[targetKey] = v;
      }
    });
    return out;
  }

  function normalizeStateObject(parsed, legacyIdMap) {
    const base = getDefaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      ...base,
      ...parsed,
      activeLevel: [1, 2, 3, 4, 5, 6].includes(Number(parsed.activeLevel))
        ? Number(parsed.activeLevel)
        : 1,
      activeTopic: typeof parsed.activeTopic === 'string' ? parsed.activeTopic : 'all',
      hidePinyin: Boolean(parsed.hidePinyin),
      hideMeaning: Boolean(parsed.hideMeaning),
      streak:
        parsed.streak && typeof parsed.streak === 'object'
          ? {
              count: Number(parsed.streak.count) || 0,
              lastStudyDate: parsed.streak.lastStudyDate || null,
            }
          : base.streak,
      srs: migrateSrsRecords(parsed.srs, legacyIdMap),
      masteredGrammar:
        parsed.masteredGrammar && typeof parsed.masteredGrammar === 'object'
          ? parsed.masteredGrammar
          : {},
      mockScores:
        parsed.mockScores && typeof parsed.mockScores === 'object' ? parsed.mockScores : {},
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      deletedMistakeIds: normalizeDeletedMistakes(parsed.deletedMistakeIds),
      customContent:
        parsed.customContent && typeof parsed.customContent === 'object'
          ? parsed.customContent
          : {},
      chatSessions:
        parsed.chatSessions && typeof parsed.chatSessions === 'object'
          ? parsed.chatSessions
          : {},
      updatedAt: Number(parsed.updatedAt) || 0,
    };
  }

  function hasMeaningfulProgress(st) {
    if (!st || typeof st !== 'object') return false;
    if (st.srs && Object.keys(st.srs).length > 0) return true;
    if (st.masteredGrammar && Object.values(st.masteredGrammar).some(Boolean)) return true;
    if (st.mockScores && Object.values(st.mockScores).some((arr) => Array.isArray(arr) && arr.length > 0)) {
      return true;
    }
    if (Array.isArray(st.mistakes) && st.mistakes.length > 0) return true;
    if (st.streak && Number(st.streak.count) > 0) return true;
    if (st.customContent && typeof st.customContent === 'object') {
      const hasCustom = Object.values(st.customContent).some(
        (b) =>
          b &&
          typeof b === 'object' &&
          ((Array.isArray(b.vocab) && b.vocab.length) ||
            (Array.isArray(b.grammar) && b.grammar.length) ||
            (Array.isArray(b.confusables) && b.confusables.length) ||
            (Array.isArray(b.mockQuestions) && b.mockQuestions.length) ||
            (Array.isArray(b.news) && b.news.length))
      );
      if (hasCustom) return true;
    }
    return false;
  }

  function mergeCustomArrays(target, incoming) {
    if (!target || !incoming || typeof target !== 'object' || typeof incoming !== 'object') return;
    const mergeBy = (arrTarget, arrInc, keyFn) => {
      if (!Array.isArray(arrTarget) || !Array.isArray(arrInc)) return;
      const seen = new Set(arrTarget.map(keyFn));
      arrInc.forEach((item) => {
        if (!item || typeof item !== 'object') return;
        const k = keyFn(item);
        if (k && !seen.has(k)) {
          seen.add(k);
          arrTarget.push(item);
        }
      });
    };
    mergeBy(target.vocab, incoming.vocab, (v) => v.hanzi || v.id);
    mergeBy(target.grammar, incoming.grammar, (g) => g.title || g.id);
    mergeBy(target.confusables, incoming.confusables, (c) => c.pair || c.id);
    mergeBy(target.mockQuestions, incoming.mockQuestions, (q) => q.prompt || q.id);
    mergeBy(target.news, incoming.news, (n) => n.title || n.id);
  }

  function mergeLearningStates(localRaw, remoteRaw, legacyIdMap) {
    const local = normalizeStateObject(localRaw, legacyIdMap);
    const remote = normalizeStateObject(remoteRaw, legacyIdMap);
    const preferRemoteUi = remote.updatedAt > local.updatedAt;
    const out = getDefaultState();

    out.activeLevel = preferRemoteUi ? remote.activeLevel : local.activeLevel;
    out.activeTopic = preferRemoteUi ? remote.activeTopic : local.activeTopic;
    out.hidePinyin = preferRemoteUi ? remote.hidePinyin : local.hidePinyin;
    out.hideMeaning = preferRemoteUi ? remote.hideMeaning : local.hideMeaning;
    out.updatedAt = Math.max(local.updatedAt, remote.updatedAt);

    // Streak: giữ ngày mới hơn, cùng ngày lấy count cao hơn
    const lDate = local.streak?.lastStudyDate || '';
    const rDate = remote.streak?.lastStudyDate || '';
    const lCount = Number(local.streak?.count) || 0;
    const rCount = Number(remote.streak?.count) || 0;
    if (rDate > lDate) {
      out.streak = { count: rCount, lastStudyDate: rDate || null };
    } else if (lDate > rDate) {
      out.streak = { count: lCount, lastStudyDate: lDate || null };
    } else {
      out.streak = {
        count: Math.max(lCount, rCount),
        lastStudyDate: lDate || rDate || null,
      };
    }

    // SRS: hợp nhất và giữ bản có lastRated mới nhất
    [local.srs, remote.srs].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (!v || typeof v !== 'object') return;
        const cur = out.srs[k];
        if (!cur || (Number(v.lastRated) || 0) >= (Number(cur.lastRated) || 0)) {
          out.srs[k] = v;
        }
      });
    });

    // Ngữ pháp đã nắm
    [local.masteredGrammar, remote.masteredGrammar].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (v) out.masteredGrammar[k] = true;
      });
    });

    // Điểm thi thử theo cấp độ
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const combined = [
        ...(Array.isArray(local.mockScores[key]) ? local.mockScores[key] : []),
        ...(Array.isArray(remote.mockScores[key]) ? remote.mockScores[key] : []),
      ];
      if (!combined.length) return;
      const seen = new Set();
      const deduped = [];
      combined.forEach((s) => {
        if (!s || typeof s !== 'object') return;
        const sig = `${s.date || ''}|${s.skill || ''}|${s.score ?? ''}|${s.total ?? ''}`;
        if (!seen.has(sig)) {
          seen.add(sig);
          deduped.push(s);
        }
      });
      deduped.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
      out.mockScores[key] = deduped;
    });

    // Lịch sử xóa lỗi sai (tombstones)
    const delMap = { ...(local.deletedMistakeIds || {}) };
    Object.entries(remote.deletedMistakeIds || {}).forEach(([k, ts]) => {
      const n = Number(ts) || 0;
      if (n > (Number(delMap[k]) || 0)) delMap[k] = n;
    });
    out.deletedMistakeIds = normalizeDeletedMistakes(delMap);

    // Sổ lỗi sai (giữ bản mới hơn, tôn trọng tombstone xóa nếu xóa sau wrongAt)
    const mistakeMap = new Map();
    [...local.mistakes, ...remote.mistakes].forEach((m) => {
      if (!m || !m.id) return;
      const wrongTs = Date.parse(m.wrongAt || '') || 0;
      const delTs = Number(out.deletedMistakeIds[m.id]) || 0;
      if (delTs > wrongTs) return;
      const prev = mistakeMap.get(m.id);
      const prevTs = prev ? Date.parse(prev.wrongAt || '') || 0 : -1;
      if (!prev || wrongTs >= prevTs) {
        mistakeMap.set(m.id, m);
      }
    });
    out.mistakes = Array.from(mistakeMap.values()).sort(
      (a, b) => (Date.parse(b.wrongAt || '') || 0) - (Date.parse(a.wrongAt || '') || 0)
    );

    // Custom content (HSK 1-6)
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const lBucket = local.customContent[key] || local.customContent[lvl];
      const rBucket = remote.customContent[key] || remote.customContent[lvl];
      if (!lBucket && !rBucket) return;
      const target = {
        vocab: [...(Array.isArray(lBucket?.vocab) ? lBucket.vocab : [])],
        grammar: [...(Array.isArray(lBucket?.grammar) ? lBucket.grammar : [])],
        confusables: [...(Array.isArray(lBucket?.confusables) ? lBucket.confusables : [])],
        mockQuestions: [...(Array.isArray(lBucket?.mockQuestions) ? lBucket.mockQuestions : [])],
        news: [...(Array.isArray(lBucket?.news) ? lBucket.news : [])],
        updatedAt: lBucket?.updatedAt || null,
      };
      if (rBucket && typeof rBucket === 'object') {
        mergeCustomArrays(target, rBucket);
        if (rBucket.updatedAt && (!target.updatedAt || rBucket.updatedAt > target.updatedAt)) {
          target.updatedAt = rBucket.updatedAt;
        }
      }
      out.customContent[key] = target;
    });

    // Chat sessions (giữ phiên mới hơn hoặc nhiều tin nhắn hơn)
    [1, 2, 3, 4, 5, 6].forEach((lvl) => {
      const key = String(lvl);
      const lc = local.chatSessions[key] || local.chatSessions[lvl];
      const rc = remote.chatSessions[key] || remote.chatSessions[lvl];
      if (!lc && !rc) return;
      if (!lc) {
        out.chatSessions[key] = rc;
      } else if (!rc) {
        out.chatSessions[key] = lc;
      } else {
        const lTs = Number(lc.updatedAt) || 0;
        const rTs = Number(rc.updatedAt) || 0;
        if (rTs > lTs) {
          out.chatSessions[key] = rc;
        } else if (lTs > rTs) {
          out.chatSessions[key] = lc;
        } else {
          const lLen = Array.isArray(lc.messages) ? lc.messages.length : 0;
          const rLen = Array.isArray(rc.messages) ? rc.messages.length : 0;
          out.chatSessions[key] = rLen > lLen ? rc : lc;
        }
      }
    });

    return out;
  }

  function prepareCloudSyncPayload(srcState, legacyIdMap) {
    const clean = normalizeStateObject(JSON.parse(JSON.stringify(srcState || {})), legacyIdMap);
    const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
    const byteLen = (obj) => {
      const str = JSON.stringify(obj);
      return encoder ? encoder.encode(str).byteLength : str.length * 2;
    };

    const trimChats = (limit) => {
      if (!clean.chatSessions || typeof clean.chatSessions !== 'object') return;
      Object.keys(clean.chatSessions).forEach((k) => {
        const sess = clean.chatSessions[k];
        if (sess && Array.isArray(sess.messages) && sess.messages.length > limit) {
          sess.messages = sess.messages.slice(-limit);
        }
      });
    };

    trimChats(12);
    if (byteLen(clean) > 220000) trimChats(4);
    if (byteLen(clean) > 220000) clean.chatSessions = {};
    if (byteLen(clean) > 220000 && Array.isArray(clean.mistakes) && clean.mistakes.length > 150) {
      clean.mistakes = clean.mistakes.slice(0, 150);
    }
    return clean;
  }

  function computeSrsRating(prevRec, rating, nowMs = Date.now()) {
    const prevInterval = prevRec ? Number(prevRec.intervalDays) || 0 : 0;
    const prevLapses = prevRec ? Number(prevRec.lapses) || 0 : 0;

    let level = 'mastered';
    let intervalDays = 3;
    let lapses = prevLapses;

    if (rating === 'forgot') {
      level = 'forgot';
      intervalDays = 0.007; // ~10 minutes
      lapses = prevLapses + 1;
    } else if (rating === 'vague') {
      level = 'vague';
      intervalDays = prevInterval >= 1 ? Math.max(1, Math.round(prevInterval * 1.5)) : 1;
    } else {
      level = 'mastered';
      intervalDays = prevInterval >= 1 ? Math.max(3, Math.round(prevInterval * 2.5)) : 3;
    }

    return {
      level,
      intervalDays,
      nextReview: nowMs + intervalDays * DAY_MS,
      lapses,
      lastRated: nowMs,
    };
  }

  return {
    DAY_MS,
    getDefaultState,
    normalizeDeletedMistakes,
    migrateSrsRecords,
    normalizeStateObject,
    hasMeaningfulProgress,
    mergeCustomArrays,
    mergeLearningStates,
    prepareCloudSyncPayload,
    computeSrsRating,
  };
});
