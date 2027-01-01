#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["opencc-python-reimplemented==0.1.7"]
# ///
"""Makes tools/chinese/honglou-chengjia.txt.gz, the first printed Dream of the Red Chamber
(程甲本, 1791), chapters 1 to 56, and the table of its variant characters beside it.

  tools/honglou.py FOLDER --fetch    asks zh.wikisource.org for what is not yet in FOLDER
  tools/honglou.py FOLDER            makes both files of what is there

FOLDER has in it chapters.json and pages.json, which --fetch makes: of each page of the site its
title, its revision, the time of that and the page; and uni/, with the dictionaries of variants:
  twedu-, hydzd-, dypytz-, joyo-variants.txt                  https://github.com/cjkvi/cjkvi-variants
                                                              (e4f1da248c9737a243f9930b5dc497cef5d5ae16)
  Unihan_Variants.txt                                         Unicode 17.0.0
  cedict                                                      as tools/build.py has it
  wikisource.txt                                              the edition's own table: 紅樓夢（程甲本）/字詞轉換表, revision 2365786

The text is what the old printers set: where the editors of Wikisource mark a misprint or another
edition's reading, theirs is left out. They are in the templates 校 and 另2, whose first part is the print's.
"""
import gzip
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from pathlib import Path

here, there = Path(__file__).parent, Path(sys.argv[1])
NAME, MANY = "honglou-chengjia", 56
DIGITS = "〇一二三四五六七八九"


def han(n):
    return DIGITS[n] if n < 10 else ("" if n < 20 else DIGITS[n // 10]) + "十" + (DIGITS[n % 10] if n % 10 else "")


# Here these are what only one dictionary has them for (斤, 剿, 概), or none (they seem to be 商, 碰, 掖, 掐,
# 段, 裀 and 狍, the name of a cup and a kind of wool): those stay as they are printed.
OTHERWISE = {"觔": ["dypytz"], "勦": ["dypytz"], "㮣": ["twedu"]} | {one: [] for one in "啇磞㩙搯叚䄄麅瓟羓"}
CHAPTERS = [f"紅樓夢（程甲本）/{han(n)}" for n in range(1, MANY + 1)]


def spans(page):
    """What scan pages a chapter is made of: [(title, from which section, to which)]."""
    out = []
    for what in re.findall(r"<pages (.*?)/?>", page, re.S):
        index = re.search(r'index="([^"]+)"', what)[1].replace("_", " ")
        ask = lambda key: (m := re.search(rf'\b{key}="?(\w+)', what)) and m[1]
        first, last = int(ask("from")), int(ask("to"))
        out += [(f"Page:{index}/{n}", ask("fromsection") if n == first else None, ask("tosection") if n == last else None)
                for n in range(first, last + 1) if str(n) != ask("exclude")]
    return out


def ask(titles):
    data = urllib.parse.urlencode({
        "action": "query", "prop": "revisions", "rvprop": "ids|timestamp|content", "rvslots": "main",
        "format": "json", "formatversion": 2, "titles": "|".join(titles),
    }).encode()
    for _ in range(12):
        try:
            request = urllib.request.Request("https://zh.wikisource.org/w/api.php", data=data, headers={"User-Agent": "chinarl-library/1.0"})
            found = json.load(urllib.request.urlopen(request, timeout=60))["query"]["pages"]
            return {p["title"]: (r["revid"], r["timestamp"], r["slots"]["main"]["content"]) for p in found for r in p.get("revisions", [])}
        except urllib.error.HTTPError as e:
            time.sleep(int(e.headers.get("Retry-After") or 20) + 5)
        except OSError:
            time.sleep(20)
    raise SystemExit("the site does not answer")


def store(name, titles):
    file = there / f"{name}.json"
    have = json.loads(file.read_text()) if file.exists() else {}
    todo = [t for t in titles if t not in have]
    for n in range(0, len(todo), 50):
        have |= ask(todo[n:n + 50])
        file.write_text(json.dumps(have, ensure_ascii=False))
        time.sleep(5)
    return have


def section(text, first, last):
    if first:
        text = text[re.search(rf'<section begin="?{first}"?\s*/>', text).end():]
    if last:
        text = text[:re.search(rf'<section end="?{last}"?\s*/>', text).start()]
    return text


def plain(text):
    """What was printed, of the marks of a scan page."""
    text = re.sub(r"<noinclude>.*?</noinclude>|<!--.*?-->", "", text, flags=re.S)
    text = re.sub(r"<section [^>]*/>", "", text)
    # (A table holds a picture, and what is written in the picture.)
    text = re.sub(r"\{\|.*?\n\|\}", lambda m: "\n\n" + "\n\n".join(re.findall(r"\{\{larger\|[^{}]*\}\}|(?<=\|alt=)[^\n|]*", m[0])) + "\n\n", text, flags=re.S)
    text = re.sub(r"\{\{!\|&#(\d+);\|[^{}]*\}\}", lambda m: chr(int(m[1])), text)
    text = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]|]*)\]\]", r"\1", text).replace("-{}-", "")
    text = re.sub(r"\{\{(?:校|另2)\|([^{}|]*)\|[^{}]*\}\}", r"\1", text)
    text = re.sub(r"\{\{larger\|([^{}|]*)\}\}", r"\1", text)
    text = re.sub(r"\{\{block center/[se][^{}]*\}\}", "\n\n", text).replace("{{nop}}", "\n\n")
    text = re.sub(r"<br\s*/?>", "\n\n", re.sub(r"</?small>", "", text))
    # (Verse may go on over the end of a page.)
    text = re.sub(r"<(poem|pre)>(.*?)(?:</\1>|$)", lambda m: "\n\n" + re.sub(r"\n+", "\n\n", m[2]) + "\n\n", text, flags=re.S)
    text = re.sub(r"^(.*?)</(?:poem|pre)>", lambda m: re.sub(r"\n+", "\n\n", m[1]) + "\n\n", text, flags=re.S)
    return re.sub(r"\n\n+", "\n\n", text)


