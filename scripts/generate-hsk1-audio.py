import asyncio
import json
import os
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
LEVEL1_PATH = ROOT / "data" / "packs" / "level-1.json"
OUT_STAGE = ROOT / "assets" / "audio"
MANIFEST_PATH = ROOT / "data" / "hsk1-audio-manifest.json"

VOICE_FEMALE = "zh-CN-XiaoxiaoNeural"
VOICE_MALE = "zh-CN-YunxiNeural"

TURN_SPLIT_RE = re.compile(r"(?:男|女|甲|乙|A|B)\s*[:：]\s*")


def normalize_lookup_text(text: str) -> str:
    s = str(text or "").strip()
    s = re.sub(r"\([^)]*\)|（[^）]*）", " ", s)
    s = re.sub(r"\s*\/\s*", "，", s)
    s = re.sub(r"[^0-9\u4e00-\u9fff\u3000-\u303f\uff00-\uffef，。？！、；：\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def strip_id3(mp3_bytes: bytes) -> bytes:
    data = mp3_bytes
    # Strip ID3v2 header if present
    if len(data) >= 10 and data[:3] == b"ID3":
        size_bytes = data[6:10]
        tag_size = (
            ((size_bytes[0] & 0x7F) << 21)
            | ((size_bytes[1] & 0x7F) << 14)
            | ((size_bytes[2] & 0x7F) << 7)
            | (size_bytes[3] & 0x7F)
        )
        data = data[10 + tag_size :]
    # Strip trailing ID3v1 (128 bytes starting with TAG)
    if len(data) > 128 and data[-128:-125] == b"TAG":
        data = data[:-128]
    return data


async def synth_bytes(text: str, voice: str, rate: str = "-5%") -> bytes:
    comm = edge_tts.Communicate(text, voice=voice, rate=rate)
    chunks = []
    async for msg in comm.stream():
        if msg.get("type") == "audio":
            chunks.append(msg["data"])
    return b"".join(chunks)


def split_dialogue_turns(raw_text: str):
    cleaned = str(raw_text or "").strip()
    if not cleaned:
        return []
    matches = list(re.finditer(r"(男|女|甲|乙|A|B)\s*[:：]\s*", cleaned))
    if matches:
        turns = []
        for idx, m in enumerate(matches):
            speaker = m.group(1)
            start = m.end()
            end = matches[idx + 1].start() if idx + 1 < len(matches) else len(cleaned)
            seg = normalize_lookup_text(cleaned[start:end])
            if not seg:
                continue
            voice = VOICE_MALE if speaker in ("男", "甲", "A") else VOICE_FEMALE
            turns.append((seg, voice))
        if turns:
            return turns

    # If single monologue has >= 2 distinct sentences (e.g. A/B implicit turns), keep coherent or split cleanly
    normalized = normalize_lookup_text(cleaned)
    return [(normalized, VOICE_FEMALE)] if normalized else []


async def generate_all():
    pack = json.loads(LEVEL1_PATH.read_text(encoding="utf-8"))
    data = pack.get("data", {})
    vocab_list = data.get("vocab", [])

    listening_items = []
    seen_lid = set()
    for q in data.get("mockQuestions", []):
        if q.get("skill") == "listening" and q.get("audioText"):
            qid = q["id"]
            if qid not in seen_lid:
                seen_lid.add(qid)
                listening_items.append(q)
    for ex in data.get("mockExams", []):
        for q in ex.get("questions", []):
            if q.get("skill") == "listening" and (q.get("audioText") or q.get("hanzi")):
                qid = q["id"]
                if qid not in seen_lid:
                    seen_lid.add(qid)
                    listening_items.append(q)

    (OUT_STAGE / "hsk1" / "vocab").mkdir(parents=True, exist_ok=True)
    (OUT_STAGE / "hsk1" / "listening").mkdir(parents=True, exist_ok=True)

    sem = asyncio.Semaphore(8)
    manifest_entries = {}
    stats = {"created": 0, "skipped": 0, "failed": 0}

    async def process_vocab(v, idx: int):
        vid = re.sub(r"[^a-zA-Z0-9_-]", "", str(v.get("id") or f"v{idx}"))
        rel_key = f"hsk1/vocab/{vid}.mp3"
        out_file = OUT_STAGE / rel_key
        speech_text = normalize_lookup_text(v.get("hanzi", ""))
        if not speech_text:
            return
        manifest_entries[speech_text] = rel_key

        if out_file.exists() and out_file.stat().st_size > 500:
            stats["skipped"] += 1
            return

        voice = VOICE_FEMALE if idx % 2 == 0 else VOICE_MALE
        async with sem:
            for attempt in range(3):
                try:
                    audio_data = await synth_bytes(speech_text, voice=voice, rate="-6%")
                    if len(audio_data) > 200:
                        out_file.write_bytes(audio_data)
                        stats["created"] += 1
                        return
                except Exception as exc:
                    if attempt == 2:
                        print(f"[WARN] vocab {vid} failed: {exc}", file=sys.stderr)
                        stats["failed"] += 1
                    await asyncio.sleep(0.5 * (attempt + 1))

    async def process_listening(q, idx: int):
        qid = re.sub(r"[^a-zA-Z0-9_-]", "", str(q.get("id") or f"l{idx}"))
        rel_key = f"hsk1/listening/{qid}.mp3"
        out_file = OUT_STAGE / rel_key
        raw_audio_text = str(q.get("audioText") or q.get("hanzi") or "").strip()
        norm_text = normalize_lookup_text(raw_audio_text)
        if not norm_text:
            return
        manifest_entries[norm_text] = rel_key

        if out_file.exists() and out_file.stat().st_size > 500:
            stats["skipped"] += 1
            return

        turns = split_dialogue_turns(raw_audio_text)
        if not turns:
            return
        async with sem:
            for attempt in range(3):
                try:
                    segments = []
                    for t_idx, (turn_txt, voice) in enumerate(turns):
                        if len(turns) == 1:
                            voice = VOICE_FEMALE if idx % 2 == 0 else VOICE_MALE
                        part_bytes = await synth_bytes(turn_txt, voice=voice, rate="-4%")
                        segments.append(part_bytes if t_idx == 0 else strip_id3(part_bytes))
                    joined = b"".join(segments)
                    if len(joined) > 200:
                        out_file.write_bytes(joined)
                        stats["created"] += 1
                        return
                except Exception as exc:
                    if attempt == 2:
                        print(f"[WARN] listening {qid} failed: {exc}", file=sys.stderr)
                        stats["failed"] += 1
                    await asyncio.sleep(0.5 * (attempt + 1))

    tasks = [process_vocab(v, i) for i, v in enumerate(vocab_list)]
    tasks += [process_listening(q, i) for i, q in enumerate(listening_items)]
    await asyncio.gather(*tasks)

    manifest = {
        "version": 1,
        "bucket": "hsk-hub-audio",
        "voices": {"female": VOICE_FEMALE, "male": VOICE_MALE},
        "vocabCount": len(vocab_list),
        "listeningCount": len(listening_items),
        "count": len(manifest_entries),
        "entries": dict(sorted(manifest_entries.items(), key=lambda kv: kv[0])),
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Done HSK 1 Edge-TTS: created={stats['created']} skipped={stats['skipped']} failed={stats['failed']} manifest={manifest['count']}")


if __name__ == "__main__":
    asyncio.run(generate_all())
