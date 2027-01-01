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

import splitters

here = Path(__file__).parent.parent
CLOSED = r"[.!?][”’\"')\]]*$"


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


def sankuo(text):
    """The chapters of the Three Kingdoms, likewise."""
    text, tales, at = text[:text.index("END OF VOLUME I\n")], [], 0
    for n in range(1, 61):
        at = text.index(f"\nCHAPTER {roman(n)}.\n\n", at) + 1
        end = text.index(f"\nCHAPTER {roman(n + 1)}.\n\n", at) if n < 60 else len(text)
        _, title, tale = re.split(r"\n\s*\n", text[at:end], maxsplit=2)
        tales.append((without_notes(title), without_notes(tale)))
    return tales


TALES = {"strange": strange, "sankuo": sankuo, **splitters.TALES}
# Numbered classics, where the translator's chapters may begin elsewhere than ours.
NUMBERED = {"analects", "laozi", "sunzi", "mencius", "mean", "learning", "filial"}
# Books whose tales stand one after another in one Chinese piece: each tale goes on after the
# one before it, and what stands between two (a number and a name, a preface) is passed over.
ONE_PIECE = {"gateless"}
# What is not there: of this poem FOLDER has no more than a third; and of these tales one is garbled
# there, one ends otherwise, and three are not for everybody.
LACKING = {("jade", "TO MY RETIRED FRIEND WÊI")} | {("strange", title) for title in (
    "JUDGE LU", "MISS QUARTA HU", "THE MAGNANIMOUS GIRL", "MISS LIEN-HSIANG", "THE DEAD PRIEST",
)}
# Books of which each Chinese piece has its title for a first line: that is what `=` translates.
TITLED = {"sankuo"}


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


def chains(tales):
    """Of a numbered book: tales that follow one another with the same piece or the same
    heading belong together, for there the translator's chapters begin elsewhere than ours."""
    out = []
    for tale in tales:
        if out and (out[-1][-1][2] == tale[2] or out[-1][-1][3] == tale[3]):
            out[-1].append(tale)
        else:
            out.append([tale])
    return out


def judge(piece, title, steps, chinese, told, start=0, one_piece=False):
    """What is wrong with a tale, each with its line, and how much of the Chinese is left out."""
    wrong, at, gap, out = [], start, False, 0
    if told is None:
        return [(None, f"no such tale: {title}")], 0, start
    if chinese is None:
        return [(None, f"no such piece: {piece}")], 0, start
    flat, to = chinese.replace("\n", ""), 0
    # (A line of verse is whole, though it has no full stop: where one is printed to its end, a step may end.)
    printed = {m.start() for m in re.finditer("\n", told)}
    told = told.replace("\n", " ")
    # (A line's end is a phrase's end, though some, such as a poem's name, have no mark there.)
    ends = {m.start() - n for n, m in enumerate(re.finditer("\n", chinese))}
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
            if found > at and not gap and not (one_piece and zh is next((z for _, z, _ in steps if z), None)):
                wrong.append((n, f"Chinese left out with no `~`: {flat[at:found][:20]}"))
            if found == at and gap:
                wrong.append((n, "`~`, but nothing is left out"))
            if found and found not in ends and not re.search(r"[。！？…，；：、—][”’」』）]*$", flat[:found]):
                wrong.append((n, f"the Chinese begins amid a phrase: {zh[:16]}"))
            out, at = out + max(0, found - at), found + len(zh)
            if at < len(flat) and at not in ends and not re.search(r"[。！？…，；：、—][”’」』）]*$", zh):
                wrong.append((n, f"the Chinese ends amid a phrase: {zh[-16:]}"))
        gap = False
        if not told.startswith(en, to) or told[to + len(en):][:1].strip():
            wrong.append((n, f"not what is told next: {en[:40]} | {told[to:to + 40]}"))
            back = told.find(en)
            to = back + len(en) + 1 if back >= 0 else to
        else:
            to += len(en) + 1
        if not re.search(CLOSED, en) and to - 1 not in printed and to < len(told):
            wrong.append((n, f"the English ends amid a sentence: {en[-30:]}"))
    if at < len(flat) and not gap and not one_piece:
        wrong.append((None, f"the Chinese goes on: {flat[at:][:20]}"))
    if at == len(flat) and gap:
        wrong.append((None, "ends with `~`, but nothing is left out"))
    if to < len(told):
        wrong.append((None, f"the English goes on: {told[to:][:40]}"))
    return wrong, out + (0 if one_piece else len(flat) - at), at


