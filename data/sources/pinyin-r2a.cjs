'use strict';

const fs = require('node:fs');
const path = require('node:path');
const basePinyin = require('../pinyin-data.js');

const AUDIO_DIR = path.resolve(__dirname, '..', '..', 'assets', 'audio', 'pinyin');
const existingMp3 = new Set(fs.readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3')));

const AUDIO_SOURCE = 'davinfifield/mp3-chinese-pinyin-sound (The Unlicense)';
const AUDIO_SOURCE_URL = 'https://github.com/davinfifield/mp3-chinese-pinyin-sound';

function pickAudio(candidates) {
  for (const c of candidates) {
    const fname = c.endsWith('.mp3') ? c : `${c}.mp3`;
    if (existingMp3.has(fname)) return `assets/audio/pinyin/${fname}`;
  }
  throw new Error(`Missing audio file for candidates: ${candidates.join(', ')}`);
}

const INITIAL_AUDIO_MAP = {
  b: ['ba4', 'ba1'],
  p: ['peng2', 'pa1'],
  m: ['ma1'],
  f: ['fei1'],
  d: ['da4', 'da1'],
  t: ['ta1'],
  n: ['ni3', 'na1'],
  l: ['lao3', 'la1'],
  g: ['ge1'],
  k: ['ka1'],
  h: ['hao3', 'ha1'],
  j: ['jia1'],
  q: ['qu4', 'qi1'],
  x: ['xie4', 'xi1'],
  zh: ['zhong1', 'zha1'],
  ch: ['chi1'],
  sh: ['shu1'],
  r: ['ren2', 'ri4', 're1'],
  z: ['zai4', 'za1'],
  c: ['cai4', 'ca1'],
  s: ['san1', 'sa1'],
};

const FINAL_AUDIO_MAP = {
  a: ['ba1', 'a1'],
  o: ['wo3', 'o1'],
  e: ['he1', 'e1'],
  i: ['yi1'],
  u: ['wu3', 'wu1'],
  ü: ['nuu1'],
  ai: ['ai4', 'ai1'],
  ei: ['bei1'],
  ao: ['hao3', 'ao1'],
  ou: ['gou3', 'ou1'],
  ia: ['jia1'],
  ie: ['xie3', 'ye1'],
  ua: ['hua1'],
  uo: ['duo1'],
  üe: ['xue2', 'luue1'],
  iao: ['xiao3', 'yao1'],
  'iu (iou)': ['liu4', 'you1'],
  uai: ['kuai4', 'wai1'],
  'ui (uei)': ['shui3', 'wei1'],
  er: ['er4', 'er2'],
  an: ['san1', 'an1'],
  en: ['ren2', 'en1'],
  in: ['xin1', 'yin1'],
  ian: ['tian1', 'yan1'],
  uan: ['guan1', 'wan1'],
  'un (uen)': ['chun1', 'wen1'],
  üan: ['yuan3', 'yuan1'],
  ün: ['yun2', 'yun1'],
  ang: ['mang2', 'ang1'],
  eng: ['feng1'],
  ing: ['ting1', 'ying1'],
  ong: ['dong1'],
  iang: ['xiang1', 'yang1'],
  uang: ['huang2', 'wang1'],
  ueng: ['weng1'],
  iong: ['yong4', 'yong1'],
};

const TONE_MARKS = {
  a: ['ā', 'á', 'ǎ', 'à', 'a'],
  e: ['ē', 'é', 'ě', 'è', 'e'],
  i: ['ī', 'í', 'ǐ', 'ì', 'i'],
  o: ['ō', 'ó', 'ǒ', 'ò', 'o'],
  u: ['ū', 'ú', 'ǔ', 'ù', 'u'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
};

function addToneMark(syllableNoTone, tone = 1) {
  const t = Math.min(4, Math.max(1, Number(tone) || 1)) - 1;
  const s = syllableNoTone
    .replace('uu', 'ü')
    .replace('nuu', 'nü')
    .replace('luu', 'lü');
  if (s.includes('a')) return s.replace('a', TONE_MARKS.a[t]);
  if (s.includes('o')) return s.replace('o', TONE_MARKS.o[t]);
  if (s.includes('e')) return s.replace('e', TONE_MARKS.e[t]);
  if (s.includes('iu')) return s.replace('u', TONE_MARKS.u[t]);
  if (s.includes('ui')) return s.replace('i', TONE_MARKS.i[t]);
  if (s.includes('i')) return s.replace('i', TONE_MARKS.i[t]);
  if (s.includes('u')) return s.replace('u', TONE_MARKS.u[t]);
  if (s.includes('ü')) return s.replace('ü', TONE_MARKS.ü[t]);
  return s;
}

function buildSyllableChart() {
  const INITIAL_ORDER = ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's', 'Ø'];
  const groups = new Map(INITIAL_ORDER.map((k) => [k, []]));
  const tone1Files = Array.from(existingMp3)
    .filter((f) => /1\.mp3$/.test(f))
    .sort();

  for (const file of tone1Files) {
    const rawBase = file.replace(/1\.mp3$/, '');
    const displayBase = rawBase.replace(/^luue$/, 'lüe').replace(/^luu$/, 'lü').replace(/^nuu$/, 'nü').replace(/^nue$/, 'nüe');
    let initial = 'Ø';
    for (const cand of ['zh', 'ch', 'sh', 'b', 'p', 'm', 'f', 'd', 't', 'n', 'l', 'g', 'k', 'h', 'j', 'q', 'x', 'r', 'z', 'c', 's']) {
      if (displayBase.startsWith(cand)) {
        initial = cand;
        break;
      }
    }
    const finalPart = initial === 'Ø' ? displayBase : displayBase.slice(initial.length);
    groups.get(initial).push({
      syllable: displayBase,
      initial,
      final: finalPart || displayBase,
      tone1: addToneMark(displayBase, 1),
      audioFile: `assets/audio/pinyin/${file}`,
    });
  }

  return INITIAL_ORDER.map((initKey) => ({
    initial: initKey,
    label: initKey === 'Ø' ? 'Không thanh mẫu (Zero Initial · y / w / a / o / e)' : `Thanh mẫu ${initKey}-`,
    items: groups.get(initKey),
  })).filter((g) => g.items.length > 0);
}

const tones = (basePinyin.tones || []).map((t, idx) => {
  const toneNum = typeof t.number === 'number' ? t.number : idx + 1;
  const audioFile =
    toneNum === 0 ? pickAudio(['ma0', 'ma5']) : pickAudio([`ma${toneNum}`, 'ma1']);
  return {
    ...t,
    audioFile,
    source: AUDIO_SOURCE,
    sourceUrl: AUDIO_SOURCE_URL,
  };
});

const initialsGroups = (basePinyin.initialsGroups || []).map((g) => ({
  ...g,
  items: (g.items || []).map((it) => ({
    ...it,
    audioFile: pickAudio(INITIAL_AUDIO_MAP[it.symbol] || [`${it.symbol}a1`]),
    source: AUDIO_SOURCE,
    sourceUrl: AUDIO_SOURCE_URL,
  })),
}));

const finalsGroups = (basePinyin.finalsGroups || []).map((g) => ({
  ...g,
  items: (g.items || []).map((it) => ({
    ...it,
    audioFile: pickAudio(FINAL_AUDIO_MAP[it.symbol] || ['a1']),
    source: AUDIO_SOURCE,
    sourceUrl: AUDIO_SOURCE_URL,
  })),
}));

const TONE_CHAR_TO_BASE_NUM = {
  ā: 'a1', á: 'a2', ǎ: 'a3', à: 'a4',
  ē: 'e1', é: 'e2', ě: 'e3', è: 'e4',
  ī: 'i1', í: 'i2', ǐ: 'i3', ì: 'i4',
  ō: 'o1', ó: 'o2', ǒ: 'o3', ò: 'o4',
  ū: 'u1', ú: 'u2', ǔ: 'u3', ù: 'u4',
  ǖ: 'v1', ǘ: 'v2', ǚ: 'v3', ǜ: 'v4',
};

function pinyinToOptionalAudio(py) {
  const raw = String(py || '').trim().toLowerCase();
  if (!raw) return null;
  let tone = '5';
  let base = '';
  for (const ch of raw) {
    if (TONE_CHAR_TO_BASE_NUM[ch]) {
      base += TONE_CHAR_TO_BASE_NUM[ch][0];
      tone = TONE_CHAR_TO_BASE_NUM[ch][1];
    } else if (ch === 'ü') {
      base += 'v';
    } else if (/[a-z]/.test(ch)) {
      base += ch;
    }
  }
  if (!base) return null;
  const candidates = [
    `${base.replace(/v/g, 'u')}${tone}.mp3`,
    `${base.replace(/v/g, 'uu')}${tone}.mp3`,
    `${base}${tone}.mp3`,
  ];
  for (const fname of candidates) {
    if (existingMp3.has(fname)) return `assets/audio/pinyin/${fname}`;
  }
  return null;
}

const sandhiRules = (basePinyin.sandhiRules || []).map((r) => ({
  ...r,
  examples: (r.examples || []).map((ex) => ({
    ...ex,
    contrastMode: Array.isArray(ex.syllables) && ex.syllables.length >= 2 ? 'two-beat' : 'single',
    syllables: (ex.syllables || []).map((s) => {
      const baseAudio = pinyinToOptionalAudio(s.basePinyin);
      const sandhiAudio = s.changed
        ? pinyinToOptionalAudio(s.sandhiPinyin)
        : pinyinToOptionalAudio(s.sandhiPinyin || s.basePinyin) || baseAudio;
      return {
        ...s,
        ...(baseAudio ? { audioFile: baseAudio } : {}),
        ...(sandhiAudio ? { sandhiAudioFile: sandhiAudio } : {}),
      };
    }),
  })),
}));

const ORIGINAL_DRILL_AUDIO = {
  'pd-01': 'ma1',
  'pd-02': 'ma3',
  'pd-03': 'ma4',
  'pd-04': 'peng2',
  'pd-05': 'ta1',
  'pd-06': 'ka1',
  'pd-07': 'zhong1',
  'pd-08': 'shu1',
  'pd-09': 'qu4',
  'pd-10': 'ni3',
  'pd-11': 'bu2',
  'pd-12': 'yi4',
};

const EXTRA_DRILLS_SPEC = [
  ['pd-13', 'Thanh điệu (mā/má/mǎ/mà)', 'má', 'ma2', 'Thanh 2 (Dương bình) — đọc đi lên giống dấu hỏi/sắc nhẹ', ['mā (Thanh 1)', 'má (Thanh 2)', 'mǎ (Thanh 3)', 'mà (Thanh 4)'], 1, 'má (麻 - cây gai/tê) đọc từ cao độ trung 35 đi vút lên.'],
  ['pd-14', 'Thanh điệu bā/bà', 'bà', 'ba4', 'Bạn nghe được thanh điệu nào của âm ba?', ['bā (Thanh 1)', 'bá (Thanh 2)', 'bǎ (Thanh 3)', 'bà (Thanh 4)'], 3, 'bà (爸 - bố) là thanh 4, rơi nhanh và dứt khoát từ 5 xuống 1.'],
  ['pd-15', 'Cặp tối thiểu b / p', 'bá', 'ba2', 'Âm đầu bạn nghe thuộc nhóm nào?', ['b (không bật hơi)', 'p (bật hơi mạnh)', 'm', 'f'], 0, 'b không đẩy luồng hơi ra mạnh; đặt tờ giấy trước miệng gần như không rung.'],
  ['pd-16', 'Cặp tối thiểu b / p', 'pá', 'pa2', 'Phân biệt âm bật hơi: âm tiết vừa phát là gì?', ['bá', 'pá (bật hơi p)', 'má', 'fá'], 1, 'p là âm môi bật hơi mạnh giống "ph" bật rõ hơi khi giữ môi mở ra.'],
  ['pd-17', 'Cặp tối thiểu b / p', 'pí', 'pi2', 'Nghe kỹ luồng hơi bật ở phụ âm đầu:', ['bǐ', 'pí (bật hơi)', 'mǐ', 'fēi'], 1, 'pí (皮 - da/vỏ) bật hơi mạnh ngay từ phụ âm đầu p.'],
  ['pd-18', 'Cặp tối thiểu d / t', 'dù', 'du4', 'Chọn phụ âm đầu khớp với audio:', ['d (không bật hơi)', 't (bật hơi)', 'n', 'l'], 0, 'd trong Pinyin gần giống chữ "t" không bật hơi của tiếng Việt (dù/độ).'],
  ['pd-19', 'Cặp tối thiểu d / t', 'tù', 'tu4', 'Âm tiết bạn vừa nghe là âm nào?', ['dù', 'tù (bật hơi t)', 'lù', 'nù'], 1, 'tù (兔 - con thỏ) bật một luồng hơi rõ rệt ở đầu lưỡi.'],
  ['pd-20', 'Cặp tối thiểu d / t', 'tā', 'ta1', 'Phân biệt cặp dā / tā:', ['dā', 'tā (bật hơi)', 'nā', 'lā'], 1, 'tā (他/她) bật hơi mạnh hơn hẳn dā.'],
  ['pd-21', 'Cặp tối thiểu g / k', 'gē', 'ge1', 'Nghe âm gốc lưỡi đầu câu:', ['gē (không bật hơi)', 'kē (bật hơi)', 'hē (xát họng)', 'dē'], 0, 'g Pinyin đọc giống "c/k" không bật hơi của tiếng Việt.'],
  ['pd-22', 'Cặp tối thiểu g / k', 'kāi', 'kai1', 'Phụ âm đầu nào được phát âm?', ['g (không bật hơi)', 'k (bật hơi gốc lưỡi)', 'h', 'q'], 1, 'k bật hơi mạnh từ phần cuống lưỡi.'],
  ['pd-23', 'Cặp tối thiểu g / k', 'gāi', 'gai4', 'Chọn âm đúng giữa gài và kài:', ['gài (không bật hơi)', 'kài (bật hơi)', 'hài', 'zài'], 0, 'gài không bật hơi; kài bật luồng hơi mạnh.'],
  ['pd-24', 'Đầu lưỡi phẳng / cong zh / z', 'zā', 'za1', 'Nghe vị trí đầu lưỡi: phẳng hay uốn cong?', ['z (đầu lưỡi phẳng)', 'zh (uốn lưỡi)', 'c (bật hơi)', 's'], 0, 'z đọc đầu lưỡi đặt sau răng cửa, không uốn cong lên ngạc.'],
  ['pd-25', 'Đầu lưỡi phẳng / cong zh / z', 'zhā', 'zha1', 'Chọn phụ âm đầu khớp với âm uốn lưỡi:', ['zā', 'zhā (uốn lưỡi)', 'jī', 'sā'], 1, 'zh cong đầu lưỡi chạm nhẹ ngạc cứng trước, không bật hơi.'],
  ['pd-26', 'Đầu lưỡi phẳng / cong zh / z', 'zhāi', 'zhai1', 'Phân biệt zāi và zhāi:', ['zāi (lưỡi phẳng)', 'zhāi (uốn lưỡi)', 'cāi', 'shāi'], 1, 'zhāi uốn đầu lưỡi sâu hơn so với zāi.'],
  ['pd-27', 'Đầu lưỡi phẳng / cong ch / c', 'cī / cí', 'ci2', 'Nghe âm bật hơi đầu lưỡi phẳng hay cong?', ['c (đầu lưỡi phẳng + bật hơi)', 'ch (uốn lưỡi + bật hơi)', 's', 'z'], 0, 'c là âm sát tắc đầu lưỡi phẳng bật hơi (cí 词 - từ ngữ).'],
  ['pd-28', 'Đầu lưỡi phẳng / cong ch / c', 'chí', 'chi2', 'Âm bạn nghe uốn lưỡi hay thẳng lưỡi?', ['c (thẳng lưỡi)', 'ch (uốn lưỡi bật hơi)', 'q', 'sh'], 1, 'chí cong đầu lưỡi ra sau và bật hơi dứt khoát.'],
  ['pd-29', 'Đầu lưỡi phẳng / cong ch / c', 'cā', 'ca1', 'Chọn đáp án đúng cho cặp cā / chā:', ['cā (thẳng lưỡi)', 'chā (uốn lưỡi)', 'sā', 'zā'], 0, 'cā (擦 - lau) giữ lưỡi phẳng sát răng cửa.'],
  ['pd-30', 'Xát s / sh', 'sì', 'si4', 'Âm xát bạn vừa nghe là s hay sh?', ['sì (lưỡi phẳng)', 'shì (uốn lưỡi)', 'xì', 'cì'], 0, 'sì (四 - số 4) phát âm qua kẽ răng thẳng lưỡi.'],
  ['pd-31', 'Xát s / sh', 'shí', 'shi2', 'Phân biệt sí và shí:', ['sì (lưỡi phẳng)', 'shí (uốn lưỡi)', 'zhí', 'rí'], 1, 'shí (十 - số 10) cong đầu lưỡi tạo âm trầm hơn s.'],
  ['pd-32', 'Xát s / sh', 'shū', 'shu1', 'Nghe và chọn âm đúng:', ['sū', 'shū (uốn lưỡi)', 'xū', 'chū'], 1, 'shū (书 - sách) đọc cong đầu lưỡi kết hợp vần u tròn môi.'],
  ['pd-33', 'Mặt lưỡi j / q / x', 'jī', 'ji1', 'Âm mặt lưỡi nào được phát âm?', ['jī (không bật hơi)', 'qī (bật hơi)', 'xī (xát)', 'zhī'], 0, 'j đặt mặt lưỡi áp ngạc cứng, không bật hơi (gần giống "ch" nhẹ tiếng Việt).'],
  ['pd-34', 'Mặt lưỡi j / q / x', 'qī', 'qi1', 'Nghe rõ tiếng luồng hơi xì nhẹ ở âm mặt lưỡi:', ['jī', 'qī (bật hơi)', 'xī', 'chī'], 1, 'qī (七 - số 7) bật hơi rõ ở mặt lưỡi.'],
  ['pd-35', 'Mặt lưỡi j / q / x', 'xī', 'xi1', 'Chọn âm xát mặt lưỡi đúng:', ['jī', 'qī', 'xī (âm xát nhẹ)', 'sī'], 2, 'x đọc mặt lưỡi trượt xát nhẹ qua khe ngạc, giữ môi dẹt như cười.'],
  ['pd-36', 'Mũi trước / sau an / ang', 'bān', 'ban1', 'Nghe âm cuối mũi trước (-n) hay mũi sau (-ng):', ['bān (-n khép đầu lưỡi)', 'bāng (-ng mở họng)', 'bēn', 'bīng'], 0, 'bān kết thúc với đầu lưỡi chạm lợi trên (-n).'],
  ['pd-37', 'Mũi trước / sau an / ang', 'bāng', 'bang1', 'Âm vừa nghe kết thúc bằng vần nào?', ['-an (mũi trước)', '-ang (mũi sau vang họng)', '-en', '-eng'], 1, 'bāng (帮 - giúp) mở rộng khoang miệng và vang cuống họng (-ng).'],
  ['pd-38', 'Mũi trước / sau an / ang', 'bǎn / bǎng', 'bang3', 'Chọn âm tiết nghe được:', ['bǎn', 'bǎng (mũi sau -ang)', 'pǎng', 'bēng'], 1, 'bǎng có âm vang sau -ng dài và sâu.'],
  ['pd-39', 'Mũi trước / sau en / eng', 'shēn', 'shen1', 'Phân biệt -en và -eng trong cặp shēn / shēng:', ['shēn (mũi trước -en)', 'shēng (mũi sau -eng)', 'sēn', 'shān'], 0, 'shēn (身) khép đầu lưỡi nhẹ lên lợi trên sau âm e.'],
  ['pd-40', 'Mũi trước / sau en / eng', 'shēng', 'sheng1', 'Chọn âm đúng bạn nghe được:', ['shēn', 'shēng (mũi sau -eng)', 'sēng', 'xīng'], 1, 'shēng (生) vang cuống lưỡi -ng ở cuối âm tiết.'],
  ['pd-41', 'Mũi trước / sau in / ing', 'jīn', 'jin1', 'Nghe phân biệt vần -in và -ing:', ['jīn (mũi trước)', 'jīng (mũi sau)', 'qīn', 'xīng'], 0, 'jīn (今 - nay) không mở sâu sang âm ng ở cuống họng.'],
  ['pd-42', 'Mũi trước / sau in / ing', 'jīng', 'jing1', 'Âm tiết bạn vừa nghe là jīn hay jīng?', ['jīn', 'jīng (-ing vang cuống)', 'lín', 'qīng'], 1, 'jīng (京 - Bắc Kinh) có phần chuyển nhẹ về ng ở cuối âm.'],
  ['pd-43', 'Tròn môi u / ü', 'nū vs nǖ', 'nuu1', 'Âm bạn nghe tròn môi trước (ü) hay sâu trong (u)?', ['nū (môi chu sâu -u)', 'nǖ (môi dẹt tròn gọn -ü)', 'lū', 'rú'], 1, 'ü đọc bằng cách phát âm "i" rồi giữ nguyên vị trí lưỡi trong khi chu tròn môi.'],
  ['pd-44', 'Tròn môi u / ü & e / o', 'lǜe / lǖ', 'luue1', 'Nhận diện nguyên âm ghép chứa ü:', ['luò', 'lüè / lǖe', 'lèi', 'liè'], 1, 'lǜe bắt đầu từ khẩu hình ü chuyển nhanh sang ê, giữ nguyên môi tròn lúc đầu.'],
];

const drills = [
  ...(basePinyin.drills || []).map((d) => ({
    ...d,
    audioFile: pickAudio([ORIGINAL_DRILL_AUDIO[d.id] || 'ma1']),
    source: AUDIO_SOURCE,
    sourceUrl: AUDIO_SOURCE_URL,
  })),
  ...EXTRA_DRILLS_SPEC.map(([id, category, audioHanzi, audioKey, prompt, options, answerIndex, explanation]) => ({
    id,
    category,
    audioHanzi,
    audioFile: pickAudio([audioKey]),
    prompt,
    options,
    answerIndex,
    explanation,
    source: AUDIO_SOURCE,
    sourceUrl: AUDIO_SOURCE_URL,
  })),
];

module.exports = {
  source: `${basePinyin.source} · Audio: ${AUDIO_SOURCE}`,
  sourceUrl: AUDIO_SOURCE_URL,
  tones,
  semiVowelsNote: basePinyin.semiVowelsNote,
  initialsGroups,
  finalsGroups,
  sandhiRules,
  syllableChart: buildSyllableChart(),
  drills,
};
