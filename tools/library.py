#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["opencc-python-reimplemented==0.1.7"]
# ///
"""Makes library.js, the books that the game quotes from. In a folder of:

  poetry   https://github.com/chinese-poetry/chinese-poetry
  classics https://github.com/NiuTrans/Classical-Modern

  tools/library.py THAT_FOLDER

A small book is kept whole; of a great one, only the pieces that quotes.js
points into. Everything is put in simplified characters.
"""
import json
import re
import sys
from pathlib import Path

from opencc import OpenCC

there, here = Path(sys.argv[1]), Path(__file__).parent.parent
simple = OpenCC("t2s").convert
WHOLE = {"唐诗三百首", "千家诗", "诗经", "老子", "论语", "孙子兵法", "心经", "增广贤文", "三字经", "茶经", "园冶"}
POEMS = {
    "唐诗三百首": "蒙学/tangshisanbaishou.json", "千家诗": "蒙学/qianjiashi.json", "唐诗选": "水墨唐诗/shuimotangshi.json",
    "诗经": "诗经/shijing.json", "宋词三百首": "宋词/宋词三百首.json", "楚辞": "楚辞/chuci.json", "花间集": "五代诗词/huajianji/huajianji-2-juan.json",
    "古文观止": "蒙学/guwenguanzhi.json", "三字经": "蒙学/sanzijing-new.json", "孟子": "四书五经/mengzi.json",
}
# Where a file gives a poem to the wrong poet.
RIGHTLY = {"千家诗/苏轼/西湖": "千家诗/杨万里/晓出净慈寺送林子方"}
pieces = {}


def tidy(text):
    text = simple(text).replace("沈沙", "沉沙")
    text = re.sub(r"<[^>]*>|[`\\$]|[ 　\t]", "", text)
    return re.sub(r"\n+", "\n", text).strip()


def keep(key, text):
    key = RIGHTLY.get(key, key)
    while key in pieces and pieces[key] != tidy(text):
        key += "′"
    pieces[key] = tidy(text)


def poems(book, node, title="", author=""):
    if isinstance(node, list):
        for one in node:
            poems(book, one, title, author)
    elif isinstance(node, dict):
        title = node.get("title") or node.get("chapter") or node.get("rhythmic") or title
        author = node.get("author") or author
        lines = node.get("paragraphs") or node.get("content") or node.get("para")
        if isinstance(lines, str):
            lines = [lines]
        if lines and all(isinstance(line, str) for line in lines):
            who = re.sub(r"（.*?）|.*?代：|魏晋：|先秦：|\s|佚名", "", simple(author))
            keep("/".join(filter(None, [book, who, re.sub(r"\s", "", simple(title))])), "\n".join(lines))
        for value in node.values():
            if isinstance(value, (list, dict)):
                poems(book, value, title, author)


for book, path in POEMS.items():
    poems(book, json.loads((there / "poetry" / path).read_text()))
for path in sorted((there / "classics" / "古文原文").rglob("text.txt")):
    keep(re.sub(r"[\s　]", "", str(path.parent.relative_to(there / "classics" / "古文原文"))), path.read_text(errors="ignore"))

if __name__ == "__main__":
    asked = set(re.findall(r"\['([^'/]+/[^']+)'", (here / "quotes.js").read_text()))
    if missing := asked - set(pieces):
        sys.exit(f"no such piece: {missing}")
    kept = {k: v for k, v in pieces.items() if k in asked or k.split("/")[0] in WHOLE}
    (here / "library.js").write_text(
        "// The books that the game quotes from, in simplified characters, made by\n"
        "// tools/library.py: `@` and the name of a piece, and then its text. The works\n"
        "// are old and belong to everyone; the files are from chinese-poetry and\n"
        "// NiuTrans/Classical-Modern (MIT).\n"
        "const LIBRARY = new Map(`" + "\n".join(f"@{k}\n{v}" for k, v in sorted(kept.items())) + "`\n"
        "  .split(/^@/m).slice(1).map(piece => [piece.slice(0, piece.indexOf('\\n')), piece.slice(piece.indexOf('\\n') + 1).trimEnd()]));\n"
    )
    print(len(kept), "pieces,", (here / "library.js").stat().st_size, "bytes")
