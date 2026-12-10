#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT_DIR, 'assets', 'audio', 'pinyin');
const SCRATCH_REPO = 'C:\\Users\\MSI GAMING\\.gemini\\antigravity\\brain\\38db96d5-7d86-460c-9f81-b298a88d70c0\\scratch\\pinyin-src';

if (fs.existsSync(SCRATCH_REPO)) {
  fs.rmSync(SCRATCH_REPO, { recursive: true, force: true });
}
fs.mkdirSync(path.dirname(SCRATCH_REPO), { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

console.log('Cloning davinfifield/mp3-chinese-pinyin-sound (Unlicense)...');
execFileSync(
  'git',
  ['clone', '--depth', '1', 'https://github.com/davinfifield/mp3-chinese-pinyin-sound.git', SCRATCH_REPO],
  { stdio: 'inherit' }
);

const srcMp3Dir = path.join(SCRATCH_REPO, 'mp3');
const allFiles = fs.readdirSync(srcMp3Dir).filter((f) => f.endsWith('.mp3')).sort();

// Extra specific tones needed beyond tone-1 for tones, initials, finals, sandhi & minimal pair drills
const EXTRA_TONES = new Set([
  'ma2.mp3', 'ma3.mp3', 'ma4.mp3',
  'ba4.mp3', 'peng2.mp3', 'da4.mp3', 'ni2.mp3', 'ni3.mp3', 'lao3.mp3', 'hao3.mp3',
  'qu4.mp3', 'xie4.mp3', 'ren2.mp3', 'zai4.mp3', 'cai4.mp3', 'wo3.mp3',
  'wu3.mp3', 'nv3.mp3', 'nü3.mp3', 'lv3.mp3', 'lü3.mp3', 'lv4.mp3', 'lü4.mp3',
  'ai4.mp3', 'gou3.mp3', 'xie3.mp3', 'xue2.mp3', 'xiao3.mp3', 'liu4.mp3',
  'kuai4.mp3', 'shui3.mp3', 'er4.mp3', 'yuan3.mp3', 'yun2.mp3', 'mang2.mp3',
  'huang2.mp3', 'yong4.mp3', 'bu4.mp3', 'bu2.mp3', 'shi4.mp3', 'yi1.mp3',
  'yi2.mp3', 'yi4.mp3', 'qi3.mp3', 'ju4.mp3', 'xu4.mp3', 'lu4.mp3', 'nu3.mp3',
  'ba2.mp3', 'pa2.mp3', 'bi2.mp3', 'pi2.mp3', 'ta2.mp3', 'tu4.mp3', 'du4.mp3',
  'ka3.mp3', 'gai4.mp3', 'kai4.mp3', 'zai4.mp3', 'zhai4.mp3', 'shui4.mp3',
  'sui4.mp3', 'chi2.mp3', 'ci2.mp3', 'shi2.mp3', 'si4.mp3', 'shao3.mp3',
  'sao3.mp3', 'zhao3.mp3', 'zao3.mp3', 'chao2.mp3', 'cao3.mp3', 'ji3.mp3',
  'qi3.mp3', 'xi3.mp3', 'ban3.mp3', 'bang3.mp3', 'shen1.mp3', 'sheng1.mp3',
  'jin1.mp3', 'jing1.mp3', 'lin2.mp3', 'ling2.mp3', 'mai3.mp3', 'mei3.mp3',
  'he2.mp3', 'huo2.mp3', 'yue4.mp3', 'ye4.mp3', 'ri4.mp3', 'er2.mp3',
]);

const selected = [];
let totalBytes = 0;

for (const file of allFiles) {
  if (/1\.mp3$/.test(file) || EXTRA_TONES.has(file)) {
    const srcPath = path.join(srcMp3Dir, file);
    const destPath = path.join(OUT_DIR, file);
    fs.copyFileSync(srcPath, destPath);
    const size = fs.statSync(destPath).size;
    totalBytes += size;
    selected.push({ file, bytes: size });
  }
}

const manifest = {
  license: 'Unlicense',
  source: 'davinfifield/mp3-chinese-pinyin-sound',
  sourceUrl: 'https://github.com/davinfifield/mp3-chinese-pinyin-sound',
  generatedAt: new Date().toISOString(),
  count: selected.length,
  totalBytes,
  files: selected.map((s) => `assets/audio/pinyin/${s.file}`),
};

fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

// Also inspect any syllable bases ending in v / ü / 1
const bases = selected.filter((s) => /1\.mp3$/.test(s.file)).map((s) => s.file);
console.log(
  JSON.stringify(
    {
      copiedCount: selected.length,
      tone1Count: bases.length,
      totalMB: Number((totalBytes / 1048576).toFixed(2)),
      vBases: bases.filter((f) => f.includes('v') || f.includes('ü')),
    },
    null,
    2
  )
);

fs.rmSync(SCRATCH_REPO, { recursive: true, force: true });
