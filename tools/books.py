#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["opencc-python-reimplemented==0.1.7"]
# ///
"""Proves that the whole books in book-*.js are the old Chinese and its human
translator's English, word for word, with nothing between left out unsaid.

  tools/books.py FOLDER                    check these books, against tools/english/
                                           and FOLDER, which is as tools/sayings.py has it
  tools/books.py FOLDER --read N [SEED]    N steps of them by chance, to be read
  tools/books.py FOLDER --longest N        the N longest steps

Of each tale the lines joined must be the translator's whole tale without his notes,
and the whole Chinese piece but for what is between two lines with `~` between them,
which he left out. (It needs what tools/sayings.py needs, and nothing more.)
"""
import importlib.util
import random
import re
import sys
from pathlib import Path

here = Path(__file__).parent.parent
CLOSED = r"[.!?][”’)\]]*$"


def borrow(name, *ask):
    """Another of the tools, for what it can do: asked for what there is none of, it says nothing."""
    kept, sys.argv = sys.argv, [name, *ask]
    try:
        spec = importlib.util.spec_from_file_location(name, Path(__file__).parent / f"{name}.py")
        spec.loader.exec_module(module := importlib.util.module_from_spec(spec))
        return module
    finally:
        sys.argv = kept


def roman(n):
    out = ""
    for value, sign in ((100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")):
        out, n = out + sign * (n // value), n % value
    return out


def without_notes(text):
    """Nor the marks of italics; and with the dash that two hyphens stand for."""
    text = re.sub(r"\[\d+\]|_", "", text.partition("\nFOOTNOTE")[0])
    return re.sub(r"\s+", " ", re.sub(r"-{2,}", "—", text)).strip()


def strange(text):
    """The tales of the Strange Stories: of each its title, and what it says."""
    text, tales, at = text[:text.index("\nAPPENDIX A.")], [], 0
    for n in range(1, 165):
        at = text.index(f"\n{roman(n)}.\n\n", at) + 1
        end = text.index(f"\n{roman(n + 1)}.\n\n", at) if n < 164 else len(text)
        _, title, tale = re.split(r"\n\s*\n", text[at:end], maxsplit=2)
        tales.append((re.sub(r"\.$", "", without_notes(title)), without_notes(tale)))
    return tales


TALES = {"strange": strange}


def read(name):
    """The tales of such a file: the book, the piece, the title, and the steps with their
    line numbers. A `~` is a step of None."""
    book, tales = None, []
    for n, line in enumerate((here / name).read_text().splitlines(), 1):
        if m := re.match(r"book\('(\w+)', `$", line):
            book = m[1]
        elif line.startswith("@"):
            tales.append((n, book, line[1:], None, []))
        elif line.startswith("=") and tales and tales[-1][3] is None:
            tales[-1] = (*tales[-1][:3], line[1:], tales[-1][4])
        elif line and line != "`);" and not line.startswith("//"):
            if not tales:
                raise SystemExit(f"{name}:{n}: before any tale")
            tales[-1][4].append((n, *((None, None) if line == "~" else line.partition("|")[::2])))
    return tales


def judge(piece, title, steps, chinese, told):
    """What is wrong with a tale, each with its line, and how much of the Chinese is left out."""
    wrong, at, gap, out = [], 0, False, 0
    if told is None:
        return [(None, f"no such tale: {title}")], 0
    if chinese is None:
        return [(None, f"no such piece: {piece}")], 0
    flat, to = chinese.replace("\n", ""), 0
    for n, zh, en in steps:
        if zh is None:
            if gap:
                wrong.append((n, "`~` twice"))
            gap = True
            continue
        if not zh or not en:
            wrong.append((n, "not `Chinese|English`"))
            continue
        if "|" in en or "${" in en or "`" in zh + en or "\\" in zh + en:
            wrong.append((n, "has a mark that the file cannot hold"))
        found = flat.find(zh, at)
        if found < 0:
            wrong.append((n, f"the Chinese is not there, or not in its order: {zh[:16]}"))
        else:
            if found > at and not gap:
                wrong.append((n, f"Chinese left out with no `~`: {flat[at:found][:20]}"))
            if found == at and gap:
                wrong.append((n, "`~`, but nothing is left out"))
            if found and not re.search(r"[。！？…，；：、—][”’」』）]*$", flat[:found]):
                wrong.append((n, f"the Chinese begins amid a phrase: {zh[:16]}"))
            out, at = out + max(0, found - at), found + len(zh)
            if at < len(flat) and not re.search(r"[。！？…，；：、—][”’」』）]*$", zh):
                wrong.append((n, f"the Chinese ends amid a phrase: {zh[-16:]}"))
        gap = False
        if not told.startswith(en, to) or told[to + len(en):][:1].strip():
            wrong.append((n, f"not what is told next: {en[:40]} | {told[to:to + 40]}"))
            back = told.find(en)
            to = back + len(en) + 1 if back >= 0 else to
        else:
            to += len(en) + 1
        if not re.search(CLOSED, en):
            wrong.append((n, f"the English ends amid a sentence: {en[-30:]}"))
    if at < len(flat) and not gap:
        wrong.append((None, f"the Chinese goes on: {flat[at:][:20]}"))
    if at == len(flat) and gap:
        wrong.append((None, "ends with `~`, but nothing is left out"))
    if to < len(told):
        wrong.append((None, f"the English goes on: {told[to:][:40]}"))
    return wrong, out + len(flat) - at


def main():
    folder, ask = sys.argv[1], sys.argv[2:]
    human = borrow("human", "--find", "")
    sayings = borrow("sayings", folder, "--list", "none")
    books, wrong, steps_of, whole, seen = {}, 0, [], [0] * 5, set()
    for path in sorted(here.glob("book-*.js")):
        for n, book, piece, title, steps in read(path.name):
            if book not in TALES:
                raise SystemExit(f"{path.name}:{n}: no such book: {book}")
            if book not in books:
                books[book] = dict(TALES[book](human.scans(book)[0]))
            chinese = sayings.text(piece)
            faults, out = judge(piece, title, steps, chinese, books[book].get(title))
            if (book, piece) in seen or (book, title) in seen:
                faults.append((n, "there already"))
            seen |= {(book, piece), (book, title)}
            wrong += len(faults)
            told = [(zh, en) for _, zh, en in steps if zh is not None]
            steps_of += [(piece, zh, en) for zh, en in told]
            sums = [1, len(told), sum(len(en.split()) for _, en in told), sum(len(zh) for zh, _ in told), out]
            whole = [a + b for a, b in zip(whole, sums)]
            if not ask:
                print(f"{piece} | {title}: {sums[1]} steps, {sums[2]} words, {sums[3]} characters, {out / max(1, out + sums[3]):.0%} left out")
            if not ask and (lost := sorted({c for zh, _ in told for c in zh if "\ue000" <= c <= "\uf8ff"})):
                print(f"  (FOLDER has lost characters here, and no font has what stands for them: {' '.join(f'{ord(c):x}' for c in lost)})")
            for at, why in faults:
                print(f"{path.name}:{at or n} {piece}: {why}")
    if ask[:1] == ["--read"]:
        for piece, zh, en in random.Random(*ask[2:]).sample(steps_of, min(int(ask[1]), len(steps_of))):
            print(f"{piece}\n{zh}\n{en}\n")
    elif ask[:1] == ["--longest"]:
        for piece, zh, en in sorted(steps_of, key=lambda s: -len(s[1]))[:int(ask[1])]:
            print(len(zh), len(en.split()), piece, zh[:30])
    print(f"{whole[0]} tales, {whole[1]} steps, {whole[2]} words, {whole[3]} characters, {whole[4] / max(1, whole[3] + whole[4]):.1%} of the Chinese left out |", wrong, "wrong")
    return bool(wrong)


if __name__ == "__main__":
    sys.exit(main())
