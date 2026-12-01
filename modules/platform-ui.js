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
  let writingLabIndex = 0;
  let adminConsoleTab = 'reviews';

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
            <button type="button" class="btn btn-outline btn-sm" id="btn-dash-placement">
              🎯 Kiểm tra đầu vào
            </button>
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

    if (placementResult) {
      const skillNames = {
        listening: 'Nghe',
        vocab: 'Từ vựng',
        grammar: 'Ngữ pháp',
        reading: 'Đọc hiểu',
      };
      body.innerHTML = `
        ${onboardingHtml}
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
      <div class="placement-quiz-section">
        <h4>2. Bài kiểm tra đầu vào (12 câu từ HSK 1 đến HSK 6)</h4>
        <div class="placement-questions-list">${qHtml}</div>
        <div class="placement-submit-bar">
          <button type="button" class="btn btn-primary" id="btn-submit-placement">
            🚀 Chấm điểm &amp; Xếp trình độ
          </button>
        </div>
      </div>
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

    rootEl.innerHTML = `
      <div class="panel-toolbar card">
        <div class="toolbar-group">
          <select id="ls-mode-select" class="form-select">
            <option value="mcq" ${listeningMode === 'mcq' ? 'selected' : ''}>Nghe &amp; Chọn đáp án</option>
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
        </div>

        <div id="ls-transcript-box" class="listening-transcript ${listeningShowTranscript ? '' : 'hidden'}">
          <div class="hanzi" lang="zh-CN">${esc(item.hanzi)}</div>
          ${item.pinyin ? `<div class="muted-meta pinyin-toggleable">${esc(item.pinyin)}</div>` : ''}
        </div>

        <p class="question-prompt">${esc(item.prompt)}</p>

        ${
          listeningMode === 'dictation'
            ? `<div class="mistake-retry-box">
                <input type="text" id="ls-dictation-input" class="form-input" placeholder="Gõ lại chữ Hán bạn nghe được..." />
                <button type="button" id="btn-ls-check-dictation" class="btn btn-primary btn-sm">Kiểm tra</button>
              </div>`
            : `<div class="options-list">
                ${item.options
                  .map(
                    (opt, oIdx) =>
                      `<button type="button" class="option-pill" data-ls-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${esc(opt)}</button>`
                  )
                  .join('')}
              </div>`
        }

        <div id="ls-feedback" class="mistake-retry-feedback"></div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. Writing Lab (P2.1)
  // --------------------------------------------------------------------------
  function getWritingLabTasks() {
    if (!bridge) return [];
    const state = bridge.getState();
    const data = bridge.getLevelData(state.activeLevel);
    const tasks = [];

    (data.mockQuestions || [])
      .filter((q) => q.skill === 'writing')
      .forEach((q) => {
        tasks.push({
          id: q.id,
          type: q.subType || 'writing',
          prompt: q.prompt,
          keywords: Array.isArray(q.keywords) ? q.keywords : Array.isArray(q.words) ? q.words : [],
          sampleAnswer: q.sampleAnswer || q.correctAnswer || '',
          explanation: q.explanation || '',
        });
      });

    (data.grammar || []).forEach((g, idx) => {
      const sampleVocab = (data.vocab || [])[idx];
      tasks.push({
        id: `wl-g-${g.id}`,
        type: 'grammar_writing',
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

    const tasks = getWritingLabTasks();
    if (!tasks.length) {
      rootEl.innerHTML = '<div class="empty-state card">Chưa có bài tập viết cho cấp độ này.</div>';
      return;
    }

    writingLabIndex = ((writingLabIndex % tasks.length) + tasks.length) % tasks.length;
    const task = tasks[writingLabIndex];

    rootEl.innerHTML = `
      <div class="panel-toolbar card">
        <div class="toolbar-group">
          <span class="pill-badge band-badge">HSK ${bridge.getState().activeLevel} · Writing Lab</span>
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
        </div>
        <div id="wl-sample-box" class="review-explanation hidden">
          <strong>Câu mẫu tham khảo:</strong> <span class="hanzi" lang="zh-CN">${esc(task.sampleAnswer)}</span>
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
    const analytics = root.HSKCore.computeSkillAnalytics(state, root.HSK_DEFAULT_DATA);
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

    const matrixHtml = analytics.levelProgress
      .map(
        (lp) => `
        <div class="matrix-level-card ${lp.level === analytics.activeLevel ? 'is-current' : ''}">
          <div class="daily-goal-head">
            <strong>HSK ${lp.level}</strong>
            <span>${lp.pct}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill progress-jade" style="width: ${lp.pct}%"></div>
          </div>
          <div class="muted-meta">${lp.vMastered}/${lp.vTotal} từ · ${lp.gMastered}/${lp.gTotal} ngữ pháp</div>
        </div>`
      )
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

    rootEl.innerHTML = `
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
          <h3 class="section-heading">Nhịp học 7 ngày gần nhất (${analytics.activeDays7d}/${analytics.weeklyGoalDays} ngày)</h3>
          <div class="analytics-bar-chart">${chartBars}</div>
        </div>
      </div>

      <div class="card analytics-section-card">
        <h3 class="section-heading">Tiến độ toàn lộ trình HSK 1–6</h3>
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
        <div id="ai-study-coach-slot" class="ai-tutor-slot hidden"></div>
      </div>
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
        if (placementResult?.recommendedLevel) {
          state.activeLevel = placementResult.recommendedLevel;
        }
        bridge.saveState();
        bridge.renderAll();
        closePlacementModal();
        bridge.switchTab('learn');
        bridge.showToast(`Đã chuyển sang lộ trình HSK ${state.activeLevel}!`, 'success');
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
      const btn = e.target.closest('[data-open-unit]');
      if (btn) openUnitModal(btn.dataset.openUnit);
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
        renderListeningLabPanel();
      }
    });
    $('listening-lab-root')?.addEventListener('click', (e) => {
      const items = getListeningItems();
      const item = items[listeningIndex];
      if (!item) return;

      if (e.target.closest('#btn-ls-play')) {
        bridge.speakChinese(item.hanzi, listeningSpeed);
        return;
      }
      if (e.target.closest('#btn-ls-stop')) {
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
        renderListeningLabPanel();
        return;
      }
      if (e.target.closest('#btn-ls-next')) {
        listeningIndex += 1;
        renderListeningLabPanel();
        return;
      }
      const optBtn = e.target.closest('[data-ls-opt]');
      if (optBtn) {
        const picked = Number(optBtn.dataset.lsOpt);
        const ok = picked === item.answerIndex;
        const fb = $('ls-feedback');
        if (fb) {
          fb.textContent = ok ? `✅ Chính xác! ${item.explanation}` : `❌ Chưa đúng. Đáp án: ${item.meaning}`;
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
        }
      }
    });

    // Writing Lab delegation
    $('writing-lab-root')?.addEventListener('input', (e) => {
      if (e.target.id === 'wl-answer-input') {
        const cntEl = $('wl-char-count');
        if (cntEl) cntEl.textContent = `${e.target.value.trim().length} ký tự`;
      }
    });
    $('writing-lab-root')?.addEventListener('click', async (e) => {
      const tasks = getWritingLabTasks();
      const task = tasks[writingLabIndex];
      if (!task) return;

      const speakBtn = e.target.closest('[data-wl-speak]');
      if (speakBtn) {
        bridge.speakChinese(speakBtn.dataset.wlSpeak, 1.0);
        return;
      }
      if (e.target.closest('#btn-wl-prev')) {
        writingLabIndex -= 1;
        renderWritingLabPanel();
        return;
      }
      if (e.target.closest('#btn-wl-next')) {
        writingLabIndex += 1;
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
            fb.innerHTML = `
              <div class="ai-tutor-box">
                <strong>✨ AI Chấm bài: ${r.score}/10</strong>
                ${r.correctedSentence ? `<div><strong>Câu tự nhiên hơn:</strong> <span class="hanzi" lang="zh-CN">${esc(r.correctedSentence)}</span></div>` : ''}
                ${r.correctedPinyin ? `<div class="muted-meta">${esc(r.correctedPinyin)}</div>` : ''}
                <div>${esc(r.summary)}</div>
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

    // Analytics AI Study Coach
    $('analytics-root')?.addEventListener('click', async (e) => {
      const btn = e.target.closest('#btn-ai-study-coach');
      if (!btn) return;
      const slot = $('ai-study-coach-slot');
      if (!slot) return;
      slot.classList.remove('hidden');
      slot.innerHTML = '<div class="skeleton-card"><div class="skeleton-line"></div><div class="skeleton-line short"></div></div>';
      try {
        const state = bridge.getState();
        const analytics = root.HSKCore.computeSkillAnalytics(state, root.HSK_DEFAULT_DATA);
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
    renderListeningLabPanel();
    renderWritingLabPanel();
    renderAnalyticsPanel();
    updateNotificationBadge();
  }

  return {
    init,
    renderAll,
    renderDashboardActionPanel,
    renderLearningPathPanel,
    renderListeningLabPanel,
    renderWritingLabPanel,
    renderAnalyticsPanel,
    updateNotificationBadge,
    openPlacementModal,
    closePlacementModal,
    closeUnitModal,
    closeNotificationsModal,
    closeAdminConsoleModal,
  };
});
