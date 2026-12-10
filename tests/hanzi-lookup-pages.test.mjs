import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const require = createRequire(import.meta.url);
const HanziLookup = require(path.join(ROOT_DIR, 'core/hanzi-lookup.js'));

function loadAllVocabIndex() {
  const index = HanziLookup.createDictionaryIndex();
  for (let lvl = 1; lvl <= 6; lvl += 1) {
    const pack = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, `data/packs/level-${lvl}.json`), 'utf8')).data;
    HanziLookup.addVocabToIndex(index, pack.vocab || [], lvl);
  }
  return index;
}

describe('Tap-to-Lookup, Radical Decomposition & Cloudflare Pages Readiness', () => {
  it('indexes all 5,456 HSK 1-6 vocab entries and segments Chinese sentences cleanly with FMM', () => {
    const index = loadAllVocabIndex();
    assert.ok(index.allVocab.length >= 5456, `Expected >= 5456 vocab words, got ${index.allVocab.length}`);

    const tokens = HanziLookup.segmentChineseText('我是越南学生，很高兴认识你！', index);
    const hanziTokens = tokens.filter((t) => t.isHanzi).map((t) => t.text);
    assert.deepEqual(hanziTokens, ['我', '是', '越南', '学生', '很', '高兴', '认识', '你']);

    const punctTokens = tokens.filter((t) => !t.isHanzi).map((t) => t.text);
    assert.deepEqual(punctTokens, ['，', '！']);

    const html = HanziLookup.renderTappableHtml('你好<script>！', index);
    assert.ok(html.includes('class="hanzi-lookup-token is-known"'));
    assert.ok(html.includes('data-lookup-hanzi="你好"'));
    assert.ok(html.includes('lang="zh-Hans"'));
    assert.ok(html.includes('&lt;script&gt;'));
  });

  it('analyzes core HSK characters and extracts radicals from radicalTip across levels 1-6', () => {
    const index = loadAllVocabIndex();

    for (const ch of ['我', '妈', '喝', '语', '学', '明']) {
      const info = HanziLookup.analyzeCharacter(ch);
      assert.ok(info, `Expected radical analysis for ${ch}`);
      assert.ok(info.radical);
      assert.ok(info.radicalNameVi);
      assert.ok(info.radicalMeaningVi);
      assert.ok(Number(info.strokes) > 0, `Expected stroke count > 0 for ${ch}`);
      assert.ok(info.mnemonic);
    }

    // Check fallback extraction from radicalTip on HSK 3-6 words
    const taolun = index.byHanzi.get('讨论');
    assert.ok(taolun);
    const analysis = HanziLookup.analyzeWordRadicals('讨论', taolun, index.allVocab);
    assert.equal(analysis.chars.length, 2);
    assert.equal(analysis.chars[0].radical, '言');
    assert.equal(analysis.chars[0].radicalNameVi, 'Ngôn');

    const sameWater = HanziLookup.findSameRadicalWords('氵', index.allVocab, '喝', 6);
    assert.ok(sameWater.length >= 4, `Expected >= 4 water-radical words, got ${sameWater.length}`);
    assert.equal(sameWater.some((w) => w.hanzi === '喝'), false);
    assert.ok(sameWater.some((w) => w.hanzi.includes('洗') || w.hanzi.includes('汉') || w.hanzi.includes('游') || w.hanzi.includes('治') || w.hanzi.includes('水')));
  });

  it('configures Cloudflare Pages CORS, relative PWA paths, _headers, and Tap-to-Lookup UI hooks cleanly', () => {
    const workerSrc = fs.readFileSync(path.join(ROOT_DIR, 'worker/src/index.js'), 'utf8');
    const headersSrc = fs.readFileSync(path.join(ROOT_DIR, '_headers'), 'utf8');
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'manifest.webmanifest'), 'utf8'));
    const htmlSrc = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const swSrc = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');
    const appSrc = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
    const cssSrc = fs.readFileSync(path.join(ROOT_DIR, 'style.css'), 'utf8');

    // Verify *.pages.dev regex pattern in Worker
    assert.match(workerSrc, /\\\.pages\\\.dev/);
    const pagesOriginRe = /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.pages\.dev$/i;
    assert.equal(pagesOriginRe.test('https://hsk-learning-hub.pages.dev'), true);
    assert.equal(pagesOriginRe.test('https://abc123.hsk-learning-hub.pages.dev'), true);
    assert.equal(pagesOriginRe.test('https://evil-pages.dev'), false);

    // Cloudflare Pages _headers
    assert.ok(headersSrc.includes('/sw.js'));
    assert.ok(headersSrc.includes('/index.html'));
    assert.ok(headersSrc.includes('no-cache, must-revalidate'));
    assert.ok(headersSrc.includes('/assets/audio/*'));

    // Relative PWA manifest
    assert.equal(manifest.start_url, './');
    assert.equal(manifest.scope, './');
    assert.ok(manifest.icons.every((ic) => !ic.src.startsWith('/')));

    // UI + SW wiring
    assert.ok(htmlSrc.includes('core/hanzi-lookup.js?v=22'));
    assert.ok(htmlSrc.includes('id="hanzi-lookup-popover"'));
    assert.ok(htmlSrc.includes('id="hw-radical-card"'));
    assert.ok(htmlSrc.includes('id="fc-radical-breakdown"'));
    assert.ok(swSrc.includes('./core/hanzi-lookup.js?v=22'));
    assert.ok(appSrc.includes('openHanziLookupPopover'));
    assert.ok(appSrc.includes('renderRadicalBreakdownHtml'));
    assert.ok(cssSrc.includes('.hanzi-lookup-popover'));
    assert.ok(cssSrc.includes('.radical-char-card'));
  });
});
