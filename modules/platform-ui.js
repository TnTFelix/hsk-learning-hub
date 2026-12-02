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
  let unitQuizAnswers = {};
  let unitQuizResult = null;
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
              ▶ ${esc(rec.ctaLabel)}
            </button>
            ${
              rec.actionTab === 'placement'
                ? `<button type="button" class="btn btn-outline btn-sm" data-dash-go="learn">🗺️ Xem lộ trình HSK ${lvl}</button>`
                : `<button type="button" class="btn btn-outline btn-sm" id="btn-dash-placement">🎯 Kiểm tra đầu vào</button>`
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
              <div class="progress-fill progress-red" style="width: ${plan.cardsPct}%"></div>
            </div>
          </div>
          <div class="daily-goal-card">
            <div class="daily-goal-head">
              <span>Thời gian hôm nay</span>
              <strong>${Math.round(plan.todayMinutes)} / ${plan.minutesGoal} phút</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade" style="width: ${plan.minutesPct}%"></div>
            </div>
          </div>
          <div class="daily-goal-card">
            <div class="daily-goal-head">
              <span>Mục tiêu tuần</span>
              <strong>${plan.activeDays7d} / ${plan.weeklyGoalDays} ngày</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade" style="width: ${Math.min(100, Math.round((plan.activeDays7d / Math.max(1, plan.weeklyGoalDays)) * 100))}%"></div>
            </div>
          </div>
        </div>
      </div>

      <div class="action-quick-grid">
        <button type="button" class="quick-action-card card" data-dash-go="learn">
          <div class="qa-icon">🗺️</div>
          <div class="qa-body">
            <strong>Lộ trình HSK ${lvl}</strong>
            <span>${pathInfo.completedUnits}/${pathInfo.totalUnits} Unit (${pathInfo.progressPct}%)</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="flashcards">
          <div class="qa-icon">🃏</div>
          <div class="qa-body">
            <strong>Ôn tập SRS đa chiều</strong>
            <span>${plan.dueCount} thẻ đến hạn hôm nay</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="listening">
          <div class="qa-icon">🎧</div>
          <div class="qa-body">
            <strong>Phòng luyện nghe</strong>
            <span>Nghe chọn nghĩa &amp; chép chính tả</span>
          </div>
        </button>
        <button type="button" class="quick-action-card card" data-dash-go="writinglab">
          <div class="qa-icon">✍️</div>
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
            <div>
              <span class="pill-badge">🌱 Kế hoạch quay lại nhẹ nhàng</span>
              <p style="margin:0.45rem 0 0;">${esc(rec.message)}</p>
            </div>
            <button type="button" id="btn-start-recovery-batch" class="btn btn-jade btn-sm">
              ▶ Ôn nhẹ ${rec.recommendedBatchSize} thẻ ngay
            </button>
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
                <h3 class="section-heading">📜 Cam kết học tập (Learning Contract)</h3>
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
                <button type="button" id="btn-save-contract" class="btn btn-primary btn-sm">💾 Lưu cam kết tuần</button>
              </div>
            </section>

            <section class="card journal-card" aria-label="Nhật ký học tập">
              <div class="unit-sec-head">
                <h3 class="section-heading">📓 Nhật ký học tập (Learning Journal)</h3>
                <span class="pill-badge">${journals.length} ghi chú</span>
              </div>
              <div class="form-field">
                <label for="journal-input" class="sr-only">Nội dung nhật ký</label>
                <textarea id="journal-input" class="essay-textarea" rows="2" maxlength="600" placeholder="Hôm nay bạn vừa hiểu rõ cấu trúc hoặc từ nào? Ghi nhanh tại đây..."></textarea>
              </div>
              <div class="toolbar-group" style="margin-bottom:0.65rem;">
                <input type="text" id="journal-tags" class="form-input" style="flex:1 1 160px;" placeholder="Thẻ gắn (vd: Ngữ pháp, Thanh 3)" />
                <button type="button" id="btn-add-journal" class="btn btn-jade btn-sm">✍️ Lưu nhật ký</button>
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
            💾 Lưu mục tiêu (không cần làm test)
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
      body.innerHTML = `
        ${onboardingHtml}
        ${disclaimerHtml}
        <div class="placement-result-card">
          <div class="placement-score-badge">Kết quả: ${placementResult.score} / ${placementResult.total} câu đúng</div>
          <h3>Đề xuất trình độ phù hợp: <span class="stat-highlight">HSK ${placementResult.recommendedLevel}</span></h3>
          <p class="muted-meta">Kỹ năng cần ưu tiên củng cố nhất: <strong>${esc(skillNames[placementResult.weakestSkill] || placementResult.weakestSkill)}</strong>.</p>
          <div class="placement-level-bars">
            ${[1, 2, 3, 4, 5, 6]
              .map((l) => {
                const lv = placementResult.perLevel[l];
                return `<span class="pill-badge ${lv.correct === lv.total ? 'srs-mastered' : ''}">HSK ${l}: ${lv.correct}/${lv.total}</span>`;
              })
              .join('')}
          </div>
          <div class="action-hero-cta">
            <button type="button" class="btn btn-primary" id="btn-apply-placement-level">
              ✅ Áp dụng HSK ${placementResult.recommendedLevel} &amp; Vào lộ trình
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-retry-placement">
              🔄 Làm lại bài test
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
            <span class="pill-badge">Câu ${idx + 1}/12 · HSK ${q.level}</span>
            ${
              q.audioText
                ? `<button type="button" class="btn btn-outline btn-xs" data-pl-speak="${esc(q.audioText)}">🔊 Nghe audio</button>`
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
        <h4>2. Bài kiểm tra đầu vào (12 câu từ HSK 1 đến HSK 6)</h4>
        <div class="placement-questions-list">${qHtml}</div>
        <div class="placement-submit-bar">
          <button type="button" class="btn btn-primary" id="btn-submit-placement">
            🚀 Chấm điểm &amp; Xếp trình độ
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
      .map((u) => {
        const statusLabel =
          u.status === 'completed'
            ? '✅ Hoàn thành'
            : u.status === 'active'
            ? '▶ Đang học'
            : '🔒 Chưa mở khóa';
        const statusCls =
          u.status === 'completed'
            ? 'unit-completed'
            : u.status === 'active'
            ? 'unit-active'
            : 'unit-locked';

        const lessonsHtml = u.lessons
          .map(
            (ls) => `
            <span class="lesson-chip ${ls.done ? 'is-done' : ''}">
              ${ls.done ? '✓' : '○'} ${esc(ls.title)}
            </span>`
          )
          .join('');

        return `
          <article class="unit-card card ${statusCls}">
            <div class="unit-card-head">
              <div>
                <span class="pill-badge">Unit ${u.unitNumber}</span>
                <h3 class="unit-title">${esc(u.title)}</h3>
              </div>
              <span class="pill-badge ${u.status === 'completed' ? 'srs-mastered' : ''}">${statusLabel}</span>
            </div>
            <div class="unit-meta-row">
              <span>Từ vựng thuộc: <strong>${u.masteredVocabCount}/${u.vocab.length}</strong></span>
              <span>Tiến độ Unit: <strong>${u.progressPct}%</strong></span>
            </div>
            <div class="progress-track">
              <div class="progress-fill progress-jade" style="width: ${u.progressPct}%"></div>
            </div>
            <div class="unit-lessons-row">${lessonsHtml}</div>
            <div class="unit-card-actions">
              <button
                type="button"
                class="btn ${u.status === 'locked' ? 'btn-outline' : 'btn-primary'} btn-sm"
                data-open-unit="${esc(u.id)}"
              >
                ${u.status === 'completed' ? '🔁 Ôn lại Unit' : u.status === 'locked' ? '👁️ Học trước Unit' : '📖 Vào học Unit'}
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
              pinyinDone ? '✅ Đã hoàn thành Pinyin' : '🔤 Nền tảng bắt buộc'
            }</span>
          </div>
          <h3 class="unit-title">Unit 0: Pinyin, 21 Thanh mẫu, 36 Vận mẫu &amp; 4 Thanh điệu</h3>
          <p class="muted-meta">Làm chủ phát âm chuẩn, quy tắc biến điệu và 12 bài nghe phân biệt âm trước khi học từ vựng.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-open-pinyin-lab="1">
          🔤 Mở phòng luyện Pinyin
        </button>
      </div>
    `
        : '';

    rootEl.innerHTML = `
      <div class="path-header card">
        <div>
          <h2 class="section-heading">Lộ trình học HSK ${lvl} theo Unit</h2>
          <p class="muted-meta">
            Hoàn thành từ vựng, ngữ pháp và Mini-Quiz cuối mỗi Unit để mở khóa tuần tự toàn bộ cấp độ HSK ${lvl}.
          </p>
        </div>
        <div class="path-summary-box">
          <strong>${path.completedUnits} / ${path.totalUnits} Unit · ${path.progressPct}%</strong>
          <div class="progress-track">
            <div class="progress-fill progress-red" style="width: ${path.progressPct}%"></div>
          </div>
        </div>
      </div>
      ${unitZeroHtml}
      <div class="units-grid">${unitsHtml}</div>
    `;
  }

  function openUnitModal(unitId) {
    const modal = $('modal-unit-lesson');
    if (!modal || !bridge || !root.HSKCurriculum) return;
    activeUnitId = unitId;
    unitQuizAnswers = {};
    unitQuizResult = null;
    renderUnitModalBody();
    modal.classList.remove('hidden');
  }

  function closeUnitModal() {
    $('modal-unit-lesson')?.classList.add('hidden');
    bridge?.stopSpeaking();
  }

  function renderUnitModalBody() {
    const body = $('unit-lesson-modal-body');
    const titleEl = $('modal-unit-title');
    if (!body || !bridge || !root.HSKCurriculum) return;

    const state = bridge.getState();
    const levelData = bridge.getLevelData(state.activeLevel);
    const path = root.HSKCurriculum.buildLearningPath(state.activeLevel, levelData, state);
    const unit = path.units.find((u) => u.id === activeUnitId) || path.units[0];
    if (!unit) return;

    if (titleEl) {
      titleEl.textContent = `📘 Unit ${unit.unitNumber}: ${unit.title} (HSK ${unit.level})`;
    }

    const vocabPreview = unit.vocab.slice(0, 12);
    const quizQuestions = root.HSKCurriculum.buildUnitQuiz(unit, levelData.vocab);

    const vocabHtml = vocabPreview
      .map(
        (v) => `
        <div class="unit-vocab-row">
          <div>
            <strong class="hanzi" lang="zh-CN">${esc(v.hanzi)}</strong>
            <span class="pinyin-toggleable"> (${esc(v.pinyin)})</span>
            <div class="muted-meta meaning-toggleable">${esc(v.meaning)}</div>
          </div>
          <button type="button" class="btn-icon" data-unit-speak="${esc(v.hanzi)}" title="Nghe phát âm">🔊</button>
        </div>`
      )
      .join('');

    const grammarHtml = unit.grammar.length
      ? unit.grammar
          .map(
            (g) => `
          <div class="unit-grammar-row">
            <strong>${esc(g.title)}</strong> · <code>${esc(g.pattern || '')}</code>
            <p class="muted-meta">${esc(g.summary || g.explanation || '')}</p>
            ${g.example ? `<div class="hanzi" lang="zh-CN">${esc(g.example)} <button type="button" class="btn-icon" data-unit-speak="${esc(g.example)}">🔊</button></div>` : ''}
          </div>`
          )
          .join('')
      : '<p class="muted-meta">Unit này tập trung củng cố từ vựng và phản xạ câu giao tiếp.</p>';

    const quizHtml = unitQuizResult
      ? `
        <div class="placement-result-card">
          <div class="placement-score-badge">Điểm Mini-Quiz: ${unitQuizResult.score}/${unitQuizResult.total}</div>
          <p>${unitQuizResult.passed ? '🎉 Chúc mừng! Bạn đã hoàn thành Unit này và mở khóa Unit tiếp theo.' : '💪 Hãy đạt ít nhất 60% để chốt Unit nhé.'}</p>
          <button type="button" class="btn btn-outline btn-sm" id="btn-unit-quiz-retry">Làm lại Mini-Quiz</button>
        </div>
      `
      : quizQuestions
          .map(
            (q, idx) => `
            <div class="placement-q-card">
              <div class="question-meta-row">
                <span class="pill-badge">Câu ${idx + 1}/${quizQuestions.length}</span>
                ${q.audioText ? `<button type="button" class="btn btn-outline btn-xs" data-unit-speak="${esc(q.audioText)}">🔊 Nghe</button>` : ''}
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

    body.innerHTML = `
      <div class="unit-modal-section">
        <div class="unit-sec-head">
          <h4>1. Từ vựng trọng tâm (${vocabPreview.length}/${unit.vocab.length} từ)</h4>
          <button type="button" class="btn btn-outline btn-xs" data-mark-lesson="${esc(unit.id)}-vocab">
            ${unit.lessons[0]?.done ? '✅ Đã học từ vựng' : '✓ Đánh dấu đã học'}
          </button>
        </div>
        <div class="unit-vocab-grid">${vocabHtml}</div>
      </div>

      <div class="unit-modal-section">
        <div class="unit-sec-head">
          <h4>2. Điểm ngữ pháp</h4>
          <button type="button" class="btn btn-outline btn-xs" data-mark-lesson="${esc(unit.id)}-grammar">
            ${unit.lessons[1]?.done ? '✅ Đã nắm ngữ pháp' : '✓ Đánh dấu đã nắm'}
          </button>
        </div>
        ${grammarHtml}
      </div>

      <div class="unit-modal-section">
        <div class="unit-sec-head">
          <h4>3. Mini-Quiz chốt Unit</h4>
          <button type="button" class="btn btn-outline btn-xs" data-mark-lesson="${esc(unit.id)}-practice">
            ${unit.lessons[2]?.done ? '✅ Đã luyện nghe' : '✓ Đánh dấu đã luyện nghe'}
          </button>
        </div>
        <div class="placement-questions-list">${quizHtml}</div>
        ${
          !unitQuizResult && quizQuestions.length
            ? `<div class="placement-submit-bar">
                <button type="button" class="btn btn-primary" id="btn-submit-unit-quiz">✅ Nộp Mini-Quiz chốt Unit</button>
              </div>`
            : ''
        }
      </div>
    `;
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
      { id: 'tones', label: '🎵 4 Thanh điệu & Thanh nhẹ' },
      { id: 'initials', label: '🔤 21 Thanh mẫu' },
      { id: 'finals', label: '🗣️ 36 Vận mẫu' },
      { id: 'chart', label: `📊 Bảng ${Number(pyData.syllableCount) || 400} âm tiết` },
      { id: 'sandhi_drill', label: `🎧 Biến điệu & ${drills.length} bài tập (${correctCount}/${drills.length})` },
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
                  <span class="tone-sample-py">${esc(t.samplePinyin)}</span>
                  <span class="tone-sample-hz" lang="zh-CN">${esc(t.sampleHanzi)}</span>
                  <span class="muted-meta">(${esc(t.meaning)}) · 🔊</span>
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
                        <span class="pinyin-ex">${esc(it.examplePinyin)} · ${esc(it.exampleHanzi)} 🔊</span>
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
                      <span class="pinyin-ex">${esc(it.examplePinyin)} · ${esc(it.exampleHanzi)} 🔊</span>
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
          🔊 Bấm trực tiếp từng âm tiết để nghe audio người bản ngữ thu âm sẵn (thanh 1). Tổng hợp <strong>${Number(pyData.syllableCount) || 400}</strong> âm tiết tiêu chuẩn GF0025-2021.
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
          (r) => `
          <article class="card sandhi-card">
            <h3 class="section-heading">${esc(r.title)}</h3>
            <span class="sandhi-formula">${esc(r.formula)}</span>
            <p class="pinyin-tip">${esc(r.explanation)}</p>
            <div class="sandhi-examples">
              ${(r.examples || [])
                .map(
                  (ex) => `
                  <button type="button" class="sandhi-ex-btn" data-py-audio="${esc(ex.audioFile || '')}" data-py-speak="${esc(ex.hanzi)}">
                    <span lang="zh-CN">${esc(ex.hanzi)}</span> (${esc(ex.writtenPinyin)} → <strong>${esc(ex.spokenPinyin)}</strong>) · ${esc(ex.meaning)} 🔊
                  </button>
                `
                )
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
                  🔊 Nghe phát âm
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
                      isRight ? '✅ Chính xác!' : '❌ Chưa đúng.'
                    } ${esc(d.explanation)}</p>`
                  : ''
              }
            </article>
          `;
        })
        .join('');

      bodyHtml = `
        <div class="sandhi-grid">${rulesHtml}</div>
        <div class="card" style="padding:1rem; margin-bottom:0.85rem; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.6rem;">
          <div>
            <strong>🎧 Bài luyện nghe phân biệt âm &amp; thanh điệu (${answeredCount}/${drills.length} câu đã làm · Đúng ${correctCount})</strong>
            <p class="muted-meta" style="margin:0.2rem 0 0;">Đạt từ 8/${drills.length} câu trở lên sẽ hoàn thành chứng nhận nền tảng Cấp 0 trên Lộ trình.</p>
          </div>
          <button type="button" id="btn-py-reset-drill" class="btn btn-outline btn-sm">🔁 Làm lại ${drills.length} câu</button>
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
                pinyinDone ? '✅ Đã hoàn thành Pinyin Cấp 0' : '🎯 Bấm vào từng thẻ để nghe'
              }</span>
            </div>
            <h2 class="section-heading" style="margin:0;">Pinyin, 4 Thanh điệu &amp; Bảng 400 Âm tiết (HSK 3.0)</h2>
            <p class="muted-meta" style="margin:0.25rem 0 0;">Nguồn: ${esc(pyData.source || 'HSK 3.0 (GF0025-2021)')}</p>
          </div>
          <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
            <span class="muted-meta">Tốc độ:</span>
            <button type="button" class="btn ${pinyinSpeed === 1.0 ? 'btn-primary' : 'btn-outline'} btn-xs" data-py-speed="1">1.0x</button>
            <button type="button" class="btn ${pinyinSpeed === 0.75 ? 'btn-primary' : 'btn-outline'} btn-xs" data-py-speed="0.75">0.75x</button>
            <button type="button" class="btn btn-outline btn-xs" id="btn-py-download-offline">📥 Tải âm thanh Offline (~8 MB)</button>
            <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="pinyin:${esc(pinyinSection)}:0">🚩 Báo lỗi</button>
          </div>
        </div>
        <div class="pinyin-subtabs" role="tablist" aria-label="Phần học Pinyin">
          ${tabs
            .map(
              (tb) =>
                `<button type="button" class="btn ${pinyinSection === tb.id ? 'btn-primary' : 'btn-outline'} btn-sm" data-py-sec="${esc(tb.id)}">${esc(tb.label)}</button>`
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
  function getListeningItems() {
    if (!bridge) return [];
    const state = bridge.getState();
    const data = bridge.getLevelData(state.activeLevel);
    const items = [];

    (data.mockQuestions || [])
      .filter((q) => q.skill === 'listening' && q.audioText && Array.isArray(q.options))
      .forEach((q) => {
        items.push({
          id: q.id,
          hanzi: q.audioText,
          pinyin: q.audioPinyin || '',
          meaning: q.options[q.answerIndex] || q.explanation || '',
          prompt: q.prompt,
          options: q.options,
          answerIndex: Number(q.answerIndex) || 0,
          explanation: q.explanation || '',
        });
      });

    (data.vocab || []).slice(0, 20).forEach((v, idx, arr) => {
      const distractors = arr
        .filter((x) => x.id !== v.id && x.meaning !== v.meaning)
        .slice(0, 3)
        .map((x) => x.meaning);
      const ansIdx = idx % 4;
      const opts = [...distractors];
      while (opts.length < 3) opts.push('Nghĩa khác');
      opts.splice(ansIdx, 0, v.meaning);
      items.push({
        id: `ls-${v.id}`,
        hanzi: v.example || v.hanzi,
        pinyin: v.examplePinyin || v.pinyin,
        meaning: v.meaning,
        prompt: 'Nghe đoạn tiếng Trung và chọn nghĩa chính xác của từ trọng tâm:',
        options: opts.slice(0, 4),
        answerIndex: ansIdx,
        explanation: `${v.hanzi} (${v.pinyin}): ${v.meaning}`,
      });
    });

    return items;
  }

  function buildListeningCloze(item, items) {
    const clean = String(item.hanzi || '').replace(/[。！？.!?]+$/g, '').trim();
    const chars = Array.from(clean);
    const segLen = chars.length >= 4 ? 2 : 1;
    const start = Math.max(0, Math.floor((chars.length - segLen) / 2));
    const missing = chars.slice(start, start + segLen).join('') || clean;
    const masked = chars.slice(0, start).join('') + '（  ）' + chars.slice(start + segLen).join('');

    const distractors = [];
    for (let i = 0; i < items.length && distractors.length < 3; i += 1) {
      const alt = Array.from(String(items[i].hanzi || '').replace(/[。！？，、\s]/g, ''));
      if (alt.length >= segLen) {
        const cand = alt.slice(0, segLen).join('');
        if (cand && cand !== missing && !distractors.includes(cand)) distractors.push(cand);
      }
    }
    while (distractors.length < 3) {
      distractors.push(['的是', '了在', '好吗'][distractors.length] || '吗');
    }
    const answerIndex = chars.length % 4;
    const options = [...distractors];
    options.splice(answerIndex, 0, missing);
    return { masked, missing, options: options.slice(0, 4), answerIndex };
  }

  function buildListeningReorder(item) {
    const clean = String(item.hanzi || '').replace(/[。！？.!?]+$/g, '').trim();
    const rawParts = clean.split(/[，、,\s]+/).filter(Boolean);
    let tokens = [];
    if (rawParts.length >= 3) {
      tokens = rawParts;
    } else {
      const chars = Array.from(clean.replace(/\s+/g, ''));
      if (chars.length <= 5) {
        tokens = chars;
      } else {
        for (let i = 0; i < chars.length; i += 2) {
          tokens.push(chars.slice(i, i + 2).join(''));
        }
      }
    }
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
        <div class="listening-cloze-prompt hanzi" lang="zh-CN">${esc(cloze.masked)}</div>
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
            ${listeningShowTranscript ? '🙈 Ẩn script' : '👁️ Hiện script'}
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
            🔊 Nghe phát âm (${listeningSpeed}x)
          </button>
          <button type="button" id="btn-ls-stop" class="btn btn-outline btn-sm">⏹ Dừng</button>
          <div id="ls-waveform" class="audio-waveform ${listeningIsPlaying ? 'is-playing' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>

        <div id="ls-transcript-box" class="listening-transcript ${listeningShowTranscript ? '' : 'hidden'}">
          <div class="hanzi" lang="zh-CN">${esc(item.hanzi)}</div>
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
        const ex = g.example || g.examples?.[0]?.hanzi || '';
        const clean = String(ex).replace(/[。！？.!?]+$/g, '').trim();
        const chars = Array.from(clean);
        if (chars.length >= 4) {
          const words = [];
          for (let i = 0; i < chars.length; i += 2) words.push(chars.slice(i, i + 2).join(''));
          tasks.push({
            id: `wl-ro-${g.id}`,
            mode: 'reorder',
            prompt: `Sắp xếp các cụm từ theo mẫu ngữ pháp "${g.title}":`,
            words: [...words].reverse(),
            correctAnswer: clean,
            sampleAnswer: ex,
            explanation: g.explanation || '',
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
            <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">👁️ Xem đáp án</button>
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
          <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">👁️ Xem giải thích</button>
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
            <button type="button" id="btn-wl-ai-grade" class="btn btn-jade btn-sm">✨ AI chấm &amp; sửa bài</button>
            <button type="button" id="btn-wl-toggle-sample" class="btn btn-outline btn-sm">👁️ Xem câu mẫu</button>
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
          <button type="button" id="btn-wl-goto-stroke" class="btn btn-jade-soft btn-sm">🖌️ Luyện viết nét</button>
        </div>
      </div>

      <div class="writing-lab-card card">
        <p class="question-prompt">${esc(task.prompt)}</p>
        ${bodyHtml}
        <div id="wl-sample-box" class="review-explanation hidden">
          <strong>Đáp án / Câu mẫu tham khảo:</strong> <span class="hanzi" lang="zh-CN">${esc(task.sampleAnswer)}</span>
          ${task.sampleAnswer ? `<button type="button" class="btn-icon" data-wl-speak="${esc(task.sampleAnswer)}">🔊</button>` : ''}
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
      { key: 'listening', label: '🎧 Nghe hiểu', val: analytics.skills.listening, cls: 'progress-jade' },
      { key: 'speaking', label: '🗣️ Nói & Phản xạ', val: analytics.skills.speaking, cls: 'progress-red' },
      { key: 'reading', label: '📖 Đọc hiểu', val: analytics.skills.reading, cls: 'progress-jade' },
      { key: 'writing', label: '✍️ Viết & Hán tự', val: analytics.skills.writing, cls: 'progress-red' },
    ];

    const chartBars = analytics.daysSeries
      .map((d) => {
        const val = d.activity || d.cards || 0;
        const h = Math.max(8, Math.round((val / maxAct) * 100));
        return `
          <div class="bar-col" title="${d.dateKey}: ${d.cards} thẻ, ${Math.round(d.minutes)} phút">
            <div class="bar-col-fill" style="height: ${h}%"></div>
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
            <div class="progress-fill progress-jade" style="width: ${lp.pct}%"></div>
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
                    <div class="progress-fill ${s.cls}" style="width: ${s.val}%"></div>
                  </div>
                </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div class="unit-sec-head">
            <h3 class="section-heading">Nhịp học 7 ngày gần nhất (${analytics.activeDays7d}/${analytics.weeklyGoalDays} ngày)</h3>
            <span id="analytics-d1-badge" class="pill-badge">${d1Info ? `☁️ D1: ${d1Info.totalReviews7d || 0} lượt ôn 7d` : 'Cục bộ'}</span>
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
            🤖 AI đề xuất kế hoạch 7 ngày
          </button>
        </div>
        ${(() => {
          const wSummary = typeof root.HSKCore.computeWeaknessSummary === 'function'
            ? root.HSKCore.computeWeaknessSummary(state)
            : { totalMistakes: 0, ranked: [] };
          if (!wSummary.ranked.length) {
            return '<p class="muted-meta" style="margin-top:0.65rem;">🎯 Theo dõi điểm yếu (Weakness Tracker): chưa có lỗi sai tồn đọng ở cấp độ hiện tại.</p>';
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
      { id: 'language', label: '🗣️ Ngôn ngữ & Thành ngữ' },
      { id: 'hsk', label: '📘 Kiến thức HSK 3.0' },
      { id: 'culture', label: '🏮 Văn hóa Trung Hoa' },
      { id: 'resources', label: '🔗 Tài nguyên mở' },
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
                  <div class="hanzi-sm" lang="zh-CN">${esc(ex.hanzi)}</div>
                  ${ex.pinyin ? `<div class="muted-meta pinyin-toggleable">${esc(ex.pinyin)}</div>` : ''}
                  ${ex.meaning ? `<div class="muted-meta">${esc(ex.meaning)}</div>` : ''}
                </div>
                <button type="button" class="btn btn-outline btn-xs" data-kl-speak="${esc(ex.hanzi)}">🔊</button>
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
                      ➕ ${esc(rv.hanzi)} (${esc(rv.meaning || '')})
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
                      ${isBookmarked ? '⭐ Đã lưu' : '☆ Lưu'}
                    </button>
                    <button type="button" class="btn ${isRead ? 'btn-jade' : 'btn-outline'} btn-xs" data-kl-read="${esc(item.id)}">
                      ${isRead ? '✅ Đã đọc' : '○ Đánh dấu đọc'}
                    </button>
                    <button type="button" class="btn btn-ghost btn-xs btn-report-flag" data-report-item="knowledge:${esc(item.id)}:${Number(item.level) || 1}" title="Báo lỗi mục kiến thức">
                      🚩 Báo lỗi
                    </button>
                  </div>
                </div>
                <h3 class="unit-title" style="margin:0.35rem 0 0.25rem;">${esc(item.title)}</h3>
                ${
                  item.hanzi
                    ? `<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.35rem;">
                        <strong class="hanzi-sm" lang="zh-CN">${esc(item.hanzi)}</strong>
                        ${item.pinyin ? `<span class="muted-meta pinyin-toggleable">${esc(item.pinyin)}</span>` : ''}
                        <button type="button" class="btn btn-outline btn-xs" data-kl-speak="${esc(item.hanzi)}">🔊 Nghe</button>
                      </div>`
                    : ''
                }
                <p style="margin:0 0 0.4rem;"><strong>${esc(item.summary)}</strong></p>
                <p class="muted-meta" style="margin:0 0 0.55rem;">${esc(item.content)}</p>
                ${exHtml}
                ${relHtml}
                <div class="kl-source-foot muted-meta">
                  📚 Nguồn: ${esc(item.source || 'Biên soạn HSK Hub')}${srcUrlHtml}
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
            <h2 class="section-heading" style="margin:0;">📚 Thư viện Kiến thức Trung Hoa &amp; HSK 3.0</h2>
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
            <option value="bookmarked" ${libraryFilterMode === 'bookmarked' ? 'selected' : ''}>⭐ Đã lưu yêu thích</option>
            <option value="read" ${libraryFilterMode === 'read' ? 'selected' : ''}>✅ Đã đọc</option>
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
      : '<div class="empty-state">🎉 Không có thông báo nào chưa xử lý!</div>';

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
          <button type="button" class="btn btn-primary btn-sm" id="btn-admin-create-draft">➕ Tạo bản nháp kiểm duyệt (HSK ${bridge.getState().activeLevel})</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-admin-refresh-console">🔄 Làm mới</button>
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
                      <button type="button" class="btn btn-jade btn-xs" data-review-status="${esc(it.id)}:published">🚀 Xuất bản</button>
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
          <button type="button" class="btn btn-outline btn-xs" id="btn-admin-refresh-console">🔄 Làm mới</button>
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
                      <button type="button" class="btn btn-outline btn-xs" data-report-status="${esc(r.id)}:triaged">🔎 Đang kiểm tra</button>
                      <button type="button" class="btn btn-jade btn-xs" data-report-status="${esc(r.id)}:fixed">✅ Đã sửa</button>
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
          <h4>➕ Thêm học liệu CMS chuẩn HSK 3.0 (GF0025-2021)</h4>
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
            <button type="button" id="btn-cms-create" class="btn btn-primary btn-sm">💾 Lưu &amp; Xuất bản CMS</button>
            <button type="button" id="btn-cms-publish-version" class="btn btn-jade btn-sm">🏷️ Đóng gói phiên bản HSK ${curLvl}</button>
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
                      <button type="button" class="btn btn-jade btn-xs" data-cms-status="${esc(it.id)}:published">🚀 Xuất bản</button>
                      <button type="button" class="btn btn-outline btn-xs" data-cms-status="${esc(it.id)}:draft">📝 Nháp</button>
                      <button type="button" class="btn btn-outline btn-xs" data-cms-delete="${esc(it.id)}">🗑️ Xóa</button>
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
        bridge.showToast('📜 Đã lưu cam kết học tập tuần!', 'success');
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
        bridge.showToast('📓 Đã lưu ghi chú nhật ký!', 'success');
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
        const targetLvl = placementResult?.recommendedLevel || state.activeLevel;
        closePlacementModal();
        if (bridge.setLevel) {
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
      if (btn) openUnitModal(btn.dataset.openUnit);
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
      const audioBtn = e.target.closest('[data-py-audio]');
      if (audioBtn) {
        $('pinyin-lab-root')?.querySelectorAll('.is-playing-tone').forEach((el) => el.classList.remove('is-playing-tone'));
        const url = audioBtn.dataset.pyAudio;
        const fallback = audioBtn.dataset.pySpeak || '';
        if (url && typeof bridge.playStaticAudio === 'function') {
          bridge.playStaticAudio(url, {
            rate: pinyinSpeed,
            fallbackText: fallback,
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
          bridge.showToast(`🎉 Hoàn thành Pinyin Cấp 0 (${correctCount}/${drills.length})!`, 'success');
          renderLearningPathPanel();
        }
        renderPinyinPanel();
      }
    });

    // Unit Modal delegation
    $('unit-lesson-modal-body')?.addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-unit-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.unitSpeak, 1.0);
        return;
      }
      const markBtn = e.target.closest('[data-mark-lesson]');
      if (markBtn) {
        const lessonId = markBtn.dataset.markLesson;
        const state = bridge.getState();
        state.completedLessons[lessonId] = { completedAt: Date.now(), score: 1, total: 1 };
        bridge.recordStudyMetric({ minutes: 2 });
        bridge.saveState();
        renderUnitModalBody();
        bridge.renderAll();
        bridge.showToast('Đã ghi nhận hoàn thành bài học!', 'success');
        return;
      }
      const optBtn = e.target.closest('[data-uq-id]');
      if (optBtn) {
        unitQuizAnswers[optBtn.dataset.uqId] = Number(optBtn.dataset.uqOpt);
        renderUnitModalBody();
        return;
      }
      if (e.target.closest('#btn-submit-unit-quiz')) {
        const state = bridge.getState();
        const levelData = bridge.getLevelData(state.activeLevel);
        const path = root.HSKCurriculum.buildLearningPath(state.activeLevel, levelData, state);
        const unit = path.units.find((u) => u.id === activeUnitId) || path.units[0];
        if (!unit) return;
        const questions = root.HSKCurriculum.buildUnitQuiz(unit, levelData.vocab);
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
        bridge.speakChinese(item.hanzi, listeningSpeed);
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
          fb.textContent = ok ? `✅ Chính xác! ${item.explanation}` : `❌ Chưa đúng (đã lưu Sổ lỗi sai). Đáp án: ${item.meaning}`;
          fb.className = `mistake-retry-feedback ${ok ? 'is-ok' : 'is-err'}`;
        }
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
            ? `✅ Chính xác! Toàn câu: ${item.hanzi}`
            : `❌ Chưa đúng (đã lưu Sổ lỗi sai). Đáp án điền vào: ${cloze.missing}`;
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
            ? `✅ Chính xác! ${item.hanzi}`
            : `❌ Chưa khớp (đã lưu Sổ lỗi sai). Đáp án đúng: ${reorder.targetAnswer}`;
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
            ? `✅ Tuyệt vời! Script: ${item.hanzi}`
            : `❌ Script chuẩn là: ${item.hanzi} (${item.pinyin})`;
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
          fb.innerHTML = `<div class="ai-tutor-box">${ok ? `✅ Chính xác! ${esc(task.correctAnswer)}` : `❌ Chưa đúng. Trật tự chuẩn: ${esc(task.correctAnswer)}`}</div>`;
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
          fb.innerHTML = `<div class="ai-tutor-box">${ok ? `✅ Chính xác! ${esc(task.explanation)}` : `❌ Chưa đúng. Đáp án: ${esc(task.sampleAnswer)}. ${esc(task.explanation)}`}</div>`;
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
          fb.innerHTML = '<div class="ai-tutor-box">⚠️ Hãy viết ít nhất 1 câu tiếng Trung hoàn chỉnh trước khi kiểm tra.</div>';
          return;
        }
        fb.innerHTML = `<div class="ai-tutor-box">
          <strong>${missing.length === 0 ? '✅ Đạt yêu cầu từ khóa!' : '⚠️ Thiếu từ khóa:'}</strong>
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
        try {
          const prompt = root.HSKAiService.buildWritingGradingPrompt(bridge.getState().activeLevel, task, val);
          const rawRes = await bridge.callGeminiJSON({ prompt, useGrounding: false, feature: 'writing_grade' });
          const check = root.HSKAiService.validateAiOutput('writingFeedback', rawRes);
          if (!check.valid) throw new Error(check.error);
          const r = check.cleaned;
          if (fb) {
            const errHtml = r.definiteErrors?.length
              ? `<div class="wl-errors-box"><strong>❌ Lỗi chắc chắn cần sửa:</strong><ul>${r.definiteErrors.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
              : `<div class="wl-errors-box is-clean"><strong>✅ Không phát hiện lỗi ngữ pháp/trật tự từ rõ ràng.</strong></div>`;
            const sugHtml = r.styleSuggestions?.length
              ? `<div class="wl-suggestions-box"><strong>💡 Gợi ý diễn đạt tự nhiên hơn (không bắt buộc):</strong><ul>${r.styleSuggestions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`
              : '';
            fb.innerHTML = `
              <div class="ai-tutor-box">
                <strong>✨ AI Chấm bài (HSK 3.0): ${r.score}/10</strong>
                ${r.correctedSentence ? `<div><strong>Câu gợi ý:</strong> <span class="hanzi" lang="zh-CN">${esc(r.correctedSentence)}</span></div>` : ''}
                ${r.correctedPinyin ? `<div class="muted-meta">${esc(r.correctedPinyin)}</div>` : ''}
                <div>${esc(r.summary)}</div>
                ${errHtml}
                ${sugHtml}
              </div>`;
          }
          bridge.recordStudyMetric({ writing: 1, minutes: 3 });
          bridge.saveState();
        } catch (err) {
          if (fb) {
            fb.innerHTML = `<div class="ai-tutor-box">❌ ${esc(err.message)}</div>`;
          }
        }
      }
    });

    // Analytics AI Study Coach & Weakness Tracker
    $('analytics-root')?.addEventListener('click', async (e) => {
      const weakBtn = e.target.closest('[data-weakness-go]');
      if (weakBtn) {
        bridge.switchTab(weakBtn.dataset.weaknessGo || 'flashcards');
        return;
      }
      const btn = e.target.closest('#btn-ai-study-coach');
      if (!btn) return;
      const slot = $('ai-study-coach-slot');
      if (!slot) return;
      slot.classList.remove('hidden');
      slot.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';
      try {
        const state = bridge.getState();
        const analytics = root.HSKCore.computeSkillAnalytics(state, root.HSK_DEFAULT_DATA || {});
        const prompt = root.HSKAiService.buildStudyCoachPrompt(state.activeLevel, analytics);
        const raw = await bridge.callGeminiJSON({ prompt, useGrounding: false, feature: 'study_coach' });
        const check = root.HSKAiService.validateAiOutput('studyCoach', raw);
        if (!check.valid) throw new Error(check.error);
        const r = check.cleaned;
        slot.innerHTML = `
          <div class="ai-tutor-box">
            <strong>🤖 Kế hoạch 7 ngày cá nhân hóa</strong>
            <p>${esc(r.advice)}</p>
            <ul>${r.dailyFocus.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
          </div>`;
      } catch (err) {
        slot.innerHTML = `<div class="ai-tutor-box">❌ ${esc(err.message)}</div>`;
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
