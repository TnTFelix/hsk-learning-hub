import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const AiSvc = require('../services/ai-service.js');

describe('AI Service & Output Validator (services/ai-service.js)', () => {
  it('extracts JSON cleanly from markdown code fences or noisy text', () => {
    const fenced = 'Đây là kết quả:\n```json\n{"score": 9, "summary": "Tốt"}\n```';
    assert.deepEqual(AiSvc.extractJsonFromText(fenced), { score: 9, summary: 'Tốt' });

    const noisy = 'OK {"prioritySkill":"listening","advice":"Nghe thêm","dailyFocus":["Ngày 1"]} Xong';
    const parsed = AiSvc.extractJsonFromText(noisy);
    assert.equal(parsed.prioritySkill, 'listening');
  });

  it('validates and sanitizes writingFeedback and newsArticle schemas', () => {
    const bad = AiSvc.validateAiOutput('newsArticle', { title: 'Thiếu đoạn văn' });
    assert.equal(bad.valid, false);

    const goodNews = AiSvc.validateAiOutput('newsArticle', {
      title: '今天天气很好',
      paragraphs: ['今天早上天气很暖和。'],
      keyVocab: [{ hanzi: '暖和', pinyin: 'nuǎnhuo', meaning: 'ấm áp' }],
    });
    assert.equal(goodNews.valid, true);
    assert.equal(goodNews.cleaned.paragraphs[0].hanzi, '今天早上天气很暖和。');

    const goodWrite = AiSvc.validateAiOutput('writingFeedback', {
      score: 12,
      correctedSentence: '我每天学习汉语。',
      summary: 'Câu đúng ngữ pháp.',
    });
    assert.equal(goodWrite.valid, true);
    assert.equal(goodWrite.cleaned.score, 10); // clamped max 10

    const detailedWrite = AiSvc.validateAiOutput('writingFeedback', {
      score: 8,
      correctedSentence: '我昨天去图书馆学习了。',
      definiteErrors: ['Sai trật tự trạng ngữ thời gian'],
      styleSuggestions: ['Nên thêm 了 để nhấn mạnh hoàn thành'],
      summary: 'Khá tốt',
    });
    assert.equal(detailedWrite.valid, true);
    assert.deepEqual(detailedWrite.cleaned.definiteErrors, ['Sai trật tự trạng ngữ thời gian']);
    assert.deepEqual(detailedWrite.cleaned.styleSuggestions, ['Nên thêm 了 để nhấn mạnh hoàn thành']);

    const prompt = AiSvc.buildWritingGradingPrompt('我昨天去学习。', 'Tôi đi học hôm qua', 2);
    assert.match(prompt, /HSK 3\.0 \(GF0025-2021\)/);
    assert.match(prompt, /definiteErrors/);
  });

  it('builds role-specific AI Companion prompts with ethics policy and deterministic cache keys', () => {
    assert.equal(Object.keys(AiSvc.AI_COMPANION_ROLES).length, 4);
    assert.match(AiSvc.AI_ETHICS_POLICY, /KHÔNG giả vờ là con người/);

    const prompt = AiSvc.buildAiCompanionPrompt({
      role: 'companion',
      userMessage: 'Mình nghỉ học 5 ngày hơi nản',
      level: 2,
      analytics: { masteredVocab: 40, totalVocab: 135, dueCount: 18 },
      gapDays: 5,
    });
    assert.match(prompt, /Companion/);
    assert.match(prompt, /HSK 2/);
    assert.match(prompt, /10-15 phút/);

    const k1 = AiSvc.computeAiCacheKey('tutor', 1, 'Chữ 把 dùng sao?');
    const k2 = AiSvc.computeAiCacheKey('tutor', 1, '  chữ 把 dùng sao?  ');
    const k3 = AiSvc.computeAiCacheKey('tutor', 2, 'Chữ 把 dùng sao?');
    assert.equal(k1, k2);
    assert.notEqual(k1, k3);
    assert.match(k1, /^ai_tutor_h1_[0-9a-z]+$/);
  });

  it('keeps 4 AI roles independent, uses isolated cache scopes, and provides 5 rule-based offline fallbacks', () => {
    assert.equal(AiSvc.SPEAKING_SCENARIOS.length, 24);
    for (let lvl = 1; lvl <= 6; lvl += 1) {
      assert.equal(AiSvc.SPEAKING_SCENARIOS.filter((s) => s.level === lvl).length, 4);
    }

    const tutorPrompt = AiSvc.buildAiTutorPrompt({
      itemType: 'vocab',
      level: 2,
      item: { hanzi: '因为', pinyin: 'yīnwèi', meaning: 'bởi vì' },
    });
    assert.match(tutorPrompt, /AI Tutor/);
    assert.match(tutorPrompt, /TUYỆT ĐỐI KHÔNG tự mở kịch bản/);

    const advisorPrompt = AiSvc.buildLearningAdvisorPrompt({
      level: 3,
      analytics: { masteredVocab: 120, totalVocab: 973, dueCount: 30, skills: { listening: 20 } },
      contract: { weeklyMinutesGoal: 120, weeklyDaysGoal: 5 },
    });
    assert.match(advisorPrompt, /Learning Advisor/);
    assert.match(advisorPrompt, /120\/973/);

    const compPrompt = AiSvc.buildLearningCompanionPrompt({ level: 1, gapDays: 4, packMinutes: 10 });
    assert.match(compPrompt, /Companion/);
    assert.match(compPrompt, /10 phút/);

    const gKey = AiSvc.computeAiCacheKey('ai_tutor_vocab', 1, 'hsk1-vx-123', 'global');
    assert.match(gKey, /^g:vocab:/);
    const uKeyA = AiSvc.computeAiCacheKey('ai_advisor', 2, 'stats', 'user', 'alice');
    const uKeyB = AiSvc.computeAiCacheKey('ai_advisor', 2, 'stats', 'user', 'bob');
    assert.match(uKeyA, /^u:alice:/);
    assert.notEqual(uKeyA, uKeyB);

    const fbTutor = AiSvc.buildRuleBasedTutorFallback({ itemType: 'vocab', item: { hanzi: '朋友', pinyin: 'péngyou', meaning: 'bạn bè' } });
    assert.match(fbTutor, /Rule-based Offline/);
    const fbSpeak = AiSvc.buildRuleBasedSpeakingFallback({ level: 3, userMessage: '你好' });
    assert.ok(fbSpeak.replyHz && fbSpeak.offlineFallback);
    const fbAdv = AiSvc.buildRuleBasedAdvisorFallback({ level: 2, analytics: { dueCount: 35, skills: { listening: 10, reading: 40 } } });
    assert.equal(fbAdv.prioritySkill, 'vocab');
    assert.equal(fbAdv.offlineFallback, true);
    const fbComp = AiSvc.buildRuleBasedCompanionFallback({ packMinutes: 5, dueCount: 10 });
    assert.equal(fbComp.steps.length, 3);
    const fbWrite = AiSvc.buildRuleBasedWritingFallback(1, { keywords: ['学习'], sampleAnswer: '我每天学习汉语。' }, '我学习。');
    assert.equal(fbWrite.offlineFallback, true);
    assert.ok(fbWrite.score >= 1);
  });
});
