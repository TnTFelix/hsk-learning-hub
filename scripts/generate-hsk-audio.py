import argparse
import asyncio
import json
import os
import re
import sys
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
PACKS_DIR = ROOT / "data" / "packs"
OUT_STAGE = ROOT / "assets" / "audio"
MANIFEST_PATH = ROOT / "data" / "hsk-audio-manifest.json"

VOICE_FEMALE = "zh-CN-XiaoxiaoNeural"
VOICE_MALE = "zh-CN-YunxiNeural"

DEFAULT_LEVELS = (1, 2, 3, 4, 5, 6)
TURN_SPLIT_RE = re.compile(r"(男|女|甲|乙|A|B)\s*[:：]\s*")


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
    matches = list(TURN_SPLIT_RE.finditer(cleaned))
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

    normalized = normalize_lookup_text(cleaned)
    return [(normalized, VOICE_FEMALE)] if normalized else []


def atomic_write_bytes(target: Path, payload: bytes) -> None:
    tmp_file = target.with_suffix(".mp3.tmp")
    tmp_file.write_bytes(payload)
    os.replace(tmp_file, target)


def collect_level_items(level: int):
    pack_path = PACKS_DIR / f"level-{level}.json"
    if not pack_path.exists():
        raise FileNotFoundError(f"Missing pack file: {pack_path}")
    pack = json.loads(pack_path.read_text(encoding="utf-8"))
    data = pack.get("data", {})

    vocab_items = []
    for idx, v in enumerate(data.get("vocab", [])):
        vid = re.sub(r"[^a-zA-Z0-9_-]", "", str(v.get("id") or f"v{idx}"))
        norm_text = normalize_lookup_text(v.get("hanzi", ""))
        if not norm_text:
            continue
        vocab_items.append(
            {
                "level": level,
                "kind": "vocab",
                "id": vid,
                "idx": idx,
                "raw_text": str(v.get("hanzi") or "").strip(),
                "norm_text": norm_text,
                "rel_key": f"hsk{level}/vocab/{vid}.mp3",
            }
        )

    listening_items = []
    seen_lid = set()
    raw_listening = []
    for q in data.get("mockQuestions", []):
        if q.get("skill") == "listening" and q.get("audioText"):
            qid = q["id"]
            if qid not in seen_lid:
                seen_lid.add(qid)
                raw_listening.append(q)
    for ex in data.get("mockExams", []):
        for q in ex.get("questions", []):
            if q.get("skill") == "listening" and (q.get("audioText") or q.get("hanzi")):
                qid = q["id"]
                if qid not in seen_lid:
                    seen_lid.add(qid)
                    raw_listening.append(q)

    for idx, q in enumerate(raw_listening):
        qid = re.sub(r"[^a-zA-Z0-9_-]", "", str(q.get("id") or f"l{idx}"))
        raw_audio_text = str(q.get("audioText") or q.get("hanzi") or "").strip()
        norm_text = normalize_lookup_text(raw_audio_text)
        if not norm_text:
            continue
        listening_items.append(
            {
                "level": level,
                "kind": "listening",
                "id": qid,
                "idx": idx,
                "raw_text": raw_audio_text,
                "norm_text": norm_text,
                "rel_key": f"hsk{level}/listening/{qid}.mp3",
            }
        )

    return vocab_items, listening_items


