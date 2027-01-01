"""Cuts the translators' books into their tales, for the TALES table of tools/books.py:
each takes the text of a book as tools/english/ has it and gives [(title, text)].
Where a book has verse, the ends of its printed lines are kept in the text as line ends."""
import re


def even_space(text):
    return re.sub(r"\s+", " ", text).strip()


def by_lines(text):
    return "\n".join(line for line in map(even_space, text.split("\n")) if line)


# What stands below the capitals of a title in The Jade Mountain and is not yet the poem.
# (The transcribers set these in the middle of the page; that is lost in the plain text.)
BELOW = {
    '"Meeting by accident, only to part"', "(A Plea for Official Preferment)", "(Its Title Lost)",
    "(Written to Music for Lady Yang)", "(Written to Music)", "(Written to a Su-chou Melody)", "A Message To Censor Yang",
    "A Poem Sent to My Friend Governor Yüan", "A Poem Sent to Vice-Prefect Liu", "A Poem to Palace-Attendant Fang",
    "A Song of Liang-chou", "At Chang, Ting, Fêng, and Lien Districts", "Harmonizing A Poem By My Friend Lu",
    "Harmonizing Ch'êng Chin's Poem", "Harmonizing Secretary Chia Chih's Poem", "Harmonizing the Emperor's Poem",
    "In Farewell to Field-Clerk Wu Going Home", "In Farewell to General Fêng of the Western Expedition",
    "Parting with Hsin Chien", "Secretary P'ai", "Stationed at Ch'ang-choi", "Thinking in the Moonlight of Vice-Prefect",
    "Thinking of Hsing", "Thinking of My Brothers in Shan-tung", "To Censor Lu Hsü-Chou", "To Ch'iu", "To Chang",
    "To General Ts'ao", "To General Yen", "To A Girl-Pupil of Lady Kung-sun", "To Hsuëh and Liu", "To Li Ts'ao", "To My Four Fellow-Officials", "To P'ai Ti",
    "To Premier Chang", "To Secretary Chang", "To Secretary Yüan", "To Sub-Official Chang", "To Vice-Prefect Ts'uêi",
    "Ts'uêi in Shan-yin", "With Kao Shih and Hsüeh Ch'ü",
}


def jade(text):
    """The poems of The Jade Mountain. Where one page has several, numbered, each is a
    tale and has its number in its title. Left out are the numbers of the notes, and
    four prefaces in brackets that stand between title and poem."""
    tales = []
    for page in text.split("\n## ")[1:]:
        lines = [line.strip() for line in page.split("\n")]
        start = next((n for n, line in enumerate(lines) if re.match(r"\d*The Jade Mountain — ", line)), None)
        if start is None:
            continue
        if "618-906" in lines[start:start + 6]:  # (There the title of the whole book stands before the first poem.)
            start = lines.index("618-906")
        loud = lambda line: re.search(r"[A-Z]{2}", line) and not re.search(r"[a-z]|[\u3400-\u9fff]", line)
        at = next((n for n in range(start + 1, min(start + 6, len(lines))) if loud(lines[n])), None)
        if at is None or re.match(r"(ACKNOWLEDG|II$|I$|CHINESE POETRY|POETRY AND|NOTES|HISTORICAL|CHRONOLOGY|INTRODUCTION|THE JADE MOUNTAIN|CONTENTS|TOPOGRAPH|EXPLAN|INDEX|THREE HUNDRED)", lines[at]):
            continue
        title = []
        while loud(lines[at]) and lines[at] != "I" or lines[at] in BELOW:
            title.append(lines[at])
            at += 1
        rest = [line for line in lines[at:] if line]
        if rest[0].startswith("(") and rest[0].endswith(")") and len(rest[0]) > 100:
            rest = rest[1:]
        while re.fullmatch(r"\([\d, a-z]+\)", rest[-1]):
            rest = rest[:-1]
        parts, number = [[]], [""]
        for line in rest:
            if re.fullmatch(r"[IVX]+\.?", line):
                if parts == [[]]:
                    number = [line]
                else:
                    parts.append([])
                    number.append(line)
            else:
                parts[-1].append(line)
        tales += [(even_space(" ".join([*title, n])), by_lines("\n".join(part))) for n, part in zip(number, parts)]
    return tales


def gateless(text):
    """The koans of The Gateless Gate, by their numbers."""
    tales = {}
    for page in text.split("\n## ")[1:]:
        m = re.search(r"\n\d*The Gateless Gate — (\d+)\. (.*?)\n?Nyogen Senzaki and Paul Reps(?:Mumon)?\n", page)
        if not m:
            continue
        # (Joshu's Dog has a note of two lines below, and its mark.)
        told = page[m.end():].partition('\n"Mu" is the negative symbol in Chinese')[0].replace(" †", "")
        tales[int(m[1])] = (even_space(m[2]), by_lines(told))
    return [tales[n] for n in sorted(tales)]


