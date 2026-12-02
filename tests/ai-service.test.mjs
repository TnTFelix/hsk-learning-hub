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
});