async def generate_all(levels, concurrency: int = 6, manifest_only: bool = False) -> int:
    all_items = []
    level_items_map = {}

    for lvl in levels:
        vocab_items, listening_items = collect_level_items(lvl)
        level_items_map[lvl] = (vocab_items, listening_items)
        if not manifest_only:
            (OUT_STAGE / f"hsk{lvl}" / "vocab").mkdir(parents=True, exist_ok=True)
            (OUT_STAGE / f"hsk{lvl}" / "listening").mkdir(parents=True, exist_ok=True)
        all_items.extend(vocab_items)
        all_items.extend(listening_items)

    stats = {"created": 0, "skipped": 0, "failed": 0, "done": 0}
    total_items = len(all_items)

    if not manifest_only:
        sem = asyncio.Semaphore(max(1, concurrency))

        def record_progress():
            stats["done"] += 1
            if stats["done"] % 100 == 0 or stats["done"] == total_items:
                print(
                    f"[PROGRESS] {stats['done']}/{total_items} "
                    f"(created={stats['created']} skipped={stats['skipped']} failed={stats['failed']})",
                    flush=True,
                )

        async def process_item(item):
            out_file = OUT_STAGE / item["rel_key"]
            if out_file.exists() and out_file.stat().st_size > 0:
                stats["skipped"] += 1
                record_progress()
                return

            if item["kind"] == "vocab":
                voice = VOICE_FEMALE if item["idx"] % 2 == 0 else VOICE_MALE
                turns = [(item["norm_text"], voice)]
                rate = "-6%"
            else:
                turns = split_dialogue_turns(item["raw_text"])
                if not turns:
                    record_progress()
                    return
                rate = "-4%"

            async with sem:
                for attempt in range(4):
                    try:
                        if item["kind"] == "vocab":
                            audio_data = await synth_bytes(turns[0][0], voice=turns[0][1], rate=rate)
                        else:
                            segments = []
                            for t_idx, (turn_txt, t_voice) in enumerate(turns):
                                chosen_voice = (
                                    (VOICE_FEMALE if item["idx"] % 2 == 0 else VOICE_MALE)
                                    if len(turns) == 1
                                    else t_voice
                                )
                                part_bytes = await synth_bytes(turn_txt, voice=chosen_voice, rate=rate)
                                segments.append(part_bytes if t_idx == 0 else strip_id3(part_bytes))
                            audio_data = b"".join(segments)

                        if len(audio_data) > 200:
                            atomic_write_bytes(out_file, audio_data)
                            stats["created"] += 1
                            record_progress()
                            return
                        raise RuntimeError(f"Audio payload too small ({len(audio_data)} bytes)")
                    except Exception as exc:
                        if attempt == 3:
                            print(
                                f"[WARN] hsk{item['level']} {item['kind']} {item['id']} failed: {exc}",
                                file=sys.stderr,
                                flush=True,
                            )
                            stats["failed"] += 1
                            record_progress()
                            return
                        await asyncio.sleep(0.8 * (attempt + 1))

        await asyncio.gather(*(process_item(item) for item in all_items))

    # Build unified manifest covering HSK 1-6 deterministically (lower level wins on shared text)
    manifest_entries = {}
    counts_by_level = {}
    total_vocab = 0
    total_listening = 0

    for lvl in DEFAULT_LEVELS:
        if lvl in level_items_map:
            v_items, l_items = level_items_map[lvl]
        else:
            v_items, l_items = collect_level_items(lvl)

        v_ready = 0
        l_ready = 0
        for item in v_items:
            f_path = OUT_STAGE / item["rel_key"]
            if f_path.exists() and f_path.stat().st_size > 0:
                v_ready += 1
                manifest_entries.setdefault(item["norm_text"], item["rel_key"])
        for item in l_items:
            f_path = OUT_STAGE / item["rel_key"]
            if f_path.exists() and f_path.stat().st_size > 0:
                l_ready += 1
                manifest_entries.setdefault(item["norm_text"], item["rel_key"])

        total_vocab += len(v_items)
        total_listening += len(l_items)
        counts_by_level[f"hsk{lvl}"] = {
            "vocab": len(v_items),
            "vocabReady": v_ready,
            "listening": len(l_items),
            "listeningReady": l_ready,
        }

    manifest = {
        "version": 2,
        "levels": list(DEFAULT_LEVELS),
        "voices": {"female": VOICE_FEMALE, "male": VOICE_MALE},
        "countsByLevel": counts_by_level,
        "vocabCount": total_vocab,
        "listeningCount": total_listening,
        "count": len(manifest_entries),
        "entries": dict(sorted(manifest_entries.items(), key=lambda kv: kv[0])),
    }
    MANIFEST_PATH.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(
        f"Done HSK {','.join(str(x) for x in levels)} Edge-TTS: "
        f"created={stats['created']} skipped={stats['skipped']} failed={stats['failed']} "
        f"manifest={manifest['count']} (vocab={total_vocab}, listening={total_listening})",
        flush=True,
    )
    return 0 if stats["failed"] == 0 else 1


def parse_args():
    parser = argparse.ArgumentParser(description="Generate Edge-TTS MP3 audio for HSK 1-6")
    parser.add_argument(
        "--levels",
        default="1,2,3,4,5,6",
        help="Comma-separated HSK levels to generate (default: 1,2,3,4,5,6)",
    )
    parser.add_argument(
        "--concurrency",
        type=int,
        default=6,
        help="Async concurrency semaphore limit (default: 6)",
    )
    parser.add_argument(
        "--manifest-only",
        action="store_true",
        help="Only rebuild data/hsk-audio-manifest.json from existing MP3 files",
    )
    return parser.parse_args()


if __name__ == "__main__":
    args = parse_args()
    selected_levels = [int(x.strip()) for x in args.levels.split(",") if x.strip()]
    for lvl in selected_levels:
        if lvl not in DEFAULT_LEVELS:
            raise SystemExit(f"Unsupported HSK level: {lvl}")
    exit_code = asyncio.run(
        generate_all(selected_levels, concurrency=args.concurrency, manifest_only=args.manifest_only)
    )
    sys.exit(exit_code)