# In Giles's Zhuangzi his notes are set in by one space, and what he quotes in them by more.
# These verses, set in likewise, are the translation's own.
SUNG = ("Right         and", "God has made you", "Ah! Wilt thou come", '"Body like dry bone', "The greenest corn", "None of your companions")


def zhuangzi(text):
    """The chapters of Giles's Chuang Tzu, without the remarks between the paragraphs."""
    text = text[text.index("\nCHAPTER I.\n"):text.index("\n_INDEX_")]
    tales = []
    for chapter in re.split(r"\nCHAPTER [IVXL]+\.\n", text)[1:]:
        blocks = [b for b in re.split(r"\n\s*\n", chapter) if b.strip()]
        title, told = blocks[0], []
        for block in blocks[1:]:
            # (A note may follow what it is on with no empty line.)
            lines = block.split("\n")
            if block.lstrip().startswith(SUNG):
                told += lines
            elif not re.match(r"\s*\*|\[(This chapter is|Spurious|Summary by)", block):
                told += [line for line in lines if line[:1] != " "]
        tales.append((re.sub(r"\.$", "", even_space(title)), re.sub(r"_", "", even_space(re.sub(r"-{2,}", "—", " ".join(told))))))
    return tales


def diamond(text):
    """The Diamond Sutra, one tale: its chapters are only labelled by the transcribers."""
    text, tales = text[text.index("\n[Chapter 1]\n"):], []
    for chapter in re.split(r"\n(?=\[Chapter \d)", text)[1:]:
        # (From the first set-in number on there are notes.)
        told = re.split(r"\n\s*\n *\[\d+\]", chapter.partition("\n")[2])[0]
        tales.append(even_space(re.sub(r"\[\d+\]|_", "", re.sub(r"-{2,}", "—", told))))
    return [("THE DIAMOND SUTRA", " ".join(tales))]


def liezi(text):
    """The books of Lieh Tzu, each of what Giles selects from it, without the rows of stars between."""
    tales = []
    for page in text.split("\n## ")[1:]:
        m = re.search(r" — Book [IVX]+\. (.*?)Lionel Giles", page)
        if not m:
            continue
        told = page.partition("\nFootnotes")[0]
        told = told[[e.end() for e in re.finditer(r"\[edit\]\n", told)][-1]:]
        tales.append((m[1], even_space(re.sub(r"\n\s*\*\s*\*\s*\*\s*(?=\n)", "\n", told))))
    return tales


def trimetric(text):
    """The main text of the San Tzu Ching, which comes after the appendices there."""
    told = text[text.index("## The translation without the notes"):]
    return [("San Tzu Ching", by_lines(told[told.index("Men at their birth"):]))]


# The numbered classics: what the translator says, without his numbers.
HAN = re.compile(r"[\u3400-\u9fff]")
ROMAN = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100}


def number(roman):
    values = [ROMAN[c] for c in roman]
    return sum(-v if v < w else v for v, w in zip(values, values[1:] + [0]))


def even(text):
    return re.sub(r"\s+", " ", re.sub(r"-{2,}", "—", re.sub(r"\[\d+\]|_", "", text))).strip()


def pages(text):
    """The pages of a book of Wikisource, each without what stands above its text or below."""
    for page in re.split(r"\n## .*\(revision \d+\)\n", text)[1:]:
        page = re.split(r"\n\W*This work is a translation and has a separate", page)[0]
        yield [line for line in page.split("\n") if line.strip()]


def analects_parts(text):
    """Of each book of the Analects: title, and [(chapter, [sections in Chinese], [sections in English])]."""
    books = {}
    for lines in pages(text):
        at = next(n for n, line in enumerate(lines) if re.match(r"BOOK [IVX]+\. ", line))
        title, zh, en = lines[at], "", ""
        for line in lines[at + 1:]:
            if len(HAN.findall(line)) > len(re.findall(r"[A-Za-z]", line)):
                zh += line
            else:
                en += "\n" + line
        chapters = re.split(r"【第?[〇一二三四五六七八九十百廿卅卌]+章】", zh)[1:]
        # (A chapter begins a line; so does a section, or it follows the number of its chapter.)
        told = re.split(r"\n\s*(?:Chapter|Chap\.?)\s+([IVXL]+)\.?(?=\s)", en)
        assert not told[0].strip(), told[0]
        sections = [re.split(r"(?:^|\n|(?<=\s))(\d+)\.(?=[\s\"A-Z])", one) for one in told[2::2]]
        books[number(title.split()[1].strip("."))] = (title, chapters, told[1::2], sections)
    return books


def analects(text):
    out = []
    for _, (title, _, _, sections) in sorted(analects_parts(text).items()):
        out.append((title, even(" ".join(part for one in sections for part in one[0::2]))))
    return out


def paragraphs(lines):
    """Runs of Chinese and of English lines by turns: [(Chinese, English)]."""
    out = []
    for line in lines:
        if len(HAN.findall(line)) > len(re.findall(r"[A-Za-z]", line)):
            out.append([line, ""]) if not out or out[-1][1] else out.__setitem__(-1, [out[-1][0] + "\n" + line, ""])
        else:
            out[-1][1] += " " + line
    return out


