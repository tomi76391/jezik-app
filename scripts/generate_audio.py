#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Generira lokalne korejske MP3 audio datoteke u `public/audio/` za:
  1. Razinu A1 (M_01–M_08): `{id}_word.mp3`, `{id}_example.mp3`, `{quizId}.mp3` (ko-KR-SunHiNeural)
  2. Razinu A2 (M_09–M_14): `{id}_word.mp3`, `{id}_example.mp3`, `{quizId}.mp3` (ko-KR-SunHiNeural)
  3. Kratke razgovore (DIALOGUES): `{lineId}.mp3` s DVA različita korejska glasa:
       - SPK_A -> `ko-KR-SunHiNeural` (ženski glas)
       - SPK_B -> `ko-KR-InJoonNeural` (muški glas)

Također automatski sinkronizira JS fallback datoteke (a2.js, dialogues.js, course.json)
za rad i bez lokalnog poslužitelja (`file://`).
"""

import asyncio
import json
import pathlib
import re
import socket
import sys

VOICE_FEMALE = "ko-KR-SunHiNeural"  # zadani korejski glas & SPK_A
VOICE_MALE = "ko-KR-InJoonNeural"   # korejski SPK_B u dijalozima
VOICE_DE_FEMALE = "de-DE-KatjaNeural"  # zadani njemački glas & SPK_A
VOICE_DE_MALE = "de-DE-ConradNeural"   # njemački SPK_B u dijalozima

JAMO_SPEECH_MAP = {
    "ㅏ": "아", "ㅑ": "야", "ㅓ": "어", "ㅕ": "여", "ㅗ": "오",
    "ㅛ": "요", "ㅜ": "우", "ㅠ": "유", "ㅡ": "으", "ㅣ": "이",
    "ㅐ": "애", "ㅔ": "에", "ㅘ": "와", "ㅝ": "워", "ㅚ": "외",
    "ㅟ": "위", "ㅢ": "의",
    "ㄱ": "기역", "ㄴ": "니은", "ㄷ": "디귿", "ㄹ": "리을", "ㅁ": "미음",
    "ㅂ": "비읍", "ㅅ": "시옷", "ㅇ": "이응", "ㅈ": "지읒", "ㅊ": "치읓",
    "ㅋ": "키읔", "ㅌ": "티읕", "ㅍ": "피읖", "ㅎ": "히읗",
    "ㄲ": "쌍기역", "ㄸ": "쌍디귿", "ㅃ": "쌍비읍", "ㅆ": "쌍시옷", "ㅉ": "쌍지읒",
}


def clean_korean_text(raw: str) -> str:
    if not raw:
        return ""

    text = str(raw).strip()
    text = re.sub(r"\[ime\]", "토미슬라브", text, flags=re.IGNORECASE)

    if re.search(r"→\s*\[", text):
        text = text.split("→")[0].strip()

    text = re.sub(r"\[[^\]]*\]", " ", text)

    # Prirodno čitanje gramatičkih zagrada poput -(으)ㄹ, -(으)ㄴ, -(으)면, -(으)니까, -(으)로, -(으)시, -(으)세요
    text = (
        text.replace("(으)ㄹ", "을")
        .replace("(으)ㄴ", "은")
        .replace("(으)면", "으면")
        .replace("(으)니까", "으니까")
        .replace("(으)로", "으로")
        .replace("(으)시", "으시")
        .replace("(으)세요", "으세요")
    )

    def replace_paren(match: re.Match) -> str:
        inner = match.group(1).strip()
        if re.search(r"[가-힣]", inner) and not re.search(r"[A-Za-zČĆĐŠŽčćđšž]", inner):
            return f", {inner}"
        return " "

    text = re.sub(r"\(([^)]*)\)", replace_paren, text)
    text = re.sub(r"[A-Za-zČĆĐŠŽčćđšž]+", " ", text)
    text = text.replace("-", " ")
    text = re.sub(r"\s*[→/~+—]\s*", ", ", text)

    parts = [p.strip() for p in text.split(",")]
    cleaned_parts = []
    for part in parts:
        part = re.sub(r"[^가-힣ㄱ-ㅎㅏ-ㅣ\s!?]", " ", part)
        part = re.sub(r"\s+", " ", part).strip()
        if not part:
            continue
        if part in JAMO_SPEECH_MAP:
            cleaned_parts.append(JAMO_SPEECH_MAP[part])
        else:
            tokens = [JAMO_SPEECH_MAP.get(tok, tok) for tok in part.split(" ")]
            cleaned_parts.append(" ".join(tokens))

    result = ", ".join(cleaned_parts)
    result = re.sub(r"(,\s*)+", ", ", result).strip(" ,")
    return result


def clean_german_text(raw: str, fallback_example: str = "") -> str:
    """Čisti njemački izraz od rječničkih oznaka množine (-e, -̈er, -n, Pl.) i strelica."""
    if not raw:
        return ""
    text = str(raw).strip()

    # Ako je naslov pravila na hrvatskom (npr. "Glagol na 2. mjestu (Inverzija)"), izgovori njemački primjer
    if "Glagol na 2." in text and fallback_example:
        text = fallback_example

    # Ukloni rječničke oznake množine poput ", -̈er", ", -̈e", ", -̈", ", -en", ", -e", ", -n", ", -s", ", -"
    text = re.sub(r",\s*-\u0308?(?:er|en|e|n|s)?\b", "", text)
    text = re.sub(r",\s*-\u0308?", "", text)

    # Ukloni zagrade s brojevima ili oznakama (Pl.), (16), (3:30)
    text = re.sub(r"\((?:Pl\.|\d[^)]*)\)", " ", text)

    # Očisti strelice, kose crte, duge crtice i trotočke za prirodne pauze
    text = re.sub(r"\.\.\.", ", ", text)
    text = re.sub(r"\s*[→/–—]\s*", ", ", text)
    text = re.sub(r"[()]", " ", text)
    text = re.sub(r"\s+", " ", text)
    text = re.sub(r"(,\s*)+", ", ", text).strip(" ,")
    return text


def sync_js_fallbacks_and_load(ko_dir: pathlib.Path):
    a1_dir = ko_dir / "a1"
    p1 = a1_dir / "a1-part1.json"
    p2 = a1_dir / "a1-part2.json"

    # 1. A1
    if p1.exists() and p2.exists():
        d1 = json.loads(p1.read_text(encoding="utf-8"))
        d2 = json.loads(p2.read_text(encoding="utf-8"))
        a1_modules = sorted(
            list(d1.get("modules", [])) + list(d2.get("modules", [])),
            key=lambda m: m.get("order", 0),
        )
        a1_course = {
            "languageId": "ko",
            "languageName": "Korejski",
            "nativeName": "한국어",
            "level": "A1",
            "modules": a1_modules,
        }
        (a1_dir / "course.json").write_text(
            json.dumps(a1_course, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
    else:
        a1_course = json.loads((a1_dir / "course.json").read_text(encoding="utf-8"))

    # 2. A2 + sinkronizacija a2.js
    a2_path = ko_dir / "a2.json"
    a2_course = json.loads(a2_path.read_text(encoding="utf-8")) if a2_path.exists() else {"modules": []}
    if a2_path.exists():
        (ko_dir / "a2.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.courses = global.KorakData.courses || {};\n"
            + "  global.KorakData.courses['ko-A2'] = "
            + json.dumps(a2_course, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )

    # 2b. B1 + sinkronizacija b1.js
    b1_path = ko_dir / "b1.json"
    if not b1_path.exists():
        b1_path = ko_dir / "b1-part1.json"
    b1_course = json.loads(b1_path.read_text(encoding="utf-8")) if b1_path.exists() else {"modules": []}
    if b1_path.exists():
        (ko_dir / "b1.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.courses = global.KorakData.courses || {};\n"
            + "  global.KorakData.courses['ko-B1'] = "
            + json.dumps(b1_course, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )

    # 3. Dialogues + sinkronizacija dialogues.js
    dlg_path = ko_dir / "dialogues.json"
    dlg_data = json.loads(dlg_path.read_text(encoding="utf-8")) if dlg_path.exists() else {"dialogues": []}
    if dlg_path.exists():
        (ko_dir / "dialogues.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.dialogues = global.KorakData.dialogues || {};\n"
            + "  global.KorakData.dialogues['ko-dialogues'] = "
            + json.dumps(dlg_data.get("dialogues", []), ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )

    return a1_course, a2_course, b1_course, dlg_data.get("dialogues", [])


def collect_audio_jobs(ko_dir: pathlib.Path, out_dir: pathlib.Path):
    a1_course, a2_course, b1_course, dialogues = sync_js_fallbacks_and_load(ko_dir)
    jobs = []  # tuple: (filename, path, text, voice)

    for course in (a1_course, a2_course, b1_course):
        for mod in course.get("modules", []):
            for item in mod.get("items", []):
                item_id = item["id"]
                word_text = clean_korean_text(item.get("korean", ""))
                if word_text:
                    jobs.append((f"{item_id}_word.mp3", out_dir / f"{item_id}_word.mp3", word_text, VOICE_FEMALE))

                examples_list = item.get("examples")
                if isinstance(examples_list, list) and examples_list:
                    for ex_idx, ex_obj in enumerate(examples_list):
                        ex_text = clean_korean_text(ex_obj.get("text", ""))
                        if not ex_text:
                            continue
                        ex_fname = f"{item_id}_example.mp3" if ex_idx == 0 else f"{item_id}_example_{ex_idx + 1}.mp3"
                        jobs.append((ex_fname, out_dir / ex_fname, ex_text, VOICE_FEMALE))
                else:
                    example_text = clean_korean_text(item.get("exampleKorean", ""))
                    if example_text:
                        jobs.append((f"{item_id}_example.mp3", out_dir / f"{item_id}_example.mp3", example_text, VOICE_FEMALE))

            for q in mod.get("quiz", []):
                q_id = q["id"]
                q_type = q.get("type")
                if q_type == "listening" and q.get("audioText"):
                    q_text = clean_korean_text(q["audioText"])
                    if q_text:
                        jobs.append((f"{q_id}.mp3", out_dir / f"{q_id}.mp3", q_text, VOICE_FEMALE))
                elif q_type == "sentence_build" and q.get("correctOrder"):
                    q_text = clean_korean_text(" ".join(q["correctOrder"]))
                    if q_text:
                        jobs.append((f"{q_id}.mp3", out_dir / f"{q_id}.mp3", q_text, VOICE_FEMALE))

    # Kratki razgovori: SPK_A -> SunHiNeural (ženski), SPK_B -> InJoonNeural (muški)
    for dlg in dialogues:
        for line in dlg.get("lines", []):
            line_id = line["id"]
            speaker = line.get("speaker", "SPK_A")
            voice = VOICE_MALE if speaker == "SPK_B" else VOICE_FEMALE
            line_text = clean_korean_text(line.get("korean", ""))
            if line_text:
                jobs.append((f"{line_id}.mp3", out_dir / f"{line_id}.mp3", line_text, voice))

    presets = [
        ("preset_han.mp3", "한"),
        ("preset_geul.mp3", "글"),
        ("preset_cha.mp3", "차"),
        ("preset_bap.mp3", "밥"),
        ("preset_u.mp3", "우"),
    ]
    for fname, ko_char in presets:
        jobs.append((fname, out_dir / fname, ko_char, VOICE_FEMALE))

    # 24 osnovna Hangul slova za WRITE_PAD [ SLOVA ] i [ DIKTAT ]
    # Suglasnici: standardni korejski nazivi slova (기역..히읗); samoglasnici: čisti glas (아..이)
    hangul_jamo = [
        ("jamo_01.mp3", "기역"),
        ("jamo_02.mp3", "니은"),
        ("jamo_03.mp3", "디귿"),
        ("jamo_04.mp3", "리을"),
        ("jamo_05.mp3", "미음"),
        ("jamo_06.mp3", "비읍"),
        ("jamo_07.mp3", "시옷"),
        ("jamo_08.mp3", "이응"),
        ("jamo_09.mp3", "지읒"),
        ("jamo_10.mp3", "치읓"),
        ("jamo_11.mp3", "키읔"),
        ("jamo_12.mp3", "티읕"),
        ("jamo_13.mp3", "피읖"),
        ("jamo_14.mp3", "히읗"),
        ("jamo_15.mp3", "아"),
        ("jamo_16.mp3", "야"),
        ("jamo_17.mp3", "어"),
        ("jamo_18.mp3", "여"),
        ("jamo_19.mp3", "오"),
        ("jamo_20.mp3", "요"),
        ("jamo_21.mp3", "우"),
        ("jamo_22.mp3", "유"),
        ("jamo_23.mp3", "으"),
        ("jamo_24.mp3", "이"),
    ]
    for fname, ko_sound in hangul_jamo:
        jobs.append((fname, out_dir / fname, ko_sound, VOICE_FEMALE))

    # 4. Njemački A1, A2 i dijalozi -> public/audio/de/ (KatjaNeural + ConradNeural)
    de_dir = ko_dir.parent / "german"
    de_out_dir = out_dir / "de"
    de_out_dir.mkdir(parents=True, exist_ok=True)

    for lvl_file, js_file, reg_key in [
        ("a1.json", "a1.js", "de-A1"),
        ("a2.json", "a2.js", "de-A2"),
        ("b1.json", "b1.js", "de-B1"),
    ]:
        de_lvl_path = de_dir / lvl_file
        if not de_lvl_path.exists():
            continue
        de_course = json.loads(de_lvl_path.read_text(encoding="utf-8"))
        (de_dir / js_file).write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.courses = global.KorakData.courses || {};\n"
            + f"  global.KorakData.courses['{reg_key}'] = "
            + json.dumps(de_course, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for mod in de_course.get("modules", []):
            for item in mod.get("items", []):
                item_id = item["id"]
                examples_list = item.get("examples")
                if isinstance(examples_list, list) and examples_list:
                    first_ex_raw = examples_list[0].get("text", "")
                else:
                    first_ex_raw = item.get("exampleGerman", "")
                w_text = clean_german_text(item.get("german", ""), fallback_example=first_ex_raw)
                if w_text:
                    jobs.append((f"de/{item_id}_word.mp3", de_out_dir / f"{item_id}_word.mp3", w_text, VOICE_DE_FEMALE))
                if isinstance(examples_list, list) and examples_list:
                    for ex_idx, ex_obj in enumerate(examples_list):
                        ex_text = clean_german_text(ex_obj.get("text", ""))
                        if not ex_text:
                            continue
                        ex_fname = f"{item_id}_example.mp3" if ex_idx == 0 else f"{item_id}_example_{ex_idx + 1}.mp3"
                        jobs.append((f"de/{ex_fname}", de_out_dir / ex_fname, ex_text, VOICE_DE_FEMALE))
                else:
                    ex_text = clean_german_text(first_ex_raw)
                    if ex_text:
                        jobs.append((f"de/{item_id}_example.mp3", de_out_dir / f"{item_id}_example.mp3", ex_text, VOICE_DE_FEMALE))
            for q in mod.get("quiz", []):
                q_id = q["id"]
                q_type = q.get("type")
                if q_type == "listening" and q.get("audioText"):
                    q_text = clean_german_text(q["audioText"])
                    if q_text:
                        jobs.append((f"de/{q_id}.mp3", de_out_dir / f"{q_id}.mp3", q_text, VOICE_DE_FEMALE))
                elif q_type == "sentence_build" and q.get("correctOrder"):
                    q_text = clean_german_text(" ".join(q["correctOrder"]))
                    if q_text:
                        jobs.append((f"de/{q_id}.mp3", de_out_dir / f"{q_id}.mp3", q_text, VOICE_DE_FEMALE))

    de_dlg_path = de_dir / "dialogues.json"
    if de_dlg_path.exists():
        de_dlg_data = json.loads(de_dlg_path.read_text(encoding="utf-8"))
        (de_dir / "dialogues.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.dialogues = global.KorakData.dialogues || {};\n"
            + "  global.KorakData.dialogues['de-dialogues'] = "
            + json.dumps(de_dlg_data.get("dialogues", []), ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for dlg in de_dlg_data.get("dialogues", []):
            for line in dlg.get("lines", []):
                line_id = line["id"]
                voice = VOICE_DE_MALE if line.get("speaker") == "SPK_B" else VOICE_DE_FEMALE
                l_text = clean_german_text(line.get("german", ""))
                if l_text:
                    jobs.append((f"de/{line_id}.mp3", de_out_dir / f"{line_id}.mp3", l_text, voice))

    ko_vp_path = ko_dir / "vocab-packs.json"
    if ko_vp_path.exists():
        ko_vp_data = json.loads(ko_vp_path.read_text(encoding="utf-8"))
        ko_vp_items = ko_vp_data if isinstance(ko_vp_data, list) else ko_vp_data.get("items", [])
        (ko_dir / "vocab-packs.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.vocabPacks = global.KorakData.vocabPacks || {};\n"
            + "  global.KorakData.vocabPacks['ko-vocab-packs'] = "
            + json.dumps(ko_vp_items, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for vp in ko_vp_items:
            vp_id = vp["id"]
            w_text = clean_korean_text(vp.get("word", ""))
            if w_text:
                jobs.append((f"{vp_id}_word.mp3", out_dir / f"{vp_id}_word.mp3", w_text, VOICE_FEMALE))
            e_text = clean_korean_text(vp.get("example", ""))
            if e_text:
                jobs.append((f"{vp_id}_example.mp3", out_dir / f"{vp_id}_example.mp3", e_text, VOICE_FEMALE))

    de_vp_path = de_dir / "vocab-packs.json"
    if de_vp_path.exists():
        de_vp_data = json.loads(de_vp_path.read_text(encoding="utf-8"))
        vp_items = de_vp_data if isinstance(de_vp_data, list) else de_vp_data.get("items", [])
        (de_dir / "vocab-packs.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.vocabPacks = global.KorakData.vocabPacks || {};\n"
            + "  global.KorakData.vocabPacks['de-vocab-packs'] = "
            + json.dumps(vp_items, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for vp in vp_items:
            vp_id = vp["id"]
            w_text = clean_german_text(vp.get("word", ""), vp.get("example", ""))
            if w_text:
                jobs.append((f"de/{vp_id}_word.mp3", de_out_dir / f"{vp_id}_word.mp3", w_text, VOICE_DE_FEMALE))
            e_text = clean_german_text(vp.get("example", ""))
            if e_text:
                jobs.append((f"de/{vp_id}_example.mp3", de_out_dir / f"{vp_id}_example.mp3", e_text, VOICE_DE_FEMALE))

    ko_read_path = ko_dir / "reading.json"
    if ko_read_path.exists():
        ko_read_out_dir = out_dir / "kr" / "reading"
        ko_read_out_dir.mkdir(parents=True, exist_ok=True)
        ko_read_data = json.loads(ko_read_path.read_text(encoding="utf-8"))
        ko_read_texts = ko_read_data if isinstance(ko_read_data, list) else ko_read_data.get("texts", [])
        (ko_dir / "reading.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.reading = global.KorakData.reading || {};\n"
            + "  global.KorakData.reading['ko-reading'] = "
            + json.dumps(ko_read_texts, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for rt in ko_read_texts:
            rt_id = rt["id"]
            raw_body = " ".join(rt["text"]) if isinstance(rt.get("text"), list) else str(rt.get("text", ""))
            body_text = re.sub(r"\s+", " ", raw_body).strip()
            if body_text:
                jobs.append((f"kr/reading/{rt_id}.mp3", ko_read_out_dir / f"{rt_id}.mp3", body_text, VOICE_FEMALE))

    de_read_path = de_dir / "reading.json"
    if de_read_path.exists():
        de_read_data = json.loads(de_read_path.read_text(encoding="utf-8"))
        read_texts = de_read_data if isinstance(de_read_data, list) else de_read_data.get("texts", [])
        (de_dir / "reading.js").write_text(
            "(function (global) {\n  'use strict';\n  global.KorakData = global.KorakData || {};\n"
            + "  global.KorakData.reading = global.KorakData.reading || {};\n"
            + "  global.KorakData.reading['de-reading'] = "
            + json.dumps(read_texts, ensure_ascii=False, indent=2)
            + ";\n})(window);\n",
            encoding="utf-8",
        )
        for rt in read_texts:
            rt_id = rt["id"]
            raw_body = " ".join(rt["text"]) if isinstance(rt.get("text"), list) else str(rt.get("text", ""))
            body_text = re.sub(r"\s+", " ", raw_body).strip()
            if body_text:
                jobs.append((f"de/{rt_id}.mp3", de_out_dir / f"{rt_id}.mp3", body_text, VOICE_DE_FEMALE))

    return jobs


async def generate_with_edge_tts(jobs, force: bool = False):
    import edge_tts

    sem = asyncio.Semaphore(6)
    completed = 0
    generated_new = 0
    total = len(jobs)

    async def worker(fname: str, target_path: pathlib.Path, text: str, voice: str):
        nonlocal completed, generated_new
        if not force and target_path.exists() and target_path.stat().st_size > 200:
            completed += 1
            return

        async with sem:
            for attempt in range(3):
                try:
                    communicate = edge_tts.Communicate(text=text, voice=voice)
                    await communicate.save(str(target_path))
                    if target_path.exists() and target_path.stat().st_size > 200:
                        completed += 1
                        generated_new += 1
                        if generated_new % 25 == 0 or completed == total:
                            print(f"[edge-tts] {completed}/{total} ({voice}): {fname} -> {text}")
                        return
                except Exception as exc:
                    if attempt == 2:
                        raise RuntimeError(f"Neuspješno generiranje za {fname} ({text}): {exc}") from exc
                    await asyncio.sleep(1.0 * (attempt + 1))

    await asyncio.gather(*(worker(fname, path, txt, voice) for fname, path, txt, voice in jobs))
    print(f"Novogenerirano MP3 datoteka: {generated_new} (ukupno u skupu: {total})")


def generate_with_gtts(jobs, force: bool = False):
    from gtts import gTTS

    for fname, target_path, text, _ in jobs:
        if not force and target_path.exists() and target_path.stat().st_size > 200:
            continue
        tts = gTTS(text=text, lang="ko")
        tts.save(str(target_path))


def main():
    project_root = pathlib.Path(__file__).resolve().parent.parent
    ko_dir = project_root / "src" / "data" / "korean"
    out_dir = project_root / "public" / "audio"
    out_dir.mkdir(parents=True, exist_ok=True)

    dry_run = "--dry-run" in sys.argv
    force = "--force" in sys.argv

    jobs = collect_audio_jobs(ko_dir, out_dir)
    pending = [j for j in jobs if force or not j[1].exists() or j[1].stat().st_size <= 200]
    print(f"Ukupno audio zapisa: {len(jobs)} | Za generiranje: {len(pending)}")

    if dry_run:
        for fname, _, txt, voice in pending[:20]:
            print(f"  {fname:24s} [{voice}] => {txt}")
        print("  ...")
        for fname, _, txt, voice in pending[-15:]:
            print(f"  {fname:24s} [{voice}] => {txt}")
        return

    if not pending:
        print("Sve MP3 datoteke već postoje!")
        return

    socket.getaddrinfo("speech.platform.bing.com", 443)

    try:
        import edge_tts  # noqa: F401
        print(f"Koristim edge-tts (SPK_A/zadano: {VOICE_FEMALE}, SPK_B: {VOICE_MALE})")
        asyncio.run(generate_with_edge_tts(jobs, force=force))
    except Exception as edge_err:
        print(f"edge-tts nije uspio ({edge_err}), prebacujem na gTTS (ko)...")
        generate_with_gtts(jobs, force=force)

    missing = [fname for fname, p, _, _ in jobs if not p.exists() or p.stat().st_size <= 200]
    if missing:
        print(f"UPOZORENJE: Nedostaje {len(missing)} datoteka: {missing[:10]}", file=sys.stderr)
        sys.exit(1)

    print(f"USPJEH: Svih {len(jobs)} MP3 datoteka je spremno u {out_dir}!")


if __name__ == "__main__":
    main()
