#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["opencc-python-reimplemented==0.1.7"]
# ///
"""Proves that whatever is said in said-*.js is in the old books, word for word.

  tools/sayings.py FOLDER [said-holy.js ...]   check these files, or all
  tools/sayings.py FOLDER --list 庄子           the pieces of a book, and how long each is
  tools/sayings.py FOLDER --show 庄子/内篇/齐物论   a piece, as it is to be quoted
  tools/sayings.py FOLDER --find 井蛙 [庄子]     where something is said
  tools/sayings.py FOLDER --fetch              first fetch into FOLDER only what is needed for the check

FOLDER has in it:
  classics  https://github.com/NiuTrans/Classical-Modern
  poetry    https://github.com/chinese-poetry/chinese-poetry
  wiki      made here, of the pages of https://zh.wikisource.org in WIKI
What is in FROZEN is in tools/chinese, and was made by tools/honglou.py.
Everything is read in simplified characters.
"""
import gzip
import json
import re
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

here = Path(__file__).parent.parent
there, asked = Path(sys.argv[1]), sys.argv[2:]
CLASSICS = ("classics", "https://github.com/NiuTrans/Classical-Modern", "4e746ea9fa99c3c0d7051c45397330bef7b0962d")
POETRY = ("poetry", "https://github.com/chinese-poetry/chinese-poetry", "b8594f81a89752241442f2ce267d6f66f96704ee")
STOPS, PAUSES = "。！？", "，；：、。！？…—\n“”‘’「」『』"
LONGEST = 64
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


def read(name):
    """The lines of such a file: the piece, the Chinese, and the English."""
    piece, out = None, []
    for n, line in enumerate((here / name).read_text().splitlines(), 1):
        if line.startswith("@"):
            piece = line[1:].strip()
        elif line and not line.startswith(("=", "+", "heard(", "`)", "//")):
            zh, bar, en = line.partition("|")
            out.append((n, piece, zh, en if bar else None))
    return out


files = sorted(p.name for p in here.glob("said-*.js"))
bare = lambda name: re.sub(r"[\s　]", "", name)

if asked == ["--fetch"]:
    wanted = {piece for name in files for _, piece, _, _ in read(name)} | {line[1:].strip() for p in here.glob("book-*.js") for line in p.read_text().splitlines() if line.startswith("@")}
    # (The names of all that there is come first, without what is in them.)
    bones = there / "names.git"
    git = lambda *args: subprocess.run(["git", "--git-dir", str(bones), *args], check=True, capture_output=True).stdout.decode()
    subprocess.run(["git", "init", "-q", "--bare", str(bones)], check=True)
    git("fetch", "-q", "--depth", "1", "--filter=blob:none", CLASSICS[1], CLASSICS[2])
    names = [n for n in git("ls-tree", "-r", "-z", "--name-only", CLASSICS[2]).split("\0") if n.startswith("古文原文/") and n.endswith("/text.txt")]
    names = [n for n in names if bare(n[5:-9]) in wanted]

    def bring(one):
        (repo, url, commit), name = one
        to = there / repo / name
        to.parent.mkdir(parents=True, exist_ok=True)
        at = f"{url.replace('github.com', 'raw.githubusercontent.com')}/{commit}/{urllib.parse.quote(name)}"
        for again in range(4):
            try:
                return to.write_bytes(urllib.request.urlopen(at, timeout=30).read())
            except OSError:
                if again == 3:
                    raise
                time.sleep(2 ** again)

    with ThreadPoolExecutor(16) as many:
        print(len(list(many.map(bring, [(CLASSICS, n) for n in names] + [(POETRY, n) for n in POEMS.values()]))), "files")
    sys.exit()

FROZEN = {"红楼梦程甲本": "honglou-chengjia"}

from opencc import OpenCC  # noqa: E402  (Not to be had before --fetch is done with.)

simple = OpenCC("t2s").convert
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


for book, file in POEMS.items():
    poems(book, json.loads((there / "poetry" / file).read_text()))
for piece, revision in WIKI.items():
    keep(piece, wiki(revision))


def frozen(book, file):
    """A book that is kept in tools/chinese, whole, with the variants of its characters beside
    it: each is read as the form that the dictionary named there has for it."""
    lines = (here / "tools/chinese" / f"{file}.variants.tsv").read_text().splitlines()
    forms = str.maketrans(dict(line.split("\t")[:2] for line in lines if not line.startswith("#")))
    for part in gzip.decompress((here / "tools/chinese" / f"{file}.txt.gz").read_bytes()).decode().split("\n## ")[1:]:
        head, _, body = part.partition("\n")
        keep(f"{book}/{head.split(' | ')[0]}", body.translate(forms))


