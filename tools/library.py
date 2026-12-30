#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["opencc-python-reimplemented==0.1.7"]
# ///
"""Makes library.js, the books that the game quotes from. In a folder of:

  poetry   https://github.com/chinese-poetry/chinese-poetry
  classics https://github.com/NiuTrans/Classical-Modern
  wiki     made here, of the pages of https://zh.wikisource.org in WIKI

  tools/library.py THAT_FOLDER

A small book is kept whole; of a great one, only the pieces that quotes.js
points into, and of a long piece only the lines about them. Everything is put in simplified characters.
"""
import json
import re
import sys
import urllib.request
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
# Of Wikisource: each piece, and the revision that it is read at.
WIKI = {
    "金刚经/金刚经": 14228925, "四十二章经/四十二章经": 14224140, "无门关/无门关": 2648998,
    "法句经/法句经": 14224882, "纪效新书/拳经捷要篇": 2423047,
}
LONG = 15000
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
quotes = {}
for piece, start, end in re.findall(r"\['([^'/]+/[^']+)', '([^']+)', '([^']+)'", (here / "quotes.js").read_text()):
    quotes.setdefault(piece, []).append((start, end))
for path in sorted((there / "classics" / "古文原文").rglob("text.txt")):
    key = re.sub(r"[\s　]", "", str(path.parent.relative_to(there / "classics" / "古文原文")))
    if key in quotes or key.split("/")[0] in WHOLE:
        keep(key, path.read_text(errors="ignore"))

def wiki(revision):
    """The text of a page: what is said there, without its marks. Verses are set
    apart by wide spaces there, and by commas here."""
    file = there / "wiki" / f"{revision}.txt"
    if not file.exists():
        file.parent.mkdir(exist_ok=True)
        ask = urllib.request.Request(f"https://zh.wikisource.org/w/index.php?oldid={revision}&action=raw", headers={"User-Agent": "chinarl-library/1.0"})
        file.write_bytes(urllib.request.urlopen(ask, timeout=30).read())
    text = re.sub(r"\{\{[^{}]*\}\}", "", re.sub(r"\{\{[^{}]*\}\}", "", file.read_text()))
    text = re.sub(r"\{\|.*?\|\}|\[\[(?:File|Category|分類)[^\]]*\]\]|^=+.*?=+\s*$|<ref.*?</ref>|[「」『』【】]", "", text, flags=re.S | re.M)
    text = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", text)
    han = r"[\u3400-\u9fff]"
    text = re.sub(rf"(?<={han})[ \u3000]*\u3000[ \u3000]*(?={han})", "，", text)
    return re.sub(rf"(\u3000\S*{han})[ \u3000]*$", r"\1，", text, flags=re.M)


for piece, revision in WIKI.items():
    keep(piece, wiki(revision))


def about(text, quotes):
    """Of a long piece, the lines that are quoted and those on either side."""
    if len(text) < LONG:
        return text
    lines, at, kept = text.split("\n"), 0, set()
    spans = [(a := text.index(start), text.index(end, a) + len(end)) for start, end in quotes]
    for i, line in enumerate(lines):
        if any(a < at + len(line) + 1 and at < b for a, b in spans):
            kept |= {i - 1, i, i + 1}
        at += len(line) + 1
    return "\n".join(line for i, line in enumerate(lines) if i in kept)


if __name__ == "__main__":
    asked = set(quotes)
    if missing := asked - set(pieces):
        sys.exit(f"no such piece: {missing}")
    if lost := [(k, *q) for k in asked for q in quotes[k] if pieces[k].find(q[1], pieces[k].find(q[0]) % 10**9) < 0 or q[0] not in pieces[k]]:
        sys.exit(f"not there: {lost}")
    kept = {k: v if k.split("/")[0] in WHOLE else about(v, quotes[k]) for k, v in pieces.items() if k in asked or k.split("/")[0] in WHOLE}
    (here / "library.js").write_text(
        "// The books that the game quotes from, in simplified characters, made by\n"
        "// tools/library.py: `@` and the name of a piece, and then its text. The works\n"
        "// are old and belong to everyone; the files are from chinese-poetry,\n"
        "// NiuTrans/Classical-Modern (MIT) and Wikisource.\n"
        "const LIBRARY = new Map(`" + "\n".join(f"@{k}\n{v}" for k, v in sorted(kept.items())) + "`\n"
        "  .split(/^@/m).slice(1).map(piece => [piece.slice(0, piece.indexOf('\\n')), piece.slice(piece.indexOf('\\n') + 1).trimEnd()]));\n"
    )
    print(len(kept), "pieces,", (here / "library.js").stat().st_size, "bytes")