def chapter(n, chapters, pages):
    title, revision = CHAPTERS[n - 1], chapters[CHAPTERS[n - 1]][0]
    page, told, marks = chapters[title][2], "", []
    for name, first, last in spans(page):
        rev, _, raw = pages[name]
        marks.append(f"{name.split('/')[-1]}:{rev}:{re.search(r'pagequality level=.(.)', raw)[1]}")
        # (A paragraph goes on over the end of a page, unless something says that it does not.)
        told += plain(section(raw, first, last)).strip(" \n") if not re.match(r"\s*(?:<noinclude>.*?</noinclude>)?\s*(?:\{\{nop\}\}|<poem>)", raw, re.S) else "\n\n" + plain(section(raw, first, last)).strip(" \n")
        if re.search(r"(?:\{\{nop\}\}|</poem>)\s*(?:<noinclude>.*?</noinclude>)?\s*$", raw, re.S):
            told += "\n\n"
    told = re.sub(r"\n\n+", "\0", told).replace("\n", "").replace("\0", "\n")
    assert not (odd := re.findall(r"[{}<>\[\]|=']+.{9}", told)), (title, odd)
    head = re.search(r"\|第[^　|]*回　([^|]*)\|", plain(page))[1]
    volume = spans(page)[0][0].split("/")[0].removeprefix("Page:")
    return f"## 第{han(n)}回 | {title} revision {revision} | {volume}, page:revision:proofread {' '.join(marks)}\n{head}\n{told.strip()}"