for book, file in FROZEN.items():
    frozen(book, file)

root = there / "classics" / "古文原文"
paths = {}


def path(book):
    """Where each piece of a book is."""
    if book not in paths:
        paths[book] = {bare(str(p.parent.relative_to(root))): p for p in sorted((root / book).rglob("text.txt"))}
    return paths[book]


def printed(key):
    """The characters that a book of translations prints beside its English, as
    its scans have them: with no marks, for those are often misread."""
    return " ".join(re.sub(r"[^\u3400-\u9fff]", "", simple(gzip.decompress(p.read_bytes()).decode()).replace("飮", "饮")) for p in sorted((here / "tools/english").glob(f"{key}*.txt.gz")))


def text(piece):
    if piece.startswith("printed/"):
        if piece not in pieces:
            pieces[piece] = printed(piece.split("/")[1])
        return pieces[piece]
    if piece not in pieces:
        at = path(piece.split("/")[0]).get(piece)
        if at is None:
            return None
        pieces[piece] = tidy(at.read_text(errors="ignore"))
    return pieces[piece]


def of(book):
    return sorted({*(k for k in pieces if k.split("/")[0] == book), *path(book)})


if asked[:1] == ["--list"]:
    for k in of(asked[1]):
        print(len(text(k)), k)
elif asked[:1] == ["--show"]:
    print(text(asked[1]))
elif asked[:1] == ["--find"]:
    for book in asked[2:] or sorted({p.name for p in root.iterdir()} | {k.split("/")[0] for k in pieces}):
        for k in of(book):
            for m in re.finditer(re.escape(asked[1]), t := text(k)):
                print(k, "|", t[max(0, m.start() - 20):m.end() + 40].replace("\n", "/"))
else:
    known = set(re.findall(r"^(\S)\t", (here / "cedict.js").read_text(), re.M))
    said, wrong, count = {}, 0, {}
    for name in files:
        mine = not asked or name in asked
        for n, piece, zh, en in read(name):
            why, t = [], text(piece) if piece else None
            if en is None or not zh:
                why.append("not `Chinese|English`")
            if t is None:
                why.append(f"no such piece: {piece}")
            elif piece.startswith("printed/"):
                if re.sub(r"[^\u3400-\u9fff]", "", zh) not in t:
                    why.append("not printed there")
            elif (at := (flat := t.replace("\n", "")).find(zh)) < 0:
                why.append("not in the piece")
            else:
                # (A line of verse may end with no mark.)
                breaks = {i - k for k, i in enumerate(m.start() for m in re.finditer("\n", t))}
                after = at + len(zh)
                # (And a rhyme may stand right after its title: `3.白术`, or `【体状诗】`.)
                titled = re.search(r"[】』）》]$|\d\.[^，。；]{1,12}$", flat[max(0, at - 20):at])
                if at and flat[at - 1] not in PAUSES and at not in breaks and not titled:
                    why.append(f"begins amid a phrase: {flat[max(0, at - 5):at + 3]}")
                if zh[-1] not in STOPS and after < len(flat) and flat[after] not in PAUSES and after not in breaks:
                    why.append(f"ends amid a phrase: {flat[after - 3:after + 5]}")
            if zh[-1:] and zh[-1] in "，；：、":
                why.append("ends with a pause: leave the mark off")
            if not 4 <= len(re.sub(r"\W", "", zh)) or len(zh) > LONGEST:
                why.append(f"{len(zh)} characters long")
            if strange := {c for c in zh if "\u3400" <= c <= "\u9fff" or c > "\uffff"} - known:
                why.append(f"not in the dictionary: {''.join(strange)}")
            if en is not None and (not 9 <= len(en) <= 400 or re.search(r"[^\x20-\x7eÀ-ɏ–—‘’“”]|[`\\|]|\$\{", en)):
                why.append(f"English of {len(en)} letters, or with odd ones")
            key = zh.rstrip(STOPS)
            for other in [said[key]] if key in said else [w for k, w in said.items() if key in k or k in key]:
                why.append(f"said before: {other}")
                break
            said[key] = f"{name}:{n}"
            count[name] = count.get(name, 0) + 1
            if why and mine:
                wrong += 1
                print(f"{name}:{n} {zh[:16]}: {'; '.join(why)}")
    print(", ".join(f"{k} {v}" for k, v in count.items()), "| in all", sum(count.values()), "|", wrong, "wrong")
    sys.exit(bool(wrong))
