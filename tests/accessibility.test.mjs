import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

describe('R6 Motion System, Accessibility & SW Shell Audit', () => {
  it('uses all 17/17 Motion Tokens with zero layout-property transitions and reduced-motion support', () => {
    const css = fs.readFileSync(path.join(ROOT_DIR, 'style.css'), 'utf8');
    const tokens = [
      '--motion-button',
      '--motion-fast',
      '--motion-hover',
      '--motion-modal',
      '--motion-normal',
      '--motion-tab',
      '--motion-slow',
      '--motion-flip',
      '--motion-complete',
      '--motion-progress',
      '--ease-standard',
      '--ease-decelerate',
      '--ease-accelerate',
      '--delay-stagger',
      '--dist-sm',
      '--dist-md',
      '--scale-press',
      '--scale-pop',
    ];
    for (const tok of tokens) {
      assert.ok(css.includes(`${tok}:`), `Missing definition for ${tok}`);
      assert.ok(css.includes(`var(${tok}`), `Motion token ${tok} is not referenced in style.css`);
    }

    const rootCount = (css.match(/^:root\b/gm) || []).length;
    assert.equal(rootCount, 1);

    const layoutTransitions = css.match(/transition[^;]*(width|height|top|left|padding|margin)/gi) || [];
    assert.equal(layoutTransitions.length, 0, `Unexpected layout transitions: ${layoutTransitions.join(', ')}`);

    assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
  });

  it('enforces dialog semantics, aria-live regions, unique IDs, and modal Focus Trap', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const appJs = fs.readFileSync(path.join(ROOT_DIR, 'app.js'), 'utf8');
    const swJs = fs.readFileSync(path.join(ROOT_DIR, 'sw.js'), 'utf8');

    const ids = [...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
    const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
    assert.deepEqual(dupIds, [], `Duplicate DOM IDs found: ${dupIds.join(', ')}`);

    const modalTags = [...html.matchAll(/<div[^>]*class="[^"]*\bmodal-overlay\b[^"]*"[^>]*>/g)].map((m) => m[0]);
    assert.ok(modalTags.length >= 6);
    for (const tag of modalTags) {
      assert.match(tag, /role="dialog"/, `Missing role="dialog" on modal: ${tag}`);
      assert.match(tag, /aria-modal="true"/, `Missing aria-modal="true" on modal: ${tag}`);
    }

    assert.ok(html.includes('aria-live="polite"'));
    assert.match(appJs, /function trapFocus\(/);
    assert.match(appJs, /function setupModalFocusTrap\(/);

    const swMatch = swJs.match(/CACHE_NAME\s*=\s*'hsk-hub-shell-v(\d+)'/);
    assert.ok(swMatch, 'Expected CACHE_NAME to follow hsk-hub-shell-v<N>');
    const ver = swMatch[1];
    assert.ok(html.includes(`app.js?v=${ver}`), `Expected index.html app.js?v=${ver} to match sw.js version`);
    const coreMatch = swJs.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
    const coreItems = coreMatch ? coreMatch[1].match(/'[^']+'/g) || [] : [];
    assert.ok(coreItems.length > 0 && coreItems.length < 20);
    assert.equal(
      coreItems.some((item) => item.includes('.mp3') || item.includes('.opus') || item.includes('assets/audio')),
      false
    );
  });
});
