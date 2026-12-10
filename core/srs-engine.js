/* ==========================================================================
   HSK Learning & Practice Hub — Core SRS, State Normalization & Analytics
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
  const MAX_SRS_INTERVAL_DAYS = 365;
  const DEFAULT_DAILY_NEW_CARDS = 15;
  const SRS_FACETS = ['meaning', 'reading', 'listening', 'usage'];
  const MISTAKE_CATEGORIES = ['vocab', 'grammar', 'listening', 'reading', 'writing', 'confusable'];

  function startOfLocalDay(ts = Date.now()) {
    const d = new Date(Number(ts) || Date.now());
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function resolveLegacyIdMap(legacyIdMap) {
    if (legacyIdMap && typeof legacyIdMap === 'object') return legacyIdMap;
    if (root && root.HSK_LEGACY_VOCAB_ID_MAP && typeof root.HSK_LEGACY_VOCAB_ID_MAP === 'object') {
      return root.HSK_LEGACY_VOCAB_ID_MAP;
    }
    return {};
  }

  function formatDateKey(nowMs = Date.now()) {
    const d = new Date(nowMs);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getDefaultProfile() {
    return {
      targetLevel: 3,
      dailyGoalMinutes: 20,
      dailyGoalCards: 20,
      dailyNewCardsLimit: DEFAULT_DAILY_NEW_CARDS,
      weeklyGoalDays: 5,
      learningFocus: 'balanced',
      ageGroup: 'beginner',
      fontScale: 'normal',
      simpleMode: false,
      onboardingCompleted: false,
      updatedAt: 0,
    };
  }

  function getDefaultState() {
    return {
      activeLevel: 1,
      activeTopic: 'all',
      hidePinyin: false,
      hideMeaning: false,
      streak: { count: 0, lastStudyDate: null },
      profile: getDefaultProfile(),
      placementHistory: [],
      writingHistory: {},
      readingHistory: {},
      completedLessons: {},
      studyLog: {},
      notifications: { readIds: {}, dismissedIds: {} },
      srs: {},
      masteredGrammar: {},
      mockScores: {},
      mistakes: [],
      deletedMistakeIds: {},
      customContent: {},
      chatSessions: {},
      libraryBookmarks: {},
      libraryRead: {},
      contract: {
        weeklyMinutesGoal: 100,
        weeklyDaysGoal: 5,
        focusSkill: 'balanced',
        note: '',
        updatedAt: 0,
      },
      journals: [],
      updatedAt: 0,
    };
  }

  function normalizeProfile(raw) {
    const base = getDefaultProfile();
    if (!raw || typeof raw !== 'object') return base;
    return {
      targetLevel: [1, 2, 3, 4, 5, 6].includes(Number(raw.targetLevel))
        ? Number(raw.targetLevel)
        : base.targetLevel,
      dailyGoalMinutes: Math.min(180, Math.max(5, Number(raw.dailyGoalMinutes) || base.dailyGoalMinutes)),
      dailyGoalCards: Math.min(200, Math.max(5, Number(raw.dailyGoalCards) || base.dailyGoalCards)),
      dailyNewCardsLimit: Math.min(
        50,
        Math.max(5, Number(raw.dailyNewCardsLimit) || base.dailyNewCardsLimit)
      ),
      weeklyGoalDays: Math.min(7, Math.max(1, Number(raw.weeklyGoalDays) || base.weeklyGoalDays)),
      learningFocus: ['balanced', 'vocab', 'listening', 'reading', 'writing', 'exam'].includes(
        raw.learningFocus
      )
        ? raw.learningFocus
        : base.learningFocus,
      ageGroup: ['beginner', 'student', 'exam', 'senior_work'].includes(raw.ageGroup)
        ? raw.ageGroup
        : base.ageGroup,
      fontScale: ['normal', 'large', 'xlarge', 'hanzi-large'].includes(raw.fontScale)
        ? raw.fontScale
        : base.fontScale,
      simpleMode: Boolean(raw.simpleMode),
      onboardingCompleted: Boolean(raw.onboardingCompleted),
      updatedAt: Number(raw.updatedAt) || 0,
    };
  }

  function normalizeStudyLog(rawLog) {
    if (!rawLog || typeof rawLog !== 'object' || Array.isArray(rawLog)) return {};
    const entries = Object.entries(rawLog)
      .filter(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && v && typeof v === 'object')
      .sort((a, b) => b[0].localeCompare(a[0]))
      .slice(0, 90);
    const out = {};
    entries.forEach(([k, v]) => {
      out[k] = {
        minutes: Math.max(0, Number(v.minutes) || 0),
        cards: Math.max(0, Number(v.cards) || 0),
        quizzes: Math.max(0, Number(v.quizzes) || 0),
        listening: Math.max(0, Number(v.listening) || 0),
        reading: Math.max(0, Number(v.reading) || 0),
        writing: Math.max(0, Number(v.writing) || 0),
        speaking: Math.max(0, Number(v.speaking) || 0),
      };
    });
    return out;
  }

  function normalizeDeletedMistakes(rawMap) {
    if (!rawMap || typeof rawMap !== 'object' || Array.isArray(rawMap)) return {};
    const entries = Object.entries(rawMap)
      .filter(([k, ts]) => k && Number(ts) > 0)
      .sort((a, b) => Number(b[1]) - Number(a[1]))
      .slice(0, 200);
    return Object.fromEntries(entries.map(([k, ts]) => [k, Number(ts)]));
  }

  const COMPACT_LEVELS = ['forgot', 'vague', 'mastered'];

  function unpackCompactSrsRecord(arr) {
    if (!Array.isArray(arr) || arr.length < 5) return null;
    const lvlIdx = Number(arr[0]);
    const level = COMPACT_LEVELS[lvlIdx] || (COMPACT_LEVELS.includes(arr[0]) ? arr[0] : 'mastered');
    const intervalDays = Number(arr[1]) || 0;
    const nextReview = Number(arr[2]) || 0;
    const lapses = Number(arr[3]) || 0;
    const lastRated = Number(arr[4]) || 0;
    const easeFactor = arr.length > 5 ? Number(arr[5]) || 2.5 : 2.5;
    const reviewsCount = arr.length > 6 ? Number(arr[6]) || 1 : 1;
    const facetIdx = arr.length > 7 ? Number(arr[7]) : 0;
    const lastFacet = SRS_FACETS[facetIdx] || (SRS_FACETS.includes(arr[7]) ? arr[7] : 'meaning');
    const stage = level === 'forgot' ? 'hard' : intervalDays >= 7 ? 'mastered' : level === 'vague' ? 'learning' : 'reviewing';
    return {
      level,
      intervalDays,
      nextReview,
      lapses,
      lastRated,
      easeFactor,
      reviewsCount,
      stage,
      lastFacet,
      facets: {
        [lastFacet]: { rating: level, lastRated, count: reviewsCount },
      },
    };
  }

  function packCompactSrsMap(srsMap) {
    const packed = {};
    Object.entries(srsMap || {}).forEach(([k, v]) => {
      if (!v || typeof v !== 'object') return;
      const lvlIdx = Math.max(0, COMPACT_LEVELS.indexOf(v.level));
      const facetIdx = Math.max(0, SRS_FACETS.indexOf(v.lastFacet || 'meaning'));
      packed[k] = [
        lvlIdx,
        Number(v.intervalDays) || 0,
        Math.round(Number(v.nextReview) || 0),
        Number(v.lapses) || 0,
        Math.round(Number(v.lastRated) || 0),
        Number(v.easeFactor) || 2.5,
        Number(v.reviewsCount) || 1,
        facetIdx,
      ];
    });
    return packed;
  }

  function migrateSrsRecords(rawSrs, legacyIdMap) {
    if (!rawSrs || typeof rawSrs !== 'object' || Array.isArray(rawSrs)) return {};
    const map = resolveLegacyIdMap(legacyIdMap);
    const out = {};
    Object.entries(rawSrs).forEach(([k, rawVal]) => {
      const v = Array.isArray(rawVal) ? unpackCompactSrsRecord(rawVal) : rawVal;
      if (!v || typeof v !== 'object') return;
      const targetKey = map[k] || k;
      const prev = out[targetKey];
      if (!prev || (Number(v.lastRated) || 0) >= (Number(prev.lastRated) || 0)) {
        out[targetKey] = v;
      }
    });
    return out;
  }

  function classifyMistake(m) {
    if (!m || typeof m !== 'object') return 'vocab';
    if (MISTAKE_CATEGORIES.includes(m.category)) return m.category;
    const skill = String(m.skill || '').toLowerCase();
    const subType = String(m.subType || '').toLowerCase();
    const prompt = String(m.prompt || '').toLowerCase();
    if (skill === 'listening' || subType.includes('listening')) return 'listening';
    if (skill === 'writing' || subType.includes('word_order') || subType.includes('essay')) return 'writing';
    if (/phân biệt|dễ nhầm|khác nhau/.test(prompt)) return 'confusable';
    if (skill === 'grammar' || /ngữ pháp|cấu trúc|điền/.test(prompt)) return 'grammar';
    if (skill === 'reading' || subType.includes('reading')) return 'reading';
    return 'vocab';
  }

  function normalizeStateObject(parsed, legacyIdMap) {
    const base = getDefaultState();
    if (!parsed || typeof parsed !== 'object') return base;
    const rawMistakes = Array.isArray(parsed.mistakes) ? parsed.mistakes : [];
    const normalizedMistakes = rawMistakes
      .filter((m) => m && typeof m === 'object')
      .map((m) => ({
        ...m,
        category: classifyMistake(m),
      }));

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
      profile: normalizeProfile(parsed.profile),
      placementHistory: Array.isArray(parsed.placementHistory)
        ? parsed.placementHistory.slice(0, 20)
        : [],
      writingHistory:
        parsed.writingHistory && typeof parsed.writingHistory === 'object' && !Array.isArray(parsed.writingHistory)
          ? parsed.writingHistory
          : {},
      readingHistory:
        parsed.readingHistory && typeof parsed.readingHistory === 'object' && !Array.isArray(parsed.readingHistory)
          ? parsed.readingHistory
          : {},
      completedLessons:
        parsed.completedLessons && typeof parsed.completedLessons === 'object' && !Array.isArray(parsed.completedLessons)
          ? parsed.completedLessons
          : {},
      studyLog: normalizeStudyLog(parsed.studyLog),
      notifications:
        parsed.notifications && typeof parsed.notifications === 'object'
          ? {
              readIds:
                parsed.notifications.readIds && typeof parsed.notifications.readIds === 'object'
                  ? parsed.notifications.readIds
                  : {},
              dismissedIds:
                parsed.notifications.dismissedIds && typeof parsed.notifications.dismissedIds === 'object'
                  ? parsed.notifications.dismissedIds
                  : {},
            }
          : base.notifications,
      srs: migrateSrsRecords(parsed.srs, legacyIdMap),
      masteredGrammar:
        parsed.masteredGrammar && typeof parsed.masteredGrammar === 'object'
          ? parsed.masteredGrammar
          : {},
      mockScores:
        parsed.mockScores && typeof parsed.mockScores === 'object' ? parsed.mockScores : {},
      mistakes: normalizedMistakes,
      deletedMistakeIds: normalizeDeletedMistakes(parsed.deletedMistakeIds),
      customContent:
        parsed.customContent && typeof parsed.customContent === 'object'
          ? parsed.customContent
          : {},
      chatSessions:
        parsed.chatSessions && typeof parsed.chatSessions === 'object'
          ? parsed.chatSessions
          : {},
      libraryBookmarks:
        parsed.libraryBookmarks && typeof parsed.libraryBookmarks === 'object' && !Array.isArray(parsed.libraryBookmarks)
          ? parsed.libraryBookmarks
          : {},
      libraryRead:
        parsed.libraryRead && typeof parsed.libraryRead === 'object' && !Array.isArray(parsed.libraryRead)
          ? parsed.libraryRead
          : {},
      contract:
        parsed.contract && typeof parsed.contract === 'object'
          ? {
              weeklyMinutesGoal: Math.min(1200, Math.max(15, Number(parsed.contract.weeklyMinutesGoal) || 100)),
              weeklyDaysGoal: Math.min(7, Math.max(1, Number(parsed.contract.weeklyDaysGoal) || 5)),
              focusSkill: String(parsed.contract.focusSkill || 'balanced').slice(0, 32),
              note: String(parsed.contract.note || '').slice(0, 280),
              updatedAt: Number(parsed.contract.updatedAt) || 0,
            }
          : base.contract,
      journals: Array.isArray(parsed.journals)
        ? parsed.journals
            .filter((j) => j && typeof j === 'object' && String(j.text || '').trim())
            .slice(0, 100)
        : [],
      srsFormat: 'full',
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
    if (st.completedLessons && Object.keys(st.completedLessons).length > 0) return true;
    if (Array.isArray(st.placementHistory) && st.placementHistory.length > 0) return true;
    if (st.profile && st.profile.onboardingCompleted) return true;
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

    // Profile
    const lProfTs = Number(local.profile?.updatedAt) || 0;
    const rProfTs = Number(remote.profile?.updatedAt) || 0;
    const chosenProfile = rProfTs > lProfTs ? remote.profile : preferRemoteUi && rProfTs === lProfTs ? remote.profile : local.profile;
    out.profile = {
      ...chosenProfile,
      onboardingCompleted: Boolean(local.profile?.onboardingCompleted || remote.profile?.onboardingCompleted),
      updatedAt: Math.max(lProfTs, rProfTs),
    };

    // Placement history
    const plMap = new Map();
    [...local.placementHistory, ...remote.placementHistory].forEach((p) => {
      if (!p || typeof p !== 'object') return;
      const sig = `${p.createdAt || ''}|${p.score ?? ''}|${p.recommendedLevel ?? ''}`;
      if (!plMap.has(sig)) plMap.set(sig, p);
    });
    out.placementHistory = Array.from(plMap.values())
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0))
      .slice(0, 20);

    // Writing & reading history: giữ bản có lastPracticed/completedAt mới hơn, cộng dồn count lớn nhất
    const mergeHist = (a, b, tsKey) => {
      const outH = {};
      [a || {}, b || {}].forEach((src) => {
        Object.entries(src).forEach(([k, v]) => {
          if (!v || typeof v !== 'object') return;
          const prev = outH[k];
          if (!prev) {
            outH[k] = { ...v };
          } else {
            const newer = (Number(v[tsKey]) || 0) >= (Number(prev[tsKey]) || 0) ? v : prev;
            outH[k] = {
              ...newer,
              count: Math.max(Number(prev.count) || 0, Number(v.count) || 0),
            };
          }
        });
      });
      return outH;
    };
    out.writingHistory = mergeHist(local.writingHistory, remote.writingHistory, 'lastPracticed');
    out.readingHistory = mergeHist(local.readingHistory, remote.readingHistory, 'completedAt');

    // Completed lessons (union keeping latest completedAt)
    [local.completedLessons, remote.completedLessons].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (!v) return;
        const prev = out.completedLessons[k];
        const vTs = typeof v === 'object' ? Number(v.completedAt) || 0 : 1;
        const pTs = prev && typeof prev === 'object' ? Number(prev.completedAt) || 0 : prev ? 1 : -1;
        if (!prev || vTs >= pTs) {
          out.completedLessons[k] = typeof v === 'object' ? v : { completedAt: vTs, score: 1, total: 1 };
        }
      });
    });

    // Study log (per day take max per metric to avoid double-counting or loss)
    const logKeys = new Set([
      ...Object.keys(local.studyLog || {}),
      ...Object.keys(remote.studyLog || {}),
    ]);
    const mergedLog = {};
    logKeys.forEach((day) => {
      const l = local.studyLog?.[day] || {};
      const r = remote.studyLog?.[day] || {};
      mergedLog[day] = {
        minutes: Math.max(Number(l.minutes) || 0, Number(r.minutes) || 0),
        cards: Math.max(Number(l.cards) || 0, Number(r.cards) || 0),
        quizzes: Math.max(Number(l.quizzes) || 0, Number(r.quizzes) || 0),
        listening: Math.max(Number(l.listening) || 0, Number(r.listening) || 0),
        reading: Math.max(Number(l.reading) || 0, Number(r.reading) || 0),
        writing: Math.max(Number(l.writing) || 0, Number(r.writing) || 0),
        speaking: Math.max(Number(l.speaking) || 0, Number(r.speaking) || 0),
      };
    });
    out.studyLog = normalizeStudyLog(mergedLog);

    // Notifications read/dismissed union
    out.notifications = {
      readIds: { ...(local.notifications?.readIds || {}), ...(remote.notifications?.readIds || {}) },
      dismissedIds: {
        ...(local.notifications?.dismissedIds || {}),
        ...(remote.notifications?.dismissedIds || {}),
      },
    };

    // Library bookmarks & read union
    out.libraryBookmarks = {
      ...(remote.libraryBookmarks || {}),
      ...(local.libraryBookmarks || {}),
    };
    out.libraryRead = {};
    [local.libraryRead, remote.libraryRead].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (!v) return;
        const ts = Number(v) || 1;
        out.libraryRead[k] = Math.max(Number(out.libraryRead[k]) || 0, ts);
      });
    });

    // Learning Contract (prefer newer updatedAt)
    const lContractTs = Number(local.contract?.updatedAt) || 0;
    const rContractTs = Number(remote.contract?.updatedAt) || 0;
    out.contract = lContractTs >= rContractTs ? { ...local.contract } : { ...remote.contract };

    // Learning Journals (union by id, newest first, max 60)
    const journalMap = new Map();
    [...(remote.journals || []), ...(local.journals || [])].forEach((j) => {
      if (!j || !j.text) return;
      const key = String(j.id || `${j.dateKey}-${j.text.slice(0, 20)}`);
      const prev = journalMap.get(key);
      if (!prev || (Number(j.createdAt) || 0) >= (Number(prev.createdAt) || 0)) {
        journalMap.set(key, { ...j, id: key });
      }
    });
    out.journals = Array.from(journalMap.values())
      .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0))
      .slice(0, 60);

    // Streak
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

    // SRS
    [local.srs, remote.srs].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (!v || typeof v !== 'object') return;
        const cur = out.srs[k];
        if (!cur || (Number(v.lastRated) || 0) >= (Number(cur.lastRated) || 0)) {
          out.srs[k] = v;
        }
      });
    });

    // Grammar
    [local.masteredGrammar, remote.masteredGrammar].forEach((src) => {
      Object.entries(src || {}).forEach(([k, v]) => {
        if (v) out.masteredGrammar[k] = true;
      });
    });

    // Mock scores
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

    // Mistake tombstones
    const delMap = { ...(local.deletedMistakeIds || {}) };
    Object.entries(remote.deletedMistakeIds || {}).forEach(([k, ts]) => {
      const n = Number(ts) || 0;
      if (n > (Number(delMap[k]) || 0)) delMap[k] = n;
    });
    out.deletedMistakeIds = normalizeDeletedMistakes(delMap);

    // Mistakes
    const mistakeMap = new Map();
    [...local.mistakes, ...remote.mistakes].forEach((m) => {
      if (!m || !m.id) return;
      const wrongTs = Date.parse(m.wrongAt || '') || 0;
      const delTs = Number(out.deletedMistakeIds[m.id]) || 0;
      if (delTs > wrongTs) return;
      const prev = mistakeMap.get(m.id);
      const prevTs = prev ? Date.parse(prev.wrongAt || '') || 0 : -1;
      if (!prev || wrongTs >= prevTs) {
        mistakeMap.set(m.id, { ...m, category: classifyMistake(m) });
      }
    });
    out.mistakes = Array.from(mistakeMap.values()).sort(
      (a, b) => (Date.parse(b.wrongAt || '') || 0) - (Date.parse(a.wrongAt || '') || 0)
    );

    // Custom content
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

    // Chat sessions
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
    delete clean.srsFormat;
    const TARGET_BYTES = 148000;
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
    if (byteLen(clean) > TARGET_BYTES) trimChats(4);
    if (byteLen(clean) > TARGET_BYTES) clean.chatSessions = {};
    if (byteLen(clean) > TARGET_BYTES && Array.isArray(clean.journals) && clean.journals.length > 20) {
      clean.journals = clean.journals.slice(0, 20).map((j) => ({
        ...j,
        text: String(j.text || '').slice(0, 140),
      }));
    }
    if (byteLen(clean) > TARGET_BYTES && Array.isArray(clean.mistakes) && clean.mistakes.length > 100) {
      clean.mistakes = clean.mistakes.slice(0, 100);
    }
    if (byteLen(clean) > TARGET_BYTES && clean.srs && Object.keys(clean.srs).length > 0) {
      clean.srs = packCompactSrsMap(clean.srs);
      clean.srsFormat = 'compact-v1';
    }
    if (byteLen(clean) > TARGET_BYTES && Array.isArray(clean.journals) && clean.journals.length > 5) {
      clean.journals = clean.journals.slice(0, 5);
    }
    if (byteLen(clean) > TARGET_BYTES && Array.isArray(clean.mistakes) && clean.mistakes.length > 50) {
      clean.mistakes = clean.mistakes.slice(0, 50);
    }
    if (byteLen(clean) > TARGET_BYTES && clean.customContent) {
      Object.keys(clean.customContent).forEach((k) => {
        const bucket = clean.customContent[k];
        if (bucket && Array.isArray(bucket.news)) bucket.news = bucket.news.slice(-5);
      });
    }
    return clean;
  }

  function buildCloudSyncDeltaPayload(srcState, sinceTs = 0, legacyIdMap) {
    const clean = normalizeStateObject(JSON.parse(JSON.stringify(srcState || {})), legacyIdMap);
    delete clean.srsFormat;
    const minTs = Math.max(0, Number(sinceTs) || 0);
    const deltaSrs = {};
    Object.entries(clean.srs || {}).forEach(([id, rec]) => {
      if (!rec || typeof rec !== 'object') return;
      const ratedTs = Number(rec.lastRated) || 0;
      if (minTs <= 0 || ratedTs >= minTs) {
        deltaSrs[id] = rec;
      }
    });

    const compactSrs = packCompactSrsMap(deltaSrs);
    return {
      schema: 'delta-v1',
      sinceTs: minTs,
      updatedAt: Number(clean.updatedAt) || Date.now(),
      srsFormat: 'compact-v1',
      srs: compactSrs,
      meta: {
        activeLevel: clean.activeLevel,
        activeTopic: clean.activeTopic,
        hidePinyin: clean.hidePinyin,
        hideMeaning: clean.hideMeaning,
        streak: clean.streak,
        profile: clean.profile,
        placementHistory: clean.placementHistory,
        masteredGrammar: clean.masteredGrammar,
        completedLessons: clean.completedLessons,
        studyLog: clean.studyLog,
        mockScores: clean.mockScores,
        mistakes: Array.isArray(clean.mistakes) ? clean.mistakes.slice(0, 100) : [],
        deletedMistakeIds: clean.deletedMistakeIds,
        writingHistory: clean.writingHistory,
        readingHistory: clean.readingHistory,
        libraryBookmarks: clean.libraryBookmarks,
        libraryRead: clean.libraryRead,
        contract: clean.contract,
        journals: Array.isArray(clean.journals) ? clean.journals.slice(0, 30) : [],
        customContent: clean.customContent,
        notifications: clean.notifications,
      },
    };
  }

  function chunkCloudSyncDeltaPayloads(srcState, sinceTs = 0, legacyIdMap, maxBytes = 180000) {
    const baseDelta = buildCloudSyncDeltaPayload(srcState, sinceTs, legacyIdMap);
    const cap = Math.max(32000, Number(maxBytes) || 180000);
    const encoder = typeof TextEncoder !== 'undefined' ? new TextEncoder() : null;
    const byteLen = (obj) => {
      const str = JSON.stringify(obj);
      return encoder ? encoder.encode(str).byteLength : str.length * 2;
    };

    if (byteLen(baseDelta) <= cap) {
      return [baseDelta];
    }

    // Strip heavy optional sub-fields in meta only if meta alone exceeds 60% of cap
    const safeMeta = { ...baseDelta.meta };
    if (byteLen({ meta: safeMeta }) > cap * 0.6 && Array.isArray(safeMeta.mistakes)) {
      safeMeta.mistakes = safeMeta.mistakes.slice(0, 40);
    }
    if (byteLen({ meta: safeMeta }) > cap * 0.6 && safeMeta.customContent) {
      Object.keys(safeMeta.customContent).forEach((k) => {
        if (safeMeta.customContent[k]?.news) {
          safeMeta.customContent[k] = {
            ...safeMeta.customContent[k],
            news: safeMeta.customContent[k].news.slice(-3),
          };
        }
      });
    }

    const entries = Object.entries(baseDelta.srs || {});
    if (!entries.length) {
      return [{ ...baseDelta, meta: safeMeta }];
    }

    const chunks = [];
    let currentMap = {};
    const flushChunk = (includeMeta) => {
      const payload = {
        schema: 'delta-v1',
        sinceTs: baseDelta.sinceTs,
        updatedAt: baseDelta.updatedAt,
        srsFormat: 'compact-v1',
        srs: currentMap,
        ...(includeMeta ? { meta: safeMeta } : {}),
      };
      chunks.push(payload);
      currentMap = {};
    };

    // Reserve meta headroom on the final chunk by leaving space inside cap
    const metaReserve = byteLen({ meta: safeMeta }) + 128;
    const srsOnlyCap = Math.max(16000, cap - 512);

    for (let i = 0; i < entries.length; i += 1) {
      const [id, rec] = entries[i];
      currentMap[id] = rec;
      const isBatchCheck = i % 50 === 0 || i === entries.length - 1;
      if (isBatchCheck && byteLen({ schema: 'delta-v1', srsFormat: 'compact-v1', srs: currentMap }) > srsOnlyCap) {
        delete currentMap[id];
        if (Object.keys(currentMap).length > 0) {
          flushChunk(false);
        }
        currentMap[id] = rec;
      }
    }

    const finalWithMeta = {
      schema: 'delta-v1',
      sinceTs: baseDelta.sinceTs,
      updatedAt: baseDelta.updatedAt,
      srsFormat: 'compact-v1',
      srs: currentMap,
      meta: safeMeta,
    };
    if (byteLen(finalWithMeta) <= cap || Object.keys(currentMap).length === 0) {
      chunks.push(finalWithMeta);
    } else if (metaReserve < cap) {
      flushChunk(false);
      chunks.push({
        schema: 'delta-v1',
        sinceTs: baseDelta.sinceTs,
        updatedAt: baseDelta.updatedAt,
        srsFormat: 'compact-v1',
        srs: {},
        meta: safeMeta,
      });
    } else {
      flushChunk(false);
      chunks.push({
        schema: 'delta-v1',
        sinceTs: baseDelta.sinceTs,
        updatedAt: baseDelta.updatedAt,
        srsFormat: 'compact-v1',
        srs: {},
        meta: {
          activeLevel: safeMeta.activeLevel,
          profile: safeMeta.profile,
          streak: safeMeta.streak,
          masteredGrammar: safeMeta.masteredGrammar,
          completedLessons: safeMeta.completedLessons,
          studyLog: safeMeta.studyLog,
        },
      });
    }

    return chunks;
  }

  function computeSrsRating(prevRec, rating, nowMs = Date.now(), facet = 'meaning') {
    const safeFacet = SRS_FACETS.includes(facet) ? facet : 'meaning';
    const prevInterval = prevRec ? Number(prevRec.intervalDays) || 0 : 0;
    const prevLapses = prevRec ? Number(prevRec.lapses) || 0 : 0;
    const prevEase = prevRec ? Math.max(1.3, Math.min(2.8, Number(prevRec.easeFactor) || 2.5)) : 2.5;
    const prevReviews = prevRec ? Number(prevRec.reviewsCount) || 0 : 0;
    const prevFacets =
      prevRec && prevRec.facets && typeof prevRec.facets === 'object' ? { ...prevRec.facets } : {};

    let level = 'mastered';
    let intervalDays = 3;
    let lapses = prevLapses;
    let easeFactor = prevEase;
    let stage = 'reviewing';
    let nextReview = nowMs;

    if (rating === 'forgot') {
      level = 'forgot';
      intervalDays = 0.007; // ~10 minutes intra-session relearning
      lapses = prevLapses + 1;
      easeFactor = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
      stage = 'hard';
      nextReview = nowMs + intervalDays * DAY_MS;
    } else if (rating === 'vague') {
      level = 'vague';
      easeFactor = Math.max(1.3, Number((prevEase - 0.15).toFixed(2)));
      intervalDays =
        prevInterval >= 2 ? Math.max(1, Math.min(prevInterval - 1, Math.round(prevInterval * 0.6))) : 1;
      stage = 'learning';
      nextReview = startOfLocalDay(nowMs) + intervalDays * DAY_MS;
    } else {
      level = 'mastered';
      intervalDays =
        prevInterval >= 1
          ? Math.min(MAX_SRS_INTERVAL_DAYS, Math.max(prevInterval + 1, Math.round(prevInterval * prevEase)))
          : 3;
      easeFactor = Math.min(2.8, Number((prevEase + 0.1).toFixed(2)));
      stage = intervalDays >= 7 ? 'mastered' : 'reviewing';
      nextReview = startOfLocalDay(nowMs) + intervalDays * DAY_MS;
    }

    prevFacets[safeFacet] = {
      rating,
      lastRated: nowMs,
      count: (Number(prevFacets[safeFacet]?.count) || 0) + 1,
    };

    return {
      level,
      intervalDays,
      nextReview,
      lapses,
      lastRated: nowMs,
      easeFactor,
      reviewsCount: prevReviews + 1,
      stage,
      lastFacet: safeFacet,
      facets: prevFacets,
    };
  }

  function buildSrsQueue(vocabList, srsMap = {}, opts = {}) {
    const list = Array.isArray(vocabList) ? vocabList : [];
    const map = srsMap && typeof srsMap === 'object' ? srsMap : {};
    const mode = String(opts.mode || 'due');
    const nowMs = Number(opts.nowMs) || Date.now();
    const dailyNewLimit = Math.max(1, Number(opts.dailyNewLimit) || DEFAULT_DAILY_NEW_CARDS);
    const relearnIds = Array.isArray(opts.sessionRelearnIds) ? opts.sessionRelearnIds : [];
    const relearnSet = new Set(relearnIds);
    const todayKey = formatDateKey(nowMs);

    let dueReviewCount = 0;
    let newAvailableCount = 0;
    let newStudiedToday = 0;
    const dueReviews = [];
    const unseenNew = [];
    const byId = new Map();

    list.forEach((v) => {
      if (!v || !v.id) return;
      byId.set(v.id, v);
      const rec = map[v.id];
      if (!rec) {
        newAvailableCount += 1;
        unseenNew.push(v);
        return;
      }
      if ((Number(rec.reviewsCount) || 1) === 1 && rec.lastRated && formatDateKey(rec.lastRated) === todayKey) {
        newStudiedToday += 1;
      }
      const isDue = rec.level === 'forgot' || (Number(rec.nextReview) || 0) <= nowMs;
      if (isDue || relearnSet.has(v.id)) {
        dueReviewCount += 1;
        if (!relearnSet.has(v.id)) {
          dueReviews.push(v);
        }
      }
    });

    dueReviews.sort((a, b) => (Number(map[a.id]?.nextReview) || 0) - (Number(map[b.id]?.nextReview) || 0));
    const sessionRelearnItems = relearnIds.map((id) => byId.get(id)).filter(Boolean);
    const newQuotaRemaining = Math.min(newAvailableCount, Math.max(0, dailyNewLimit - newStudiedToday));

    let items = [];
    if (mode === 'due') {
      items = [...dueReviews, ...sessionRelearnItems];
    } else if (mode === 'new') {
      const cappedNew = unseenNew.slice(0, newQuotaRemaining);
      const seenNewSet = new Set(cappedNew.map((v) => v.id));
      items = [...cappedNew, ...sessionRelearnItems.filter((v) => !seenNewSet.has(v.id))];
    } else if (mode === 'hard') {
      items = list.filter((v) => {
        const rec = map[v.id];
        return Boolean(
          rec &&
            (rec.level === 'forgot' ||
              rec.level === 'vague' ||
              (Number(rec.lapses) || 0) > 0 && (Number(rec.easeFactor) || 2.5) <= 1.9)
        );
      });
    } else if (mode === 'mastered') {
      items = list.filter((v) => {
        const rec = map[v.id];
        return Boolean(rec && rec.level === 'mastered');
      });
    } else if (mode === 'custom') {
      items = list.filter((v) => Boolean(v.isCustom));
    } else {
      items = [...list];
    }

    return {
      items,
      dueReviewCount,
      newAvailableCount,
      newStudiedToday,
      newQuotaRemaining,
      dailyNewLimit,
    };
  }

  function recordStudyLogEntry(studyLog, dateKey, delta = {}) {
    const key = /^\d{4}-\d{2}-\d{2}$/.test(String(dateKey || ''))
      ? String(dateKey)
      : formatDateKey(Date.now());
    const base = normalizeStudyLog(studyLog);
    const cur = base[key] || {
      minutes: 0,
      cards: 0,
      quizzes: 0,
      listening: 0,
      reading: 0,
      writing: 0,
      speaking: 0,
    };
    base[key] = {
      minutes: cur.minutes + Math.max(0, Number(delta.minutes) || 0),
      cards: cur.cards + Math.max(0, Number(delta.cards) || 0),
      quizzes: cur.quizzes + Math.max(0, Number(delta.quizzes) || 0),
      listening: cur.listening + Math.max(0, Number(delta.listening) || 0),
      reading: cur.reading + Math.max(0, Number(delta.reading) || 0),
      writing: cur.writing + Math.max(0, Number(delta.writing) || 0),
      speaking: cur.speaking + Math.max(0, Number(delta.speaking) || 0),
    };
    return normalizeStudyLog(base);
  }

  function computeDailyPlan(state, levelData, nowMs = Date.now()) {
    const st = normalizeStateObject(state);
    const profile = st.profile || getDefaultProfile();
    const todayKey = formatDateKey(nowMs);
    const todayLog = st.studyLog?.[todayKey] || { minutes: 0, cards: 0, quizzes: 0 };
    const vocabList = Array.isArray(levelData?.vocab) ? levelData.vocab : [];
    const srsMap = st.srs || {};

    let masteredCount = 0;
    vocabList.forEach((v) => {
      const rec = srsMap[v.id];
      if (rec && rec.level === 'mastered') masteredCount += 1;
    });
    const queueSummary = buildSrsQueue(vocabList, srsMap, {
      mode: 'due',
      nowMs,
      dailyNewLimit: profile.dailyNewCardsLimit || DEFAULT_DAILY_NEW_CARDS,
    });
    const dueReviewCount = queueSummary.dueReviewCount;
    const newAvailableCount = queueSummary.newAvailableCount;
    const newQuotaRemaining = queueSummary.newQuotaRemaining;
    const dueCount = dueReviewCount + newQuotaRemaining;

    // Weekly active days in the last 7 days
    let activeDays7d = 0;
    const daysSeries = [];
    for (let i = 6; i >= 0; i -= 1) {
      const dKey = formatDateKey(nowMs - i * DAY_MS);
      const entry = st.studyLog?.[dKey] || { minutes: 0, cards: 0, quizzes: 0 };
      const activity = (entry.cards || 0) + (entry.quizzes || 0) * 5 + (entry.listening || 0) + (entry.writing || 0) + (entry.reading || 0) + (entry.speaking || 0);
      if (activity > 0 || (entry.minutes || 0) > 0) activeDays7d += 1;
      daysSeries.push({ dateKey: dKey, minutes: entry.minutes || 0, cards: entry.cards || 0, activity });
    }

    const cardsGoal = profile.dailyGoalCards || 20;
    const minutesGoal = profile.dailyGoalMinutes || 20;
    const cardsPct = Math.min(100, Math.round(((todayLog.cards || 0) / cardsGoal) * 100));
    const minutesPct = Math.min(100, Math.round(((todayLog.minutes || 0) / minutesGoal) * 100));

    let primaryRecommendation = {
      actionTab: 'flashcards',
      title: `Ôn ${Math.min(cardsGoal, dueCount || cardsGoal)} thẻ SRS đến hạn`,
      reason: `${dueCount} từ ở HSK ${st.activeLevel} đang chờ ôn lại để giữ trí nhớ dài hạn.`,
      ctaLabel: 'Bắt đầu ôn ngay',
    };
    if (!profile.onboardingCompleted) {
      primaryRecommendation = {
        actionTab: 'placement',
        title: 'Đánh giá nhanh trình độ HSK 1–6',
        reason: 'Làm bài kiểm tra 12 câu để hệ thống xếp đúng cấp độ và mục tiêu học.',
        ctaLabel: 'Kiểm tra đầu vào',
      };
    } else if (st.mistakes.length >= 5) {
      primaryRecommendation = {
        actionTab: 'mocktest-mistakes',
        title: `Xử lý ${st.mistakes.length} câu trong Sổ tay lỗi sai`,
        reason: 'Ôn lại lỗi sai thực tế giúp tăng điểm thi thử nhanh nhất.',
        ctaLabel: 'Mở sổ lỗi sai',
      };
    } else if (dueCount === 0) {
      primaryRecommendation = {
        actionTab: 'learn',
        title: `Học tiếp Lộ trình HSK ${st.activeLevel}`,
        reason: 'Bạn đã hoàn thành thẻ SRS đến hạn! Hãy mở bài mới trong Lộ trình.',
        ctaLabel: 'Vào Lộ trình học',
      };
    }

    return {
      todayKey,
      todayCards: todayLog.cards || 0,
      todayMinutes: Number((todayLog.minutes || 0).toFixed(1)),
      cardsGoal,
      minutesGoal,
      cardsPct,
      minutesPct,
      dueCount,
      dueReviewCount,
      newAvailableCount,
      newQuotaRemaining,
      dailyNewLimit: queueSummary.dailyNewLimit,
      masteredCount,
      totalVocab: vocabList.length,
      weeklyGoalDays: profile.weeklyGoalDays || 5,
      activeDays7d,
      daysSeries,
      primaryRecommendation,
    };
  }

  function computeSkillAnalytics(state, allData, nowMs = Date.now()) {
    const st = normalizeStateObject(state);
    const activeLvl = st.activeLevel || 1;
    const dataMap = allData || (root && root.HSK_DEFAULT_DATA) || {};
    const curLevelData = dataMap[activeLvl] || { vocab: [], grammar: [] };

    const summaryMap = (root && root.HSK_LEVEL_SUMMARY) || {};
    const levelProgress = [1, 2, 3, 4, 5, 6].map((lvl) => {
      const bucket = dataMap[lvl];
      const hasLoadedBucket = Boolean(bucket && Array.isArray(bucket.vocab));
      const summary = summaryMap[lvl] || {};
      const vTotal = hasLoadedBucket ? bucket.vocab.length : Number(summary.actualVocabCount) || 0;
      const gTotal = hasLoadedBucket
        ? (Array.isArray(bucket.grammar) ? bucket.grammar.length : 0)
        : Number(summary.actualGrammarCount) || 0;
      const prefix = `hsk${lvl}-`;
      const vMastered = hasLoadedBucket
        ? bucket.vocab.filter((v) => st.srs?.[v.id]?.level === 'mastered').length
        : Object.entries(st.srs || {}).filter(([id, rec]) => id.startsWith(prefix) && rec?.level === 'mastered').length;
      const gMastered = hasLoadedBucket
        ? (Array.isArray(bucket.grammar) ? bucket.grammar.filter((g) => Boolean(st.masteredGrammar?.[g.id])).length : 0)
        : Object.entries(st.masteredGrammar || {}).filter(([id, val]) => Boolean(val) && id.startsWith(prefix)).length;
      const pct = vTotal + gTotal ? Math.round(((vMastered + gMastered) / (vTotal + gTotal)) * 100) : 0;
      return { level: lvl, vMastered, vTotal, gMastered, gTotal, pct, unloaded: !hasLoadedBucket };
    });

    const curSummary = levelProgress.find((x) => x.level === activeLvl) || { vMastered: 0, vTotal: 0, gMastered: 0, gTotal: 0 };
    const vocabPct = curSummary.vTotal ? (curSummary.vMastered / curSummary.vTotal) * 100 : 0;
    const grammarPct = curSummary.gTotal ? (curSummary.gMastered / curSummary.gTotal) * 100 : 0;

    // Aggregate 30d activity from studyLog
    let listenActs = 0;
    let readActs = 0;
    let writeActs = 0;
    let speakActs = 0;
    Object.values(st.studyLog || {}).forEach((entry) => {
      listenActs += Number(entry.listening) || 0;
      readActs += Number(entry.reading) || 0;
      writeActs += Number(entry.writing) || 0;
      speakActs += Number(entry.speaking) || 0;
    });

    // Factor in mock scores + chat messages
    const mockArr = Array.isArray(st.mockScores?.[String(activeLvl)]) ? st.mockScores[String(activeLvl)] : [];
    const avgMockPct = mockArr.length
      ? mockArr.reduce((acc, m) => acc + ((Number(m.score) || 0) / Math.max(1, Number(m.total) || 1)) * 100, 0) / mockArr.length
      : 0;
    const chatCount = Array.isArray(st.chatSessions?.[String(activeLvl)]?.messages)
      ? st.chatSessions[String(activeLvl)].messages.filter((m) => m.role === 'user').length
      : 0;

    const listening = Math.min(100, Math.round(vocabPct * 0.35 + Math.min(40, listenActs * 8) + avgMockPct * 0.25));
    const reading = Math.min(100, Math.round(vocabPct * 0.4 + grammarPct * 0.3 + Math.min(30, readActs * 10)));
    const writing = Math.min(100, Math.round(grammarPct * 0.45 + Math.min(35, writeActs * 9) + avgMockPct * 0.2));
    const speaking = Math.min(100, Math.round(Math.min(50, (speakActs + chatCount) * 8) + vocabPct * 0.3 + grammarPct * 0.2));

    const mistakeCounts = {
      vocab: 0,
      grammar: 0,
      listening: 0,
      reading: 0,
      writing: 0,
      confusable: 0,
    };
    (st.mistakes || []).forEach((m) => {
      const cat = classifyMistake(m);
      mistakeCounts[cat] = (mistakeCounts[cat] || 0) + 1;
    });
    const topMistakeCategory =
      Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1])[0]?.[1] > 0
        ? Object.entries(mistakeCounts).sort((a, b) => b[1] - a[1])[0][0]
        : 'none';

    const dailyPlan = computeDailyPlan(st, curLevelData, nowMs);

    // KPI chuyên sâu (§4.12)
    const srsRecs = Object.values(st.srs || {}).filter((r) => r && typeof r === 'object');
    const totalReviewed = srsRecs.reduce((a, r) => a + (Number(r.reviewsCount) || 1), 0);
    const totalLapses = srsRecs.reduce((a, r) => a + (Number(r.lapses) || 0), 0);
    const retentionRate = totalReviewed
      ? Math.max(0, Math.round(((totalReviewed - totalLapses) / totalReviewed) * 100))
      : null;
    const dueNow = srsRecs.filter((r) => (Number(r.nextReview) || 0) <= nowMs).length;
    const onTimeRate = srsRecs.length
      ? Math.round(((srsRecs.length - dueNow) / srsRecs.length) * 100)
      : null;
    const totalStudyMinutes = Math.round(
      Object.values(st.studyLog || {}).reduce((a, e) => a + (Number(e.minutes) || 0), 0)
    );
    const writtenCharsCount = Object.keys(st.writingHistory || {}).length;
    const repeatedMistakesCount = (st.mistakes || []).filter((m) => (Number(m.wrongCount) || 1) >= 2).length;

    return {
      activeLevel: activeLvl,
      streakCount: Number(st.streak?.count) || 0,
      masteredVocab: curSummary.vMastered,
      totalVocab: curSummary.vTotal,
      masteredGrammar: curSummary.gMastered,
      totalGrammar: curSummary.gTotal,
      dueCount: dailyPlan.dueCount,
      skills: { listening, reading, writing, speaking },
      levelProgress,
      mistakeCounts,
      topMistakeCategory,
      daysSeries: dailyPlan.daysSeries,
      activeDays7d: dailyPlan.activeDays7d,
      weeklyGoalDays: dailyPlan.weeklyGoalDays,
      retentionRate,
      onTimeRate,
      totalStudyMinutes,
      writtenCharsCount,
      repeatedMistakesCount,
    };
  }

  function buildNotifications(state, levelData, nowMs = Date.now()) {
    const st = normalizeStateObject(state);
    const readIds = st.notifications?.readIds || {};
    const dismissedIds = st.notifications?.dismissedIds || {};
    const plan = computeDailyPlan(st, levelData, nowMs);
    const items = [];

    if (!st.profile?.onboardingCompleted) {
      items.push({
        id: 'notif-placement',
        type: 'onboarding',
        title: 'Chưa xác định trình độ đầu vào',
        body: 'Làm nhanh bài Placement Test 12 câu để lộ trình HSK phù hợp nhất với bạn.',
        actionTab: 'placement',
      });
    }
    if (plan.dueCount > 0) {
      items.push({
        id: `notif-srs-${plan.todayKey}`,
        type: 'srs',
        title: `Có ${plan.dueCount} thẻ từ vựng đến hạn ôn`,
        body: 'Ôn tập ngay để tránh quên theo đường cong Ebbinghaus.',
        actionTab: 'flashcards',
      });
    }
    if (plan.todayCards === 0 && (Number(st.streak?.count) || 0) > 0) {
      items.push({
        id: `notif-streak-${plan.todayKey}`,
        type: 'streak',
        title: `Giữ chuỗi ${st.streak.count} ngày học liên tiếp`,
        body: 'Hoàn thành ít nhất 1 thẻ hoặc 1 câu hỏi hôm nay để duy trì streak!',
        actionTab: 'flashcards',
      });
    }
    if (Array.isArray(st.mistakes) && st.mistakes.length >= 3) {
      items.push({
        id: 'notif-mistakes',
        type: 'mistakes',
        title: `${st.mistakes.length} lỗi sai cần ôn tập`,
        body: 'Rà soát các câu trả lời sai trước đây theo từng nhóm kỹ năng.',
        actionTab: 'mocktest-mistakes',
      });
    }
    if (plan.activeDays7d < plan.weeklyGoalDays) {
      items.push({
        id: `notif-weekly-${plan.todayKey}`,
        type: 'goal',
        title: `Mục tiêu tuần: ${plan.activeDays7d}/${plan.weeklyGoalDays} ngày`,
        body: `Còn ${plan.weeklyGoalDays - plan.activeDays7d} ngày nữa là đạt mục tiêu học trong tuần.`,
        actionTab: 'learn',
      });
    }

    return items
      .filter((n) => !dismissedIds[n.id])
      .map((n) => ({ ...n, read: Boolean(readIds[n.id]) }));
  }

  function computeRecoveryPlan(rawState, levelData, nowMs = Date.now()) {
    const st = normalizeStateObject(rawState);
    const vocabList = Array.isArray(levelData?.vocab) ? levelData.vocab : [];
    const dueIds = vocabList
      .filter((v) => {
        const rec = st.srs[v.id];
        return rec && (rec.level === 'forgot' || (Number(rec.nextReview) || 0) <= nowMs);
      })
      .map((v) => v.id);

    const lastDateStr = st.streak?.lastStudyDate || null;
    const logDates = Object.keys(st.studyLog || {}).sort();
    const effectiveLast = lastDateStr || (logDates.length ? logDates[logDates.length - 1] : null);
    let gapDays = 0;
    if (effectiveLast) {
      const lastTs = Date.parse(`${effectiveLast}T00:00:00`);
      if (Number.isFinite(lastTs)) {
        gapDays = Math.max(0, Math.floor((nowMs - lastTs) / DAY_MS));
      }
    }

    const totalDue = dueIds.length;
    const needed = gapDays >= 3 || totalDue >= 25;
    const recommendedBatchSize = Math.min(12, Math.max(5, totalDue || 8));
    const batchVocabIds = dueIds.slice(0, recommendedBatchSize);

    let message = 'Bạn đang giữ nhịp học đều đặn — tiếp tục với lô ôn tập hôm nay.';
    if (gapDays >= 3 && totalDue > 0) {
      message = `Chào mừng bạn quay lại sau ${gapDays} ngày nghỉ! Không cần học bù hết ${totalDue} thẻ cùng lúc — hãy ôn nhẹ nhàng ${batchVocabIds.length} từ cốt lõi trước để lấy lại nhịp.`;
    } else if (gapDays >= 3) {
      message = `Chào mừng bạn quay lại sau ${gapDays} ngày! Hôm nay chỉ cần 10 phút ôn 1 bài ngắn hoặc 1 điểm ngữ pháp quen thuộc là đủ.`;
    } else if (totalDue >= 25) {
      message = `Bạn đang có ${totalDue} thẻ đến hạn. Hệ thống chia nhỏ thành lô ${batchVocabIds.length} thẻ nhẹ nhàng để bạn không bị quá tải.`;
    }

    return {
      needed,
      gapDays,
      totalDue,
      recommendedBatchSize,
      batchVocabIds,
      message,
    };
  }

  function computeWeaknessSummary(rawState) {
    const st = normalizeStateObject(rawState);
    const categories = {
      listening: { key: 'listening', label: 'Nghe hiểu', count: 0, targetTab: 'listening' },
      reading: { key: 'reading', label: 'Đọc hiểu', count: 0, targetTab: 'news' },
      writing: { key: 'writing', label: 'Viết & Chữ Hán', count: 0, targetTab: 'writinglab' },
      grammar: { key: 'grammar', label: 'Ngữ pháp', count: 0, targetTab: 'grammar' },
      word_order: { key: 'word_order', label: 'Trật tự câu', count: 0, targetTab: 'writinglab' },
      confusable: { key: 'confusable', label: 'Từ dễ nhầm', count: 0, targetTab: 'grammar' },
      vocab: { key: 'vocab', label: 'Từ vựng', count: 0, targetTab: 'flashcards' },
    };

    (st.mistakes || []).forEach((m) => {
      const cat = classifyMistake(m);
      const bucket = categories[cat] || categories.vocab;
      bucket.count += Math.max(1, Number(m.wrongCount) || 1);
    });

    const ranked = Object.values(categories)
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count);

    return {
      totalMistakes: (st.mistakes || []).length,
      ranked,
      topWeakness: ranked[0] || null,
    };
  }

  return {
    DAY_MS,
    MAX_SRS_INTERVAL_DAYS,
    DEFAULT_DAILY_NEW_CARDS,
    SRS_FACETS,
    MISTAKE_CATEGORIES,
    startOfLocalDay,
    formatDateKey,
    getDefaultProfile,
    getDefaultState,
    normalizeDeletedMistakes,
    migrateSrsRecords,
    classifyMistake,
    normalizeStateObject,
    hasMeaningfulProgress,
    mergeCustomArrays,
    mergeLearningStates,
    prepareCloudSyncPayload,
    buildCloudSyncDeltaPayload,
    chunkCloudSyncDeltaPayloads,
    computeSrsRating,
    buildSrsQueue,
    recordStudyLogEntry,
    computeDailyPlan,
    computeSkillAnalytics,
    buildNotifications,
    computeRecoveryPlan,
    computeWeaknessSummary,
  };
});