def variants(text):
    """Of the characters that no dictionary of today has, those that one of the dictionaries of
    variants calls the same character as just one that it has: [(variant, form, count, dictionary)]."""
    from opencc import OpenCC
    simple = OpenCC("t2s").convert
    # (Of these, what is only said to be a variant of another is not known by itself.)
    entries = re.findall(r"^(\S) (\S) \[[^]]*\] /(.*)/$", (there / "uni/cedict").read_text(), re.M)
    only = re.compile(r"(?:(?:old|archaic|Japanese|erroneous|ancient|same as)\s)*variant of (\S)[|\[]")
    known = {new for _, new, says in entries if not all(only.match(one) for one in says.split("/"))}
    books = {"wikisource": {a: {b} for a, b in re.findall(r"(\S)=>zh-hant:(\S);", (there / "uni/wikisource.txt").read_text())}, "twedu": {}, "hydzd": {}, "dypytz": {}, "joyo": {}, "unihan": {}, "cedict": {}}
    for name in ("twedu", "hydzd", "dypytz"):
        for form, _, other in re.findall(rf"^(\S),({name}/(?:variant|simplified)[^,]*),(\S)", (there / f"uni/{name}-variants.txt").read_text(), re.M):
            books[name].setdefault(other, set()).add(form)
    for one, _, old in re.findall(r"^(\S),(joyo/variant),(\S)", (there / "uni/joyo-variants.txt").read_text(), re.M):
        books["joyo"].setdefault(one, set()).add(old)
    for code, kind, others in re.findall(r"^U\+(\w+)\t(kSemanticVariant|kZVariant)\t(.*)$", (there / "uni/Unihan_Variants.txt").read_text(), re.M):
        books["unihan"].setdefault(chr(int(code, 16)), set()).update(chr(int(o, 16)) for o in re.findall(r"U\+(\w+)", others))
    for old, _, says in entries:
        if m := only.match(says):
            books["cedict"].setdefault(old, set()).add(m[1])
    out, left = [], []
    for one, count in sorted(Counter(re.findall(r"[^\x00-\x7f　-〿＀-￯—…‘’“”·]", text)).items(), key=lambda c: (-c[1], c[0])):
        if one in known or simple(one) in known and simple(one) != one:
            continue
        for name, book in books.items():
            if name not in OTHERWISE.get(one, books):
                continue
            forms = {simple(f) for f in book.get(one, ())} & known
            if len(forms) == 1:
                form = next(f for f in sorted(book[one]) if simple(f) in forms)
                out.append((one, form, count, name))
                break
        else:
            left.append((one, count, {n: "".join(sorted(b[one])) for n, b in books.items() if one in b}))
    return out, left


def main():
    if "--fetch" in sys.argv:
        chapters = store("chapters", CHAPTERS)
        store("pages", list(dict.fromkeys(name for c in CHAPTERS for name, _, _ in spans(chapters[c][2]))))
        return
    chapters, pages = (json.loads((there / f"{name}.json").read_text()) for name in ("chapters", "pages"))
    parts = [chapter(n, chapters, pages) for n in range(1, MANY + 1)]
    newest = max(t for _, t, _ in [*chapters.values(), *pages.values()])
    text = (
        f"紅樓夢（程甲本）, 1791, chapters 1 to {MANY}, as zh.wikisource.org transcribes the copy of the National Library of China | "
        f"CC BY-SA 4.0 | fetched {sys.argv[2] if len(sys.argv) > 2 else time.strftime('%Y-%m-%d')}, the newest revision of {newest[:10]} | made by tools/honglou.py\n\n" + "\n\n".join(parts) + "\n"
    )
    (here / "chinese").mkdir(exist_ok=True)
    (here / "chinese" / f"{NAME}.txt.gz").write_bytes(gzip.compress(text.encode(), 9, mtime=0))
    table, left = variants("\n".join(part.partition("\n")[2] for part in parts))
    (here / "chinese" / f"{NAME}.variants.tsv").write_text(
        "# Variants of one and the same character: as it is printed, its standard form, how often, and the dictionary that says so.\n"
        + "".join(f"{a}\t{b}\t{n}\t{d}\n" for a, b, n, d in table))
    print(len(text), "characters |", len(table), "variants,", sum(t[2] for t in table), "times | left as they are:", len(left))
    for one in left:
        print(*one)


if __name__ == "__main__":
    main()
