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

FOLDER is that of tools/library.py.
"""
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
STOPS, PAUSES = "。！？", "，；：、。！？…—\n"
LONGEST = 48


def read(name):
    """The lines of such a file: the piece, the Chinese, and the English."""
    piece, out = None, []
    for n, line in enumerate((here / name).read_text().splitlines(), 1):
        if line.startswith("@"):
            piece = line[1:].strip()
        elif line and not line.startswith(("#", "heard(", "`)", "//")):
            zh, bar, en = line.partition("|")
            out.append((n, piece, zh, en if bar else None))
    return out


files = sorted(p.name for p in here.glob("said-*.js"))
bare = lambda name: re.sub(r"[\s　]", "", name)

if asked == ["--fetch"]:
    wanted = {piece for name in files for _, piece, _, _ in read(name)} | set(re.findall(r"\['([^'/]+/[^']+)'", (here / "quotes.js").read_text()))
    WHOLE, POEMS = (eval(m, {}) for m in re.findall(r"^(?:WHOLE|POEMS) = (\{.*?\n?\})$", (here / "tools/library.py").read_text(), re.S | re.M))
    # (The names of all that there is come first, without what is in them.)
    bones = there / "names.git"
    git = lambda *args: subprocess.run(["git", "--git-dir", str(bones), *args], check=True, capture_output=True).stdout.decode()
    subprocess.run(["git", "init", "-q", "--bare", str(bones)], check=True)
    git("fetch", "-q", "--depth", "1", "--filter=blob:none", CLASSICS[1], CLASSICS[2])
    names = [n for n in git("ls-tree", "-r", "-z", "--name-only", CLASSICS[2]).split("\0") if n.startswith("古文原文/") and n.endswith("/text.txt")]
    names = [n for n in names if bare(n[5:-9]) in wanted or n.split("/")[1] in WHOLE]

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

sys.path.insert(0, str(here / "tools"))
import library  # noqa: E402  (It reads the poems and the pages of Wikisource.)

root = there / "classics" / "古文原文"
paths = {}


def path(book):
    """Where each piece of a book is."""
    if book not in paths:
        paths[book] = {bare(str(p.parent.relative_to(root))): p for p in sorted((root / book).rglob("text.txt"))}
    return paths[book]


def text(piece):
    if piece not in library.pieces:
        at = path(piece.split("/")[0]).get(piece)
        if at is None:
            return None
        library.pieces[piece] = library.tidy(at.read_text(errors="ignore"))
    return library.pieces[piece]


def of(book):
    return sorted({*(k for k in library.pieces if k.split("/")[0] == book), *path(book)})


if asked[:1] == ["--list"]:
    for k in of(asked[1]):
        print(len(text(k)), k)
elif asked[:1] == ["--show"]:
    print(text(asked[1]))
elif asked[:1] == ["--find"]:
    for book in asked[2:] or sorted({p.name for p in root.iterdir()} | {k.split("/")[0] for k in library.pieces}):
        for k in of(book):
            for m in re.finditer(re.escape(asked[1]), t := text(k)):
                print(k, "|", t[max(0, m.start() - 20):m.end() + 40].replace("\n", "/"))
else:
    known = set(re.findall(r"^(\S)\t", (here / "cedict.js").read_text(), re.M))
    quotes = (here / "quotes.js").read_text()
    books, wrong, count = set(re.findall(r"^  (\S+): ['\"].*,$", quotes[quotes.index("const BOOKS"):quotes.index("const POETS")], re.M)), 0, {}
    said = {}
    for piece, start, end in re.findall(r"\['([^'/]+/[^']+)', '([^']+)', '([^']+)'", quotes):
        t = text(piece)
        a = t.index(start)
        said[t[a:t.index(end, a) + len(end)].replace("\n", "")] = "quotes.js"
    for name in files:
        books |= set(re.findall(r"^#([^|\s]+)\|\S", (here / name).read_text(), re.M))
    for name in files:
        mine = not asked or name in asked
        for n, piece, zh, en in read(name):
            why, t = [], text(piece) if piece else None
            if en is None or not zh:
                why.append("not `Chinese|English`")
            if t is None:
                why.append(f"no such piece: {piece}")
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
            if en is not None and (not 9 <= len(en) <= 260 or re.search(r"[^\x20-\x7eÀ-ɏ]|[`\\|]|\$\{", en)):
                why.append(f"English of {len(en)} letters, or with odd ones")
            if piece and piece.split("/")[0] not in books:
                why.append(f"no English name for {piece.split('/')[0]}: add `#{piece.split('/')[0]}|Its name` on top")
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
