#!/usr/bin/env python3
"""Proves that the English of what is said is a human translator's, word for word.

  tools/human.py                 checks said-*.js against tools/english/
  tools/human.py --books         the translators' books that there are
  tools/human.py --show KEY      one of them
  tools/human.py --find KEY some words   where they are in it
  tools/human.py --make FOLDER   makes tools/english/ of what was fetched into FOLDER

tools/english/KEY.txt.gz is a book as its transcribers or scanners left it, below
a line that names it. Of a book that is only known by scans, KEY.2.txt.gz and so on
are other scans, and what is quoted must be the same in two of them: nobody mends
what a scanner misread. Spaces, line ends, and the shapes of quotation marks and
dashes are not told apart, nor are the marks of
notes, nor a hyphen inside a word; nothing else is let go.
"""
import gzip
import html
import json
import re
import sys
from pathlib import Path

here = Path(__file__).parent.parent
shelf = Path(__file__).parent / "english"
WIKI, GUTENBERG, SCAN = "wikisource", "gutenberg", "ia"
BOOKS = {
    "analects": ("James Legge, Confucian Analects, 1893", WIKI, r"The Chinese Classics/Volume 1/Confucian Analects/[IVX]+$"),
    "learning": ("James Legge, The Great Learning, 1893", WIKI, r"The Chinese Classics/Volume 1/The Great Learning$"),
    "mean": ("James Legge, The Doctrine of the Mean, 1893", WIKI, r"The Chinese Classics/Volume 1/The Doctrine of the Mean$"),
    "mencius": ("James Legge, The Works of Mencius, 1895", WIKI, r"The Chinese Classics/Volume 2/The Works of Mencius/chapter\d+$"),
    "filial": ("James Legge, The Hsiao King, 1879", WIKI, r"The Classic of Filial Piety \(Legge\)$"),
    "documents": ("James Legge, The Shu King, 1879", WIKI, r"Sacred Books of the East/Volume 3/The Shu/"),
    "rites": ("James Legge, The Li Ki, 1885", WIKI, r"Sacred Books of the East/Volume 27/The Lî Kî/"),
    "changes": ("James Legge, The Yi King, 1882", WIKI, r"Sacred Books of the East/Volume 16/Hexagram"),
    "songs": ("James Legge, The Shih King", GUTENBERG, "9394"),
    "laozi": ("James Legge, The Tao Teh King, 1891", GUTENBERG, "216"),
    "zhuangzi": ("Herbert Giles, Chuang Tzu, 1889", GUTENBERG, "59709"),
    "liezi": ("Lionel Giles, The Book of Lieh Tzu, 1912", WIKI, r"Taoist teachings from the book of Lieh Tzŭ/"),
    "sunzi": ("Lionel Giles, Sun Tzu on the Art of War, 1910", GUTENBERG, "17405"),
    "calthrop": ("E. F. Calthrop, The Book of War, 1908", GUTENBERG, "44024"),
    "diamond": ("William Gemmell, The Diamond Sutra, 1912", GUTENBERG, "64623"),
    "gateless": ("Nyogen Senzaki and Paul Reps, The Gateless Gate, 1934", WIKI, r"The Gateless Gate/"),
    "jade": ("Witter Bynner and Kiang Kang-hu, The Jade Mountain, 1929", WIKI, r"The Jade Mountain/"),
    "waley": ("Arthur Waley, A Hundred and Seventy Chinese Poems, 1918", WIKI, r"A Hundred and Seventy Chinese Poems/"),
    "waley2": ("Arthur Waley, More Translations from the Chinese, 1919", WIKI, r"More Translations from the Chinese/"),
    "gems": ("Herbert Giles, Gems of Chinese Literature, 1922", WIKI, r"Gems of Chinese Literature/"),
    "trimetric": ("Herbert Giles, San Tzu Ching, 1910", WIKI, r"San Tzu Ching/"),
    "strange": ("Herbert Giles, Strange Stories from a Chinese Studio, 1880", GUTENBERG, "43629"),
    "sankuo": ("C. H. Brewitt-Taylor, San Kuo, or Romance of the Three Kingdoms, 1925", GUTENBERG, "77416"),
    "sankuo2": ("C. H. Brewitt-Taylor, San Kuo, or Romance of the Three Kingdoms, volume 2, 1925", WIKI, r"San Kuo/Volume 2/Chapter \d+$"),
    "chamber": ("H. Bencraft Joly, Hung Lou Meng, or, the Dream of the Red Chamber, 1892-93", GUTENBERG, "9603 9604"),
    "scarborough": ("William Scarborough, A Collection of Chinese Proverbs, 1875", SCAN, "collectionofchin00scar cu31924023892981 acollectionchin00scargoog"),
    "smith": ("Arthur H. Smith, Proverbs and Common Sayings from the Chinese, 1914", SCAN, "proverbscommonsa00smitrich cu31924023980836 proverbscommonsa0000smit"),
    "dhammapada": ("Samuel Beal, Texts from the Buddhist Canon, 1878", SCAN, "textsfrombuddhis00beal textsfrombuddhis00bealuoft cu31924023164423"),
    "xunzi": ("Homer H. Dubs, The Works of Hsuntze, 1928", SCAN, "in.ernet.dli.2015.103953 in.gov.ignca.14722"),
    "fortytwo": ("Soyen Shaku and D. T. Suzuki, Sermons of a Buddhist Abbot, 1906", SCAN, "sermonsofbuddhis00shakrich cu31924023155223 sermonsbuddhist00shak"),
    "catena": ("Samuel Beal, A Catena of Buddhist Scriptures, 1871", SCAN, "buddhistscriptur00bealuoft catenaofbuddhist00beal"),
    "dudgeon": ("John Dudgeon, Kung-fu, or Tauist Medical Gymnastics, 1895", SCAN, "beveragesofchine00dudgrich beveragesofchine00dudguoft"),
    "stuart": ("G. A. Stuart, Chinese Materia Medica, 1911", SCAN, "chinesemateriame00stuauoft b31350033"),
}