def mencius_parts(text):
    out = []
    for lines in pages(text):
        at = next(n for n, line in enumerate(lines) if re.fullmatch(r"[\u3400-\u9fff]+[上下]", line.strip()))
        out.append((lines[at + 1].strip(), paragraphs(lines[at + 2:])))
    return out


def mencius(text):
    return [(title, even(" ".join(en for _, en in steps))) for title, steps in mencius_parts(text)]


def one_page(text):
    lines = next(pages(text))
    at = next(n for n, line in enumerate(lines) if re.fullmatch(r"[\u3400-\u9fff]+", line.strip()))
    return lines[at + 1].strip(), lines[at + 2:]


def learning(text):
    title, lines = one_page(text)
    return [(title, even(" ".join(en for _, en in paragraphs(lines))))]


mean = learning  # (A page of the same make.)


def filial_parts(text):
    out = []
    for line in one_page(text)[1]:
        if m := re.match(r"([\u3400-\u9fff]+) - (.*)", line):
            out.append((m[2], m[1], []))
        else:
            out[-1][2].append(line)
    return [(title, zh, paragraphs(lines)) for title, zh, lines in out]


def filial(text):
    return [(title, even(" ".join(en for _, en in steps))) for title, _, steps in filial_parts(text)]


def gutenberg(text):
    return text.split("*** START OF")[1].split("\n", 1)[1].split("*** END OF")[0]


def laozi_parts(text):
    text, out, at = gutenberg(text), [], 0
    for n in range(1, 82):
        m = re.compile(rf"\n\n\n(?:Ch\. )?{n}\.(?=\s)").search(text, at)
        out.append(m)
        at = m.end()
    ends = [m.start() for m in out[1:]] + [len(text)]
    # (Between the two parts stands the name of the second.)
    bodies = [text[m.end():end].replace("\nPART II.", "") for m, end in zip(out, ends)]
    return [(f"{n}.", re.split(r"(?:^|\n)\s*(\d)\.(?=\s)", body)) for n, body in enumerate(bodies, 1)]


def laozi(text):
    return [(title, even(" ".join(parts[0::2]))) for title, parts in laozi_parts(text)]


def sunzi_parts(text):
    text = gutenberg(text)
    found = list(re.finditer(r"\n((?:I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII|XIII)\. [A-ZŒ ]+)\n", text))
    ends = [m.start() for m in found[1:]] + [len(text)]
    return [(m[1], re.split(r"(?:^|\n)(\d+(?:[,–-] ?\d+)*)\.(?=\s)", text[m.end():end])) for m, end in zip(found, ends)]


def sunzi(text):
    return [(title, even(" ".join(parts[0::2]))) for title, parts in sunzi_parts(text)]



def sankuo2(text):
    """Volume 2 of the Three Kingdoms, chapters 61 to 120: of each two lines of title, and what it says,
    without the printer's line at the very end and the marks of two notes that stand below."""
    tales = {}
    for page in text.split("\n## ")[1:]:
        lines = [line.strip() for line in page.split("\n") if line.strip()]
        n = int(re.match(r"San Kuo/Volume 2/Chapter (\d+) ", lines[0])[1])
        at = next(i for i, line in enumerate(lines) if re.fullmatch(r"CHAPTER [IVXLC]+\.?", line))
        told = [line for line in lines[at + 3:] if not line.startswith(("↑", "PRINTED BY "))]
        tales[n] = (even_space(" ".join(lines[at + 1:at + 3])), even_space(" ".join(told[:-1] if told[-1] == "The End" else told)))
    return [tales[n] for n in sorted(tales)]


def chamber(text):
    """The chapters of Joly's Dream of the Red Chamber, whose two volumes follow one another."""
    tales, at = [], 0
    for n in range(1, 57):
        head = re.compile(rf"^CHAPTER ([IVXL]+)\.?$", re.M).search(text, at)
        assert number(head[1]) == n, head[0]
        end = re.compile(r"^(?:CHAPTER [IVXL]+\.?|END OF BOOK II?\.?)$", re.M).search(text, head.end())
        title, tale = re.split(r"\n\s*\n", text[head.end():end.start()].strip("\n"), maxsplit=1)
        # (A paragraph ends a line, and so does a line of verse, which is set in.)
        tale = "\n".join(re.sub(r"\n(?! )", " ", part) for part in re.split(r"\n\s*\n", tale))
        tales.append((even_space(title), by_lines(re.sub(r"-{2,}", "—", tale.replace("_", "")))))
        at = end.start()
    return tales


TALES = {"sankuo2": sankuo2, "jade": jade, "gateless": gateless, "zhuangzi": zhuangzi, "diamond": diamond, "liezi": liezi, "trimetric": trimetric, "analects": analects, "laozi": laozi, "sunzi": sunzi, "mencius": mencius, "mean": mean, "learning": learning, "filial": filial, "chamber": chamber}
