/* ==========================================================================
   HSK Learning & Practice Hub — Platform UI Modules (P1.2 – P3.2)
   Dashboard Action Center, Onboarding & Placement Test, Learning Path,
   Listening Lab, Writing Lab, Learning Analytics, Notifications, Admin Console
   ========================================================================== */

(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.HSKPlatformUI = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function (root) {
  'use strict';

  let bridge = null;
  let initialized = false;
  let placementAnswers = {};
  let placementResult = null;
  let activeUnitId = null;
  let unitActiveTab = 'vocab';
  let unitVocabView = 'quiz';
  let unitVocabExpanded = false;
  let unitQuizAnswers = {};
  let unitQuizResult = null;
  let unitSkillState = null;
  let unitSpeechRec = null;
  let unitMediaRecorder = null;
  let unitMediaStream = null;
  let unitAudioChunks = [];
  const lastUnitProgressMap = new Map();
  let listeningIndex = 0;
  let listeningSpeed = 1.0;
  let listeningShowTranscript = false;
  let listeningMode = 'mcq';
  let listeningReorderSelection = [];
  let writingLabIndex = 0;
  let writingLabMode = 'sentence';
  let wlReorderSelection = [];
  let adminConsoleTab = 'reviews';
  let cachedD1Analytics = null;
  let pinyinSection = 'tones';
  let pinyinDrillAnswers = {};
  let pinyinSpeed = 1.0;
  let libraryCategory = 'all';
  let libraryLevelFilter = 'all';
  let libraryFilterMode = 'all';
  let librarySearch = '';
  let publishedKnowledgeItems = [];
  let listeningIsPlaying = false;

  const $ = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);

  function esc(str) {
    return bridge ? bridge.escapeHtml(str) : String(str ?? '');
  }

  function ico(name, size = 15, className = '') {
    return root.HSKIcons ? root.HSKIcons.svg(name, { size, className }) : '';
  }

  function gameFx(el, isCorrect, xpLabel = '+10 XP') {
    if (root.HSKIcons && typeof root.HSKIcons.triggerAnswerFeedback === 'function') {
      root.HSKIcons.triggerAnswerFeedback(el, isCorrect, xpLabel);
    }
  }

  async function apiFetch(path, options = {}) {
    if (!bridge) return null;
    const proxyUrl = bridge.getEffectiveProxyUrl();
    if (!proxyUrl) return null;
    const token = options.admin ? bridge.getAdminToken() : bridge.getAuthToken();
    if (!token) return null;

    const headers = {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    };
    const res = await fetch(`${proxyUrl}${path}`, {
      method: options.method || 'GET',
      headers,
      body: options.body ? JSON.stringify(options.body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  function bgPostUser(path, body) {
    if (!bridge || bridge.isAdmin() || !bridge.getAuthToken()) return;
    apiFetch(path, { method: 'POST', body }).catch(() => {});
  }

  function bgPutUser(path, body) {
    if (!bridge || bridge.isAdmin() || !bridge.getAuthToken()) return;
    apiFetch(path, { method: 'PUT', body }).catch(() => {});
  }

  // --------------------------------------------------------------------------
  // 1. Dashboard Action Center (P1.2)
  // --------------------------------------------------------------------------
  function renderDashboardActionPanel() {
    const container = $('dashboard-action-root');
    if (!container || !bridge || !root.HSKCore || !root.HSKCurriculum) return;

    const state = bridge.getState();
    const lvl = state.activeLevel || 1;
    const levelData = bridge.getLevelData(lvl);
    const plan = root.HSKCore.computeDailyPlan(state, levelData);
    const pathInfo = root.HSKCurriculum.buildLearningPath(lvl, levelData, state);
    const rec = plan.primaryRecommendation;

    const targetLevel = state.profile?.targetLevel || Math.min(6, lvl + 1);
    const focusMap = {
      balanced: 'Cân bằng 4 kỹ năng',
      vocab: 'Từ vựng & SRS',
      listening: 'Nghe hiểu',
      reading: 'Đọc hiểu',
      writing: 'Viết & Hán tự',
      exam: 'Luyện thi HSK',
    };
    const focusLabel = focusMap[state.profile?.learningFocus || 'balanced'] || 'Cân bằng 4 kỹ năng';

    container.innerHTML = `
      <div class="action-hero card">
        <div class="action-hero-copy">
          <div class="action-hero-badges">
            <span class="pill-badge band-badge">Cấp hiện tại: HSK ${lvl}</span>
            <span class="pill-badge">Mục tiêu: HSK ${targetLevel}</span>
            <span class="pill-badge">${esc(focusLabel)}</span>
          </div>
          <h2 class="action-hero-title">Hôm nay học gì? ${esc(rec.title)}</h2>
          <p class="muted-meta">${esc(rec.reason)}</p>
          <div class="action-hero-cta">
            <button type="button" class="btn btn-primary" data-dash-go="${esc(rec.actionTab)}">
              ${esc(rec.ctaLabel)}
            </button>
            ${
              rec.actionTab === 'placement'
                ? `<button type="button" class="btn btn-outline btn-sm" data-dash-go="learn">${ico('map', 14)} Xem lộ trình HSK ${lvl}</button>`
                : `<button type="button" class="btn btn-outline btn-sm" id="btn-dash-placement">${ico('target', 14)} Kiểm tra đầu vào</button>`
            }
          </div>
        </div>

        <div class="action-daily-rings">
          <div class="daily-goal-card">
            <div class="daily-goal-head">
              <span>Thẻ hôm nay</span>
              <strong>${plan.todayCards} / ${plan.cardsGoal}</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-red" style="--prog-scale: ${(Math.max(0, Math.min(100, plan.cardsPct)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, plan.cardsPct)) / 100).toFixed(3)});"></div>
            </div>
          </div>
          <div class="daily-goal-card">
            <div class="daily-goal-head">
              <span>Thời gian hôm nay</span>
              <strong>${Math.round(plan.todayMinutes)} / ${plan.minutesGoal} phút</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade" style="--prog-scale: ${(Math.max(0, Math.min(100, plan.minutesPct)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, plan.minutesPct)) / 100).toFixed(3)});"></div>
            </div>
          </div>
          <div class="daily-goal-card">
            <div class="daily-goal-head">
              <span>Mục tiêu tuần</span>
              <strong>${plan.activeDays7d} / ${plan.weeklyGoalDays} ngày</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade" style="--prog-scale: ${(Math.min(100, Math.round((plan.activeDays7d / Math.max(1, plan.weeklyGoalDays)) * 100)) / 100).toFixed(3)}; transform: scaleX(${(Math.min(100, Math.round((plan.activeDays7d / Math.max(1, plan.weeklyGoalDays)) * 100)) / 100).toFixed(3)});"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="action-quick-grid">
        <button type="button" class="quick-action-card card" data-dash-go="learn">
          <div class="qa-icon">${ico('map', 14)} </div>
          <div class="qa-body">
            <strong>Lộ trình HSK ${lvl}</strong>
            <span>${pathInfo.completedUnits}/${pathInfo.totalUnits} Unit (${pathInfo.progressPct}%)</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="flashcards">
          <div class="qa-icon">${ico('layers', 14)} </div>
          <div class="qa-body">
            <strong>Ôn tập SRS đa chiều</strong>
            <span>${plan.dueCount} thẻ đến hạn hôm nay</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="listening">
          <div class="qa-icon">${ico('headphones', 14)} </div>
          <div class="qa-body">
            <strong>Phòng luyện nghe</strong>
            <span>Nghe chọn nghĩa &amp; chép chính tả</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="writinglab">
          <div class="qa-icon">${ico('edit', 14)} </div>
          <div class="qa-body">
            <strong>Phòng luyện viết</strong>
            <span>Đặt câu, chấm AI &amp; viết nét</span>
          </div>
        </button>
      </div>
      ${(() => {
        const rec = typeof root.HSKCore.computeRecoveryPlan === 'function'
          ? root.HSKCore.computeRecoveryPlan(state, levelData)
          : null;
        if (!rec || !rec.needed) return '';
        return `
          <div class="card recovery-card">
            <div style="flex:1 1 280px;">
              <span class="pill-badge">${ico('compass', 14)} AI Bạn đồng hành (Companion)</span>
              <p style="margin:0.45rem 0 0;">${esc(rec.message)}</p>
              <div class="toolbar-group" style="margin-top:0.55rem;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-xs" data-companion-pack="5">${ico('zap', 14)} Gói 5 phút</button>
                <button type="button" class="btn btn-jade btn-xs" data-companion-pack="10">${ico('compass', 14)} Gói 10 phút</button>
                <button type="button" class="btn btn-outline btn-xs" data-companion-pack="15">${ico('book', 14)} Gói 15 phút</button>
                <button type="button" id="btn-start-recovery-batch" class="btn btn-primary btn-xs">
                  Ôn nhẹ ${rec.recommendedBatchSize} thẻ ngay
                </button>
              </div>
              <div id="companion-pack-slot" class="ai-tutor-slot hidden" aria-live="polite" style="margin-top:0.6rem;"></div>
            </div>
          </div>
        `;
      })()}
      ${(() => {
        const contract = state.contract || { weeklyMinutesGoal: 100, weeklyDaysGoal: 5, focusSkill: 'balanced', note: '' };
        const journals = Array.isArray(state.journals) ? state.journals : [];
        const journalHtml = journals.length
          ? journals
              .slice(0, 5)
              .map(
                (j) => `
              <div class="journal-item">
                <div>
                  <span class="pill-badge">${esc(j.dateKey || '')}</span>
                  ${(j.tags || []).map((t) => `<span class="admin-stat-chip">#${esc(t)}</span>`).join('')}
                  <p style="margin:0.35rem 0 0;">${esc(j.text)}</p>
                </div>
                <button type="button" class="btn-icon" data-del-journal="${esc(j.id)}" title="Xóa ghi chú" aria-label="Xóa ghi chú">✕</button>
              </div>
            `
              )
              .join('')
          : '<p class="muted-meta" style="margin:0.5rem 0 0;">Chưa có ghi chú nào. Hãy viết 1–2 câu về điều bạn vừa hiểu hôm nay.</p>';
        return `
          <div class="commitment-grid">
            <section class="card contract-card" aria-label="Cam kết học tập">
              <div class="unit-sec-head">
                <h3 class="section-heading">Cam kết học tập (Learning Contract)</h3>
                <span class="pill-badge">Không áp lực streak</span>
              </div>
              <div class="mock-config-grid">
                <div class="form-field">
                  <label for="contract-weekly-mins">Phút / tuần</label>
                  <input type="number" id="contract-weekly-mins" class="form-input" min="15" max="1200" value="${Number(contract.weeklyMinutesGoal) || 100}" />
                </div>
                <div class="form-field">
                  <label for="contract-weekly-days">Ngày / tuần</label>
                  <select id="contract-weekly-days" class="form-select">
                    ${[2, 3, 4, 5, 6, 7].map((d) => `<option value="${d}" ${Number(contract.weeklyDaysGoal) === d ? 'selected' : ''}>${d} ngày/tuần</option>`).join('')}
                  </select>
                </div>
                <div class="form-field">
                  <label for="contract-focus-skill">Trọng tâm tuần này</label>
                  <select id="contract-focus-skill" class="form-select">
                    <option value="balanced" ${contract.focusSkill === 'balanced' ? 'selected' : ''}>Cân bằng 4 kỹ năng</option>
                    <option value="pinyin" ${contract.focusSkill === 'pinyin' ? 'selected' : ''}>Pinyin &amp; Phát âm</option>
                    <option value="vocab" ${contract.focusSkill === 'vocab' ? 'selected' : ''}>Từ vựng &amp; SRS</option>
                    <option value="listening" ${contract.focusSkill === 'listening' ? 'selected' : ''}>Nghe hiểu</option>
                    <option value="speaking" ${contract.focusSkill === 'speaking' ? 'selected' : ''}>Giao tiếp</option>
                    <option value="reading" ${contract.focusSkill === 'reading' ? 'selected' : ''}>Đọc &amp; Ngữ pháp</option>
                  </select>
                </div>
              </div>
              <div class="form-field">
                <label for="contract-note">Lý do &amp; lời nhắn cho chính mình</label>
                <input type="text" id="contract-note" class="form-input" maxlength="280" placeholder="Ví dụ: Học đều 20 phút mỗi tối để đọc hiểu tài liệu công việc..." value="${esc(contract.note || '')}" />
              </div>
              <div>
                <button type="button" id="btn-save-contract" class="btn btn-primary btn-sm">${ico('save', 14)} Lưu cam kết tuần</button>
              </div>
            </section>

            <section class="card journal-card" aria-label="Nhật ký học tập">
              <div class="unit-sec-head">
                <h3 class="section-heading">Nhật ký học tập (Learning Journal)</h3>
                <span class="pill-badge">${journals.length} ghi chú</span>
              </div>
              <div class="form-field">
                <label for="journal-input" class="sr-only">Nội dung nhật ký</label>
                <textarea id="journal-input" class="essay-textarea" rows="2" maxlength="600" placeholder="Hôm nay bạn vừa hiểu rõ cấu trúc hoặc từ nào? Ghi nhanh tại đây..."></textarea>
              </div>
              <div class="toolbar-group" style="margin-bottom:0.65rem;">
                <input type="text" id="journal-tags" class="form-input" style="flex:1 1 160px;" placeholder="Thẻ gắn (vd: Ngữ pháp, Thanh 3)" />
                <button type="button" id="btn-add-journal" class="btn btn-jade btn-sm">${ico('edit', 14)} Lưu nhật ký</button>
              </div>
              <div class="journal-list">${journalHtml}</div>
            </section>
          </div>
        `;
      })()}
    `;
  }

  // --------------------------------------------------------------------------
  // 2. Onboarding & Placement Test (P1.3)
  // --------------------------------------------------------------------------
  function openPlacementModal() {
    const modal = $('modal-placement');
    if (!modal || !bridge || !root.HSKCurriculum) return;
    placementAnswers = {};
    placementResult = null;
    renderPlacementModalBody();
    modal.classList.remove('hidden');
  }

  function closePlacementModal() {
    $('modal-placement')?.classList.add('hidden');
    bridge?.stopSpeaking();
  }

  function renderPlacementModalBody() {
    const body = $('placement-modal-body');
    if (!body || !bridge || !root.HSKCurriculum) return;

    const state = bridge.getState();
    const prof = state.profile || root.HSKCore.getDefaultProfile();
    const questions = root.HSKCurriculum.getPlacementQuestions();

    const onboardingHtml = `
      <div class="placement-setup-box">
        <h4>1. Thiết lập mục tiêu học tập</h4>
        <div class="mock-config-grid">
          <div class="form-field">
            <label for="pl-target-level">Mục tiêu HSK</label>
            <select id="pl-target-level" class="form-select">
              ${[1, 2, 3, 4, 5, 6]
                .map(
                  (l) =>
                    `<option value="${l}" ${Number(prof.targetLevel) === l ? 'selected' : ''}>HSK ${l}</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="pl-daily-minutes">Phút học mỗi ngày</label>
            <select id="pl-daily-minutes" class="form-select">
              ${[10, 15, 20, 30, 45, 60]
                .map(
                  (m) =>
                    `<option value="${m}" ${Number(prof.dailyGoalMinutes) === m ? 'selected' : ''}>${m} phút/ngày</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="pl-weekly-days">Số ngày học mỗi tuần</label>
            <select id="pl-weekly-days" class="form-select">
              ${[3, 4, 5, 6, 7]
                .map(
                  (d) =>
                    `<option value="${d}" ${Number(prof.weeklyGoalDays) === d ? 'selected' : ''}>${d} ngày/tuần</option>`
                )
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label for="pl-focus">Trọng tâm</label>
            <select id="pl-focus" class="form-select">
              <option value="balanced" ${prof.learningFocus === 'balanced' ? 'selected' : ''}>Cân bằng 4 kỹ năng</option>
              <option value="vocab" ${prof.learningFocus === 'vocab' ? 'selected' : ''}>Từ vựng &amp; SRS</option>
              <option value="listening" ${prof.learningFocus === 'listening' ? 'selected' : ''}>Nghe &amp; Phản xạ</option>
              <option value="reading" ${prof.learningFocus === 'reading' ? 'selected' : ''}>Đọc hiểu</option>
              <option value="writing" ${prof.learningFocus === 'writing' ? 'selected' : ''}>Viết &amp; Hán tự</option>
              <option value="exam" ${prof.learningFocus === 'exam' ? 'selected' : ''}>Ôn thi HSK</option>
            </select>
          </div>
        </div>
        <div class="placement-save-row">
          <button type="button" class="btn btn-outline btn-sm" id="btn-save-onboarding-only">
            ${ico('save', 14)} Lưu mục tiêu (không cần làm test)
          </button>
        </div>
      </div>
    `;

    const historyArr = Array.isArray(state.placementHistory) ? state.placementHistory : [];
    const historyHtml = historyArr.length
      ? `<div class="placement-history-box">
          <h4>Lịch sử các lần đánh giá trước (${historyArr.length})</h4>
          <div class="placement-history-list">
            ${historyArr
              .slice(0, 5)
              .map(
                (h) => `<div class="placement-hist-row">
                  <span>HSK <strong>${Number(h.recommendedLevel) || 1}</strong> · ${Number(h.score) || 0}/${Number(h.total) || 12} câu đúng</span>
                  <span class="muted-meta">${h.createdAt ? new Date(h.createdAt).toLocaleString('vi-VN') : '—'}</span>
                </div>`
              )
              .join('')}
          </div>
        </div>`
      : '';
    const disclaimerHtml = `<p class="muted-meta hsk30-note">ℹ️ Kết quả đánh giá nội bộ theo khung <strong>HSK 3.0 (GF0025-2021)</strong>, không thay thế chứng chỉ HSK chính thức.</p>`;

    if (placementResult) {
      const skillNames = {
        listening: 'Nghe',
        vocab: 'Từ vựng',
        grammar: 'Ngữ pháp',
        reading: 'Đọc hiểu',
      };
      const targetLevelLabel = placementResult.recommendedLevel === 0 ? 'Cấp 0 (Pinyin & Thanh điệu)' : `HSK ${placementResult.recommendedLevel}`;
      body.innerHTML = `
        ${onboardingHtml}
        ${disclaimerHtml}
        <div class="placement-result-card">
          <div class="placement-score-badge">
            Tổng: ${placementResult.score} / ${placementResult.total} câu đúng
            (Phần 1 Nghe: ${placementResult.listeningScore ?? 0}/${placementResult.listeningTotal ?? 5} · Phần 2 Đọc/NP: ${placementResult.readingScore ?? 0}/${placementResult.readingTotal ?? 12})
          </div>
          <h3>Đề xuất trình độ phù hợp: <span class="stat-highlight">${targetLevelLabel}</span></h3>
          <p class="muted-meta">Kỹ năng cần ưu tiên củng cố nhất: <strong>${esc(skillNames[placementResult.weakestSkill] || placementResult.weakestSkill)}</strong>.</p>
          <div class="placement-level-bars">
            ${[0, 1, 2, 3, 4, 5, 6]
              .map((l) => {
                const lv = placementResult.perLevel[l];
                if (!lv || !lv.total) return '';
                const lbl = l === 0 ? 'Pinyin' : `HSK ${l}`;
                return `<span class="pill-badge ${lv.correct === lv.total ? 'srs-mastered' : ''}">${lbl}: ${lv.correct}/${lv.total}</span>`;
              })
              .join('')}
          </div>
          <div class="action-hero-cta">
            <button type="button" class="btn btn-primary" id="btn-apply-placement-level">
              ${ico('check-circle', 14)} Áp dụng ${targetLevelLabel} &amp; Vào lộ trình
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-retry-placement">
              ${ico('refresh', 14)} Làm lại bài test
            </button>
          </div>
        </div>
        ${historyHtml}
      `;
      return;
    }

    const qHtml = questions
      .map(
        (q, idx) => `
        <div class="placement-q-card">
          <div class="question-meta-row">
            <span class="pill-badge">Phần ${q.part || (q.skill === 'listening' ? 1 : 2)} · Câu ${idx + 1}/${questions.length} · ${q.level === 0 ? 'Pinyin' : `HSK ${q.level}`}</span>
            ${
              q.audioText
                ? `<button type="button" class="btn btn-outline btn-xs" data-pl-speak="${esc(q.audioText)}">${ico('volume', 14)} Nghe câu hỏi</button>`
                : ''
            }
          </div>
          <p class="question-prompt">${esc(q.prompt)}</p>
          <div class="options-list">
            ${q.options
              .map((opt, oIdx) => {
                const selected = placementAnswers[q.id] === oIdx;
                return `<button type="button" class="option-pill ${selected ? 'selected' : ''}" data-pl-q="${esc(q.id)}" data-pl-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
              })
              .join('')}
          </div>
        </div>
      `
      )
      .join('');

    body.innerHTML = `
      ${onboardingHtml}
      ${disclaimerHtml}
      <div class="placement-quiz-section">
        <h4>2. Bài kiểm tra đầu vào 2 phần (${questions.length} câu: Phần 1 Nghe/Pinyin + Phần 2 Đọc/Ngữ pháp HSK 1–6)</h4>
        <div class="placement-questions-list">${qHtml}</div>
        <div class="placement-submit-bar">
          <button type="button" class="btn btn-primary" id="btn-submit-placement">
            ${ico('compass', 14)} Chấm điểm &amp; Xếp trình độ
          </button>
        </div>
      </div>
      ${historyHtml}
    `;
  }

  function readOnboardingInputs() {
    const state = bridge.getState();
    const current = state.activeLevel || 1;
    const target = Number($('pl-target-level')?.value) || Math.min(6, current + 1);
    const dailyMinutes = Number($('pl-daily-minutes')?.value) || 20;
    const weeklyDays = Number($('pl-weekly-days')?.value) || 5;
    const focus = $('pl-focus')?.value || 'balanced';
    return {
      targetLevel: Math.min(6, Math.max(1, target)),
      dailyGoalMinutes: dailyMinutes,
      dailyGoalCards: Math.max(10, Math.round(dailyMinutes)),
      weeklyGoalDays: weeklyDays,
      learningFocus: focus,
      ageGroup: state.profile?.ageGroup || 'beginner',
      fontScale: state.profile?.fontScale || 'normal',
      simpleMode: Boolean(state.profile?.simpleMode),
      onboardingCompleted: true,
      updatedAt: Date.now(),
    };
  }

  // --------------------------------------------------------------------------
  // 3. Learning Path (P1.4) & Unit Lesson Modal
  // --------------------------------------------------------------------------
  function renderLearningPathPanel() {
    const rootEl = $('learning-path-root');
    if (!rootEl || !bridge || !root.HSKCurriculum) return;

    const state = bridge.getState();
    const lvl = state.activeLevel || 1;
    const levelData = bridge.getLevelData(lvl);
    const path = root.HSKCurriculum.buildLearningPath(lvl, levelData, state);

    const unitsHtml = path.units
      .map((u, uIdx) => {
        const totalVocab = Array.isArray(u.vocab) ? u.vocab.length : 0;
        const masteredCount = Math.min(totalVocab, Number(u.masteredVocabCount) || 0);
        const prevPct = lastUnitProgressMap.has(u.id) ? lastUnitProgressMap.get(u.id) : u.progressPct;
        const shouldShimmer = lastUnitProgressMap.has(u.id) && u.progressPct > prevPct;
        lastUnitProgressMap.set(u.id, u.progressPct);

        const statusLabel =
          u.status === 'completed'
            ? `${ico('check-circle', 14)} Hoàn thành`
            : u.status === 'active'
            ? `${ico('play', 14)} Đang học`
            : `${ico('lock', 14)} Chưa mở khóa`;
        const statusCls =
          u.status === 'completed'
            ? 'unit-completed'
            : u.status === 'active'
            ? 'unit-active'
            : 'unit-locked';

        const lessonsHtml = u.lessons
          .map((ls) => {
            const tabKey = ls.type === 'grammar' ? 'quiz' : ls.type === 'practice' ? 'listening' : ls.type;
            return `
            <button
              type="button"
              class="lesson-chip ${ls.done ? 'is-done' : ''}"
              data-open-unit="${esc(u.id)}"
              data-open-unit-tab="${esc(tabKey)}"
              title="Mở phần ${esc(ls.title)}"
            >
              ${ls.done ? ico('check', 13) : ico('compass', 13)} ${esc(ls.title)}
            </button>`;
          })
          .join('');

        return `
          <article class="unit-card card ${statusCls}" data-unit-id="${esc(u.id)}" style="--unit-index: ${uIdx};">
            <div class="unit-card-head">
              <div>
                <span class="pill-badge">Unit ${u.unitNumber}</span>
                <h3 class="unit-title">${esc(u.title)}</h3>
              </div>
              <span class="pill-badge ${u.status === 'completed' ? 'srs-mastered' : ''}">${statusLabel}</span>
            </div>
            <div class="unit-meta-row">
              <span>Từ vựng thuộc: <strong>${masteredCount}/${totalVocab}</strong></span>
              <span>Tiến độ Unit: <strong>${u.progressPct}%</strong></span>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade ${shouldShimmer ? 'is-shimmering' : ''}" style="--prog-scale: ${(Math.max(0, Math.min(100, u.progressPct)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, u.progressPct)) / 100).toFixed(3)});"></div>
            </div>
            <div class="unit-lessons-row">${lessonsHtml}</div>
            <div class="unit-card-actions">
              <button
                type="button"
                class="btn ${u.status === 'locked' ? 'btn-outline' : 'btn-primary'} btn-sm"
                data-open-unit="${esc(u.id)}"
              >
                ${
                  u.status === 'completed'
                    ? `${ico('refresh', 14)} Ôn lại Unit`
                    : u.status === 'locked'
                    ? `${ico('eye', 14)} Học trước Unit`
                    : `${ico('book-open', 14)} Vào học Unit`
                }
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    const pinyinDone = Boolean(state.completedLessons?.['pinyin-foundation']);
    const unitZeroHtml =
      lvl === 1
        ? `
      <div class="unit-zero-banner card">
        <div class="unit-zero-copy">
          <div>
            <span class="pill-badge">Cấp 0 · Khuyên học trước Unit 1</span>
            <span class="pill-badge ${pinyinDone ? 'srs-mastered' : ''}">${
              pinyinDone ? `${ico('check-circle', 14)} Đã hoàn thành Pinyin` : `${ico('type', 14)} Nền tảng bắt buộc`
            }</span>
          </div>
          <h3 class="unit-title">Unit 0: Pinyin, 21 Thanh mẫu, 36 Vận mẫu &amp; 4 Thanh điệu</h3>
          <p class="muted-meta">Làm chủ phát âm chuẩn, quy tắc biến điệu và bài nghe phân biệt âm trước khi học từ vựng.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-open-pinyin-lab="1">
          ${ico('type', 15)} Mở phòng luyện Pinyin
        </button>
      </div>
    `
        : '';

    rootEl.innerHTML = `
      <div class="path-header card">
        <div>
          <h2 class="section-heading">Lộ trình học HSK ${lvl} theo Unit</h2>
          <p class="muted-meta">
            Thực hành đủ Trắc nghiệm từ vựng 4 đáp án cùng 4 kỹ năng Listening, Reading, Writing, Speaking và Mini-Quiz để mở khóa tuần tự toàn bộ cấp độ HSK ${lvl}.
          </p>
        </div>
        <div class="path-summary-box">
          <strong>${path.completedUnits} / ${path.totalUnits} Unit · ${path.progressPct}%</strong>
          <div class="progress-track">
            <div class="progress-fill progress-red" style="--prog-scale: ${(Math.max(0, Math.min(100, path.progressPct)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, path.progressPct)) / 100).toFixed(3)});"></div>
          </div>
        </div>
      </div>
      ${unitZeroHtml}
      <div class="units-grid">${unitsHtml}</div>
    `;
  }

  function createInitialUnitSkillState() {
    return {
      vocabQuiz: { index: 0, answers: {}, finished: false },
      listening: { index: 0, answers: {}, showTranscript: {}, finished: false },
      reading: { index: 0, answers: {}, finished: false },
      writing: { index: 0, results: {}, reorderPicked: {}, typed: {}, hintShown: {}, showSentencePinyin: {}, finished: false },
      speaking: { index: 0, results: {}, transcript: {}, recordings: {}, listeningMic: false, finished: false },
      grammar: { inputs: {}, results: {}, aiLoading: {}, aiFeedback: {} },
    };
  }

  function stopUnitMediaRecorder() {
    if (unitMediaRecorder) {
      try {
        if (unitMediaRecorder.state && unitMediaRecorder.state !== 'inactive') {
          unitMediaRecorder.stop();
        }
      } catch (_) {}
      unitMediaRecorder = null;
    }
    if (unitMediaStream) {
      try {
        unitMediaStream.getTracks().forEach((tr) => tr.stop());
      } catch (_) {}
      unitMediaStream = null;
    }
  }

  function cleanupUnitRecordings() {
    const recs = unitSkillState?.speaking?.recordings;
    if (!recs) return;
    Object.values(recs).forEach((rec) => {
      if (rec?.url) {
        try {
          URL.revokeObjectURL(rec.url);
        } catch (_) {}
      }
    });
    unitSkillState.speaking.recordings = {};
  }

  function stopUnitSpeechRec() {
    if (unitSpeechRec) {
      try {
        unitSpeechRec.onresult = null;
        unitSpeechRec.onerror = null;
        unitSpeechRec.onend = null;
        unitSpeechRec.abort?.();
      } catch (_) {}
      unitSpeechRec = null;
    }
    stopUnitMediaRecorder();
    if (unitSkillState?.speaking) {
      unitSkillState.speaking.listeningMic = false;
    }
  }

  function getUnitContext() {
    if (!bridge || !root.HSKCurriculum) return null;
    const state = bridge.getState();
    const levelData = bridge.getLevelData(state.activeLevel);
    const path = root.HSKCurriculum.buildLearningPath(state.activeLevel, levelData, state);
    const unit = path.units.find((u) => u.id === activeUnitId) || path.units[0];
    if (!unit) return null;
    const pack = root.HSKCurriculum.buildUnitSkillPack(unit, levelData);
    return { state, levelData, path, unit, pack };
  }

  function completeUnitSkillLesson(unit, lessonSuffix, meta = {}) {
    if (!bridge || !unit) return;
    const state = bridge.getState();
    if (!state.completedLessons || typeof state.completedLessons !== 'object') {
      state.completedLessons = {};
    }
    const lessonId = `${unit.id}-${lessonSuffix}`;
    const alreadyDone = Boolean(state.completedLessons[lessonId]);
    state.completedLessons[lessonId] = {
      completedAt: Date.now(),
      score: meta.score ?? 1,
      total: meta.total ?? 1,
    };
    if (!alreadyDone) {
      bridge.recordStudyMetric({ minutes: 2, quizzes: lessonSuffix === 'vocab' ? 1 : 0 });
    }
    bridge.saveState();
    bridge.renderAll();
  }

  function openUnitModal(unitId, initialTab = null) {
    const modal = $('modal-unit-lesson');
    if (!modal || !bridge || !root.HSKCurriculum) return;
    stopUnitSpeechRec();
    cleanupUnitRecordings();
    activeUnitId = unitId;
    unitVocabExpanded = false;
    unitVocabView = 'quiz';
    unitQuizAnswers = {};
    unitQuizResult = null;
    unitSkillState = createInitialUnitSkillState();

    const validTabs = ['vocab', 'listening', 'reading', 'writing', 'speaking', 'quiz'];
    if (initialTab && validTabs.includes(initialTab)) {
      unitActiveTab = initialTab;
    } else {
      const ctx = getUnitContext();
      const firstUndone = ctx?.unit?.lessons?.find((ls) => !ls.done);
      if (firstUndone) {
        unitActiveTab =
          firstUndone.type === 'grammar'
            ? 'quiz'
            : firstUndone.type === 'practice'
              ? 'listening'
              : firstUndone.type;
      } else {
        unitActiveTab = 'vocab';
      }
    }

    renderUnitModalBody();
    modal.classList.remove('hidden');
  }

  function closeUnitModal() {
    stopUnitSpeechRec();
    cleanupUnitRecordings();
    $('modal-unit-lesson')?.classList.add('hidden');
    bridge?.stopSpeaking();
  }

  function renderUnitSkillDots(items, currentIndex, isDoneFn) {
    return `
      <div class="unit-quiz-dots" aria-label="Tiến độ câu hỏi">
        ${items
          .map((item, idx) => {
            const statusCls = isDoneFn(item, idx);
            const activeCls = idx === currentIndex ? 'is-current' : '';
            return `<span class="unit-quiz-dot ${statusCls} ${activeCls}" title="Câu ${idx + 1}"></span>`;
          })
          .join('')}
      </div>`;
  }

  function renderUnitMcqRunner({
    skillKey,
    questions,
    nextTab,
    nextLabel,
    emptyText,
    isListening = false,
    isReading = false,
  }) {
    if (!unitSkillState) unitSkillState = createInitialUnitSkillState();
    const st = unitSkillState[skillKey] || { index: 0, answers: {}, finished: false };
    if (!Array.isArray(questions) || !questions.length) {
      return `<p class="muted-meta">${esc(emptyText)}</p>`;
    }

    const total = questions.length;
    if (st.finished) {
      let score = 0;
      questions.forEach((q) => {
        if (st.answers[q.id] === q.answerIndex) score += 1;
      });
      const pct = Math.round((score / total) * 100);
      const passed = score / total >= 0.6;
      return `
        <div class="placement-result-card">
          <div class="placement-score-badge">Kết quả: ${score}/${total} (${pct}%)</div>
          <p>${
            passed
              ? `${ico('award', 15)} Tuyệt vời! Bạn đã hoàn thành phần này (${pct}% >= 60%).`
              : `${ico('target', 15)} Bạn đạt ${pct}%. Hãy đạt từ 60% trở lên để đánh dấu hoàn thành phần này nhé!`
          }</p>
          <div class="unit-result-actions">
            <button type="button" class="btn btn-outline btn-sm" data-unit-retry="${esc(skillKey)}">
              ${ico('refresh', 14)} Làm lại
            </button>
            ${
              nextTab
                ? `<button type="button" class="btn btn-primary btn-sm" data-unit-tab="${esc(nextTab)}">${esc(nextLabel)}</button>`
                : ''
            }
          </div>
        </div>
      `;
    }

    const idx = Math.max(0, Math.min(total - 1, Number(st.index) || 0));
    const q = questions[idx];
    const picked = typeof st.answers[q.id] === 'number' ? st.answers[q.id] : null;
    const isAnswered = picked !== null;
    const isCorrect = isAnswered && picked === q.answerIndex;
    const showTx = isListening && Boolean(st.showTranscript?.[q.id] || isAnswered);

    const dotsHtml = renderUnitSkillDots(questions, idx, (item) => {
      const a = st.answers[item.id];
      if (typeof a !== 'number') return '';
      return a === item.answerIndex ? 'is-pass' : 'is-fail';
    });

    const audioHtml = q.audioText
      ? `
        <div class="unit-audio-bar">
          <button type="button" class="btn ${isListening ? 'btn-primary' : 'btn-outline'} btn-xs" data-unit-speak="${esc(q.audioText)}">
            ${ico('volume', 14)} ${isListening ? 'Nghe đoạn hội thoại (1.0x)' : 'Nghe phát âm'}
          </button>
          ${
            isListening
              ? `<button type="button" class="btn btn-outline btn-xs" data-unit-speak-slow="${esc(q.audioText)}">${ico('headphones', 14)} Nghe chậm (0.75x)</button>
                 <button type="button" class="btn btn-ghost btn-xs" data-toggle-ul-transcript="${esc(q.id)}">${showTx ? ico('eye-off', 14) : ico('eye', 14)} ${showTx ? 'Ẩn gợi ý chữ Hán' : 'Xem gợi ý chữ Hán'}</button>`
              : ''
          }
        </div>`
      : '';

    const transcriptHtml =
      isListening && showTx
        ? `
          <div class="unit-listening-transcript">
            <strong class="hanzi" lang="zh-Hans">${esc(q.transcriptHanzi || q.audioText)}</strong>
            ${q.transcriptPinyin ? `<div class="muted-meta pinyin-toggleable">${esc(q.transcriptPinyin)}</div>` : ''}
          </div>`
        : '';

    const readingHtml =
      isReading && q.passageHanzi
        ? `
          <div class="unit-reading-passage">
            <div class="unit-reading-hanzi hanzi" lang="zh-Hans">${esc(q.passageHanzi)}</div>
            ${q.passagePinyin ? `<div class="muted-meta pinyin-toggleable">${esc(q.passagePinyin)}</div>` : ''}
          </div>`
        : '';

    const optionsHtml = q.options
      .map((opt, oIdx) => {
        let cls = 'unit-option-btn';
        if (isAnswered) {
          if (oIdx === q.answerIndex) cls += ' is-correct';
          else if (oIdx === picked) cls += ' is-wrong';
        }
        return `
          <button
            type="button"
            class="${cls}"
            data-unit-mcq="${esc(skillKey)}"
            data-q-id="${esc(q.id)}"
            data-opt-idx="${oIdx}"
            ${isAnswered ? 'disabled' : ''}
          >
            <span class="unit-opt-letter">${String.fromCharCode(65 + oIdx)}</span>
            <span class="unit-opt-text">${esc(opt)}</span>
          </button>`;
      })
      .join('');

    const feedbackHtml = isAnswered
      ? `
        <div class="unit-feedback-box ${isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="unit-feedback-title">
            ${isCorrect ? `${ico('check-circle', 15)} Chính xác!` : `${ico('x-circle', 15)} Chưa đúng — Đáp án đúng là ${String.fromCharCode(65 + q.answerIndex)}`}
          </div>
          <p class="muted-meta">${esc(q.explanation || '')}</p>
          <div class="unit-feedback-actions">
            <button type="button" class="btn btn-primary btn-sm" data-unit-next="${esc(skillKey)}">
              ${idx + 1 < total ? 'Câu tiếp theo →' : 'Xem kết quả'}
            </button>
          </div>
        </div>`
      : '';

    return `
      <div class="unit-quiz-card">
        <div class="question-meta-row">
          <span class="pill-badge">Câu ${idx + 1} / ${total}</span>
          ${dotsHtml}
        </div>
        ${audioHtml}
        ${transcriptHtml}
        ${readingHtml}
        <p class="question-prompt">${esc(q.prompt)}</p>
        <div class="unit-options-grid">${optionsHtml}</div>
        ${feedbackHtml}
      </div>
    `;
  }

  function renderUnitWritingBody(unit, pack) {
    if (!unitSkillState) unitSkillState = createInitialUnitSkillState();
    const tasks = pack.writing || [];
    const st = unitSkillState.writing;
    if (!tasks.length) {
      return '<p class="muted-meta">Chưa có bài luyện viết cho Unit này.</p>';
    }

    const total = tasks.length;
    if (st.finished) {
      const score = tasks.filter((t) => st.results[t.id]?.passed).length;
      const pct = Math.round((score / total) * 100);
      const passed = score / total >= 0.6;
      return `
        <div class="placement-result-card">
          <div class="placement-score-badge">Kết quả Writing: ${score}/${total} (${pct}%)</div>
          <p>${
            passed
              ? `${ico('award', 15)} Rất tốt! Bạn đã hoàn thành phần Writing của Unit.`
              : `${ico('target', 15)} Bạn đạt ${pct}%. Hãy làm đúng từ 60% trở lên để chốt kỹ năng Writing nhé.`
          }</p>
          <div class="unit-result-actions">
            <button type="button" class="btn btn-outline btn-sm" data-unit-retry="writing">
              ${ico('refresh', 14)} Làm lại
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-unit-tab="speaking">Tiếp tục sang Speaking →</button>
          </div>
        </div>
      `;
    }

    const idx = Math.max(0, Math.min(total - 1, Number(st.index) || 0));
    const task = tasks[idx];
    const res = st.results[task.id] || null;
    const dotsHtml = renderUnitSkillDots(tasks, idx, (item) => {
      const r = st.results[item.id];
      if (!r) return '';
      return r.passed ? 'is-pass' : 'is-fail';
    });

    if (task.subType === 'reorder') {
      const pickedIndices = Array.isArray(st.reorderPicked[task.id]) ? st.reorderPicked[task.id] : [];
      const wordItems =
        Array.isArray(task.wordItems) && task.wordItems.length
          ? task.wordItems
          : task.words.map((w) => ({ text: w, pinyin: '' }));
      const pickedWords = pickedIndices.map((wIdx) => wordItems[wIdx]?.text).filter(Boolean);
      const showPy = Boolean(st.showSentencePinyin?.[task.id]);

      const renderChipLabel = (item) =>
        `<span class="unit-chip-hz hanzi" lang="zh-Hans">${esc(item.text)}</span>${
          item.pinyin ? `<span class="unit-chip-py pinyin-toggleable">${esc(item.pinyin)}</span>` : ''
        }`;

      const slotsHtml = pickedIndices.length
        ? pickedIndices
            .map(
              (wIdx, pos) =>
                `<button type="button" class="unit-word-chip is-picked" data-uw-unpick="${esc(task.id)}" data-pos="${pos}" ${res ? 'disabled' : ''}>${renderChipLabel(wordItems[wIdx] || { text: '', pinyin: '' })}</button>`
            )
            .join('')
        : '<span class="muted-meta">Bấm vào các thẻ từ (kèm Pinyin) bên dưới để ghép câu theo đúng thứ tự...</span>';

      const bankHtml = wordItems
        .map((item, wIdx) => {
          const used = pickedIndices.includes(wIdx);
          return `<button type="button" class="unit-word-chip ${used ? 'is-used' : ''}" data-uw-pick="${esc(task.id)}" data-w-idx="${wIdx}" ${used || res ? 'disabled' : ''}>${renderChipLabel(item)}</button>`;
        })
        .join('');

      return `
        <div class="unit-quiz-card">
          <div class="question-meta-row">
            <span class="pill-badge">Writing ${idx + 1} / ${total} · Ghép câu kèm Pinyin</span>
            ${dotsHtml}
          </div>
          <p class="question-prompt">${esc(task.prompt)}</p>
          ${task.meaning ? `<p class="muted-meta">Nghĩa cần diễn đạt: <strong>${esc(task.meaning)}</strong></p>` : ''}
          ${
            task.targetPinyin
              ? `<div class="unit-audio-bar">
                  <button type="button" class="btn btn-ghost btn-xs" data-uw-toggle-py="${esc(task.id)}">
                    ${showPy ? ico('eye-off', 14) : ico('eye', 14)} ${showPy ? 'Ẩn Pinyin câu mẫu' : 'Xem Pinyin câu mẫu'}
                  </button>
                  <button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(task.targetHanzi)}">${ico('volume', 14)} Nghe mẫu</button>
                </div>
                ${showPy ? `<div class="unit-listening-transcript"><span class="pinyin-toggleable">${esc(task.targetPinyin)}</span></div>` : ''}`
              : ''
          }
          <div class="unit-writing-slots" aria-live="polite">${slotsHtml}</div>
          <div class="unit-word-bank">${bankHtml}</div>
          ${
            !res
              ? `<div class="unit-writing-actions">
                  <button type="button" class="btn btn-outline btn-xs" data-uw-clear="${esc(task.id)}">Xóa chọn</button>
                  <button type="button" class="btn btn-primary btn-sm" data-uw-check-reorder="${esc(task.id)}" ${pickedWords.length ? '' : 'disabled'}>Kiểm tra câu</button>
                </div>`
              : `<div class="unit-feedback-box ${res.passed ? 'is-correct' : 'is-wrong'}">
                  <div class="unit-feedback-title">
                    ${res.passed ? `${ico('check-circle', 15)} Chính xác!` : `${ico('x-circle', 15)} Thứ tự chuẩn: ${esc(task.targetHanzi)}`}
                  </div>
                  ${task.targetPinyin ? `<p class="muted-meta"><strong>Pinyin:</strong> ${esc(task.targetPinyin)}</p>` : ''}
                  <p class="muted-meta">${esc(task.explanation)}</p>
                  <div class="unit-feedback-actions">
                    <button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(task.targetHanzi)}">${ico('volume', 14)} Nghe câu</button>
                    <button type="button" class="btn btn-primary btn-sm" data-unit-next="writing">${idx + 1 < total ? 'Bài tiếp theo →' : 'Xem kết quả'}</button>
                  </div>
                </div>`
          }
        </div>
      `;
    }

    // subType === 'pinyin_type'
    const typedVal = st.typed[task.id] || '';
    const hintShown = Boolean(st.hintShown[task.id]);
    return `
      <div class="unit-quiz-card">
        <div class="question-meta-row">
          <span class="pill-badge">Writing ${idx + 1} / ${total} · Gõ Pinyin → Chữ Hán</span>
          ${dotsHtml}
        </div>
        <p class="question-prompt">${esc(task.prompt)}</p>
        <div class="unit-pinyin-prompt-box">
          <span class="muted-meta">Nghĩa tiếng Việt (${Number(task.syllableCount) || 1} chữ Hán):</span>
          <strong class="unit-vi-meaning">${esc(task.meaning)}</strong>
          <button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(task.targetHanzi)}">${ico('volume', 14)} Nghe âm</button>
        </div>
        ${
          !res
            ? `<div class="unit-pinyin-input-row">
                <input
                  type="text"
                  class="form-input"
                  data-uw-pinyin-input="${esc(task.id)}"
                  value="${esc(typedVal)}"
                  placeholder="Gõ pinyin (vd: ni hao, ni3 hao3) hoặc chữ Hán..."
                  autocomplete="off"
                  autocapitalize="off"
                  spellcheck="false"
                />
                <button type="button" class="btn btn-primary btn-sm" data-uw-check-pinyin="${esc(task.id)}">Kiểm tra</button>
              </div>
              <div class="unit-writing-actions">
                <button type="button" class="btn btn-ghost btn-xs" data-uw-hint="${esc(task.id)}">${ico('lightbulb', 14)} Gợi ý Pinyin</button>
                <button type="button" class="btn btn-outline btn-xs" data-uw-reveal="${esc(task.id)}">${ico('eye', 14)} Xem đáp án</button>
              </div>
              ${hintShown ? `<p class="muted-meta" style="margin-top:0.45rem;">Gợi ý Pinyin: <code>${esc(task.hint || '')}</code></p>` : ''}`
            : `<div class="unit-feedback-box ${res.passed ? 'is-correct' : 'is-wrong'}">
                <div class="unit-feedback-title">
                  ${res.passed ? `${ico('check-circle', 15)} Chính xác!` : `${ico('eye', 15)} Đáp án mẫu:`}
                </div>
                <div class="unit-hanzi-unlocked">
                  <span class="hanzi unit-hanzi-big" lang="zh-Hans">${esc(task.targetHanzi)}</span>
                  <span class="pill-badge">${esc(task.targetPinyin)}</span>
                </div>
                ${
                  task.exampleHanzi
                    ? `<p class="muted-meta">Ví dụ: <strong class="hanzi" lang="zh-Hans">${esc(task.exampleHanzi)}</strong> (${esc(task.examplePinyin || '')})</p>`
                    : ''
                }
                <p class="muted-meta">${esc(task.explanation)}</p>
                <div class="unit-feedback-actions">
                  <button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(task.targetHanzi)}">${ico('volume', 14)} Nghe</button>
                  <button type="button" class="btn btn-jade-soft btn-xs" data-unit-jump-write="${esc(task.targetHanzi)}" data-uw-task-id="${esc(task.id)}">${ico('edit', 14)} Tập viết nét</button>
                  <button type="button" class="btn btn-primary btn-sm" data-unit-next="writing">${idx + 1 < total ? 'Bài tiếp theo →' : 'Xem kết quả'}</button>
                </div>
              </div>`
        }
      </div>
    `;
  }

  function renderUnitSpeakingBody(unit, pack) {
    if (!unitSkillState) unitSkillState = createInitialUnitSkillState();
    const tasks = pack.speaking || [];
    const st = unitSkillState.speaking;
    if (!tasks.length) {
      return '<p class="muted-meta">Chưa có bài luyện nói cho Unit này.</p>';
    }

    const total = tasks.length;
    if (st.finished) {
      const score = tasks.filter((t) => st.results[t.id]?.passed).length;
      const pct = Math.round((score / total) * 100);
      const passed = score / total >= 0.6;
      return `
        <div class="placement-result-card">
          <div class="placement-score-badge">Kết quả Speaking: ${score}/${total} (${pct}%)</div>
          <p>${
            passed
              ? `${ico('award', 15)} Xuất sắc! Bạn đã hoàn thành kỹ năng Speaking của Unit.`
              : `${ico('target', 15)} Bạn đạt ${pct}%. Hãy hoàn thành tối thiểu 60% câu mẫu để ghi nhận Speaking nhé.`
          }</p>
          <div class="unit-result-actions">
            <button type="button" class="btn btn-outline btn-sm" data-unit-retry="speaking">
              ${ico('refresh', 14)} Luyện lại
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-unit-tab="quiz">Chuyển sang Ngữ pháp &amp; Quiz →</button>
          </div>
        </div>
      `;
    }

    const idx = Math.max(0, Math.min(total - 1, Number(st.index) || 0));
    const task = tasks[idx];
    const res = st.results[task.id] || null;
    const spokenText = st.transcript[task.id] || '';
    const recording = st.recordings?.[task.id] || null;
    const dotsHtml = renderUnitSkillDots(tasks, idx, (item) => {
      const r = st.results[item.id];
      if (!r) return '';
      return r.passed ? 'is-pass' : 'is-fail';
    });

    const recordingHtml = recording?.url
      ? `
        <div class="unit-self-recording-box">
          <div class="unit-self-recording-label">${ico('headphones', 14)} Nghe lại phát âm của bạn:</div>
          <audio controls preload="metadata" src="${esc(recording.url)}" class="unit-self-audio"></audio>
        </div>`
      : '';

    const breakdownHtml =
      res && Array.isArray(res.charBreakdown) && res.charBreakdown.length
        ? `
          <div class="unit-speak-breakdown-wrap">
            <div class="muted-meta" style="margin-bottom:0.35rem;">Chi tiết từng chữ (bấm vào chữ màu đỏ để nghe mẫu chậm 0.75x và luyện lại):</div>
            <div class="unit-speak-breakdown">
              ${res.charBreakdown
                .map(
                  (item) => `
                  <button
                    type="button"
                    class="unit-speak-char ${item.ok ? 'is-ok' : 'is-weak'}"
                    data-unit-speak-slow="${esc(item.char)}"
                    title="${item.ok ? 'Phát âm rõ' : 'Phát âm chưa rõ — bấm để nghe chậm'}"
                  >
                    <span class="hanzi">${esc(item.char)}</span>
                    ${item.pinyin ? `<span class="unit-speak-char-py">${esc(item.pinyin)}</span>` : ''}
                  </button>`
                )
                .join('')}
            </div>
            ${
              res.weakChars?.length
                ? `<p class="unit-weak-chars-note">${ico('alert-triangle', 14)} ${esc(res.feedbackSummary || '')}</p>`
                : `<p class="muted-meta">${esc(res.feedbackSummary || '')}</p>`
            }
          </div>`
        : '';

    return `
      <div class="unit-quiz-card unit-speaking-card">
        <div class="question-meta-row">
          <span class="pill-badge">Speaking ${idx + 1} / ${total}</span>
          ${dotsHtml}
        </div>
        <p class="question-prompt">${esc(task.prompt)}</p>
        <div class="unit-speaking-target">
          <div class="hanzi unit-hanzi-big" lang="zh-Hans">${esc(task.targetHanzi)}</div>
          ${task.targetPinyin ? `<div class="muted-meta pinyin-toggleable">${esc(task.targetPinyin)}</div>` : ''}
          ${task.meaning ? `<div class="muted-meta meaning-toggleable">${esc(task.meaning)}</div>` : ''}
          ${task.tip ? `<div class="muted-meta" style="margin-top:0.25rem;">${esc(task.tip)}</div>` : ''}
        </div>

        <div class="unit-audio-bar">
          <button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(task.targetHanzi)}">${ico('volume', 14)} Nghe mẫu (1.0x)</button>
          <button type="button" class="btn btn-outline btn-xs" data-unit-speak-slow="${esc(task.targetHanzi)}">${ico('headphones', 14)} Nghe chậm (0.75x)</button>
        </div>

        <div class="unit-speaking-controls">
          <button type="button" class="btn ${st.listeningMic ? 'btn-primary is-recording' : 'btn-primary'} btn-sm unit-mic-btn" data-us-mic="${esc(task.id)}">
            ${ico('mic', 15)} ${st.listeningMic ? 'Đang ghi âm & chấm... Bấm để dừng' : 'Ghi âm & Nói (zh-CN)'}
          </button>
          <button type="button" class="btn btn-jade-soft btn-sm" data-us-self-pass="${esc(task.id)}">
            ${ico('check', 14)} Đã đọc to theo mẫu (Đạt)
          </button>
        </div>

        ${recordingHtml}

        ${
          spokenText || res
            ? `<div class="unit-feedback-box ${res?.passed ? 'is-correct' : 'is-wrong'}">
                <div class="unit-feedback-title">
                  ${
                    res?.passed
                      ? `${ico('check-circle', 15)} Đạt chuẩn phát âm (${res.scorePct ?? 100}%)`
                      : `${ico('alert-triangle', 15)} Độ khớp: ${res?.scorePct ?? 0}% — Xem các chữ cần sửa bên dưới và thử ghi âm lại`
                  }
                </div>
                ${spokenText ? `<p class="muted-meta">Hệ thống nghe được: <span class="hanzi" lang="zh-Hans">${esc(spokenText)}</span></p>` : ''}
                ${breakdownHtml}
                <div class="unit-feedback-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-unit-next="speaking">
                    ${idx + 1 < total ? 'Câu tiếp theo →' : 'Hoàn thành Speaking'}
                  </button>
                </div>
              </div>`
            : ''
        }
      </div>
    `;
  }

  function renderUnitModalBody() {
    const body = $('unit-lesson-modal-body');
    const titleEl = $('modal-unit-title');
    if (!body || !bridge || !root.HSKCurriculum) return;

    const ctx = getUnitContext();
    if (!ctx) return;
    const { state, levelData, unit, pack } = ctx;

    if (titleEl) {
      titleEl.innerHTML = `${ico('book-open', 18)} Unit ${unit.unitNumber}: ${esc(unit.title)} (HSK ${unit.level})`;
    }

    const srsMap = state.srs || {};
    const totalVocab = unit.vocab.length;
    const vocabPreview = unitVocabExpanded ? unit.vocab : unit.vocab.slice(0, 12);
    const quizQuestions = root.HSKCurriculum.buildUnitQuiz(unit, levelData.vocab, levelData.grammar);

    const tabs = [
      { id: 'vocab', icon: 'layers', label: '1. Từ vựng', done: Boolean(unit.lessons[0]?.done) },
      { id: 'listening', icon: 'headphones', label: '2. Listening', done: Boolean(unit.lessons[1]?.done) },
      { id: 'reading', icon: 'book-open', label: '3. Reading', done: Boolean(unit.lessons[2]?.done) },
      { id: 'writing', icon: 'edit', label: '4. Writing', done: Boolean(unit.lessons[3]?.done) },
      { id: 'speaking', icon: 'mic', label: '5. Speaking', done: Boolean(unit.lessons[4]?.done) },
      { id: 'quiz', icon: 'award', label: '6. Ngữ pháp & Quiz', done: Boolean(unit.lessons[6]?.done) },
    ];

    const tabsHtml = `
      <div class="unit-skill-tabs" role="tablist" aria-label="Các kỹ năng trong Unit">
        ${tabs
          .map(
            (t) => `
            <button
              type="button"
              role="tab"
              aria-selected="${unitActiveTab === t.id ? 'true' : 'false'}"
              class="unit-skill-tab ${unitActiveTab === t.id ? 'active' : ''} ${t.done ? 'is-done' : ''}"
              data-unit-tab="${esc(t.id)}"
            >
              ${t.done ? ico('check-circle', 13) : ico(t.icon, 13)}
              <span>${esc(t.label)}</span>
            </button>`
          )
          .join('')}
      </div>`;

    let tabBodyHtml = '';

    if (unitActiveTab === 'vocab') {
      const vocabHtml = vocabPreview
        .map((v) => {
          const isMastered = srsMap[v.id]?.level === 'mastered';
          return `
          <div class="unit-vocab-row ${isMastered ? 'is-mastered-row' : ''}">
            <div>
              <strong class="hanzi" lang="zh-Hans">${esc(v.hanzi)}</strong>
              <span class="pinyin-toggleable"> (${esc(v.pinyin)})</span>
              <div class="muted-meta meaning-toggleable">${esc(v.meaning)}</div>
            </div>
            <div class="unit-vocab-row-actions">
              <button type="button" class="btn-unit-vocab-check ${isMastered ? 'is-mastered' : ''}" data-toggle-unit-vocab="${esc(v.id)}" title="Đánh dấu đã thuộc từ này">
                ${isMastered ? ico('check', 13) : ico('plus', 13)} ${isMastered ? 'Đã thuộc' : 'Thuộc'}
              </button>
              <button type="button" class="btn-icon" data-unit-speak="${esc(v.hanzi)}" title="Nghe phát âm">${ico('volume', 15)}</button>
            </div>
          </div>`;
        })
        .join('');

      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Từ vựng Unit (Đã thuộc ${unit.masteredVocabCount}/${totalVocab} từ)</h4>
            <div class="unit-vocab-mode-bar">
              <button type="button" class="btn ${unitVocabView === 'quiz' ? 'btn-primary' : 'btn-outline'} btn-xs" data-unit-vocab-view="quiz">
                Trắc nghiệm 4 đáp án
              </button>
              <button type="button" class="btn ${unitVocabView === 'list' ? 'btn-primary' : 'btn-outline'} btn-xs" data-unit-vocab-view="list">
                Bảng từ vựng (${totalVocab})
              </button>
            </div>
          </div>
          ${
            unitVocabView === 'quiz'
              ? renderUnitMcqRunner({
                  skillKey: 'vocabQuiz',
                  questions: pack.vocabQuiz,
                  nextTab: 'listening',
                  nextLabel: 'Tiếp tục sang Listening →',
                  emptyText: 'Chưa có câu hỏi từ vựng cho Unit này.',
                })
              : `
                <div class="unit-sec-head" style="margin-bottom:0.65rem;">
                  <span class="muted-meta">Bấm vào biểu tượng loa để nghe hoặc đánh dấu thuộc từng từ.</span>
                  <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                    ${
                      totalVocab > 12
                        ? `<button type="button" class="btn btn-ghost btn-xs" id="btn-unit-vocab-expand">${
                            unitVocabExpanded ? 'Thu gọn (12 từ)' : `Xem toàn bộ ${totalVocab} từ`
                          }</button>`
                        : ''
                    }
                    <button type="button" class="btn btn-outline btn-xs" data-mark-lesson="${esc(unit.id)}-vocab">
                      ${unit.lessons[0]?.done ? `${ico('check-circle', 13)} Đã học từ vựng` : `${ico('check', 13)} Đánh dấu đã thuộc tất cả`}
                    </button>
                  </div>
                </div>
                <div class="unit-vocab-grid">${vocabHtml}</div>
              `
          }
        </div>`;
    } else if (unitActiveTab === 'listening') {
      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Listening · Nghe hiểu 4 đáp án</h4>
            <span class="pill-badge ${unit.lessons[1]?.done ? 'srs-mastered' : ''}">${unit.lessons[1]?.done ? 'Đã hoàn thành' : 'Chưa xong'}</span>
          </div>
          ${renderUnitMcqRunner({
            skillKey: 'listening',
            questions: pack.listening,
            nextTab: 'reading',
            nextLabel: 'Tiếp tục sang Reading →',
            emptyText: 'Chưa có câu luyện nghe cho Unit này.',
            isListening: true,
          })}
        </div>`;
    } else if (unitActiveTab === 'reading') {
      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Reading · Đọc hiểu &amp; Điền từ</h4>
            <span class="pill-badge ${unit.lessons[2]?.done ? 'srs-mastered' : ''}">${unit.lessons[2]?.done ? 'Đã hoàn thành' : 'Chưa xong'}</span>
          </div>
          ${renderUnitMcqRunner({
            skillKey: 'reading',
            questions: pack.reading,
            nextTab: 'writing',
            nextLabel: 'Tiếp tục sang Writing →',
            emptyText: 'Chưa có bài đọc hiểu cho Unit này.',
            isReading: true,
          })}
        </div>`;
    } else if (unitActiveTab === 'writing') {
      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Writing · Sắp xếp câu &amp; Gõ Pinyin → Chữ Hán</h4>
            <span class="pill-badge ${unit.lessons[3]?.done ? 'srs-mastered' : ''}">${unit.lessons[3]?.done ? 'Đã hoàn thành' : 'Chưa xong'}</span>
          </div>
          ${renderUnitWritingBody(unit, pack)}
        </div>`;
    } else if (unitActiveTab === 'speaking') {
      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Speaking · Luyện phát âm &amp; Phản xạ câu</h4>
            <span class="pill-badge ${unit.lessons[4]?.done ? 'srs-mastered' : ''}">${unit.lessons[4]?.done ? 'Đã hoàn thành' : 'Chưa xong'}</span>
          </div>
          ${renderUnitSpeakingBody(unit, pack)}
        </div>`;
    } else {
      const grState = unitSkillState?.grammar || { inputs: {}, results: {}, aiLoading: {}, aiFeedback: {} };
      const grammarHtml = unit.grammar.length
        ? unit.grammar
            .map((g) => {
              const gVal = grState.inputs?.[g.id] || '';
              const gRes = grState.results?.[g.id] || null;
              const aiLoading = Boolean(grState.aiLoading?.[g.id]);
              const aiFb = grState.aiFeedback?.[g.id] || null;
              return `
            <div class="unit-grammar-row">
              <strong>${esc(g.title)}</strong> · <code>${esc(g.pattern || '')}</code>
              <p class="muted-meta">${esc(g.summary || g.explanation || '')}</p>
              ${g.example ? `<div class="hanzi" lang="zh-Hans">${esc(g.example)} <button type="button" class="btn-icon" data-unit-speak="${esc(g.example)}" title="Nghe ví dụ">${ico('volume', 15)}</button></div>` : ''}
              <div class="unit-grammar-practice">
                <label class="unit-grammar-practice-label" for="ug-inp-${esc(g.id)}">Đặt câu ví dụ với cấu trúc này để kiểm tra:</label>
                <div class="unit-grammar-input-row">
                  <input
                    type="text"
                    id="ug-inp-${esc(g.id)}"
                    class="form-input"
                    data-ug-input="${esc(g.id)}"
                    value="${esc(gVal)}"
                    placeholder="Nhập câu tiếng Trung (vd: ${esc(g.example || g.pattern || '')})..."
                  />
                  <button type="button" class="btn btn-primary btn-sm" data-ug-check="${esc(g.id)}">Kiểm tra câu</button>
                  <button type="button" class="btn btn-jade-soft btn-sm" data-ug-ai-check="${esc(g.id)}" ${aiLoading ? 'disabled' : ''}>
                    ${ico('sparkles', 14)} ${aiLoading ? 'Đang chấm...' : 'AI chấm sâu'}
                  </button>
                </div>
                ${
                  gRes
                    ? `<div class="unit-grammar-feedback ${gRes.passed ? 'is-correct' : 'is-wrong'}">
                        <div class="unit-feedback-title">
                          ${gRes.passed ? `${ico('check-circle', 15)} Câu đặt đúng cấu trúc!` : `${ico('x-circle', 15)} Câu chưa đúng cấu trúc — Lý do sai:`}
                        </div>
                        ${
                          gRes.issues?.length
                            ? `<ul class="unit-grammar-issue-list">${gRes.issues.map((iss) => `<li>${esc(iss)}</li>`).join('')}</ul>`
                            : ''
                        }
                        ${
                          gRes.tips?.length
                            ? `<p class="muted-meta" style="margin-top:0.35rem;">${gRes.tips.map((tp) => esc(tp)).join(' ')}</p>`
                            : ''
                        }
                      </div>`
                    : ''
                }
                ${
                  aiFb
                    ? `<div class="unit-grammar-feedback ${aiFb.isCorrect ? 'is-correct' : 'is-wrong'}">
                        <div class="unit-feedback-title">${ico('sparkles', 14)} Nhận xét AI: ${aiFb.isCorrect ? 'Tự nhiên & chuẩn xác' : 'Cần chỉnh sửa'}</div>
                        <p class="muted-meta">${esc(aiFb.explanation || '')}</p>
                        ${aiFb.correctedSentence ? `<p class="muted-meta">Câu sửa gợi ý: <strong class="hanzi" lang="zh-Hans">${esc(aiFb.correctedSentence)}</strong></p>` : ''}
                      </div>`
                    : ''
                }
              </div>
            </div>`;
            })
            .join('')
        : '<p class="muted-meta">Unit này tập trung củng cố từ vựng và phản xạ câu giao tiếp.</p>';

      const quizHtml = unitQuizResult
        ? `
          <div class="placement-result-card">
            <div class="placement-score-badge">Điểm Mini-Quiz: ${unitQuizResult.score}/${unitQuizResult.total}</div>
            <p>${
              unitQuizResult.passed
                ? `${ico('award', 15)} Chúc mừng! Bạn đã hoàn thành Unit này và mở khóa Unit tiếp theo.`
                : `${ico('target', 15)} Hãy đạt ít nhất 60% để chốt Unit nhé.`
            }</p>
            <button type="button" class="btn btn-outline btn-sm" id="btn-unit-quiz-retry">${ico('refresh', 14)} Làm lại Mini-Quiz</button>
          </div>
        `
        : quizQuestions
            .map(
              (q, idx) => `
              <div class="placement-q-card">
                <div class="question-meta-row">
                  <span class="pill-badge">Câu ${idx + 1}/${quizQuestions.length}</span>
                  ${q.audioText ? `<button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(q.audioText)}">${ico('volume', 14)} Nghe</button>` : ''}
                </div>
                <p class="question-prompt">${esc(q.prompt)}</p>
                <div class="options-list">
                  ${q.options
                    .map((opt, oIdx) => {
                      const selected = unitQuizAnswers[q.id] === oIdx;
                      return `<button type="button" class="option-pill ${selected ? 'selected' : ''}" data-uq-id="${esc(q.id)}" data-uq-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
                    })
                    .join('')}
                </div>
              </div>
            `
            )
            .join('');

      tabBodyHtml = `
        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Điểm ngữ pháp (${unit.grammar.length} điểm)</h4>
            <button type="button" class="btn btn-outline btn-xs" data-mark-lesson="${esc(unit.id)}-grammar">
              ${unit.lessons[5]?.done ? `${ico('check-circle', 13)} Đã nắm ngữ pháp` : `${ico('check', 13)} Đánh dấu đã nắm`}
            </button>
          </div>
          ${grammarHtml}
        </div>

        <div class="unit-modal-section">
          <div class="unit-sec-head">
            <h4>Mini-Quiz chốt Unit</h4>
            <span class="pill-badge ${unit.lessons[6]?.done ? 'srs-mastered' : ''}">${unit.lessons[6]?.done ? 'Đã hoàn thành' : 'Cần >= 60%'}</span>
          </div>
          <div class="placement-questions-list">${quizHtml}</div>
          ${
            !unitQuizResult && quizQuestions.length
              ? `<div class="placement-submit-bar">
                  <button type="button" class="btn btn-primary" id="btn-submit-unit-quiz">${ico('check-circle', 15)} Nộp Mini-Quiz chốt Unit</button>
                </div>`
              : ''
          }
        </div>`;
    }

    body.innerHTML = `${tabsHtml}${tabBodyHtml}`;
  }

  // --------------------------------------------------------------------------
  // 3B. Level 0 Pinyin & 4 Tones Lab (Phase 1 P1-1)
  // --------------------------------------------------------------------------
  function renderPinyinPanel() {
    const rootEl = $('pinyin-lab-root');
    if (!rootEl || !bridge) return;
    const pyData = root.HSK_PINYIN_DATA;
    if (!pyData) {
      rootEl.innerHTML = '<div class="skeleton-card card"><div class="skeleton-line"></div><div class="skeleton-line short"></div><p class="muted-meta" style="margin-top:0.5rem;">Đang tải gói dữ liệu Pinyin Cấp 0...</p></div>';
      return;
    }

    const state = bridge.getState();
    const drills = Array.isArray(pyData.drills) ? pyData.drills : [];
    const answeredCount = drills.filter((d) => typeof pinyinDrillAnswers[d.id] === 'number').length;
    const correctCount = drills.filter((d) => pinyinDrillAnswers[d.id] === d.answerIndex).length;
    const pinyinDone = Boolean(state.completedLessons?.['pinyin-foundation']);

    const tabs = [
      { id: 'tones', icon: 'music', label: '4 Thanh điệu & Thanh nhẹ' },
      { id: 'initials', icon: 'type', label: '21 Thanh mẫu' },
      { id: 'finals', icon: 'mic', label: '36 Vận mẫu' },
      { id: 'chart', icon: 'grid', label: `Bảng ${Number(pyData.syllableCount) || 400} âm tiết` },
      { id: 'sandhi_drill', icon: 'headphones', label: `Biến điệu & ${drills.length} bài tập (${correctCount}/${drills.length})` },
    ];

    let bodyHtml = '';
    if (pinyinSection === 'tones') {
      bodyHtml = `
        <div class="tone-grid">
          ${(pyData.tones || [])
            .map(
              (t) => `
              <button type="button" class="tone-card" data-py-audio="${esc(t.audioFile || '')}" data-py-speak="${esc(t.sampleHanzi)}">
                <div class="tone-card-head">
                  <span class="pill-badge">${esc(t.name)}</span>
                  <span class="muted-meta">Cao độ: ${esc(t.contour)}</span>
                </div>
                <div style="display:flex;align-items:baseline;gap:0.75rem;">
                  <span class="tone-sample-py">${bridge.formatTonePinyin ? bridge.formatTonePinyin(t.samplePinyin) : esc(t.samplePinyin)}</span>
                  <span class="tone-sample-hz" lang="zh-Hans">${esc(t.sampleHanzi)}</span>
                  <span class="muted-meta">(${esc(t.meaning)}) · ${ico('volume', 14)}</span>
                </div>
                <p class="pinyin-tip">${esc(t.tip)}</p>
              </button>
            `
            )
            .join('')}
        </div>
      `;
    } else if (pinyinSection === 'initials') {
      bodyHtml = `
        <div class="hsk30-note">${esc(pyData.semiVowelsNote)}</div>
        ${(pyData.initialsGroups || [])
          .map(
            (grp) => `
            <div class="card pinyin-group-card">
              <h3 class="section-heading">${esc(grp.title)}</h3>
              <div class="pinyin-grid">
                ${(grp.items || [])
                  .map(
                    (it) => `
                    <button type="button" class="pinyin-tile" data-py-audio="${esc(it.audioFile || '')}" data-py-speak="${esc(it.exampleHanzi)}">
                      <div class="pinyin-tile-top">
                        <span class="pinyin-symbol">${esc(it.symbol)}</span>
                        <span class="pinyin-ex">${esc(it.examplePinyin)} · ${esc(it.exampleHanzi)} ${ico('volume', 14)}</span>
                      </div>
                      <span class="muted-meta">Nghĩa: ${esc(it.exampleMeaning)}</span>
                      <span class="pinyin-tip">${esc(it.viTip)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
          )
          .join('')}
      `;
    } else if (pinyinSection === 'finals') {
      bodyHtml = (pyData.finalsGroups || [])
        .map(
          (grp) => `
          <div class="card pinyin-group-card">
            <h3 class="section-heading">${esc(grp.title)}</h3>
            <div class="pinyin-grid">
              ${(grp.items || [])
                .map(
                  (it) => `
                  <button type="button" class="pinyin-tile" data-py-audio="${esc(it.audioFile || '')}" data-py-speak="${esc(it.exampleHanzi)}">
                    <div class="pinyin-tile-top">
                      <span class="pinyin-symbol">${esc(it.symbol)}</span>
                      <span class="pinyin-ex">${esc(it.examplePinyin)} · ${esc(it.exampleHanzi)} ${ico('volume', 14)}</span>
                    </div>
                    <span class="muted-meta">Nghĩa: ${esc(it.exampleMeaning)}</span>
                    <span class="pinyin-tip">${esc(it.viTip)}</span>
                  </button>
                `
                )
                .join('')}
            </div>
          </div>
        `
        )
        .join('');
    } else if (pinyinSection === 'chart') {
      const groups = Array.isArray(pyData.syllableChart) ? pyData.syllableChart : [];
      bodyHtml = `
        <div class="hsk30-note">
          ${ico('volume', 15)} Bấm trực tiếp từng âm tiết để nghe audio người bản ngữ thu âm sẵn (thanh 1). Tổng hợp <strong>${Number(pyData.syllableCount) || 400}</strong> âm tiết tiêu chuẩn GF0025-2021.
        </div>
        ${groups
          .map(
            (grp) => `
            <div class="card pinyin-group-card">
              <h3 class="section-heading">${esc(grp.label)} <span class="muted-meta">(${(grp.items || []).length} âm)</span></h3>
              <div class="pinyin-chart-grid">
                ${(grp.items || [])
                  .map(
                    (syl) => `
                    <button type="button" class="pinyin-syllable-btn" data-py-audio="${esc(syl.audioFile || '')}" data-py-speak="${esc(syl.tone1 || syl.syllable)}" title="Nghe âm ${esc(syl.tone1 || syl.syllable)}">
                      <span>${esc(syl.tone1 || syl.syllable)}</span>
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>
          `
          )
          .join('')}
      `;
    } else {
      const rulesHtml = (pyData.sandhiRules || [])
        .map(
          (r, rIdx) => `
          <article class="card sandhi-card">
            <h3 class="section-heading">${esc(r.title)}</h3>
            <span class="sandhi-formula">${esc(r.formula)}</span>
            <p class="pinyin-tip">${esc(r.explanation)}</p>
            <div class="sandhi-examples">
              ${(r.examples || [])
                .map((ex, eIdx) => {
                  const chars = Array.from(String(ex.hanzi || '')).filter((c) => /[\u4e00-\u9fff]/.test(c));
                  const pyParts = String(ex.writtenPinyin || '').trim().split(/\s+/).filter(Boolean);
                  const syls =
                    Array.isArray(ex.syllables) && ex.syllables.length
                      ? ex.syllables
                      : chars.map((ch, idx) => ({
                          hanzi: ch,
                          basePinyin: pyParts[idx] || '',
                          sandhiPinyin: '',
                        }));
                  const isTwoBeat = syls.length >= 2;
                  const sylHtml = syls
                    .map(
                      (s, sIdx) => `
                      <span class="sandhi-syl" data-syl-idx="${sIdx}">
                        <span class="sandhi-syl-hz" lang="zh-Hans">${esc(s.hanzi)}</span>
                        <span class="sandhi-syl-py">${esc(s.basePinyin)}</span>
                      </span>`
                    )
                    .join('');
                  return `
                  <button
                    type="button"
                    class="sandhi-ex-btn"
                    data-sandhi-rule="${rIdx}"
                    data-sandhi-ex="${eIdx}"
                    title="Bấm để nghe đối chiếu 2 nhịp (0.85x · Âm lượng tối đa)"
                  >
                    <div class="sandhi-ex-main">
                      <div class="sandhi-ex-flow">
                        <span class="sandhi-base-group">${sylHtml}</span>
                        <span class="sandhi-arrow" aria-hidden="true">→</span>
                        <span class="sandhi-spoken-group">
                          <span class="sandhi-spoken-text">${esc(ex.spokenPinyin)}</span>
                        </span>
                      </div>
                      <div class="sandhi-ex-sub">
                        <span>${esc(ex.meaning)}</span>
                        <span class="sandhi-beat-status" data-sandhi-status="1">${
                          isTwoBeat ? '2 nhịp đối chiếu · 0.85x' : 'Đọc chậm rõ · 0.85x'
                        }</span>
                      </div>
                    </div>
                    <span class="sandhi-speaker-wrap" aria-hidden="true">${ico('volume', 17)}</span>
                  </button>
                `;
                })
                .join('')}
            </div>
          </article>
        `
        )
        .join('');

      const drillsHtml = drills
        .map((d, idx) => {
          const picked = pinyinDrillAnswers[d.id];
          const hasPicked = typeof picked === 'number';
          const isRight = hasPicked && picked === d.answerIndex;
          return `
            <article class="card pinyin-drill-card">
              <div class="question-head">
                <span class="pill-badge">Câu ${idx + 1}/${drills.length} · ${esc(d.category)}</span>
                <button type="button" class="btn btn-outline btn-xs" data-py-audio="${esc(d.audioFile || '')}" data-py-speak="${esc(d.audioHanzi || '')}">
                  ${ico('volume', 14)} Nghe phát âm
                </button>
              </div>
              <p class="question-prompt">${esc(d.prompt)}</p>
              <div class="options-list">
                ${(d.options || [])
                  .map((opt, oIdx) => {
                    let cls = 'option-pill';
                    if (hasPicked) {
                      if (oIdx === d.answerIndex) cls += ' correct';
                      else if (oIdx === picked) cls += ' wrong';
                    }
                    return `<button type="button" class="${cls}" data-py-drill="${esc(d.id)}" data-py-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`;
                  })
                  .join('')}
              </div>
              ${
                hasPicked
                  ? `<p class="${isRight ? 'gm-right' : 'gm-wrong'}" style="margin-top:0.55rem;">${
                      isRight ? `${ico('check-circle', 14)} Chính xác!` : `${ico('x-circle', 14)} Chưa đúng.`
                    } ${esc(d.explanation)}</p>`
                  : ''
              }
            </article>
          `;
        })
        .join('');

      bodyHtml = `
        <div class="hsk30-note">
          ${ico('headphones', 15)} <strong>Cơ chế nghe đối chiếu 2 nhịp (0.85x):</strong> Bấm nút loa ở từng ví dụ để nghe <strong>Nhịp 1</strong> đọc tách rời thanh điệu gốc (nghỉ 400ms giữa các âm tiết), sau đó nghe <strong>Nhịp 2</strong> đọc liền cụm từ đã biến điệu.
        </div>
        <div class="sandhi-grid">${rulesHtml}</div>
        <div class="card" style="padding:1rem; margin-bottom:0.85rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem;">
          <div>
            <strong>${ico('headphones', 15)} Bài luyện nghe phân biệt âm &amp; thanh điệu (${answeredCount}/${drills.length} câu đã làm · Đúng ${correctCount})</strong>
            <p class="muted-meta" style="margin:0.2rem 0 0;">Đạt từ 8/${drills.length} câu trở lên sẽ hoàn thành chứng nhận nền tảng Cấp 0 trên Lộ trình.</p>
          </div>
          <button type="button" id="btn-py-reset-drill" class="btn btn-outline btn-sm">${ico('refresh', 14)} Làm lại ${drills.length} câu</button>
        </div>
        ${drillsHtml}
      `;
    }

    rootEl.innerHTML = `
      <div class="card" style="padding:1rem 1.1rem; margin-bottom:1rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.65rem;">
          <div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem; align-items:center; margin-bottom:0.35rem;">
              <span class="pill-badge">Cấp 0 · Nền tảng cho người mới</span>
              <span class="pill-badge ${pinyinDone ? 'srs-mastered' : ''}">${
                pinyinDone ? `${ico('check-circle', 14)} Đã hoàn thành Pinyin Cấp 0` : `${ico('target', 14)} Bấm vào từng thẻ để nghe`
              }</span>
            </div>
            <h2 class="section-heading" style="margin:0;">Pinyin, 4 Thanh điệu &amp; Bảng 400 Âm tiết (HSK 3.0)</h2>
            <p class="muted-meta" style="margin:0.25rem 0 0;">Nguồn: ${esc(pyData.source || 'HSK 3.0 (GF0025-2021)')}</p>
          </div>
          <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
            <span class="muted-meta">Tốc độ:</span>
            <button type="button" class="btn ${pinyinSpeed === 1.0 ? 'btn-primary' : 'btn-outline'} btn-xs" data-py-speed="1">1.0x</button>
            <button type="button" class="btn ${pinyinSpeed === 0.75 ? 'btn-primary' : 'btn-outline'} btn-xs" data-py-speed="0.75">0.75x</button>
            <button type="button" class="btn btn-outline btn-xs" id="btn-py-download-offline">${ico('download', 14)} Tải âm thanh Offline (~8 MB)</button>
            <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="pinyin:${esc(pinyinSection)}:0">${ico('flag', 13)} Báo lỗi</button>
          </div>
        </div>
        <div class="pinyin-subtabs" role="tablist" aria-label="Phần học Pinyin">
          ${tabs
            .map(
              (tb) =>
                `<button type="button" class="btn ${pinyinSection === tb.id ? 'btn-primary' : 'btn-outline'} btn-sm" data-py-sec="${esc(tb.id)}">${ico(tb.icon, 14)} ${esc(tb.label)}</button>`
            )
            .join('')}
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  // --------------------------------------------------------------------------
  // 4. Listening Lab (P2.1)
  // --------------------------------------------------------------------------
  function extractWordTokens(text, explicitSegments = null, vocabList = []) {
    if (Array.isArray(explicitSegments) && explicitSegments.length) {
      const merged = [];
      for (const rawSeg of explicitSegments) {
        const s = String(rawSeg || '').trim();
        if (!s) continue;
        if (/^[。！？，、,.!?；;：:“”"'（）()]+$/.test(s)) {
          if (merged.length) merged[merged.length - 1] += s;
          continue;
        }
        merged.push(s);
      }
      if (merged.length) return merged;
    }
    const clean = String(text || '').trim();
    if (!clean) return [];
    const lex = (vocabList || [])
      .map((v) => String(v?.hanzi || '').trim())
      .filter((w) => w.length >= 2)
      .sort((a, b) => b.length - a.length);
    const out = [];
    let i = 0;
    while (i < clean.length) {
      const ch = clean[i];
      if (/\s/.test(ch)) {
        i += 1;
        continue;
      }
      if (/[。！？，、,.!?；;：:]/.test(ch)) {
        if (out.length) out[out.length - 1] += ch;
        i += 1;
        continue;
      }
      let matched = '';
      for (const w of lex) {
        if (clean.startsWith(w, i)) {
          matched = w;
          break;
        }
      }
      if (matched) {
        out.push(matched);
        i += matched.length;
      } else {
        out.push(ch);
        i += 1;
      }
    }
    return out;
  }

  function getListeningItems() {
    if (!bridge) return [];
    const state = bridge.getState();
    const data = bridge.getLevelData(state.activeLevel);
    const items = [];
    const seen = new Set();

    // R3.2: Dedicated listening corpus with verified segments first
    (data.listening || []).forEach((ls) => {
      if (!ls || !ls.hanzi || seen.has(ls.id)) return;
      seen.add(ls.id);
      items.push({
        id: ls.id,
        hanzi: ls.audioText || ls.hanzi,
        pinyin: ls.pinyin || '',
        meaning: ls.meaning || (ls.options && ls.options[ls.answerIndex]) || '',
        segments: Array.isArray(ls.segments) ? ls.segments : null,
        prompt: ls.prompt || 'Nghe câu tiếng Trung và chọn đáp án chính xác:',
        options: Array.isArray(ls.options) ? ls.options : [],
        answerIndex: Number(ls.answerIndex) || 0,
        explanation: ls.explanation || '',
        source: ls.source || 'HSK 3.0 (GF0025-2021)',
      });
    });

    (data.mockQuestions || [])
      .filter((q) => q.skill === 'listening' && q.audioText && Array.isArray(q.options))
      .forEach((q) => {
        if (seen.has(q.id)) return;
        seen.add(q.id);
        items.push({
          id: q.id,
          hanzi: q.audioText,
          pinyin: q.audioPinyin || '',
          meaning: q.options[q.answerIndex] || q.explanation || '',
          segments: Array.isArray(q.segments) ? q.segments : null,
          prompt: q.prompt,
          options: q.options,
          answerIndex: Number(q.answerIndex) || 0,
          explanation: q.explanation || '',
        });
      });

    if (!items.length) {
      (data.vocab || []).slice(0, 15).forEach((v, idx, arr) => {
        const distractors = arr
          .filter((x) => x.id !== v.id && x.meaning !== v.meaning)
          .slice(0, 3)
          .map((x) => x.meaning);
        const ansIdx = idx % 4;
        const opts = [...distractors];
        while (opts.length < 3) opts.push('Nghĩa khác');
        opts.splice(ansIdx, 0, v.meaning);
        const ex0 = Array.isArray(v.examples) && v.examples[0] ? v.examples[0] : null;
        items.push({
          id: `ls-${v.id}`,
          hanzi: ex0?.hanzi || v.example || v.hanzi,
          pinyin: ex0?.pinyin || v.examplePinyin || v.pinyin,
          meaning: v.meaning,
          segments: ex0?.segments || null,
          prompt: 'Nghe đoạn tiếng Trung và chọn nghĩa chính xác của từ trọng tâm:',
          options: opts.slice(0, 4),
          answerIndex: ansIdx,
          explanation: `${v.hanzi} (${v.pinyin}): ${v.meaning}`,
        });
      });
    }

    return items;
  }

  function buildListeningCloze(item, items) {
    const vocabList = bridge ? bridge.getLevelData(bridge.getState().activeLevel).vocab || [] : [];
    const tokens = extractWordTokens(item.hanzi, item.segments, vocabList).map((t) =>
      t.replace(/[。！？，、,.!?；;：:\s]+$/g, '')
    ).filter(Boolean);
    const wordCandidates = tokens
      .map((t, idx) => ({ t, idx }))
      .filter((x) => /[\u4e00-\u9fff]/.test(x.t));
    const pickEntry =
      wordCandidates.find((x) => x.t.length >= 2) ||
      wordCandidates[Math.floor(wordCandidates.length / 2)] ||
      { t: String(item.hanzi || ''), idx: 0 };

    const missing = pickEntry.t;
    const maskedTokens = tokens.map((t, idx) => (idx === pickEntry.idx ? '（  ）' : t));
    const masked = maskedTokens.join('');

    const distractors = [];
    for (let i = 0; i < items.length && distractors.length < 3; i += 1) {
      const altTokens = extractWordTokens(items[i].hanzi, items[i].segments, vocabList)
        .map((t) => t.replace(/[。！？，、,.!?；;：:\s]+$/g, ''))
        .filter((t) => /[\u4e00-\u9fff]/.test(t) && t !== missing && !distractors.includes(t));
      const sameLen = altTokens.find((t) => Math.abs(t.length - missing.length) <= 1) || altTokens[0];
      if (sameLen) distractors.push(sameLen);
    }
    while (distractors.length < 3) {
      const fallback = ['明天', '朋友', '学习', '喜欢', '已经', '现在'][distractors.length];
      if (fallback !== missing && !distractors.includes(fallback)) distractors.push(fallback);
    }
    const answerIndex = tokens.length % 4;
    const options = [...distractors];
    options.splice(answerIndex, 0, missing);
    return { masked, missing, options: options.slice(0, 4), answerIndex };
  }

  function buildListeningReorder(item) {
    const vocabList = bridge ? bridge.getLevelData(bridge.getState().activeLevel).vocab || [] : [];
    const tokens = extractWordTokens(item.hanzi, item.segments, vocabList)
      .map((t) => t.replace(/[。！？.!?]+$/g, '').trim())
      .filter(Boolean);
    const targetAnswer = tokens.join('');
    const shuffled = tokens.map((t, idx) => ({ t, idx }));
    if (shuffled.length > 1) {
      shuffled.reverse();
      if (shuffled.length >= 3) {
        const tmp = shuffled[0];
        shuffled[0] = shuffled[1];
        shuffled[1] = tmp;
      }
    }
    return { targetAnswer, shuffled };
  }

  function renderListeningLabPanel() {
    const rootEl = $('listening-lab-root');
    if (!rootEl || !bridge) return;

    const items = getListeningItems();
    if (!items.length) {
      rootEl.innerHTML = '<div class="empty-state card">Chưa có dữ liệu luyện nghe cho cấp độ này.</div>';
      return;
    }

    listeningIndex = ((listeningIndex % items.length) + items.length) % items.length;
    const item = items[listeningIndex];
    const cloze = listeningMode === 'cloze' ? buildListeningCloze(item, items) : null;
    const reorder = listeningMode === 'reorder' ? buildListeningReorder(item) : null;

    let exerciseBodyHtml = '';
    if (listeningMode === 'dictation') {
      exerciseBodyHtml = `
        <div class="mistake-retry-box">
          <input type="text" id="ls-dictation-input" class="form-input" placeholder="Gõ lại chữ Hán bạn nghe được..." />
          <button type="button" id="btn-ls-check-dictation" class="btn btn-primary btn-sm">Kiểm tra</button>
        </div>`;
    } else if (listeningMode === 'cloze' && cloze) {
      exerciseBodyHtml = `
        <div class="listening-cloze-prompt hanzi" lang="zh-Hans">${esc(cloze.masked)}</div>
        <div class="options-list">
          ${cloze.options
            .map((opt, oIdx) => `<button type="button" class="option-pill" data-ls-cloze-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. <span class="hanzi">${esc(opt)}</span></button>`)
            .join('')}
        </div>`;
    } else if (listeningMode === 'reorder' && reorder) {
      const usedSet = new Set(listeningReorderSelection);
      const trayTokens = listeningReorderSelection.map((pos, trayPos) => {
        const tok = reorder.shuffled[pos];
        return `<button type="button" class="word-chip in-tray" data-ls-tray-pos="${trayPos}">${esc(tok?.t || '')}</button>`;
      });
      exerciseBodyHtml = `
        <div class="word-order-tray" id="ls-reorder-tray">
          ${trayTokens.length ? trayTokens.join('') : '<span class="tray-placeholder">Nghe câu và bấm từng mảnh ghép bên dưới để xếp lại đúng thứ tự...</span>'}
        </div>
        <div class="word-order-bank reorder-bank" id="ls-reorder-bank">
          ${reorder.shuffled
            .map((tok, sIdx) => `<button type="button" class="word-chip in-bank ${usedSet.has(sIdx) ? 'is-used' : ''}" data-ls-token-idx="${sIdx}" ${usedSet.has(sIdx) ? 'disabled' : ''}>${esc(tok.t)}</button>`)
            .join('')}
        </div>
        <div class="toolbar-group" style="margin-top:0.65rem;">
          <button type="button" id="btn-ls-check-reorder" class="btn btn-primary btn-sm">Kiểm tra thứ tự</button>
          <button type="button" id="btn-ls-reset-reorder" class="btn btn-outline btn-sm">↺ Xếp lại</button>
        </div>`;
    } else {
      exerciseBodyHtml = `
        <div class="options-list">
          ${item.options
            .map(
              (opt, oIdx) =>
                `<button type="button" class="option-pill" data-ls-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`
            )
            .join('')}
        </div>`;
    }

    rootEl.innerHTML = `
      <div class="panel-toolbar card">
        <div class="toolbar-group">
          <select id="ls-mode-select" class="form-select">
            <option value="mcq" ${listeningMode === 'mcq' ? 'selected' : ''}>Nghe &amp; Chọn đáp án</option>
            <option value="cloze" ${listeningMode === 'cloze' ? 'selected' : ''}>Nghe điền từ còn thiếu</option>
            <option value="reorder" ${listeningMode === 'reorder' ? 'selected' : ''}>Nghe &amp; Sắp xếp câu</option>
            <option value="dictation" ${listeningMode === 'dictation' ? 'selected' : ''}>Nghe &amp; Chép chính tả</option>
          </select>
          <button type="button" id="btn-ls-speed" class="btn btn-outline btn-sm">
            Tốc độ: ${listeningSpeed}x
          </button>
          <button type="button" id="btn-ls-transcript" class="btn btn-outline btn-sm">
            ${listeningShowTranscript ? 'Ẩn script' : 'Hiện script'}
          </button>
        </div>
        <div class="toolbar-group">
          <span class="pill-badge counter-badge">${listeningIndex + 1} / ${items.length}</span>
          <button type="button" id="btn-ls-prev" class="btn btn-outline btn-sm">← Trước</button>
          <button type="button" id="btn-ls-next" class="btn btn-outline btn-sm">Tiếp →</button>
        </div>
      </div>

      <div class="listening-stage card">
        <div class="listening-play-box">
          <button type="button" id="btn-ls-play" class="btn btn-primary">
            ${ico('volume', 14)} Nghe phát âm (${listeningSpeed}x)
          </button>
          <button type="button" id="btn-ls-stop" class="btn btn-outline btn-sm">${ico('square', 14)} Dừng</button>
          <div id="ls-waveform" class="audio-waveform ${listeningIsPlaying ? 'is-playing' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>

        <div id="ls-transcript-box" class="listening-transcript ${listeningShowTranscript ? '' : 'hidden'}">
          <div class="hanzi" lang="zh-Hans">${esc(item.hanzi)}</div>
          ${item.pinyin ? `<div class="muted-meta pinyin-toggleable">${esc(item.pinyin)}</div>` : ''}
        </div>

        <p class="question-prompt">${listeningMode === 'cloze' ? 'Nghe và chọn mảnh chữ điền vào chỗ trống:' : listeningMode === 'reorder' ? 'Nghe câu và ghép đúng trật tự từ:' : esc(item.prompt)}</p>
        ${exerciseBodyHtml}
        <div id="ls-feedback" class="mistake-retry-feedback"></div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. Writing Lab (P2.1)
  // --------------------------------------------------------------------------
  function getWritingLabTasks(mode = writingLabMode) {
    if (!bridge) return [];
    const state = bridge.getState();
    const data = bridge.getLevelData(state.activeLevel);
    const tasks = [];

    if (mode === 'reorder') {
      (data.mockQuestions || [])
        .filter((q) => q.subType === 'word_order' && Array.isArray(q.words) && q.words.length)
        .forEach((q) => {
          tasks.push({
            id: q.id,
            mode: 'reorder',
            prompt: q.prompt || 'Sắp xếp các từ sau thành câu hoàn chỉnh:',
            words: q.words,
            correctAnswer: q.correctAnswer || q.words.join(''),
            sampleAnswer: q.correctAnswer || '',
            explanation: q.explanation || '',
            keywords: [],
          });
        });
      (data.grammar || []).forEach((g) => {
        const exObj = Array.isArray(g.examples) && g.examples[0] ? g.examples[0] : null;
        const ex = g.example || exObj?.hanzi || '';
        const clean = String(ex).replace(/[。！？.!?]+$/g, '').trim();
        const words = extractWordTokens(clean, exObj?.segments, data.vocab || [])
          .map((t) => t.replace(/[。！？.!?]+$/g, '').trim())
          .filter(Boolean);
        if (words.length >= 3) {
          tasks.push({
            id: `wl-ro-${g.id}`,
            mode: 'reorder',
            prompt: `Sắp xếp các từ theo mẫu ngữ pháp "${g.title || g.pattern || ''}":`,
            words: [...words].reverse(),
            correctAnswer: words.join(''),
            sampleAnswer: ex,
            explanation: g.explanation || g.meaning || '',
            keywords: [],
          });
        }
      });
      return tasks;
    }

    if (mode === 'fill_blank') {
      (data.mockQuestions || [])
        .filter((q) => q.subType === 'fill_blank' && Array.isArray(q.options))
        .forEach((q) => {
          tasks.push({
            id: q.id,
            mode: 'fill_blank',
            prompt: q.prompt,
            options: q.options,
            answerIndex: Number(q.answerIndex) || 0,
            sampleAnswer: q.options[Number(q.answerIndex) || 0] || '',
            explanation: q.explanation || '',
            keywords: [],
          });
        });
      (data.grammar || []).forEach((g) => {
        if (g.drill && Array.isArray(g.drill.options)) {
          tasks.push({
            id: `wl-fb-${g.id}`,
            mode: 'fill_blank',
            prompt: `[${g.title}] ${g.drill.prompt}`,
            options: g.drill.options,
            answerIndex: Number(g.drill.answerIndex) || 0,
            sampleAnswer: g.drill.options[Number(g.drill.answerIndex) || 0] || '',
            explanation: g.drill.explanation || g.explanation || '',
            keywords: [],
          });
        }
      });
      return tasks;
    }

    // Default: sentence / paragraph writing
    (data.mockQuestions || [])
      .filter((q) => q.skill === 'writing' && q.subType !== 'word_order')
      .forEach((q) => {
        tasks.push({
          id: q.id,
          mode: 'sentence',
          prompt: q.prompt,
          keywords: Array.isArray(q.keywords) ? q.keywords : [],
          sampleAnswer: q.sampleAnswer || q.correctAnswer || '',
          explanation: q.explanation || '',
        });
      });

    (data.grammar || []).forEach((g, idx) => {
      const sampleVocab = (data.vocab || [])[idx];
      tasks.push({
        id: `wl-g-${g.id}`,
        mode: 'sentence',
        prompt: `Đặt 1 câu hoàn chỉnh sử dụng cấu trúc "${g.title}" (${g.pattern || ''}):`,
        keywords: sampleVocab ? [sampleVocab.hanzi] : [],
        sampleAnswer: g.example || '',
        explanation: g.explanation || g.summary || '',
      });
    });

    return tasks;
  }

  function renderWritingLabPanel() {
    const rootEl = $('writing-lab-root');
    if (!rootEl || !bridge) return;

    const tasks = getWritingLabTasks(writingLabMode);
    if (!tasks.length) {
      rootEl.innerHTML = '<div class="empty-state card">Chưa có bài tập viết cho chế độ này.</div>';
      return;
    }

    writingLabIndex = ((writingLabIndex % tasks.length) + tasks.length) % tasks.length;
    const task = tasks[writingLabIndex];

    let bodyHtml = '';
    if (writingLabMode === 'reorder') {
      const words = task.words || [];
      const usedSet = new Set(wlReorderSelection);
      const tray = wlReorderSelection
        .map((wIdx, pos) => `<button type="button" class="word-chip in-tray" data-wl-tray-pos="${pos}">${esc(words[wIdx] || '')}</button>`)
        .join('');
      const bank = words
        .map((w, wIdx) => `<button type="button" class="word-chip in-bank ${usedSet.has(wIdx) ? 'is-used' : ''}" data-wl-word-idx="${wIdx}" ${usedSet.has(wIdx) ? 'disabled' : ''}>${esc(w)}</button>`)
        .join('');
      bodyHtml = `
        <div class="word-order-tray">${tray || '<span class="tray-placeholder">Nhấn vào các thẻ từ bên dưới để ghép câu...</span>'}</div>
        <div class="word-order-bank reorder-bank">${bank}</div>
        <div class="wl-meta-bar">
          <div class="toolbar-group">
            <button type="button" id="btn-wl-check-reorder" class="btn btn-primary btn-sm">✓ Kiểm tra trật tự câu</button>
            <button type="button" id="btn-wl-reset-reorder" class="btn btn-outline btn-sm">↺ Xếp lại</button>
            <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">${ico('eye', 14)} Xem đáp án</button>
          </div>
        </div>`;
    } else if (writingLabMode === 'fill_blank') {
      bodyHtml = `
        <div class="options-list">
          ${(task.options || [])
            .map((opt, oi) => `<button type="button" class="option-pill" data-wl-fb-opt="${oi}">${String.fromCharCode(65 + oi)}. <span class="hanzi">${esc(opt)}</span></button>`)
            .join('')}
        </div>
        <div class="wl-meta-bar">
          <span></span>
          <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">${ico('eye', 14)} Xem giải thích</button>
        </div>`;
    } else {
      bodyHtml = `
        ${
          task.keywords.length
            ? `<div class="keyword-row">${task.keywords
                .map((kw) => `<span class="keyword-badge">${esc(kw)}</span>`)
                .join('')}</div>`
            : ''
        }
        <textarea
          id="wl-answer-input"
          class="essay-textarea"
          rows="4"
          placeholder="Nhập câu hoặc đoạn văn tiếng Trung của bạn..."
        ></textarea>
        <div class="wl-meta-bar">
          <span id="wl-char-count" class="muted-meta">0 ký tự</span>
          <div class="toolbar-group">
            <button type="button" id="btn-wl-check" class="btn btn-primary btn-sm">✓ Kiểm tra từ khóa</button>
            <button type="button" id="btn-wl-ai-grade" class="btn btn-jade btn-sm">${ico('sparkles', 14)} AI chấm &amp; sửa bài</button>
            <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">${ico('eye', 14)} Xem câu mẫu</button>
          </div>
        </div>`;
    }

    rootEl.innerHTML = `
      <div class="panel-toolbar card">
        <div class="toolbar-group">
          <select id="wl-mode-select" class="form-select" title="Dạng bài luyện viết">
            <option value="sentence" ${writingLabMode === 'sentence' ? 'selected' : ''}>Viết câu &amp; Đoạn (Từ khóa/Ngữ pháp)</option>
            <option value="reorder" ${writingLabMode === 'reorder' ? 'selected' : ''}>Sắp xếp từ thành câu</option>
            <option value="fill_blank" ${writingLabMode === 'fill_blank' ? 'selected' : ''}>Điền từ đúng ngữ pháp</option>
          </select>
          <span class="pill-badge counter-badge">${writingLabIndex + 1} / ${tasks.length}</span>
        </div>
        <div class="toolbar-group">
          <button type="button" id="btn-wl-prev" class="btn btn-outline btn-sm">← Bài trước</button>
          <button type="button" id="btn-wl-next" class="btn btn-outline btn-sm">Bài tiếp →</button>
          <button type="button" id="btn-wl-goto-stroke" class="btn btn-jade-soft btn-sm">${ico('pen-tool', 14)} Luyện viết nét</button>
        </div>
      </div>

      <div class="writing-lab-card card">
        <p class="question-prompt">${esc(task.prompt)}</p>
        ${bodyHtml}
        <div id="wl-sample-box" class="review-explanation hidden">
          <strong>Đáp án / Câu mẫu tham khảo:</strong> <span class="hanzi" lang="zh-Hans">${esc(task.sampleAnswer)}</span>
          ${task.sampleAnswer ? `<button type="button" class="btn-icon" data-wl-speak="${esc(task.sampleAnswer)}"></button>` : ''}
          ${task.explanation ? `<div class="muted-meta">${esc(task.explanation)}</div>` : ''}
        </div>
        <div id="wl-feedback-box" class="ai-tutor-slot hidden"></div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 6. Learning Analytics & AI Study Coach (P2.2)
  // --------------------------------------------------------------------------
  function renderAnalyticsPanel() {
    const rootEl = $('analytics-root');
    if (!rootEl || !bridge || !root.HSKCore) return;

    const state = bridge.getState();
    const analytics = root.HSKCore.computeSkillAnalytics(state, root.HSK_DEFAULT_DATA || {});
    const maxAct = Math.max(1, ...analytics.daysSeries.map((d) => d.activity || d.cards || 0));

    const skillBars = [
      { key: 'listening', label: 'Nghe hiểu', val: analytics.skills.listening, cls: 'progress-jade' },
      { key: 'speaking', label: 'Nói & Phản xạ', val: analytics.skills.speaking, cls: 'progress-red' },
      { key: 'reading', label: 'Đọc hiểu', val: analytics.skills.reading, cls: 'progress-jade' },
      { key: 'writing', label: 'Viết & Hán tự', val: analytics.skills.writing, cls: 'progress-red' },
    ];

    const chartBars = analytics.daysSeries
      .map((d) => {
        const val = d.activity || d.cards || 0;
        const h = Math.max(8, Math.round((val / maxAct) * 100));
        const ratio = Math.max(0.08, Math.min(1, h / 100)).toFixed(3);
        return `
          <div class="bar-col" title="${d.dateKey}: ${d.cards} thẻ, ${Math.round(d.minutes)} phút">
            <div class="bar-col-track">
              <div class="bar-col-fill" style="--bar-scale: ${ratio}; transform: scaleY(${ratio});"></div>
            </div>
            <span class="bar-col-val">${val}</span>
            <span class="bar-col-lbl">${d.dateKey.slice(5)}</span>
          </div>`;
      })
      .join('');

    const standards = root.HSK30_STANDARDS || {};
    const metaLevelSummary = root.HSKDataLoader?.getMeta?.()?.levelSummary || {};
    const matrixHtml = analytics.levelProgress
      .map((lp) => {
        const std = standards[lp.level];
        const mSum = metaLevelSummary[String(lp.level)] || metaLevelSummary[lp.level];
        const stdLine = mSum
          ? `<div class="muted-meta">Độ phủ HSK ${lp.level}: ${mSum.coveragePct}% (${mSum.actualVocabCount}/${mSum.levelTargetVocab || std?.targetVocab || lp.vTotal} từ mới · lũy kế ${std?.targetVocab || lp.vTotal})</div>`
          : std
          ? `<div class="muted-meta">Chuẩn HSK 3.0: ${std.targetVocab} từ · ${std.targetHanzi} chữ Hán</div>`
          : '';
        const packBadge = lp.unloaded ? ' <span class="muted-meta">(chưa mở cấp)</span>' : '';
        return `
        <div class="matrix-level-card ${lp.level === analytics.activeLevel ? 'is-current' : ''}">
          <div class="daily-goal-head">
            <strong>HSK ${lp.level}${packBadge}</strong>
            <span>${lp.pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill progress-jade" style="--prog-scale: ${(Math.max(0, Math.min(100, lp.pct)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, lp.pct)) / 100).toFixed(3)});"></div>
          </div>
          <div class="muted-meta">Trong kho: ${lp.vMastered}/${lp.vTotal} từ · ${lp.gMastered}/${lp.gTotal} ngữ pháp</div>
          ${stdLine}
        </div>`;
      })
      .join('');

    const catLabels = {
      vocab: 'Từ vựng',
      grammar: 'Ngữ pháp',
      listening: 'Nghe hiểu',
      reading: 'Đọc hiểu',
      writing: 'Viết câu',
      confusable: 'Từ dễ nhầm',
    };
    const mistakeChips = Object.entries(analytics.mistakeCounts)
      .map(
        ([k, cnt]) => `<span class="admin-stat-chip">${esc(catLabels[k] || k)}: <strong>${cnt}</strong></span>`
      )
      .join('');

    const d1Info = cachedD1Analytics;
    const retentionDisplay =
      d1Info?.retentionRate7d !== null && d1Info?.retentionRate7d !== undefined
        ? `${d1Info.retentionRate7d}% (D1 7 ngày)`
        : analytics.retentionRate !== null
        ? `${analytics.retentionRate}%`
        : '—';
    const minutesDisplay = Math.max(
      Number(analytics.totalStudyMinutes) || 0,
      Number(d1Info?.totalStudyMinutes30d) || 0
    );

    rootEl.innerHTML = `
      <div class="analytics-kpi-grid">
        <div class="stat-card stat-compact">
          <span class="stat-label">Tỷ lệ nhớ lại sau ôn</span>
          <span class="stat-value stat-highlight">${esc(retentionDisplay)}</span>
        </div>
        <div class="stat-card stat-compact">
          <span class="stat-label">Tổng thời gian học</span>
          <span class="stat-value stat-highlight">${minutesDisplay} phút</span>
        </div>
        <div class="stat-card stat-compact">
          <span class="stat-label">Chữ Hán đã tập viết</span>
          <span class="stat-value stat-highlight">${analytics.writtenCharsCount || 0} chữ</span>
        </div>
        <div class="stat-card stat-compact">
          <span class="stat-label">Ôn đúng hạn / Lỗi lặp lại</span>
          <span class="stat-value">${analytics.onTimeRate !== null ? `${analytics.onTimeRate}%` : '—'} · ${analytics.repeatedMistakesCount || 0} lỗi</span>
        </div>
      </div>

      <div class="analytics-top-grid">
        <div class="card">
          <h3 class="section-heading">Độ sẵn sàng 4 kỹ năng (HSK ${analytics.activeLevel})</h3>
          <div class="skills-readiness-list">
            ${skillBars
              .map(
                (s) => `
                <div class="daily-goal-card">
                  <div class="daily-goal-head">
                    <span>${s.label}</span>
                    <strong>${s.val}%</strong>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${s.cls}" style="--prog-scale: ${(Math.max(0, Math.min(100, s.val)) / 100).toFixed(3)}; transform: scaleX(${(Math.max(0, Math.min(100, s.val)) / 100).toFixed(3)});"></div>
                  </div>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div class="unit-sec-head">
            <h3 class="section-heading">Nhịp học 7 ngày gần nhất (${analytics.activeDays7d}/${analytics.weeklyGoalDays} ngày)</h3>
            <span id="analytics-d1-badge" class="pill-badge">${d1Info ? `D1: ${d1Info.totalReviews7d || 0} lượt ôn 7d` : 'Cục bộ'}</span>
          </div>
          <div class="analytics-bar-chart">${chartBars}</div>
        </div>
      </div>

      <div class="card analytics-section-card">
        <h3 class="section-heading">Tiến độ toàn lộ trình HSK 1–6 (Chuẩn GF0025-2021)</h3>
        <div class="analytics-matrix-grid">${matrixHtml}</div>
      </div>

      <div class="card analytics-section-card">
        <div class="unit-sec-head">
          <div>
            <h3 class="section-heading">Phân bố lỗi sai &amp; Cố vấn AI</h3>
            <div class="admin-user-stats">${mistakeChips}</div>
          </div>
          <button type="button" id="btn-ai-study-coach" class="btn btn-jade btn-sm">
            ${ico('bot', 14)} AI đề xuất kế hoạch 7 ngày
          </button>
        </div>
        ${(() => {
          const wSummary = typeof root.HSKCore.computeWeaknessSummary === 'function'
            ? root.HSKCore.computeWeaknessSummary(state)
            : { totalMistakes: 0, ranked: [] };
          if (!wSummary.ranked.length) {
            return '<p class="muted-meta" style="margin-top:0.65rem;">Theo dõi điểm yếu (Weakness Tracker): chưa có lỗi sai tồn đọng ở cấp độ hiện tại.</p>';
          }
          return `
            <div class="weakness-list">
              ${wSummary.ranked
                .map(
                  (w) => `
                <div class="weakness-row">
                  <span><strong>${esc(w.label)}</strong> · ${w.count} lượt sai</span>
                  <button type="button" class="btn btn-outline btn-xs" data-weakness-go="${esc(w.targetTab)}">Luyện ngay →</button>
                </div>
              `
                )
                .join('')}
            </div>
          `;
        })()}
        <div id="ai-study-coach-slot" class="ai-tutor-slot hidden"></div>
      </div>
    `;

    if (!bridge.isAdmin() && bridge.getAuthToken() && !cachedD1Analytics) {
      apiFetch('/user/analytics')
        .then((res) => {
          if (res?.ok && res.data) {
            cachedD1Analytics = res.data;
            renderAnalyticsPanel();
          }
        })
        .catch(() => {});
    }
  }

  // --------------------------------------------------------------------------
  // 6B. Knowledge Library (Phase 2)
  // --------------------------------------------------------------------------
  function setPublishedKnowledge(items) {
    publishedKnowledgeItems = Array.isArray(items) ? items : [];
    renderKnowledgeLibraryPanel();
  }

  function renderKnowledgeLibraryPanel() {
    const rootEl = $('library-root');
    if (!rootEl || !bridge) return;
    const state = bridge.getState();
    const bookmarks = state.libraryBookmarks || {};
    const readMap = state.libraryRead || {};
    const baseItems = Array.isArray(root.HSK_KNOWLEDGE_DATA) ? root.HSK_KNOWLEDGE_DATA : [];
    if (!root.HSK_KNOWLEDGE_DATA) {
      rootEl.innerHTML = '<div class="skeleton-card card"><div class="skeleton-line"></div><div class="skeleton-line short"></div><p class="muted-meta" style="margin-top:0.5rem;">Đang tải Thư viện Kiến thức...</p></div>';
      return;
    }
    const seenIds = new Set(baseItems.map((i) => i.id));
    const merged = [
      ...baseItems,
      ...(publishedKnowledgeItems || []).filter((i) => i && i.id && !seenIds.has(i.id)),
    ];

    const kw = librarySearch.trim().toLowerCase();
    const filtered = merged.filter((item) => {
      if (libraryCategory !== 'all' && item.category !== libraryCategory) return false;
      if (libraryLevelFilter !== 'all' && Number(item.level) !== Number(libraryLevelFilter)) return false;
      if (libraryFilterMode === 'bookmarked' && !bookmarks[item.id]) return false;
      if (libraryFilterMode === 'read' && !readMap[item.id]) return false;
      if (kw) {
        const hay = `${item.title || ''} ${item.hanzi || ''} ${item.pinyin || ''} ${item.summary || ''} ${item.content || ''} ${(item.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(kw)) return false;
      }
      return true;
    });

    const catTabs = [
      { id: 'all', label: `Tất cả (${merged.length})` },
      { id: 'language', label: 'Ngôn ngữ & Thành ngữ' },
      { id: 'hsk', label: 'Kiến thức HSK 3.0' },
      { id: 'culture', label: 'Văn hóa Trung Hoa' },
      { id: 'resources', label: 'Tài nguyên mở' },
    ];
    const catNameMap = {
      language: 'Ngôn ngữ',
      hsk: 'HSK 3.0',
      culture: 'Văn hóa',
      resources: 'Tài nguyên mở',
    };

    const cardsHtml = filtered.length
      ? filtered
          .map((item) => {
            const isBookmarked = Boolean(bookmarks[item.id]);
            const isRead = Boolean(readMap[item.id]);
            const exHtml = (item.examples || [])
              .map(
                (ex) => `
              <div class="kl-example-box">
                <div>
                  <div class="hanzi-sm" lang="zh-Hans">${esc(ex.hanzi)}</div>
                  ${ex.pinyin ? `<div class="muted-meta pinyin-toggleable">${esc(ex.pinyin)}</div>` : ''}
                  ${ex.meaning ? `<div class="muted-meta">${esc(ex.meaning)}</div>` : ''}
                </div>
                <button type="button" class="btn btn-outline btn-xs" data-kl-speak="${esc(ex.hanzi)}">${ico('volume', 14)} </button>
              </div>
            `
              )
              .join('');

            const relHtml = (item.relatedVocab || []).length
              ? `<div class="kl-related-row">
                  ${item.relatedVocab
                    .map(
                      (rv) => `
                    <button type="button" class="btn btn-outline btn-xs" data-kl-save-vocab="${esc(rv.hanzi)}|${esc(rv.pinyin || '')}|${esc(rv.meaning || '')}|${Number(item.level) || 1}" title="Lưu vào Bộ từ cá nhân">
                      ${esc(rv.hanzi)} (${esc(rv.meaning || '')})
                    </button>
                  `
                    )
                    .join('')}
                </div>`
              : '';

            const srcUrlHtml =
              item.sourceUrl && /^https?:\/\//i.test(item.sourceUrl)
                ? ` · <a href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">Nguồn tham khảo ↗</a>`
                : '';

            return `
              <article class="card library-card">
                <div class="unit-card-head">
                  <div style="display:flex;flex-wrap:wrap;gap:0.35rem;align-items:center;">
                    <span class="pill-badge">${esc(catNameMap[item.category] || item.category)}</span>
                    <span class="pill-badge">HSK ${Number(item.level) || 1}</span>
                  </div>
                  <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
                    <button type="button" class="btn ${isBookmarked ? 'btn-primary' : 'btn-outline'} btn-xs" data-kl-bookmark="${esc(item.id)}">
                      ${isBookmarked ? 'Đã lưu' : '☆ Lưu'}
                    </button>
                    <button type="button" class="btn ${isRead ? 'btn-jade' : 'btn-outline'} btn-xs" data-kl-read="${esc(item.id)}">
                      ${isRead ? 'Đã đọc' : '○ Đánh dấu đọc'}
                    </button>
                    <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="knowledge:${esc(item.id)}:${Number(item.level) || 1}" title="Báo lỗi mục kiến thức">
                      ${ico('flag', 14)} Báo lỗi
                    </button>
                  </div>
                </div>
                <h3 class="unit-title" style="margin:0.35rem 0 0.25rem;">${esc(item.title)}</h3>
                ${
                  item.hanzi
                    ? `<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                        <strong class="hanzi-sm" lang="zh-Hans">${esc(item.hanzi)}</strong>
                        ${item.pinyin ? `<span class="muted-meta pinyin-toggleable">${esc(item.pinyin)}</span>` : ''}
                        <button type="button" class="btn btn-outline btn-xs" data-kl-speak="${esc(item.hanzi)}">${ico('volume', 14)} Nghe</button>
                      </div>`
                    : ''
                }
                <p style="margin:0 0 0.4rem;"><strong>${esc(item.summary)}</strong></p>
                <p class="muted-meta" style="margin:0 0 0.55rem;">${esc(item.content)}</p>
                ${exHtml}
                ${relHtml}
                <div class="kl-source-foot muted-meta">
                  Nguồn: ${esc(item.source || 'Biên soạn HSK Hub')}${srcUrlHtml}
                </div>
              </article>
            `;
          })
          .join('')
      : '<div class="card"><p class="muted-meta">Không tìm thấy mục kiến thức phù hợp bộ lọc hiện tại.</p></div>';

    rootEl.innerHTML = `
      <div class="card" style="padding:1rem 1.1rem; margin-bottom:1rem;">
        <div class="unit-sec-head">
          <div>
            <h2 class="section-heading" style="margin:0;">${ico('book-open', 14)} Thư viện Kiến thức Trung Hoa &amp; HSK 3.0</h2>
            <p class="muted-meta" style="margin:0.25rem 0 0;">Thành ngữ, phân biệt từ đồng nghĩa, chiến lược HSK, văn hóa Trung Hoa và nguồn học mở tin cậy.</p>
          </div>
          <span class="pill-badge">${filtered.length}/${merged.length} mục</span>
        </div>
        <div class="pinyin-subtabs" role="tablist" aria-label="Danh mục Thư viện">
          ${catTabs
            .map(
              (t) =>
                `<button type="button" class="btn ${libraryCategory === t.id ? 'btn-primary' : 'btn-outline'} btn-sm" data-kl-cat="${esc(t.id)}">${esc(t.label)}</button>`
            )
            .join('')}
        </div>
        <div class="toolbar-group" style="flex-wrap:wrap;">
          <input type="search" id="kl-search-input" class="form-input" style="flex:1 1 200px;" placeholder="Tìm thành ngữ, từ đồng nghĩa, văn hóa..." value="${esc(librarySearch)}" />
          <select id="kl-level-select" class="form-select" aria-label="Lọc theo cấp độ HSK">
            <option value="all" ${libraryLevelFilter === 'all' ? 'selected' : ''}>Tất cả cấp HSK</option>
            ${[1, 2, 3, 4, 5, 6].map((l) => `<option value="${l}" ${String(libraryLevelFilter) === String(l) ? 'selected' : ''}>HSK ${l}</option>`).join('')}
          </select>
          <select id="kl-mode-select" class="form-select" aria-label="Lọc theo trạng thái">
            <option value="all" ${libraryFilterMode === 'all' ? 'selected' : ''}>Tất cả bài</option>
            <option value="bookmarked" ${libraryFilterMode === 'bookmarked' ? 'selected' : ''}>Đã lưu yêu thích</option>
            <option value="read" ${libraryFilterMode === 'read' ? 'selected' : ''}>Đã đọc</option>
          </select>
        </div>
      </div>
      <div class="library-grid">${cardsHtml}</div>
    `;
  }

  // --------------------------------------------------------------------------
  // 7. Notifications & Weekly Goals (P3.2)
  // --------------------------------------------------------------------------
  function updateNotificationBadge() {
    const badge = $('notif-badge');
    if (!badge || !bridge || !root.HSKCore) return;
    const state = bridge.getState();
    const levelData = bridge.getLevelData(state.activeLevel);
    const items = root.HSKCore.buildNotifications(state, levelData);
    const unread = items.filter((n) => !n.read).length;
    badge.textContent = String(unread);
    badge.classList.toggle('hidden', unread === 0);
  }

  function openNotificationsModal() {
    const modal = $('modal-notifications');
    if (!modal || !bridge || !root.HSKCore) return;
    renderNotificationsModalBody();
    modal.classList.remove('hidden');
  }

  function closeNotificationsModal() {
    $('modal-notifications')?.classList.add('hidden');
  }

  function renderNotificationsModalBody() {
    const body = $('notifications-modal-body');
    if (!body || !bridge || !root.HSKCore) return;
    const state = bridge.getState();
    const levelData = bridge.getLevelData(state.activeLevel);
    const items = root.HSKCore.buildNotifications(state, levelData);
    const prof = state.profile || root.HSKCore.getDefaultProfile();

    const listHtml = items.length
      ? items
          .map(
            (n) => `
          <div class="notif-item ${n.read ? 'is-read' : 'is-unread'}">
            <div class="notif-item-copy">
              <strong>${esc(n.title)}</strong>
              <p class="muted-meta">${esc(n.body)}</p>
            </div>
            <div class="toolbar-group">
              <button type="button" class="btn btn-primary btn-xs" data-notif-go="${esc(n.actionTab)}" data-notif-id="${esc(n.id)}">Đi tới</button>
              <button type="button" class="btn btn-outline btn-xs" data-notif-read="${esc(n.id)}">${n.read ? 'Đã đọc' : '✓ Đánh dấu'}</button>
            </div>
          </div>`
          )
          .join('')
      : '<div class="empty-state">Không có thông báo nào chưa xử lý!</div>';

    body.innerHTML = `
      <div class="notif-list">${listHtml}</div>
      <div class="notif-goals-editor">
        <h4>Điều chỉnh mục tiêu nhanh</h4>
        <div class="mock-config-grid">
          <div class="form-field">
            <label for="notif-goal-cards">Thẻ SRS/ngày</label>
            <input type="number" id="notif-goal-cards" class="form-input" min="5" max="200" value="${Number(prof.dailyGoalCards) || 20}" />
          </div>
          <div class="form-field">
            <label for="notif-goal-days">Ngày/tuần</label>
            <input type="number" id="notif-goal-days" class="form-input" min="1" max="7" value="${Number(prof.weeklyGoalDays) || 5}" />
          </div>
        </div>
        <div class="placement-save-row">
          <button type="button" class="btn btn-jade btn-sm" id="btn-save-notif-goals">Lưu mục tiêu</button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 8. Admin Advanced Console (P2.3: Content Review, Audit Logs, AI Usage)
  // --------------------------------------------------------------------------
  function openAdminConsoleModal() {
    if (!bridge?.isAdmin()) {
      bridge?.showToast('Chỉ Admin mới có quyền truy cập.', 'error');
      return;
    }
    const modal = $('modal-admin-console');
    if (!modal) return;
    modal.classList.remove('hidden');
    loadAdminConsoleTab(adminConsoleTab);
  }

  function closeAdminConsoleModal() {
    $('modal-admin-console')?.classList.add('hidden');
  }

  async function loadAdminConsoleTab(tabName) {
    adminConsoleTab = tabName || 'reviews';
    const body = $('admin-console-body');
    if (!body) return;

    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      const active = btn.dataset.adminTab === adminConsoleTab;
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-outline', !active);
    });

    body.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';

    if (adminConsoleTab === 'reviews') {
      const res = await apiFetch('/admin/content-reviews', { admin: true });
      const items = res?.ok ? res.data?.items || [] : [];
      body.innerHTML = `
        <div class="admin-console-toolbar">
          <button type="button" class="btn btn-primary btn-sm" id="btn-admin-create-draft">${ico('plus', 14)} Tạo bản nháp kiểm duyệt (HSK ${bridge.getState().activeLevel})</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-admin-refresh-console">${ico('refresh', 14)} Làm mới</button>
        </div>
        <div class="admin-users-list">
          ${
            items.length
              ? items
                  .map(
                    (it) => `
                  <div class="admin-user-card">
                    <div class="admin-user-top">
                      <strong>HSK ${it.level} · ${esc(it.title)}</strong>
                      <span class="pill-badge">${esc(it.status)}</span>
                    </div>
                    <div class="muted-meta">Loại: ${esc(it.content_type)} · Duyệt bởi: ${esc(it.reviewed_by || 'Chưa duyệt')}</div>
                    <div class="admin-user-actions">
                      <button type="button" class="btn btn-outline btn-xs" data-review-status="${esc(it.id)}:reviewed">✓ Đã rà soát</button>
                      <button type="button" class="btn btn-jade btn-xs" data-review-status="${esc(it.id)}:published">${ico('compass', 14)} Xuất bản</button>
                      <button type="button" class="btn btn-outline btn-xs" data-review-status="${esc(it.id)}:rejected">✕ Từ chối</button>
                    </div>
                  </div>`
                  )
                  .join('')
              : '<div class="admin-user-empty">Chưa có học liệu nào trong hàng đợi kiểm duyệt.</div>'
          }
        </div>
      `;
      return;
    }

    if (adminConsoleTab === 'reports') {
      const filterStatus = window.__hskAdminReportFilter || 'open';
      const res = await apiFetch(`/admin/content-reports?status=${encodeURIComponent(filterStatus)}`, { admin: true });
      const reports = res?.ok ? res.data?.reports || [] : [];
      const statuses = [
        { id: 'open', label: 'Chờ xử lý' },
        { id: 'triaged', label: 'Đang xem' },
        { id: 'fixed', label: 'Đã sửa' },
        { id: 'dismissed', label: 'Bỏ qua' },
        { id: 'all', label: 'Tất cả' },
      ];
      body.innerHTML = `
        <div class="admin-console-toolbar" style="flex-wrap:wrap;">
          ${statuses
            .map(
              (st) =>
                `<button type="button" class="btn ${filterStatus === st.id ? 'btn-primary' : 'btn-outline'} btn-xs" data-report-filter="${esc(st.id)}">${esc(st.label)}</button>`
            )
            .join('')}
          <button type="button" class="btn btn-outline btn-xs" id="btn-admin-refresh-console">${ico('refresh', 14)} Làm mới</button>
        </div>
        <div class="admin-users-list">
          ${
            reports.length
              ? reports
                  .map(
                    (r) => `
                  <div class="admin-user-card">
                    <div class="admin-user-top">
                      <strong>[${esc(r.itemType)}] ${esc(r.itemId)} · HSK ${Number(r.level) || 0}</strong>
                      <span class="pill-badge">${esc(r.status)} · ${esc(r.errorType)}</span>
                    </div>
                    <div class="muted-meta">${esc(r.note || 'Không có ghi chú')} · v${esc(r.contentVersion || '1.1.0')} · ${new Date(r.createdAt).toLocaleString('vi-VN')}</div>
                    <div class="admin-user-actions">
                      <button type="button" class="btn btn-outline btn-xs" data-report-status="${esc(r.id)}:triaged">Đang kiểm tra</button>
                      <button type="button" class="btn btn-jade btn-xs" data-report-status="${esc(r.id)}:fixed">${ico('check-circle', 14)} Đã sửa</button>
                      <button type="button" class="btn btn-outline btn-xs" data-report-status="${esc(r.id)}:dismissed">✕ Bỏ qua</button>
                    </div>
                  </div>`
                  )
                  .join('')
              : '<div class="admin-user-empty">Không có báo lỗi nội dung nào trong mục này.</div>'
          }
        </div>
      `;
      return;
    }

    if (adminConsoleTab === 'cms') {
      const [itemsRes, verRes] = await Promise.all([
        apiFetch('/admin/cms/items', { admin: true }),
        apiFetch('/admin/cms/versions', { admin: true }),
      ]);
      const items = itemsRes?.ok ? itemsRes.data?.items || [] : [];
      const versions = verRes?.ok ? verRes.data?.versions || [] : [];
      const curLvl = bridge.getState().activeLevel || 1;
      body.innerHTML = `
        <div class="cms-form-card card">
          <h4>${ico('plus', 14)} Thêm học liệu CMS chuẩn HSK 3.0 (GF0025-2021)</h4>
          <div class="mock-config-grid">
            <div class="form-field"><label for="cms-level">Cấp độ HSK 3.0</label>
              <select id="cms-level" class="form-select">${[1, 2, 3, 4, 5, 6].map((l) => `<option value="${l}" ${l === curLvl ? 'selected' : ''}>HSK ${l}</option>`).join('')}</select>
            </div>
            <div class="form-field"><label for="cms-type">Loại học liệu</label>
              <select id="cms-type" class="form-select">
                <option value="vocab">Từ vựng (vocab)</option>
                <option value="grammar">Ngữ pháp (grammar)</option>
                <option value="news">Bài đọc (news)</option>
                <option value="mock">Câu thi thử (mock)</option>
              </select>
            </div>
            <div class="form-field"><label for="cms-topic">Chủ đề</label><input id="cms-topic" class="form-input" value="Đời sống" maxlength="60" /></div>
            <div class="form-field"><label for="cms-title">Hán tự / Tiêu đề</label><input id="cms-title" class="form-input" placeholder="Ví dụ: 人工智能" maxlength="160" /></div>
            <div class="form-field"><label for="cms-pinyin">Pinyin / Cấu trúc</label><input id="cms-pinyin" class="form-input" placeholder="réngōng zhìnéng" maxlength="160" /></div>
            <div class="form-field"><label for="cms-meaning">Nghĩa / Giải thích</label><input id="cms-meaning" class="form-input" placeholder="Trí tuệ nhân tạo" maxlength="200" /></div>
          </div>
          <div class="toolbar-group">
            <button type="button" id="btn-cms-create" class="btn btn-primary btn-sm">${ico('save', 14)} Lưu &amp; Xuất bản CMS</button>
            <button type="button" id="btn-cms-publish-version" class="btn btn-jade btn-sm">${ico('bookmark', 14)} Đóng gói phiên bản HSK ${curLvl}</button>
          </div>
        </div>
        ${versions.length ? `<div class="muted-meta" style="margin:0.5rem 0;">Phiên bản gần nhất: ${versions.slice(0, 3).map((v) => `${esc(v.version_tag)} (HSK ${v.level})`).join(' · ')}</div>` : ''}
        <div class="admin-users-list">
          ${
            items.length
              ? items
                  .map(
                    (it) => `
                  <div class="admin-user-card">
                    <div class="admin-user-top">
                      <strong>HSK ${it.level} · [${esc(it.item_type)}] ${esc(it.title)}</strong>
                      <span class="pill-badge">${esc(it.status)} · v${it.version || 1}</span>
                    </div>
                    <div class="muted-meta">${esc(it.source_label)} · Chủ đề: ${esc(it.topic || 'Tổng hợp')}</div>
                    <div class="admin-user-actions">
                      <button type="button" class="btn btn-jade btn-xs" data-cms-status="${esc(it.id)}:published">${ico('compass', 14)} Xuất bản</button>
                      <button type="button" class="btn btn-outline btn-xs" data-cms-status="${esc(it.id)}:draft">${ico('file-text', 14)} Nháp</button>
                      <button type="button" class="btn btn-outline btn-xs" data-cms-delete="${esc(it.id)}">${ico('trash', 14)} Xóa</button>
                    </div>
                  </div>`
                  )
                  .join('')
              : '<div class="admin-user-empty">Chưa có mục CMS nào trên D1.</div>'
          }
        </div>
      `;
      return;
    }

    if (adminConsoleTab === 'knowledge_cms') {
      const res = await apiFetch('/admin/knowledge', { admin: true });
      const items = res?.ok ? res.data?.items || [] : [];
      const curLvl = bridge.getState().activeLevel || 1;
      const stepLabels = ['draft', 'validated', 'in_review', 'approved', 'published', 'archived'];
      body.innerHTML = `
        <div class="cms-form-card card">
          <h4>${ico('book-open', 14)} Quản lý Thư viện Kiến thức D1 (6 bước kiểm duyệt)</h4>
          <div class="mock-config-grid">
            <div class="form-field"><label for="kl-cms-cat">Chuyên mục</label>
              <select id="kl-cms-cat" class="form-select">
                <option value="language">Ngôn ngữ &amp; Thành ngữ</option>
                <option value="hsk">Kiến thức &amp; Chiến lược HSK 3.0</option>
                <option value="culture">Văn hóa Trung Hoa</option>
                <option value="resources">Tài nguyên mở</option>
              </select>
            </div>
            <div class="form-field"><label for="kl-cms-level">Cấp độ</label>
              <select id="kl-cms-level" class="form-select">${[0, 1, 2, 3, 4, 5, 6].map((l) => `<option value="${l}" ${l === curLvl ? 'selected' : ''}>${l === 0 ? 'Cấp 0 Pinyin' : `HSK ${l}`}</option>`).join('')}</select>
            </div>
            <div class="form-field"><label for="kl-cms-title">Tiêu đề bài viết</label><input id="kl-cms-title" class="form-input" placeholder="Ví dụ: Phân biệt 二 và 两 chuẩn HSK 3.0" maxlength="200" /></div>
            <div class="form-field"><label for="kl-cms-source">Nguồn tham khảo</label><input id="kl-cms-source" class="form-input" value="HSK 3.0 (GF0025-2021) · Biên soạn HSK Hub" maxlength="120" /></div>
            <div class="form-field"><label for="kl-cms-url">URL nguồn (https://)</label><input id="kl-cms-url" class="form-input" value="https://www.chinesetest.cn/" maxlength="250" /></div>
            <div class="form-field"><label for="kl-cms-status">Trạng thái 6 bước</label>
              <select id="kl-cms-status" class="form-select">${stepLabels.map((st) => `<option value="${st}" ${st === 'published' ? 'selected' : ''}>${st}</option>`).join('')}</select>
            </div>
          </div>
          <div class="form-field"><label for="kl-cms-content">Nội dung chuyên khảo (&gt;= 40 ký tự)</label>
            <textarea id="kl-cms-content" class="essay-textarea" rows="4" placeholder="Nhập nội dung phân tích chi tiết, ví dụ và mẹo ghi nhớ..."></textarea>
          </div>
          <button type="button" id="btn-kl-cms-create" class="btn btn-primary btn-sm">${ico('save', 14)} Lưu bài Thư viện lên D1</button>
        </div>
        <div class="admin-users-list">
          ${
            items.length
              ? items
                  .map(
                    (it) => `
                  <div class="admin-user-card">
                    <div class="admin-user-top">
                      <strong>[${esc(it.category)}] HSK ${Number(it.level) || 0} · ${esc(it.title)}</strong>
                      <span class="pill-badge">${esc(it.status)}</span>
                    </div>
                    <div class="muted-meta">${esc(it.source_label)} · ${String(it.content || '').length} ký tự</div>
                    <div class="admin-user-actions">
                      ${stepLabels.map((st) => `<button type="button" class="btn ${it.status === st ? 'btn-primary' : 'btn-outline'} btn-xs" data-kl-cms-status="${esc(it.id)}:${st}">${st}</button>`).join('')}
                      <button type="button" class="btn btn-outline btn-xs" data-kl-cms-delete="${esc(it.id)}">${ico('trash', 14)} Xóa</button>
                    </div>
                  </div>`
                  )
                  .join('')
              : '<div class="admin-user-empty">Chưa có bài Thư viện bổ sung trên D1 (60 bài tĩnh đã sẵn sàng Offline).</div>'
          }
        </div>
      `;
      return;
    }

    if (adminConsoleTab === 'audit') {
      const res = await apiFetch('/admin/audit-logs', { admin: true });
      const logs = res?.ok ? res.data?.logs || [] : [];
      body.innerHTML = logs.length
        ? `<div class="admin-users-list">${logs
            .map(
              (l) => `
            <div class="admin-user-card">
              <div class="admin-user-top">
                <strong>${esc(l.action)}</strong>
                <span class="muted-meta">${new Date(l.created_at).toLocaleString('vi-VN')}</span>
              </div>
              <div class="muted-meta">Admin: ${esc(l.admin_actor)} · Đối tượng: ${esc(l.target_type || '-')} ${esc(l.target_id || '')}</div>
            </div>`
            )
            .join('')}</div>`
        : '<div class="admin-user-empty">Chưa có nhật ký thao tác Admin.</div>';
      return;
    }

    const res = await apiFetch('/admin/ai-usage', { admin: true });
    const summary = res?.ok ? res.data?.summary || [] : [];
    body.innerHTML = summary.length
      ? `<div class="admin-users-list">${summary
          .map(
            (row) => `
          <div class="admin-user-card">
            <div class="admin-user-top">
              <strong>${esc(row.feature)} (${esc(row.model)})</strong>
              <span class="pill-badge">HTTP ${row.status_code} · ${row.calls} lượt</span>
            </div>
            <div class="muted-meta">Độ trễ trung bình: ${row.avg_latency_ms || 0} ms</div>
          </div>`
          )
          .join('')}</div>`
      : '<div class="admin-user-empty">Chưa có dữ liệu gọi Gemini AI trong 7 ngày qua.</div>';
  }

  // --------------------------------------------------------------------------
  // Events & Lifecycle
  // --------------------------------------------------------------------------
  function bindPlatformEvents() {
    if (initialized) return;
    initialized = true;

    $('btn-open-placement')?.addEventListener('click', openPlacementModal);
    $('btn-close-placement-modal')?.addEventListener('click', closePlacementModal);
    $('modal-placement')?.addEventListener('click', (e) => {
      if (e.target === $('modal-placement')) closePlacementModal();
    });

    $('btn-close-unit-modal')?.addEventListener('click', closeUnitModal);
    $('modal-unit-lesson')?.addEventListener('click', (e) => {
      if (e.target === $('modal-unit-lesson')) closeUnitModal();
    });

    $('btn-notifications')?.addEventListener('click', openNotificationsModal);
    $('btn-close-notif-modal')?.addEventListener('click', closeNotificationsModal);
    $('modal-notifications')?.addEventListener('click', (e) => {
      if (e.target === $('modal-notifications')) closeNotificationsModal();
    });

    $('btn-admin-console')?.addEventListener('click', openAdminConsoleModal);
    $('btn-close-admin-console')?.addEventListener('click', closeAdminConsoleModal);
    $('modal-admin-console')?.addEventListener('click', (e) => {
      if (e.target === $('modal-admin-console')) closeAdminConsoleModal();
    });

    // Dashboard delegation
    $('dashboard-action-root')?.addEventListener('click', (e) => {
      if (e.target.closest('#btn-dash-placement')) {
        openPlacementModal();
        return;
      }
      if (e.target.closest('#btn-start-recovery-batch')) {
        bridge.switchTab('flashcards');
        return;
      }
      const compBtn = e.target.closest('[data-companion-pack]');
      if (compBtn) {
        const mins = Number(compBtn.dataset.companionPack) || 10;
        const state = bridge.getState();
        const data = bridge.getLevelData(state.activeLevel);
        const now = Date.now();
        const dueCount = (data.vocab || []).filter((v) => !state.srs?.[v.id] || (Number(state.srs[v.id].nextReview) || 0) <= now).length;
        const slot = $('companion-pack-slot');
        if (slot) {
          slot.classList.remove('hidden');
          slot.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';
        }
        const plan = root.HSKAiService?.buildRuleBasedCompanionFallback
          ? root.HSKAiService.buildRuleBasedCompanionFallback({ packMinutes: mins, dueCount })
          : { packMinutes: mins, title: `Gói phục hồi ${mins} phút`, steps: ['Ôn 10 thẻ SRS đến hạn.'] };
        if (!Array.isArray(state.recoveryPlans)) state.recoveryPlans = [];
        state.recoveryPlans.unshift({ id: `rec-${now}`, packMinutes: mins, ...plan, createdAt: now });
        state.recoveryPlans = state.recoveryPlans.slice(0, 10);
        bridge.saveState();
        bgPostUser('/user/recovery-plans', { packMinutes: mins, plan });
        if (slot) {
          slot.innerHTML = `
            <div class="ai-tutor-box">
              <strong>${ico('compass', 14)} ${esc(plan.title)}</strong>
              <ul>${(plan.steps || []).map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
            </div>`;
        }
        bridge.showToast(`Đã mở gói phục hồi ${mins} phút nhẹ nhàng!`, 'success');
        return;
      }
      if (e.target.closest('#btn-save-contract')) {
        const state = bridge.getState();
        const mins = Math.min(1200, Math.max(15, Number($('contract-weekly-mins')?.value) || 100));
        const days = Math.min(7, Math.max(1, Number($('contract-weekly-days')?.value) || 5));
        const focusSkill = $('contract-focus-skill')?.value || 'balanced';
        const note = ($('contract-note')?.value || '').trim().slice(0, 280);
        state.contract = {
          weeklyMinutesGoal: mins,
          weeklyDaysGoal: days,
          focusSkill,
          note,
          updatedAt: Date.now(),
        };
        if (state.profile) {
          state.profile.weeklyGoalDays = days;
        }
        bridge.saveState();
        bgPutUser('/user/contract', state.contract);
        renderDashboardActionPanel();
        bridge.showToast('Đã lưu cam kết học tập tuần!', 'success');
        return;
      }
      if (e.target.closest('#btn-add-journal')) {
        const inputEl = $('journal-input');
        const text = (inputEl?.value || '').trim().slice(0, 600);
        if (!text) {
          bridge.showToast('Hãy viết vài dòng cảm nhận trước khi lưu nhật ký.', 'warning');
          return;
        }
        const tagsRaw = ($('journal-tags')?.value || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 6);
        const state = bridge.getState();
        const entry = {
          id: `j-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          dateKey: root.HSKCore.formatDateKey(Date.now()),
          text,
          tags: tagsRaw,
          createdAt: Date.now(),
        };
        if (!Array.isArray(state.journals)) state.journals = [];
        state.journals.unshift(entry);
        state.journals = state.journals.slice(0, 60);
        bridge.saveState();
        bgPostUser('/user/journals', entry);
        renderDashboardActionPanel();
        bridge.showToast('Đã lưu ghi chú nhật ký!', 'success');
        return;
      }
      const delJournalBtn = e.target.closest('[data-del-journal]');
      if (delJournalBtn) {
        const jId = delJournalBtn.dataset.delJournal;
        const state = bridge.getState();
        state.journals = (state.journals || []).filter((j) => j.id !== jId);
        bridge.saveState();
        if (!bridge.isAdmin() && bridge.getAuthToken()) {
          apiFetch(`/user/journals/${encodeURIComponent(jId)}`, { method: 'DELETE' }).catch(() => {});
        }
        renderDashboardActionPanel();
        return;
      }
      const goBtn = e.target.closest('[data-dash-go]');
      if (!goBtn) return;
      const target = goBtn.dataset.dashGo;
      if (target === 'placement') {
        openPlacementModal();
      } else if (target === 'mocktest-mistakes') {
        bridge.switchTab('mocktest');
        $('btn-open-mistakes')?.click();
      } else {
        bridge.switchTab(target);
      }
    });

    // Placement Modal delegation
    $('placement-modal-body')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-pl-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.plSpeak, 1.0);
        return;
      }
      const optBtn = e.target.closest('[data-pl-q]');
      if (optBtn) {
        const qId = optBtn.dataset.plQ;
        placementAnswers[qId] = Number(optBtn.dataset.plOpt);
        renderPlacementModalBody();
        return;
      }
      if (e.target.closest('#btn-save-onboarding-only')) {
        const state = bridge.getState();
        state.profile = readOnboardingInputs();
        bridge.saveState();
        bgPutUser('/user/profile', { currentLevel: state.activeLevel, ...state.profile });
        bridge.renderAll();
        closePlacementModal();
        bridge.showToast('Đã lưu mục tiêu học tập!', 'success');
        return;
      }
      if (e.target.closest('#btn-submit-placement')) {
        const res = root.HSKCurriculum.evaluatePlacementAttempt(placementAnswers);
        placementResult = res;
        const state = bridge.getState();
        const prof = readOnboardingInputs();
        state.profile = prof;
        state.placementHistory = [
          { ...res, createdAt: Date.now() },
          ...(Array.isArray(state.placementHistory) ? state.placementHistory : []),
        ].slice(0, 20);
        bridge.saveState();
        bgPutUser('/user/profile', { currentLevel: res.recommendedLevel, ...prof });
        bgPostUser('/user/placement', {
          recommendedLevel: res.recommendedLevel,
          score: res.score,
          total: res.total,
          breakdown: res.perSkill,
        });
        renderPlacementModalBody();
        bridge.renderAll();
        return;
      }
      if (e.target.closest('#btn-apply-placement-level')) {
        const state = bridge.getState();
        const targetLvl = Number(placementResult?.recommendedLevel ?? state.activeLevel);
        closePlacementModal();
        if (targetLvl === 0) {
          bridge.switchTab('pinyin');
          bridge.showToast('Đã chuyển sang Cấp 0 (Pinyin & Thanh điệu) theo kết quả kiểm tra!', 'success');
        } else if (bridge.setLevel) {
          Promise.resolve(bridge.setLevel(targetLvl)).then(() => {
            bridge.switchTab('learn');
            bridge.showToast(`Đã chuyển sang lộ trình HSK ${targetLvl}!`, 'success');
          });
        } else {
          state.activeLevel = targetLvl;
          bridge.saveState();
          bridge.renderAll();
          bridge.switchTab('learn');
          bridge.showToast(`Đã chuyển sang lộ trình HSK ${targetLvl}!`, 'success');
        }
        return;
      }
      if (e.target.closest('#btn-retry-placement')) {
        placementAnswers = {};
        placementResult = null;
        renderPlacementModalBody();
      }
    });

    // Learning Path delegation
    $('learning-path-root')?.addEventListener('click', (e) => {
      if (e.target.closest('[data-open-pinyin-lab]')) {
        bridge.switchTab('pinyin');
        return;
      }
      const btn = e.target.closest('[data-open-unit]');
      if (btn) openUnitModal(btn.dataset.openUnit, btn.dataset.openUnitTab || null);
    });

    // Pinyin Lab delegation
    $('pinyin-lab-root')?.addEventListener('click', (e) => {
      const secBtn = e.target.closest('[data-py-sec]');
      if (secBtn) {
        pinyinSection = secBtn.dataset.pySec || 'tones';
        renderPinyinPanel();
        return;
      }
      const speedBtn = e.target.closest('[data-py-speed]');
      if (speedBtn) {
        pinyinSpeed = Number(speedBtn.dataset.pySpeed) || 1.0;
        renderPinyinPanel();
        return;
      }
      if (e.target.closest('#btn-py-download-offline')) {
        bridge.downloadPinyinOfflinePack?.();
        return;
      }
      const sandhiBtn = e.target.closest('[data-sandhi-rule]');
      if (sandhiBtn) {
        const rIdx = Number(sandhiBtn.dataset.sandhiRule);
        const eIdx = Number(sandhiBtn.dataset.sandhiEx);
        const pyData = root.HSK_PINYIN_DATA;
        const rule = pyData?.sandhiRules?.[rIdx];
        const ex = rule?.examples?.[eIdx];
        if (!ex) return;

        const clearAllSandhiHighlights = () => {
          $('pinyin-lab-root')
            ?.querySelectorAll('.sandhi-ex-btn')
            .forEach((btn) => {
              btn.classList.remove('is-playing-sandhi', 'is-beat-1', 'is-beat-2');
              btn.querySelectorAll('.sandhi-syl').forEach((s) => s.classList.remove('is-speaking-syl'));
              btn.querySelectorAll('.sandhi-spoken-group').forEach((g) => g.classList.remove('is-speaking-spoken'));
              const st = btn.querySelector('[data-sandhi-status]');
              if (st && st.dataset.defaultLabel) st.textContent = st.dataset.defaultLabel;
            });
        };

        clearAllSandhiHighlights();
        const statusEl = sandhiBtn.querySelector('[data-sandhi-status]');
        if (statusEl && !statusEl.dataset.defaultLabel) {
          statusEl.dataset.defaultLabel = statusEl.textContent;
        }

        const playFn = bridge.speakSandhiContrast;
        if (typeof playFn === 'function') {
          playFn(ex, {
            rate: 0.85,
            pauseMs: 400,
            onStart: () => {
              sandhiBtn.classList.add('is-playing-sandhi');
            },
            onStep: (step) => {
              sandhiBtn.classList.remove('is-beat-1', 'is-beat-2');
              sandhiBtn.querySelectorAll('.sandhi-syl').forEach((s) => s.classList.remove('is-speaking-syl'));
              sandhiBtn.querySelectorAll('.sandhi-spoken-group').forEach((g) => g.classList.remove('is-speaking-spoken'));
              if (step.beat === 1) {
                sandhiBtn.classList.add('is-beat-1');
                const sylEl = sandhiBtn.querySelector(`.sandhi-syl[data-syl-idx="${step.syllableIndex}"]`);
                if (sylEl) sylEl.classList.add('is-speaking-syl');
              } else {
                sandhiBtn.classList.add('is-beat-2');
                const spEl = sandhiBtn.querySelector('.sandhi-spoken-group');
                if (spEl) spEl.classList.add('is-speaking-spoken');
              }
              if (statusEl && step.label) statusEl.textContent = step.label;
            },
            onEnd: clearAllSandhiHighlights,
            onError: clearAllSandhiHighlights,
          });
        } else {
          bridge.speakChinese(ex.hanzi, 0.85);
        }
        return;
      }
      const audioBtn = e.target.closest('[data-py-audio]');
      if (audioBtn) {
        $('pinyin-lab-root')?.querySelectorAll('.is-playing-tone').forEach((el) => el.classList.remove('is-playing-tone'));
        const url = audioBtn.dataset.pyAudio;
        const fallback = audioBtn.dataset.pySpeak || '';
        if (url && typeof bridge.playStaticAudio === 'function') {
          bridge.playStaticAudio(url, {
            rate: pinyinSpeed,
            fallbackText: fallback,
            gainBoost: 1.85,
            onStart: () => audioBtn.classList.add('is-playing-tone'),
            onEnd: () => audioBtn.classList.remove('is-playing-tone'),
            onError: () => audioBtn.classList.remove('is-playing-tone'),
          });
        } else if (fallback) {
          bridge.speakChinese(fallback, pinyinSpeed);
        }
        return;
      }
      const speakBtn = e.target.closest('[data-py-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.pySpeak, pinyinSpeed);
        return;
      }
      if (e.target.closest('#btn-py-reset-drill')) {
        pinyinDrillAnswers = {};
        renderPinyinPanel();
        return;
      }
      const drillBtn = e.target.closest('[data-py-drill]');
      if (drillBtn) {
        const dId = drillBtn.dataset.pyDrill;
        const oIdx = Number(drillBtn.dataset.pyOpt);
        pinyinDrillAnswers[dId] = oIdx;
        const drills = root.HSK_PINYIN_DATA?.drills || [];
        const currentDrill = drills.find((d) => d.id === dId);
        const isCorrectPick = currentDrill ? oIdx === currentDrill.answerIndex : false;
        const answeredCount = drills.filter((d) => typeof pinyinDrillAnswers[d.id] === 'number').length;
        const correctCount = drills.filter((d) => pinyinDrillAnswers[d.id] === d.answerIndex).length;
        if (answeredCount === drills.length && drills.length > 0 && correctCount >= 8) {
          const state = bridge.getState();
          state.completedLessons['pinyin-foundation'] = {
            completedAt: Date.now(),
            score: correctCount,
            total: drills.length,
          };
          bridge.recordStudyMetric({ quizzes: 1, minutes: 5 });
          bridge.saveState();
          bridge.showToast(`Hoàn thành Pinyin Cấp 0 (${correctCount}/${drills.length})!`, 'success');
          renderLearningPathPanel();
        }
        renderPinyinPanel();
        const updatedBtn = $('pinyin-lab-root')?.querySelector(
          `[data-py-drill="${dId}"][data-py-opt="${oIdx}"]`
        );
        if (updatedBtn) gameFx(updatedBtn, isCorrectPick, '+10 XP');
      }
    });

    // Unit Modal delegation
    $('unit-lesson-modal-body')?.addEventListener('input', (e) => {
      const pyInp = e.target.closest('[data-uw-pinyin-input]');
      if (pyInp && unitSkillState?.writing) {
        unitSkillState.writing.typed[pyInp.dataset.uwPinyinInput] = pyInp.value;
        return;
      }
      const grInp = e.target.closest('[data-ug-input]');
      if (grInp && unitSkillState?.grammar) {
        unitSkillState.grammar.inputs[grInp.dataset.ugInput] = grInp.value;
      }
    });

    $('unit-lesson-modal-body')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const pyInp = e.target.closest('[data-uw-pinyin-input]');
      if (pyInp) {
        e.preventDefault();
        const btn = $('unit-lesson-modal-body')?.querySelector(`[data-uw-check-pinyin="${pyInp.dataset.uwPinyinInput}"]`);
        if (btn) btn.click();
        return;
      }
      const grInp = e.target.closest('[data-ug-input]');
      if (grInp) {
        e.preventDefault();
        const btn = $('unit-lesson-modal-body')?.querySelector(`[data-ug-check="${grInp.dataset.ugInput}"]`);
        if (btn) btn.click();
      }
    });

    $('unit-lesson-modal-body')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-unit-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.unitSpeak, 1.0);
        return;
      }
      const slowBtn = e.target.closest('[data-unit-speak-slow]');
      if (slowBtn) {
        bridge.speakChinese(slowBtn.dataset.unitSpeakSlow, 0.75);
        return;
      }
      const tabBtn = e.target.closest('[data-unit-tab]');
      if (tabBtn) {
        stopUnitSpeechRec();
        unitActiveTab = tabBtn.dataset.unitTab || 'vocab';
        renderUnitModalBody();
        return;
      }
      const viewBtn = e.target.closest('[data-unit-vocab-view]');
      if (viewBtn) {
        unitVocabView = viewBtn.dataset.unitVocabView === 'list' ? 'list' : 'quiz';
        renderUnitModalBody();
        return;
      }
      const txBtn = e.target.closest('[data-toggle-ul-transcript]');
      if (txBtn && unitSkillState?.listening) {
        const qId = txBtn.dataset.toggleUlTranscript;
        unitSkillState.listening.showTranscript[qId] = !unitSkillState.listening.showTranscript[qId];
        renderUnitModalBody();
        return;
      }
      const mcqBtn = e.target.closest('[data-unit-mcq]');
      if (mcqBtn) {
        const skillKey = mcqBtn.dataset.unitMcq;
        const qId = mcqBtn.dataset.qId;
        const optIdx = Number(mcqBtn.dataset.optIdx);
        const ctx = getUnitContext();
        if (!ctx || !unitSkillState?.[skillKey]) return;
        const questions = ctx.pack[skillKey] || [];
        const q = questions.find((item) => item.id === qId);
        if (!q || typeof unitSkillState[skillKey].answers[qId] === 'number') return;

        unitSkillState[skillKey].answers[qId] = optIdx;
        const isCorrect = optIdx === q.answerIndex;
        if (skillKey === 'vocabQuiz' && isCorrect && q.vocabId) {
          const st = ctx.state;
          if (!st.srs || typeof st.srs !== 'object') st.srs = {};
          if (st.srs[q.vocabId]?.level !== 'mastered') {
            st.srs[q.vocabId] =
              root.HSKCore && typeof root.HSKCore.computeSrsRating === 'function'
                ? root.HSKCore.computeSrsRating(st.srs[q.vocabId], 'mastered', Date.now(), 'meaning')
                : { level: 'mastered', lastRated: Date.now(), nextReview: Date.now() + 7 * 86400000, intervalDays: 7, streak: 1 };
            bridge.recordStudyMetric({ cards: 1, minutes: 0 });
            bridge.saveState();
            bridge.renderAll();
          }
        }
        renderUnitModalBody();
        const updatedBtn = $('unit-lesson-modal-body')?.querySelector(
          `[data-unit-mcq="${skillKey}"][data-q-id="${qId}"][data-opt-idx="${optIdx}"]`
        );
        if (updatedBtn) gameFx(updatedBtn, isCorrect, '+10 XP');
        return;
      }
      const nextSkillBtn = e.target.closest('[data-unit-next]');
      if (nextSkillBtn) {
        const skillKey = nextSkillBtn.dataset.unitNext;
        const ctx = getUnitContext();
        if (!ctx || !unitSkillState?.[skillKey]) return;
        const list = ctx.pack[skillKey] || [];
        const st = unitSkillState[skillKey];
        if (st.index + 1 < list.length) {
          st.index += 1;
        } else {
          st.finished = true;
          let score = 0;
          if (skillKey === 'writing' || skillKey === 'speaking') {
            score = list.filter((item) => st.results[item.id]?.passed).length;
          } else {
            score = list.filter((item) => st.answers[item.id] === item.answerIndex).length;
          }
          const total = Math.max(1, list.length);
          if (score / total >= 0.6) {
            const lessonSuffix = skillKey === 'vocabQuiz' ? 'vocab' : skillKey;
            completeUnitSkillLesson(ctx.unit, lessonSuffix, { score, total });
          }
        }
        renderUnitModalBody();
        return;
      }
      const retrySkillBtn = e.target.closest('[data-unit-retry]');
      if (retrySkillBtn) {
        const skillKey = retrySkillBtn.dataset.unitRetry;
        const fresh = createInitialUnitSkillState();
        if (unitSkillState && fresh[skillKey]) {
          stopUnitSpeechRec();
          if (skillKey === 'speaking') cleanupUnitRecordings();
          unitSkillState[skillKey] = fresh[skillKey];
          renderUnitModalBody();
        }
        return;
      }
      const togglePyBtn = e.target.closest('[data-uw-toggle-py]');
      if (togglePyBtn && unitSkillState?.writing) {
        const tId = togglePyBtn.dataset.uwTogglePy;
        unitSkillState.writing.showSentencePinyin[tId] = !unitSkillState.writing.showSentencePinyin[tId];
        renderUnitModalBody();
        return;
      }
      const pickBtn = e.target.closest('[data-uw-pick]');
      if (pickBtn && unitSkillState?.writing) {
        const taskId = pickBtn.dataset.uwPick;
        const wIdx = Number(pickBtn.dataset.wIdx);
        const arr = unitSkillState.writing.reorderPicked[taskId] || [];
        if (!arr.includes(wIdx)) {
          unitSkillState.writing.reorderPicked[taskId] = [...arr, wIdx];
          renderUnitModalBody();
        }
        return;
      }
      const unpickBtn = e.target.closest('[data-uw-unpick]');
      if (unpickBtn && unitSkillState?.writing) {
        const taskId = unpickBtn.dataset.uwUnpick;
        const pos = Number(unpickBtn.dataset.pos);
        const arr = [...(unitSkillState.writing.reorderPicked[taskId] || [])];
        arr.splice(pos, 1);
        unitSkillState.writing.reorderPicked[taskId] = arr;
        renderUnitModalBody();
        return;
      }
      const clearBtn = e.target.closest('[data-uw-clear]');
      if (clearBtn && unitSkillState?.writing) {
        unitSkillState.writing.reorderPicked[clearBtn.dataset.uwClear] = [];
        renderUnitModalBody();
        return;
      }
      const checkReorderBtn = e.target.closest('[data-uw-check-reorder]');
      if (checkReorderBtn && unitSkillState?.writing) {
        const taskId = checkReorderBtn.dataset.uwCheckReorder;
        const ctx = getUnitContext();
        const task = ctx?.pack?.writing?.find((t) => t.id === taskId);
        if (!task) return;
        const picked = unitSkillState.writing.reorderPicked[taskId] || [];
        const userSentence = picked.map((wIdx) => task.words[wIdx]).join('');
        const passed = userSentence === task.correctAnswer;
        unitSkillState.writing.results[taskId] = { passed };
        renderUnitModalBody();
        const box = $('unit-lesson-modal-body')?.querySelector('.unit-feedback-box');
        if (box) gameFx(box, passed, '+15 XP');
        return;
      }
      const checkPyBtn = e.target.closest('[data-uw-check-pinyin]');
      if (checkPyBtn && unitSkillState?.writing) {
        const taskId = checkPyBtn.dataset.uwCheckPinyin;
        const ctx = getUnitContext();
        const task = ctx?.pack?.writing?.find((t) => t.id === taskId);
        if (!task) return;
        const inp = $('unit-lesson-modal-body')?.querySelector(`[data-uw-pinyin-input="${taskId}"]`);
        const rawVal = (inp ? inp.value : unitSkillState.writing.typed[taskId] || '').trim();
        unitSkillState.writing.typed[taskId] = rawVal;
        if (!rawVal) {
          bridge.showToast('Hãy gõ Pinyin hoặc chữ Hán trước khi kiểm tra.', 'warning');
          return;
        }
        const passed =
          root.HSKCurriculum.isPinyinMatch(rawVal, task.targetPinyin, { strictTone: false }) ||
          rawVal === task.targetHanzi;
        if (passed) {
          unitSkillState.writing.results[taskId] = { passed: true };
          renderUnitModalBody();
          const box = $('unit-lesson-modal-body')?.querySelector('.unit-hanzi-unlocked');
          if (box) gameFx(box, true, '+15 XP');
        } else {
          unitSkillState.writing.hintShown[taskId] = true;
          renderUnitModalBody();
          const newInp = $('unit-lesson-modal-body')?.querySelector(`[data-uw-pinyin-input="${taskId}"]`);
          if (newInp) {
            newInp.focus();
            gameFx(newInp, false);
          }
          bridge.showToast('Chưa khớp, hãy thử lại theo gợi ý Pinyin nhé!', 'info');
        }
        return;
      }
      const hintBtn = e.target.closest('[data-uw-hint]');
      if (hintBtn && unitSkillState?.writing) {
        const taskId = hintBtn.dataset.uwHint;
        unitSkillState.writing.hintShown[taskId] = true;
        renderUnitModalBody();
        return;
      }
      const revealBtn = e.target.closest('[data-uw-reveal]');
      if (revealBtn && unitSkillState?.writing) {
        const taskId = revealBtn.dataset.uwReveal;
        unitSkillState.writing.results[taskId] = { passed: false, revealed: true };
        renderUnitModalBody();
        return;
      }
      const jumpWriteBtn = e.target.closest('[data-unit-jump-write]');
      if (jumpWriteBtn) {
        const hanzi = jumpWriteBtn.dataset.unitJumpWrite;
        closeUnitModal();
        bridge.openWritingWord?.(hanzi, null);
        return;
      }
      const micBtn = e.target.closest('[data-us-mic]');
      if (micBtn && unitSkillState?.speaking) {
        const taskId = micBtn.dataset.usMic;
        if (unitSkillState.speaking.listeningMic) {
          stopUnitSpeechRec();
          renderUnitModalBody();
          return;
        }
        const ctx = getUnitContext();
        const task = ctx?.pack?.speaking?.find((t) => t.id === taskId);
        if (!task) return;

        const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
        const canRecordAudio = Boolean(
          typeof navigator !== 'undefined' &&
            navigator.mediaDevices &&
            typeof navigator.mediaDevices.getUserMedia === 'function' &&
            typeof MediaRecorder !== 'undefined'
        );

        if (!SpeechRec && !canRecordAudio) {
          bridge.showToast('Trình duyệt chưa hỗ trợ Micro hoặc ghi âm. Bạn có thể nghe mẫu, đọc to rồi bấm "Đã đọc to theo mẫu".', 'warning');
          return;
        }

        bridge.stopSpeaking();
        unitSkillState.speaking.listeningMic = true;
        renderUnitModalBody();

        // 1. Ghi âm song song để người học nghe lại chính giọng mình
        if (canRecordAudio) {
          navigator.mediaDevices
            .getUserMedia({ audio: true })
            .then((stream) => {
              if (!unitSkillState?.speaking?.listeningMic) {
                stream.getTracks().forEach((tr) => tr.stop());
                return;
              }
              unitMediaStream = stream;
              unitAudioChunks = [];
              const recAudio = new MediaRecorder(stream);
              unitMediaRecorder = recAudio;
              recAudio.ondataavailable = (ev) => {
                if (ev.data && ev.data.size > 0) unitAudioChunks.push(ev.data);
              };
              recAudio.onstop = () => {
                if (unitAudioChunks.length && unitSkillState?.speaking) {
                  const prevUrl = unitSkillState.speaking.recordings?.[taskId]?.url;
                  if (prevUrl) {
                    try {
                      URL.revokeObjectURL(prevUrl);
                    } catch (_) {}
                  }
                  const blob = new Blob(unitAudioChunks, { type: recAudio.mimeType || 'audio/webm' });
                  unitSkillState.speaking.recordings[taskId] = {
                    url: URL.createObjectURL(blob),
                    mimeType: blob.type,
                  };
                  renderUnitModalBody();
                }
                unitAudioChunks = [];
              };
              recAudio.start();
            })
            .catch(() => {});
        }

        // 2. Nhận diện giọng nói tiếng Trung và chấm từng chữ
        if (SpeechRec) {
          try {
            const rec = new SpeechRec();
            rec.lang = 'zh-CN';
            rec.interimResults = true;
            rec.continuous = false;
            unitSpeechRec = rec;

            rec.onresult = (event) => {
              let transcript = '';
              for (let i = 0; i < event.results.length; i += 1) {
                transcript += event.results[i][0]?.transcript || '';
              }
              if (!unitSkillState?.speaking) return;
              unitSkillState.speaking.transcript[taskId] = transcript.trim();
              const ev = root.HSKCurriculum.evaluateSpeakingSimilarity(
                transcript,
                task.targetHanzi,
                task.targetPinyin || ''
              );
              unitSkillState.speaking.results[taskId] = ev;
            };
            rec.onerror = (event) => {
              stopUnitSpeechRec();
              if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
                bridge.showToast('Micro chưa được cấp quyền. Hãy bật quyền Micro hoặc dùng nút "Đã đọc to theo mẫu".', 'error');
              }
              renderUnitModalBody();
            };
            rec.onend = () => {
              stopUnitSpeechRec();
              renderUnitModalBody();
            };
            rec.start();
          } catch (_) {
            if (!canRecordAudio) {
              stopUnitSpeechRec();
              bridge.showToast('Không thể khởi động Micro trên trình duyệt này.', 'error');
              renderUnitModalBody();
            }
          }
        }
        return;
      }
      const ugCheckBtn = e.target.closest('[data-ug-check]');
      if (ugCheckBtn && unitSkillState?.grammar) {
        const gId = ugCheckBtn.dataset.ugCheck;
        const ctx = getUnitContext();
        const g = ctx?.unit?.grammar?.find((item) => item.id === gId);
        if (!g) return;
        const inp = $('unit-lesson-modal-body')?.querySelector(`[data-ug-input="${gId}"]`);
        const rawVal = (inp ? inp.value : unitSkillState.grammar.inputs[gId] || '').trim();
        unitSkillState.grammar.inputs[gId] = rawVal;
        const evalRes = root.HSKCurriculum.evaluateGrammarSentence(rawVal, g);
        unitSkillState.grammar.results[gId] = evalRes;
        if (evalRes.passed) {
          const st = ctx.state;
          if (!st.masteredGrammar || typeof st.masteredGrammar !== 'object') st.masteredGrammar = {};
          st.masteredGrammar[gId] = true;
          bridge.recordStudyMetric({ minutes: 1 });
          bridge.saveState();
          bridge.renderAll();
        }
        renderUnitModalBody();
        const fbEl = $('unit-lesson-modal-body')?.querySelector(`[data-ug-input="${gId}"]`)
          ?.closest('.unit-grammar-practice')
          ?.querySelector('.unit-grammar-feedback');
        if (fbEl) gameFx(fbEl, evalRes.passed, '+15 XP');
        return;
      }
      const ugAiBtn = e.target.closest('[data-ug-ai-check]');
      if (ugAiBtn && unitSkillState?.grammar) {
        const gId = ugAiBtn.dataset.ugAiCheck;
        const ctx = getUnitContext();
        const g = ctx?.unit?.grammar?.find((item) => item.id === gId);
        if (!g) return;
        const inp = $('unit-lesson-modal-body')?.querySelector(`[data-ug-input="${gId}"]`);
        const rawVal = (inp ? inp.value : unitSkillState.grammar.inputs[gId] || '').trim();
        unitSkillState.grammar.inputs[gId] = rawVal;
        if (!rawVal) {
          bridge.showToast('Hãy nhập câu tiếng Trung trước khi nhờ AI chấm.', 'warning');
          return;
        }
        if (typeof bridge.callGeminiJSON !== 'function') {
          bridge.showToast('Chưa cấu hình AI. Hãy dùng nút "Kiểm tra câu" để kiểm tra cấu trúc tức thì.', 'info');
          return;
        }
        unitSkillState.grammar.aiLoading[gId] = true;
        renderUnitModalBody();
        const prompt = `Bạn là giáo viên tiếng Trung HSK ${ctx.unit.level}. Học viên đặt câu sau để luyện ngữ pháp "${g.title}" (công thức: ${g.pattern || ''}):
Câu học viên: "${rawVal}"
Câu mẫu chuẩn: "${g.example || ''}"
Hãy trả về đúng JSON: {"isCorrect": boolean, "explanation": "giải thích ngắn bằng tiếng Việt vì sao đúng hoặc sai về ngữ pháp, trật tự từ, nghĩa", "correctedSentence": "câu tiếng Trung sửa lại nếu sai, hoặc chuỗi rỗng nếu đã đúng"}.`;
        Promise.resolve(bridge.callGeminiJSON({ prompt, useGrounding: false, feature: 'writing_grade' }))
          .then((aiRes) => {
            if (!unitSkillState?.grammar) return;
            unitSkillState.grammar.aiFeedback[gId] = {
              isCorrect: Boolean(aiRes?.isCorrect),
              explanation: String(aiRes?.explanation || 'AI đã kiểm tra xong câu của bạn.'),
              correctedSentence: String(aiRes?.correctedSentence || ''),
            };
          })
          .catch(() => {
            if (!unitSkillState?.grammar) return;
            const fbRule = root.HSKCurriculum.evaluateGrammarSentence(rawVal, g);
            unitSkillState.grammar.aiFeedback[gId] = {
              isCorrect: fbRule.passed,
              explanation: fbRule.passed
                ? 'Không kết nối được AI nhưng bộ kiểm tra cấu trúc cho thấy câu của bạn đúng mẫu ngữ pháp!'
                : fbRule.issues.join(' '),
              correctedSentence: fbRule.passed ? '' : g.example || '',
            };
          })
          .finally(() => {
            if (unitSkillState?.grammar) {
              unitSkillState.grammar.aiLoading[gId] = false;
              renderUnitModalBody();
            }
          });
        return;
      }
      const selfPassBtn = e.target.closest('[data-us-self-pass]');
      if (selfPassBtn && unitSkillState?.speaking) {
        const taskId = selfPassBtn.dataset.usSelfPass;
        stopUnitSpeechRec();
        unitSkillState.speaking.results[taskId] = { passed: true, scorePct: 100 };
        renderUnitModalBody();
        const box = $('unit-lesson-modal-body')?.querySelector('.unit-feedback-box');
        if (box) gameFx(box, true, '+15 XP');
        return;
      }
      if (e.target.closest('#btn-unit-vocab-expand')) {
        unitVocabExpanded = !unitVocabExpanded;
        renderUnitModalBody();
        return;
      }
      const vocabToggleBtn = e.target.closest('[data-toggle-unit-vocab]');
      if (vocabToggleBtn) {
        const vocabId = vocabToggleBtn.dataset.toggleUnitVocab;
        const state = bridge.getState();
        if (!state.srs || typeof state.srs !== 'object') state.srs = {};
        const wasMastered = state.srs[vocabId]?.level === 'mastered';
        if (wasMastered) {
          delete state.srs[vocabId];
        } else {
          state.srs[vocabId] =
            root.HSKCore && typeof root.HSKCore.computeSrsRating === 'function'
              ? root.HSKCore.computeSrsRating(state.srs[vocabId], 'mastered', Date.now(), 'meaning')
              : { level: 'mastered', lastRated: Date.now(), nextReview: Date.now() + 7 * 86400000, intervalDays: 7, streak: 1 };
        }
        bridge.recordStudyMetric({ cards: wasMastered ? 0 : 1, minutes: 0 });
        bridge.saveState();
        renderUnitModalBody();
        bridge.renderAll();
        const newBtn = $('unit-lesson-modal-body')?.querySelector(`[data-toggle-unit-vocab="${vocabId}"]`);
        if (!wasMastered && newBtn) gameFx(newBtn, true, '+10 XP');
        return;
      }
      const markBtn = e.target.closest('[data-mark-lesson]');
      if (markBtn) {
        const lessonId = markBtn.dataset.markLesson;
        const state = bridge.getState();
        const levelData = bridge.getLevelData(state.activeLevel);
        const path = root.HSKCurriculum.buildLearningPath(state.activeLevel, levelData, state);
        const unit = path.units.find((u) => u.id === activeUnitId) || path.units[0];

        state.completedLessons[lessonId] = { completedAt: Date.now(), score: 1, total: 1 };
        if (unit && lessonId.endsWith('-vocab')) {
          if (!state.srs || typeof state.srs !== 'object') state.srs = {};
          const now = Date.now();
          let newlyMastered = 0;
          unit.vocab.forEach((v) => {
            if (state.srs[v.id]?.level !== 'mastered') {
              state.srs[v.id] =
                root.HSKCore && typeof root.HSKCore.computeSrsRating === 'function'
                  ? root.HSKCore.computeSrsRating(state.srs[v.id], 'mastered', now, 'meaning')
                  : { level: 'mastered', lastRated: now, nextReview: now + 7 * 86400000, intervalDays: 7, streak: 1 };
              newlyMastered += 1;
            }
          });
          bridge.recordStudyMetric({ cards: newlyMastered, minutes: 2 });
        } else if (unit && lessonId.endsWith('-grammar')) {
          if (!state.masteredGrammar || typeof state.masteredGrammar !== 'object') state.masteredGrammar = {};
          unit.grammar.forEach((g) => {
            state.masteredGrammar[g.id] = true;
          });
          bridge.recordStudyMetric({ minutes: 2 });
        } else {
          bridge.recordStudyMetric({ minutes: 2 });
        }
        bridge.saveState();
        renderUnitModalBody();
        bridge.renderAll();
        bridge.showToast('Đã đồng bộ tiến độ hoàn thành bài học!', 'success');
        return;
      }
      const optBtn = e.target.closest('[data-uq-id]');
      if (optBtn) {
        const qId = optBtn.dataset.uqId;
        const oIdx = Number(optBtn.dataset.uqOpt);
        unitQuizAnswers[qId] = oIdx;
        renderUnitModalBody();
        return;
      }
      if (e.target.closest('#btn-submit-unit-quiz')) {
        const state = bridge.getState();
        const levelData = bridge.getLevelData(state.activeLevel);
        const path = root.HSKCurriculum.buildLearningPath(state.activeLevel, levelData, state);
        const unit = path.units.find((u) => u.id === activeUnitId) || path.units[0];
        if (!unit) return;
        const questions = root.HSKCurriculum.buildUnitQuiz(unit, levelData.vocab, levelData.grammar);
        let score = 0;
        questions.forEach((q) => {
          if (unitQuizAnswers[q.id] === q.answerIndex) score += 1;
        });
        const total = Math.max(1, questions.length);
        const passed = score / total >= 0.6;
        unitQuizResult = { score, total, passed };
        if (passed) {
          state.completedLessons[`${unit.id}-quiz`] = { completedAt: Date.now(), score, total };
          bridge.recordStudyMetric({ quizzes: 1, minutes: 3 });
          bgPostUser('/user/sessions', {
            skill: 'unit_quiz',
            level: state.activeLevel,
            durationSec: 180,
            itemsCount: total,
            accuracy: score / total,
          });
          bridge.saveState();
          bridge.renderAll();
        }
        renderUnitModalBody();
        return;
      }
      if (e.target.closest('#btn-unit-quiz-retry')) {
        unitQuizAnswers = {};
        unitQuizResult = null;
        renderUnitModalBody();
      }
    });

    // Listening Lab delegation
    $('listening-lab-root')?.addEventListener('change', (e) => {
      if (e.target.id === 'ls-mode-select') {
        listeningMode = e.target.value || 'mcq';
        listeningReorderSelection = [];
        renderListeningLabPanel();
      }
    });
    $('listening-lab-root')?.addEventListener('click', (e) => {
      const items = getListeningItems();
      const item = items[listeningIndex];
      if (!item) return;

      const recordListeningWrong = (userAnswer, correctAnswer) => {
        bridge.recordMistake?.({
          id: `ls-${item.id}-${listeningMode}`,
          level: bridge.getState().activeLevel,
          skill: 'listening',
          subType: `listening_${listeningMode}`,
          category: 'listening',
          prompt: item.prompt || `Nghe câu: ${item.hanzi}`,
          audioText: item.hanzi,
          options: item.options || null,
          answerIndex: item.answerIndex || 0,
          correctAnswer: String(correctAnswer || item.hanzi),
          userAnswer: String(userAnswer || ''),
          explanation: item.explanation || '',
        });
      };

      if (e.target.closest('#btn-ls-play')) {
        listeningIsPlaying = true;
        $('ls-waveform')?.classList.add('is-playing');
        const stopWave = () => {
          listeningIsPlaying = false;
          $('ls-waveform')?.classList.remove('is-playing');
        };
        bridge.speakChinese(item.hanzi, listeningSpeed, {
          onStart: () => {
            listeningIsPlaying = true;
            $('ls-waveform')?.classList.add('is-playing');
          },
          onEnd: stopWave,
          onError: stopWave,
        });
        return;
      }
      if (e.target.closest('#btn-ls-stop')) {
        listeningIsPlaying = false;
        $('ls-waveform')?.classList.remove('is-playing');
        bridge.stopSpeaking();
        return;
      }
      if (e.target.closest('#btn-ls-speed')) {
        listeningSpeed = listeningSpeed === 1.0 ? 0.75 : listeningSpeed === 0.75 ? 1.25 : 1.0;
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-transcript')) {
        listeningShowTranscript = !listeningShowTranscript;
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-prev')) {
        listeningIndex -= 1;
        listeningReorderSelection = [];
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-next')) {
        listeningIndex += 1;
        listeningReorderSelection = [];
        renderListeningLabPanel();
        return;
      }
      const optBtn = e.target.closest('[data-ls-opt]');
      if (optBtn) {
        const picked = Number(optBtn.dataset.lsOpt);
        const ok = picked === item.answerIndex;
        const fb = $('ls-feedback');
        if (fb) {
          fb.innerHTML = ok
            ? `${ico('check-circle', 14)} Chính xác! ${esc(item.explanation)}`
            : `${ico('x-circle', 14)} Chưa đúng (đã lưu Sổ lỗi sai). Đáp án: ${esc(item.meaning)}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        }
        gameFx(optBtn, ok, '+10 XP');
        if (ok) {
          bridge.recordStudyMetric({ listening: 1, minutes: 1 });
          bgPostUser('/user/sessions', {
            skill: 'listening',
            level: bridge.getState().activeLevel,
            durationSec: 45,
            itemsCount: 1,
            accuracy: 1,
          });
          bridge.saveState();
          renderDashboardActionPanel();
        } else {
          recordListeningWrong(item.options?.[picked] || '', item.meaning);
        }
        return;
      }
      const clozeBtn = e.target.closest('[data-ls-cloze-opt]');
      if (clozeBtn) {
        const cloze = buildListeningCloze(item, items);
        const picked = Number(clozeBtn.dataset.lsClozeOpt);
        const ok = picked === cloze.answerIndex;
        const fb = $('ls-feedback');
        if (fb) {
          fb.textContent = ok
            ? `Chính xác! Toàn câu: ${item.hanzi}`
            : `Chưa đúng (đã lưu Sổ lỗi sai). Đáp án điền vào: ${cloze.missing}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        }
        if (ok) {
          bridge.recordStudyMetric({ listening: 1, minutes: 1 });
          bridge.saveState();
        } else {
          recordListeningWrong(cloze.options[picked] || '', cloze.missing);
        }
        return;
      }
      const tokBtn = e.target.closest('[data-ls-token-idx]');
      if (tokBtn) {
        const idx = Number(tokBtn.dataset.lsTokenIdx);
        if (!listeningReorderSelection.includes(idx)) {
          listeningReorderSelection.push(idx);
          renderListeningLabPanel();
        }
        return;
      }
      const trayBtn = e.target.closest('[data-ls-tray-pos]');
      if (trayBtn) {
        listeningReorderSelection.splice(Number(trayBtn.dataset.lsTrayPos), 1);
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-reset-reorder')) {
        listeningReorderSelection = [];
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-check-reorder')) {
        const reorder = buildListeningReorder(item);
        const built = listeningReorderSelection.map((i) => reorder.shuffled[i]?.t || '').join('');
        const ok = built.length > 0 && built === reorder.targetAnswer;
        const fb = $('ls-feedback');
        if (fb) {
          fb.textContent = ok
            ? `Chính xác! ${item.hanzi}`
            : `Chưa khớp (đã lưu Sổ lỗi sai). Đáp án đúng: ${reorder.targetAnswer}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        }
        if (ok) {
          bridge.recordStudyMetric({ listening: 1, minutes: 1 });
          bridge.saveState();
        } else {
          recordListeningWrong(built || '(Chưa xếp)', reorder.targetAnswer);
        }
        return;
      }
      if (e.target.closest('#btn-ls-check-dictation')) {
        const val = ($('ls-dictation-input')?.value || '').trim().replace(/\s+/g, '');
        const target = String(item.hanzi || '').replace(/[。！？，、\s]/g, '');
        const cleanVal = val.replace(/[。！？，、\s]/g, '');
        const ok = cleanVal.length > 0 && (target.includes(cleanVal) && cleanVal.length >= Math.min(2, target.length));
        const fb = $('ls-feedback');
        if (fb) {
          fb.textContent = ok
            ? `Tuyệt vời! Script: ${item.hanzi}`
            : `Script chuẩn là: ${item.hanzi} (${item.pinyin})`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        }
        if (ok) {
          bridge.recordStudyMetric({ listening: 1, minutes: 1 });
          bridge.saveState();
        } else {
          recordListeningWrong(val || '(Trống)', item.hanzi);
        }
      }
    });

    // Writing Lab delegation
    $('writing-lab-root')?.addEventListener('change', (e) => {
      if (e.target.id === 'wl-mode-select') {
        writingLabMode = e.target.value || 'sentence';
        writingLabIndex = 0;
        wlReorderSelection = [];
        renderWritingLabPanel();
      }
    });
    $('writing-lab-root')?.addEventListener('input', (e) => {
      if (e.target.id === 'wl-answer-input') {
        const cntEl = $('wl-char-count');
        if (cntEl) cntEl.textContent = `${e.target.value.trim().length} ký tự`;
      }
    });
    $('writing-lab-root')?.addEventListener('click', async (e) => {
      const tasks = getWritingLabTasks(writingLabMode);
      const task = tasks[writingLabIndex];
      if (!task) return;

      const speakBtn = e.target.closest('[data-wl-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.wlSpeak, 1.0);
        return;
      }
      if (e.target.closest('#btn-wl-prev')) {
        writingLabIndex -= 1;
        wlReorderSelection = [];
        renderWritingLabPanel();
        return;
      }
      if (e.target.closest('#btn-wl-next')) {
        writingLabIndex += 1;
        wlReorderSelection = [];
        renderWritingLabPanel();
        return;
      }
      if (e.target.closest('#btn-wl-goto-stroke')) {
        bridge.switchTab('writing');
        return;
      }
      if (e.target.closest('#btn-wl-toggle-sample')) {
        $('wl-sample-box')?.classList.toggle('hidden');
        return;
      }
      const wlWordBtn = e.target.closest('[data-wl-word-idx]');
      if (wlWordBtn) {
        const idx = Number(wlWordBtn.dataset.wlWordIdx);
        if (!wlReorderSelection.includes(idx)) {
          wlReorderSelection.push(idx);
          renderWritingLabPanel();
        }
        return;
      }
      const wlTrayBtn = e.target.closest('[data-wl-tray-pos]');
      if (wlTrayBtn) {
        wlReorderSelection.splice(Number(wlTrayBtn.dataset.wlTrayPos), 1);
        renderWritingLabPanel();
        return;
      }
      if (e.target.closest('#btn-wl-reset-reorder')) {
        wlReorderSelection = [];
        renderWritingLabPanel();
        return;
      }
      if (e.target.closest('#btn-wl-check-reorder')) {
        const words = task.words || [];
        const built = wlReorderSelection.map((i) => words[i] || '').join('');
        const norm = (s) => String(s || '').replace(/[。！？，、.\s]/g, '');
        const ok = built.length > 0 && norm(built) === norm(task.correctAnswer);
        const fb = $('wl-feedback-box');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = `<div class="ai-tutor-box">${ok ? `${ico('check-circle', 14)} Chính xác! ${esc(task.correctAnswer)}` : `${ico('x-circle', 14)} Chưa đúng. Trật tự chuẩn: ${esc(task.correctAnswer)}`}</div>`;
        }
        if (ok) {
          bridge.recordStudyMetric({ writing: 1, minutes: 2 });
          bridge.saveState();
        }
        return;
      }
      const wlFbBtn = e.target.closest('[data-wl-fb-opt]');
      if (wlFbBtn) {
        const picked = Number(wlFbBtn.dataset.wlFbOpt);
        const ok = picked === Number(task.answerIndex);
        const fb = $('wl-feedback-box');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = `<div class="ai-tutor-box">${ok ? `${ico('check-circle', 14)} Chính xác! ${esc(task.explanation)}` : `${ico('x-circle', 14)} Chưa đúng. Đáp án: ${esc(task.sampleAnswer)}. ${esc(task.explanation)}`}</div>`;
        }
        if (ok) {
          bridge.recordStudyMetric({ writing: 1, minutes: 1 });
          bridge.saveState();
        }
        return;
      }
      if (e.target.closest('#btn-wl-check')) {
        const val = ($('wl-answer-input')?.value || '').trim();
        const missing = (task.keywords || []).filter((kw) => !val.includes(kw));
        const fb = $('wl-feedback-box');
        if (!fb) return;
        fb.classList.remove('hidden');
        if (val.length < 3) {
          fb.innerHTML = '<div class="ai-tutor-box">Hãy viết ít nhất 1 câu tiếng Trung hoàn chỉnh trước khi kiểm tra.</div>';
          return;
        }
        fb.innerHTML = `<div class="ai-tutor-box">
          <strong>${missing.length === 0 ? 'Đạt yêu cầu từ khóa!' : 'Thiếu từ khóa:'}</strong>
          <div>${missing.length === 0 ? 'Bạn đã dùng đủ từ khóa gợi ý.' : `Hãy bổ sung: ${esc(missing.join(', '))}`}</div>
        </div>`;
        bridge.recordStudyMetric({ writing: 1, minutes: 2 });
        bridge.saveState();
        return;
      }
      const aiBtn = e.target.closest('#btn-wl-ai-grade');
      if (aiBtn) {
        const val = ($('wl-answer-input')?.value || '').trim();
        if (val.length < 2) {
          bridge.showToast('Vui lòng nhập bài viết tiếng Trung trước khi nhờ AI chấm.', 'info');
          return;
        }
        const fb = $('wl-feedback-box');
        if (fb) {
          fb.classList.remove('hidden');
          fb.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';
        }
        const renderWritingResult = (r) => {
          if (!fb) return;
          const errHtml = r.definiteErrors?.length
            ? `<div class="wl-errors-box"><strong>Lỗi chắc chắn cần sửa:</strong><ul>${r.definiteErrors.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
            : `<div class="wl-errors-box is-clean"><strong>${ico('check-circle', 14)} Không phát hiện lỗi ngữ pháp/trật tự từ rõ ràng.</strong></div>`;
          const sugHtml = r.styleSuggestions?.length
            ? `<div class="wl-suggestions-box"><strong>Gợi ý diễn đạt tự nhiên hơn (không bắt buộc):</strong><ul>${r.styleSuggestions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
            : '';
          fb.innerHTML = `
            <div class="ai-tutor-box" aria-live="polite">
              <strong>${r.offlineFallback ? 'Chấm bài Rule-based Offline' : 'AI Chấm bài'} (HSK 3.0): ${r.score}/10</strong>
              ${r.correctedSentence ? `<div><strong>Câu gợi ý:</strong> <span class="hanzi" lang="zh-Hans">${esc(r.correctedSentence)}</span></div>` : ''}
              ${r.correctedPinyin ? `<div class="muted-meta">${esc(r.correctedPinyin)}</div>` : ''}
              <div>${esc(r.summary)}</div>
              ${errHtml}
              ${sugHtml}
            </div>`;
        };
        try {
          if (typeof navigator !== 'undefined' && navigator.onLine === false) {
            throw new Error('OFFLINE_FALLBACK');
          }
          const prompt = root.HSKAiService.buildWritingGradingPrompt(bridge.getState().activeLevel, task, val);
          const rawRes = await bridge.callGeminiJSON({ prompt, useGrounding: false, feature: 'writing_grade' });
          const check = root.HSKAiService.validateAiOutput('writingFeedback', rawRes);
          if (!check.valid) throw new Error(check.error);
          renderWritingResult(check.cleaned);
          bridge.recordStudyMetric({ writing: 1, minutes: 3 });
          bridge.saveState();
        } catch (err) {
          if (root.HSKAiService?.buildRuleBasedWritingFallback) {
            const fbRes = root.HSKAiService.buildRuleBasedWritingFallback(bridge.getState().activeLevel, task, val);
            renderWritingResult(fbRes);
            bridge.recordStudyMetric({ writing: 1, minutes: 2 });
            bridge.saveState();
          } else if (fb) {
            fb.innerHTML = `<div class="ai-tutor-box">${ico('x-circle', 14)} ${esc(err.message)}</div>`;
          }
        }
      }
    });

    // Analytics AI Learning Advisor (R5.3) & Weakness Tracker
    let lastAdvisorPlan = null;
    $('analytics-root')?.addEventListener('click', async (e) => {
      const weakBtn = e.target.closest('[data-weakness-go]');
      if (weakBtn) {
        bridge.switchTab(weakBtn.dataset.weaknessGo || 'flashcards');
        return;
      }
      if (e.target.closest('#btn-apply-advisor-contract')) {
        if (!lastAdvisorPlan) return;
        const state = bridge.getState();
        state.contract = {
          ...(state.contract || {}),
          weeklyMinutesGoal: Number(lastAdvisorPlan.recommendedMinutes) || 120,
          weeklyDaysGoal: Number(lastAdvisorPlan.recommendedDays) || 5,
          focusSkill: lastAdvisorPlan.prioritySkill || 'balanced',
          updatedAt: Date.now(),
        };
        if (state.profile) {
          state.profile.weeklyGoalDays = state.contract.weeklyDaysGoal;
        }
        bridge.saveState();
        bgPutUser('/user/contract', state.contract);
        renderDashboardActionPanel();
        bridge.showToast('Đã áp dụng gợi ý của AI Cố vấn vào Cam kết tuần!', 'success');
        return;
      }
      const btn = e.target.closest('#btn-ai-study-coach');
      if (!btn) return;
      const slot = $('ai-study-coach-slot');
      if (!slot) return;
      slot.classList.remove('hidden');
      slot.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';
      const state = bridge.getState();
      const analytics = root.HSKCore.computeSkillAnalytics(state, root.HSK_DEFAULT_DATA || {});
      const renderAdvisor = (r, isOffline = false) => {
        lastAdvisorPlan = r;
        slot.innerHTML = `
          <div class="ai-tutor-box" aria-live="polite">
            <strong>${isOffline ? 'Cố vấn Rule-based (Offline / Miễn phí)' : 'AI Cố vấn Học tập (Cache riêng tư 24h)'}</strong>
            <p>${esc(r.advice)}</p>
            <ul>${(r.dailyFocus || []).map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
            <button type="button" id="btn-apply-advisor-contract" class="btn btn-primary btn-xs" style="margin-top:0.5rem;">
              ${ico('check-circle', 14)} Áp dụng vào Cam kết tuần (${Number(r.recommendedMinutes) || 120}p / ${Number(r.recommendedDays) || 5} ngày)
            </button>
          </div>`;
      };
      try {
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          throw new Error('OFFLINE_FALLBACK');
        }
        const prompt = root.HSKAiService.buildLearningAdvisorPrompt
          ? root.HSKAiService.buildLearningAdvisorPrompt({
              level: state.activeLevel,
              analytics,
              contract: state.contract || {},
              recentJournals: state.journals || [],
            })
          : root.HSKAiService.buildStudyCoachPrompt(state.activeLevel, analytics);
        const uSalt = state.auth?.username || state.profile?.username || 'guest';
        const cacheKey = root.HSKAiService.computeAiCacheKey
          ? root.HSKAiService.computeAiCacheKey('ai_advisor', state.activeLevel, `${analytics.masteredVocab}_${analytics.dueCount}_${state.journals?.length || 0}`, 'user', uSalt)
          : '';
        const raw = await bridge.callGeminiJSON({
          prompt,
          useGrounding: false,
          feature: 'ai_advisor',
          cacheKey,
          cacheScope: 'user',
        });
        const check = root.HSKAiService.validateAiOutput('studyCoach', raw);
        if (!check.valid) throw new Error(check.error);
        renderAdvisor({
          ...check.cleaned,
          recommendedMinutes: Number(raw.recommendedMinutes) || 120,
          recommendedDays: Number(raw.recommendedDays) || 5,
        }, false);
      } catch (_) {
        const fbPlan = root.HSKAiService?.buildRuleBasedAdvisorFallback
          ? root.HSKAiService.buildRuleBasedAdvisorFallback({ level: state.activeLevel, analytics })
          : { prioritySkill: 'vocab', recommendedMinutes: 120, recommendedDays: 5, advice: 'Ưu tiên ôn các thẻ SRS đến hạn trước.', dailyFocus: ['Ôn 15 thẻ SRS/ngày'] };
        renderAdvisor(fbPlan, true);
      }
    });

    // Knowledge Library delegation
    $('library-root')?.addEventListener('input', (e) => {
      if (e.target.id === 'kl-search-input') {
        librarySearch = e.target.value || '';
        renderKnowledgeLibraryPanel();
        setTimeout(() => $('kl-search-input')?.focus(), 0);
      }
    });
    $('library-root')?.addEventListener('change', (e) => {
      if (e.target.id === 'kl-level-select') {
        libraryLevelFilter = e.target.value || 'all';
        renderKnowledgeLibraryPanel();
      } else if (e.target.id === 'kl-mode-select') {
        libraryFilterMode = e.target.value || 'all';
        renderKnowledgeLibraryPanel();
      }
    });
    $('library-root')?.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-kl-cat]');
      if (catBtn) {
        libraryCategory = catBtn.dataset.klCat || 'all';
        renderKnowledgeLibraryPanel();
        return;
      }
      const speakBtn = e.target.closest('[data-kl-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.klSpeak, 1.0);
        return;
      }
      const bmBtn = e.target.closest('[data-kl-bookmark]');
      if (bmBtn) {
        const id = bmBtn.dataset.klBookmark;
        const state = bridge.getState();
        if (!state.libraryBookmarks || typeof state.libraryBookmarks !== 'object') state.libraryBookmarks = {};
        if (state.libraryBookmarks[id]) delete state.libraryBookmarks[id];
        else state.libraryBookmarks[id] = Date.now();
        bridge.saveState();
        renderKnowledgeLibraryPanel();
        return;
      }
      const readBtn = e.target.closest('[data-kl-read]');
      if (readBtn) {
        const id = readBtn.dataset.klRead;
        const state = bridge.getState();
        if (!state.libraryRead || typeof state.libraryRead !== 'object') state.libraryRead = {};
        if (state.libraryRead[id]) delete state.libraryRead[id];
        else {
          state.libraryRead[id] = Date.now();
          bridge.recordStudyMetric({ reading: 1, minutes: 3 });
        }
        bridge.saveState();
        renderKnowledgeLibraryPanel();
        return;
      }
      const saveVocabBtn = e.target.closest('[data-kl-save-vocab]');
      if (saveVocabBtn) {
        const [hanzi, pinyin, meaning, lvlStr] = String(saveVocabBtn.dataset.klSaveVocab || '').split('|');
        if (!hanzi || !bridge.addQuickVocab) return;
        bridge.addQuickVocab({ hanzi, pinyin, meaning, level: Number(lvlStr) || 1 });
      }
    });

    // Notifications Modal
    $('notifications-modal-body')?.addEventListener('click', (e) => {
      const goBtn = e.target.closest('[data-notif-go]');
      if (goBtn) {
        const state = bridge.getState();
        state.notifications.readIds[goBtn.dataset.notifId] = true;
        bridge.saveState();
        updateNotificationBadge();
        closeNotificationsModal();
        const target = goBtn.dataset.notifGo;
        if (target === 'placement') openPlacementModal();
        else if (target === 'mocktest-mistakes') {
          bridge.switchTab('mocktest');
          $('btn-open-mistakes')?.click();
        } else {
          bridge.switchTab(target);
        }
        return;
      }
      const readBtn = e.target.closest('[data-notif-read]');
      if (readBtn) {
        const state = bridge.getState();
        state.notifications.readIds[readBtn.dataset.notifRead] = true;
        bridge.saveState();
        updateNotificationBadge();
        renderNotificationsModalBody();
        return;
      }
      if (e.target.closest('#btn-save-notif-goals')) {
        const state = bridge.getState();
        const cards = Math.min(200, Math.max(5, Number($('notif-goal-cards')?.value) || 20));
        const days = Math.min(7, Math.max(1, Number($('notif-goal-days')?.value) || 5));
        state.profile.dailyGoalCards = cards;
        state.profile.weeklyGoalDays = days;
        state.profile.updatedAt = Date.now();
        bridge.saveState();
        bgPutUser('/user/profile', { currentLevel: state.activeLevel, ...state.profile });
        bridge.renderAll();
        bridge.showToast('Đã cập nhật mục tiêu học!', 'success');
      }
    });

    // Admin Console Modal
    $('modal-admin-console')?.addEventListener('click', async (e) => {
      const tabBtn = e.target.closest('[data-admin-tab]');
      if (tabBtn) {
        loadAdminConsoleTab(tabBtn.dataset.adminTab);
        return;
      }
      if (e.target.closest('#btn-admin-refresh-console')) {
        loadAdminConsoleTab(adminConsoleTab);
        return;
      }
      const reportFilterBtn = e.target.closest('[data-report-filter]');
      if (reportFilterBtn) {
        window.__hskAdminReportFilter = reportFilterBtn.dataset.reportFilter || 'open';
        loadAdminConsoleTab('reports');
        return;
      }
      const reportStatusBtn = e.target.closest('[data-report-status]');
      if (reportStatusBtn) {
        const [id, nextStatus] = reportStatusBtn.dataset.reportStatus.split(':');
        const res = await apiFetch(`/admin/content-reports/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          admin: true,
          body: { status: nextStatus },
        });
        if (res?.ok) {
          bridge.showToast(`Đã cập nhật báo lỗi sang trạng thái "${nextStatus}".`, 'success');
        }
        loadAdminConsoleTab('reports');
        return;
      }
      if (e.target.closest('#btn-admin-create-draft')) {
        const lvl = bridge.getState().activeLevel;
        await apiFetch('/admin/content-reviews', {
          method: 'POST',
          admin: true,
          body: {
            level: lvl,
            contentType: 'vocab_pack',
            title: `Bản nháp học liệu HSK ${lvl} (${new Date().toLocaleTimeString('vi-VN')})`,
            status: 'draft',
            payload: { note: 'Khởi tạo từ bảng kiểm duyệt Admin' },
          },
        });
        loadAdminConsoleTab('reviews');
        return;
      }
      const reviewBtn = e.target.closest('[data-review-status]');
      if (reviewBtn) {
        const [id, nextStatus] = reviewBtn.dataset.reviewStatus.split(':');
        await apiFetch(`/admin/content-reviews/${encodeURIComponent(id)}`, {
          method: 'PUT',
          admin: true,
          body: { status: nextStatus },
        });
        loadAdminConsoleTab('reviews');
        return;
      }
      if (e.target.closest('#btn-cms-create')) {
        const level = Number($('cms-level')?.value) || 1;
        const itemType = $('cms-type')?.value || 'vocab';
        const topic = ($('cms-topic')?.value || 'Đời sống').trim();
        const title = ($('cms-title')?.value || '').trim();
        const pinyin = ($('cms-pinyin')?.value || '').trim();
        const meaning = ($('cms-meaning')?.value || '').trim();
        if (!title) {
          bridge.showToast('Vui lòng nhập Hán tự / Tiêu đề học liệu.', 'warning');
          return;
        }
        const payload =
          itemType === 'vocab'
            ? { hanzi: title, pinyin, meaning, pos: 'HSK 3.0 CMS', example: title, examplePinyin: pinyin, exampleMeaning: meaning, topic }
            : itemType === 'grammar'
            ? { title, pattern: pinyin, explanation: meaning, examples: [{ hanzi: title, pinyin, meaning }] }
            : itemType === 'news'
            ? { title, titlePinyin: pinyin, titleMeaning: meaning, category: topic, paragraphs: [{ hanzi: title, pinyin, meaning }], keyVocab: [], questions: [] }
            : { skill: 'reading', subType: 'fill_blank', prompt: title, promptPinyin: pinyin, options: [meaning || 'A', 'B', 'C', 'D'], answerIndex: 0, explanation: meaning };
        const res = await apiFetch('/admin/cms/items', {
          method: 'POST',
          admin: true,
          body: { level, itemType, topic, title, status: 'published', payload },
        });
        if (res?.ok) {
          bridge.showToast('Đã lưu và xuất bản học liệu CMS lên D1!', 'success');
          bridge.reloadCms?.();
          loadAdminConsoleTab('cms');
        }
        return;
      }
      const cmsStatusBtn = e.target.closest('[data-cms-status]');
      if (cmsStatusBtn) {
        const [id, status] = cmsStatusBtn.dataset.cmsStatus.split(':');
        await apiFetch(`/admin/cms/items/${encodeURIComponent(id)}`, {
          method: 'PUT',
          admin: true,
          body: { status },
        });
        bridge.reloadCms?.();
        loadAdminConsoleTab('cms');
        return;
      }
      const cmsDelBtn = e.target.closest('[data-cms-delete]');
      if (cmsDelBtn) {
        const id = cmsDelBtn.dataset.cmsDelete;
        await apiFetch(`/admin/cms/items/${encodeURIComponent(id)}`, { method: 'DELETE', admin: true });
        bridge.reloadCms?.();
        loadAdminConsoleTab('cms');
        bridge.showToast('Đã xóa học liệu CMS.', 'info');
        return;
      }
      if (e.target.closest('#btn-kl-cms-create')) {
        const category = $('kl-cms-cat')?.value || 'language';
        const level = Number($('kl-cms-level')?.value) || 1;
        const title = ($('kl-cms-title')?.value || '').trim();
        const source = ($('kl-cms-source')?.value || 'HSK 3.0 (GF0025-2021) · Biên soạn HSK Hub').trim();
        const sourceUrl = ($('kl-cms-url')?.value || '').trim();
        const status = $('kl-cms-status')?.value || 'draft';
        const content = ($('kl-cms-content')?.value || '').trim();
        if (!title || content.length < 40) {
          bridge.showToast('Cần nhập tiêu đề và nội dung tối thiểu 40 ký tự.', 'warning');
          return;
        }
        const res = await apiFetch('/admin/knowledge', {
          method: 'POST',
          admin: true,
          body: { category, level, title, source, sourceUrl, status, content },
        });
        if (res?.ok) {
          bridge.showToast('Đã lưu bài Thư viện vào D1!', 'success');
          bridge.reloadKnowledge?.();
          loadAdminConsoleTab('knowledge_cms');
        }
        return;
      }
      const klCmsStatusBtn = e.target.closest('[data-kl-cms-status]');
      if (klCmsStatusBtn) {
        const [id, status] = klCmsStatusBtn.dataset.klCmsStatus.split(':');
        const res = await apiFetch(`/admin/knowledge/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          admin: true,
          body: { status },
        });
        if (res?.ok) {
          bridge.showToast(`Đã chuyển trạng thái bài Thư viện sang "${status}".`, 'success');
          bridge.reloadKnowledge?.();
          loadAdminConsoleTab('knowledge_cms');
        }
        return;
      }
      const klCmsDelBtn = e.target.closest('[data-kl-cms-delete]');
      if (klCmsDelBtn) {
        const id = klCmsDelBtn.dataset.klCmsDelete;
        await apiFetch(`/admin/knowledge/${encodeURIComponent(id)}`, { method: 'DELETE', admin: true });
        bridge.reloadKnowledge?.();
        loadAdminConsoleTab('knowledge_cms');
        bridge.showToast('Đã xóa bài Thư viện trên D1.', 'info');
        return;
      }
      if (e.target.closest('#btn-cms-publish-version')) {
        const lvl = bridge.getState().activeLevel || 1;
        await apiFetch('/admin/cms/versions', {
          method: 'POST',
          admin: true,
          body: { level: lvl, versionTag: `HSK3.0-L${lvl}-${new Date().toISOString().slice(0, 10)}` },
        });
        bridge.showToast(`Đã ghi nhận phiên bản học liệu HSK ${lvl}!`, 'success');
        loadAdminConsoleTab('cms');
      }
    });
  }

  function init(appBridge) {
    bridge = appBridge;
    bindPlatformEvents();
    renderAll();
  }

  function renderAll() {
    if (!bridge) return;
    renderDashboardActionPanel();
    renderLearningPathPanel();
    renderPinyinPanel();
    renderListeningLabPanel();
    renderWritingLabPanel();
    renderAnalyticsPanel();
    renderKnowledgeLibraryPanel();
    updateNotificationBadge();
  }

  return {
    init,
    renderAll,
    renderDashboardActionPanel,
    renderLearningPathPanel,
    renderPinyinPanel,
    renderListeningLabPanel,
    renderWritingLabPanel,
    renderAnalyticsPanel,
    renderKnowledgeLibraryPanel,
    setPublishedKnowledge,
    updateNotificationBadge,
    openPlacementModal,
    closePlacementModal,
    closeUnitModal,
    closeNotificationsModal,
    closeAdminConsoleModal,
  };
});