def plain(page):
    """What a page of Wikisource says, without its furniture."""
    page = re.sub(r"<(style|script)[^>]*>.*?</\1>|<sup[^>]*class=\"reference.*?</sup>|<span[^>]*class=\"[^\"]*(?:pagenum|reference)[^\"]*\".*?</span>", "", page, flags=re.S)
    page = re.sub(r"<(br|/p|/div|/dd|/li|/h\d|/tr)[^>]*>", "\n", page)
    return re.sub(r"\n\s*\n+", "\n", re.sub(r"[ \t\xa0]+", " ", html.unescape(re.sub(r"<[^>]+>", "", page)))).strip()


def even(text):
    """Text as it is compared."""
    # (A transcriber's marks for a note and for italics are not the translator's.)
    text = re.sub(r"[\u200b\u00ad_]|\[\d+\]", "", text)
    text = re.sub(r"[“”„]|''", '"', re.sub(r"[‘’`´]", "'", text))
    text = re.sub(r"\s*(?:[—–―]|--+)\s*", " - ", text)
    # (Nor is a hyphen in a word: a scan does not tell it from one that a line's end asked for.)
    text = re.sub(r"(?<=\w)-(?=\w)", "", text)
    text = re.sub(r"\s+", " ", text.translate(str.maketrans("；：，！？", ";:,!?")))
    return re.sub(r" (?=[;:,.!?])", "", text).strip()


def scans(key):
    return [gzip.decompress(p.read_bytes()).decode() for p in sorted(shelf.glob(f"{key}.txt.gz")) + sorted(shelf.glob(f"{key}.[0-9].txt.gz"))]