def numbered(chain, text, told):
    """The same of tales that belong together: all of them in one run, and each step under its
    own piece and its own heading. What has been found is taken out of `told`."""
    pieces, titles = list(dict.fromkeys(t[2] for t in chain)), list(dict.fromkeys(t[3] for t in chain))
    texts, says = [text(p) for p in pieces], [(told.get(t) or [None])[0] for t in titles]
    if None in texts or None in says:
        return [(chain[0][0], f"no such piece or heading among {pieces} {titles}")], 0
    steps = [step for t in chain for step in t[4]]
    faults, out, _ = judge(" + ".join(pieces), " + ".join(titles), steps, "\n".join(texts), "\n".join(says))
    for _, _, piece, title, mine in chain:
        flat, his = text(piece).replace("\n", ""), told[title][0].replace("\n", " ")
        faults += [(at, "under another's heading") for at, zh, en in mine if zh and (zh not in flat or en not in his)]
    for title in titles:
        told[title].pop(0)
    return faults, out


def main():
    folder, ask = sys.argv[1], sys.argv[2:]
    human = borrow("human", "--find", "")
    sayings = borrow("sayings", folder, "--list", "none")
    books, wrong, steps_of, whole, seen, place = {}, 0, [], [0] * 5, set(), {}
    files = sorted(here.glob("book-*.js"))
    for path in files:
        tales = read(path.name)
        if strangers := {t[1] for t in tales} - {path.name[5:-3]}:
            raise SystemExit(f"{path.name}: not of this book: {strangers}")
        for chain in chains(tales) if tales[0][1] in NUMBERED else [[t] for t in tales]:
            n, book, piece, title, steps = chain[0]
            if book not in books:
                books[book] = {}
                for name, told in TALES[book](human.scans(book)[0]):
                    books[book].setdefault(name, []).append(told)
            if len(chain) > 1:
                faults, out = numbered(chain, sayings.text, books[book])
                piece, title, steps = piece + "…", title + "…", [step for t in chain for step in t[4]]
            else:
                faults, out = None, 0
            chinese = None if faults is not None else sayings.text(piece)
            if book in TITLED and chinese:
                chinese = chinese.partition("\n")[2]
            # (An editor's other reading in brackets is not the text.)
            chinese = chinese if book in NUMBERED else chinese and re.sub(r"[（(][^()（）]*(?:一作|通)[^()（）]*[)）]", "", chinese)
            if faults is None:
                # (Of two tales of one title, that which begins as this does.)
                same = books[book].get(title, [])
                first = next((en for _, _, en in steps if en), "")
                told = next((t for t in same if t.replace("\n", " ").startswith(first)), same[0] if same else None)
                if told in same:
                    same.remove(told)
                faults, out, place[piece] = judge(piece, title, steps, chinese, told, place.get(piece, 0) if book in ONE_PIECE else 0, book in ONE_PIECE)
                if (book, piece) in seen and book not in ONE_PIECE:
                    faults.append((n, "there already"))
                seen |= {(book, piece)}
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
    for book, tales in books.items():
        for title, left in tales.items():
            for told in left if (book, title) not in LACKING else []:
                wrong += 1
                print(f"book-{book}.js: not there: {title} ({told[:40]})".replace("\n", " "))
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
