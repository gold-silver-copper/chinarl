"""Local lookups in two Taiwan Ministry of Education dictionaries. See SOURCES.md."""
import json
import lzma
from pathlib import Path

SOURCES = {
    "moe": {
        "url": "https://raw.githubusercontent.com/g0v/moedict-data/a6dc997417507eb510fc29822bc514de2c92728c/dict-revised.json.xz",
        "file": "dict-revised.json.xz",
        "sha256": "5cc4ec0efd7e549621edf9b46d261989230c1729d9dc2c8e2056f4b21c8a93da",
        "license": "CC BY-ND 3.0 TW",
        "version": "2015_20260625",
        "title": "中華民國教育部《重編國語辭典修訂本》",
        "notes": "Traditional Chinese, historical and modern senses. Local only. Keep SOURCES.md and original text. http://dict.revised.moe.edu.tw/",
    },
    "moe-idioms": {
        "url": "https://raw.githubusercontent.com/rschiang/idioine/9fac40f48f47ef13be9c033ef4f307b949236528/data/idioms.json",
        "file": "idioms.json",
        "sha256": "f5ce7012d0f5bf203e7f98df890fa8295f3415d0bb0df303c156c8c4e5f82d5b",
        "license": "CC BY-ND 3.0 TW",
        "version": "2020_20250626",
        "title": "中華民國教育部《成語典》",
        "notes": "Same publisher as moe. Zhuyin only (ruby); Pinyin left empty. Local only. Keep SOURCES.md and original text. http://dict.idioms.moe.edu.tw/",
    },
}


def entries(source_id, path: Path):
    """Yield original forms, reading, POS, definition and a JSON Pointer into the pin."""
    if source_id == "moe-idioms":
        for i, item in enumerate(json.loads(path.read_text(encoding="utf-8"))):
            word = item["word"]
            yield word, word, "", "", item["def"], f"/{i}"
        return
    if source_id != "moe":
        raise KeyError(source_id)

    with lzma.open(path, "rt", encoding="utf-8") as source:
        for i, item in enumerate(json.load(source)):
            word = item["title"]
            for j, reading in enumerate(item["heteronyms"]):
                for k, sense in enumerate(reading["definitions"]):
                    if sense["def"]:
                        ref = f"/{i}/heteronyms/{j}/definitions/{k}"
                        yield word, word, reading.get("pinyin", ""), sense.get("type", ""), sense["def"], ref