def make(there):
    shelf.mkdir(exist_ok=True)
    pages = [json.loads(p.read_text()) for p in sorted((there / WIKI).glob("*.json"))]
    write = lambda name, head, text: (shelf / f"{name}.txt.gz").write_bytes(gzip.compress(f"{head}\n{text}\n".encode(), 9, mtime=0))
    for key, (title, kind, what) in BOOKS.items():
        if kind == WIKI:
            mine = [p for p in pages if re.match(what, p["title"])]
            text = "\n".join(f"\n## {p['title']} (revision {p['rev']})\n{plain(p['html'])}" for p in mine)
            if key == "trimetric":
                # (He translates three characters at a time, beside a brace, and
                # then has notes on each: here is the translation, read through.)
                lines = re.findall(r"\n ?\}\n(.+?)(?=\s+[^\s\d]+\d\s)", text, re.S)
                text += "\n\n## The translation without the notes\n" + "\n".join(line.replace("\n", " ") for line in lines)
            write(key, f"{title} | en.wikisource.org", text)
        elif kind == GUTENBERG:
            # (A book in two volumes is two there.)
            write(key, f"{title} | gutenberg.org/ebooks/{what}", "\n".join((there / GUTENBERG / f"{one}.txt").read_text(encoding="utf-8-sig") for one in what.split()))
        else:
            for n, one in enumerate([w for w in what.split() if (there / SCAN / f"{w}.txt").exists()], 1):
                # (A word that a line's end cuts in two is one word.)
                text = re.sub(r"[ \t]+", " ", (there / SCAN / f"{one}.txt").read_text(errors="ignore"))
                write(key if n == 1 else f"{key}.{n}", f"{title} | archive.org/details/{one}", re.sub(r"(\w)- *\n\s*(\w)", r"\1\2", text))
        print(key, [len(t) for t in scans(key)])


def check():
    texts, wrong, count = {}, 0, {}
    for path in sorted(here.glob("said-*.js")):
        source = None
        for n, line in enumerate(path.read_text().splitlines(), 1):
            if line.startswith("="):
                source = line[1:].strip()
            if "|" not in line or line[0] in "+@=/":
                continue
            zh, en = line.split("|", 1)
            count[source] = count.get(source, 0) + 1
            if source not in BOOKS:
                why = f"no such book: {source}"
            else:
                if source not in texts:
                    texts[source] = [even(t) for t in scans(source)]
                found = sum(even(en) in t for t in texts[source])
                need = 2 if BOOKS[source][1] == SCAN else 1
                why = None if found >= need else f"in {found} of the {need} that it must be in"
            if why:
                wrong += 1
                print(f"{path.name}:{n} {zh[:12]}: {why}")
    listed = dict(re.findall(r"^  (\w+): '(.*)',$", (here / "quotes.js").read_text().partition("const TRANSLATIONS")[2].partition("};")[0], re.M))
    if {k: v.replace("\\'", "'") for k, v in listed.items()} != {k: v[0] for k, v in BOOKS.items()}:
        wrong += 1
        print("quotes.js: TRANSLATIONS are not the BOOKS here")
    print(count, "|", wrong, "wrong")
    return bool(wrong)


ask = sys.argv[1:]
if ask[:1] == ["--make"]:
    make(Path(ask[1]))
elif ask == ["--books"]:
    for key, (title, *_) in BOOKS.items():
        print(key, "|", title, "|", len(scans(key)), "scans" if BOOKS[key][1] == SCAN else "transcribed")
elif ask[:1] == ["--show"]:
    print(scans(ask[1])[0])
elif ask[:1] == ["--find"]:
    for n, text in enumerate(scans(ask[1]), 1):
        text = even(text)
        for m in list(re.finditer(re.escape(even(" ".join(ask[2:]))), text, re.I))[:8]:
            print(n, "|", text[max(0, m.start() - 160):m.end() + 260])
else:
    sys.exit(check())
