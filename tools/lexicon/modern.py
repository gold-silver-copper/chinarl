"""Dictionary entries for lexical research, not approved game translations.

Kaikki links Mandarin readings to entries, not individual senses. Unihan
provides character metadata, not a Mandarin sense inventory. Keep related
readings together rather than inventing reading-to-sense correspondences.
"""
import gzip
import json
from pathlib import Path
from zipfile import ZipFile

SOURCES = {
    "kaikki": {
        "title": "English Wiktionary contributors, Chinese entries via Kaikki.org",
        "version": "enwiktionary 2026-10-01, extracted 2026-10-30 (Wiktextract 19f9a30)",
        "url": "https://kaikki.org/dictionary/Chinese/kaikki.org-dictionary-Chinese.jsonl.gz",
        "file": "kaikki-zh-20261001.jsonl.gz",
        "sha256": "9663c01322014cea417fbe4812cc073ca2d6a6998946edb244bf4f26853819c9",
        "license": "CC BY-SA 4.0; see https://en.wiktionary.org/wiki/Wiktionary:Copyrights",
        "notes": (
            "Rolling, deprecated postprocessed export. Retain the SHA-pinned archive. "
            "Community edits and automated extraction can mislabel dialects and senses. "
            "Standard Mandarin readings are entry-level candidates, not sense evidence. "
            "See https://kaikki.org/dictionary/Chinese/ and the source page history."
        ),
    },
    "zhwiki": {
        "title": "Chinese Wiktionary contributors · 漢語 via Kaikki.org",
        "version": "zhwiktionary 2026-12-01, extracted 2026-12-18 (Wiktextract 859b685)",
        "url": "https://kaikki.org/zhwiktionary/%E6%BC%A2%E8%AA%9E/kaikki.org-dictionary-%E6%BC%A2%E8%AA%9E.jsonl.gz",
        "file": "zh-cn.jsonl.gz",
        "sha256": "9d7908e086f5a1a75ae0c56b167b7ff0ea713d70e7d84767d793d4a811330ed3",
        "license": "CC BY-SA 4.0; see https://zh.wiktionary.org/wiki/Wiktionary:版权信息",
        "notes": "Chinese definitions. Rolling export. May share sources with English Wiktionary and MOE. Entry readings are not tied to individual senses.",
    },
    "unihan": {
        "title": "Unicode, Inc. Unicode Character Database, Unihan",
        "version": "17.0.0",
        "url": "https://www.unicode.org/Public/17.0.0/ucd/Unihan.zip",
        "file": "Unihan-17.0.0.zip",
        "sha256": "f7a48b2b545acfaa77b2d607ae28747404ce02baefee16396c5d2d7a8ef34b5e",
        "license": "Unicode-3.0 https://www.unicode.org/license.txt",
        "notes": (
            "© 2025 Unicode, Inc. One unsplit kDefinition per code point. It can cover "
            "multiple meanings and languages. kMandarin gives representative readings, "
            "not all pronunciations. Only unambiguous kTraditionalVariant targets are "
            "shown. See https://www.unicode.org/reports/tr38/."
        ),
    },
}


def _pinyin(sounds):
    standard, general = {}, {}
    for sound in sounds:
        tags = set(sound.get("tags", ()))
        spelling = sound.get("zh_pron")
        if not spelling or not {"Mandarin", "Pinyin"} <= tags:
            continue
        if "Standard-Chinese" in tags and "phonetic" not in tags:
            standard[spelling] = None
        elif tags <= {"Mandarin", "Pinyin", "Standard"}:
            general[spelling] = None
    return " / ".join(standard or general)


def _kaikki(path):
    with gzip.open(path, "rt", encoding="utf-8") as stream:
        for line_no, line in enumerate(stream, 1):
            entry = json.loads(line)
            if entry["lang_code"] != "zh":
                continue
            sounds = entry.get("sounds", ())
            if not any("Mandarin" in s.get("tags", ()) for s in sounds):
                continue
            pinyin = _pinyin(sounds)
            word = entry["word"]
            # Exclude second-round and nonstandard forms tagged as simplified too.
            forms = {f["form"] for f in entry.get("forms", ()) if f.get("tags") == ["Simplified-Chinese"]}
            for n, sense in enumerate(entry["senses"], 1):
                gloss = ": ".join(sense.get("glosses", ()))
                if not gloss:
                    continue
                # A Mandarin entry can still contain e.g. a Hokkien-only sense.
                pos = entry["pos"]
                if sense.get("tags"):
                    pos += " [" + ", ".join(sense["tags"]) + "]"
                ref = f"{sense['id']} (line {line_no}, sense {n})"
                for simple in sorted(forms) or ['']:
                    yield simple or word, word if simple else '', pinyin, pos, gloss, ref


def _fields(archive, name):
    with archive.open(name) as stream:
        for line in stream:
            if line.strip() and not line.startswith(b"#"):
                yield line.decode("utf-8").rstrip("\r\n").split("\t", 2)


def _character(code):
    return chr(int(code[2:], 16))


def _unihan(path):
    with ZipFile(path) as archive:
        traditional = {}
        for code, key, value in _fields(archive, "Unihan_Variants.txt"):
            if key == "kTraditionalVariant" and len(value.split()) == 1:
                traditional[code] = _character(value)
        definitions, readings = {}, {}
        for code, key, value in _fields(archive, "Unihan_Readings.txt"):
            if key == "kDefinition":
                definitions[code] = value
            elif key == "kMandarin":
                readings[code] = value
        for code, gloss in definitions.items():
            pinyin = readings.get(code, "")
            pos = "character" if pinyin else "character [Mandarin unknown]"
            yield _character(code), traditional.get(code, ""), pinyin, pos, gloss, code


def entries(source_id, path: Path):
    """Read a verified archive. Return headword, traditional, pinyin, POS, gloss, reference."""
    yield from {"kaikki": _kaikki, "zhwiki": _kaikki, "unihan": _unihan}[source_id](path)
