#!/usr/bin/env -S uv run --script
# /// script
# dependencies = ["fonttools==4.61.0", "brotli"]
# ///
"""Makes cedict.js and the typefaces from what others publish. In a folder of:

  cedict       https://www.mdbg.net/chinese/dictionary?page=cc-cedict (unpacked)
  unifont.otf  https://unifoundry.com/pub/unifont/
  fusion8.ttf  https://github.com/TakWolf/fusion-pixel-font (8px, monospaced, zh_hans)

  tools/build.py THAT_FOLDER
"""
import re
import sys
from pathlib import Path

from fontTools import subset

there, here = Path(sys.argv[1]), Path(__file__).parent.parent
source = "".join(p.read_text() for p in here.glob("*.js") if p.name != "cedict.js")

# Simplified characters only: `隻|只` in a meaning is 只, and what only says that
# a word is written like itself is left out. A reading's meanings are together.
VARIANT = re.compile(r"(?:\w+ )?variant of ([^\s\[]+)(?:\[[^]]*\])?")
words, version = {}, ""
for line in (there / "cedict").read_text().splitlines():
    if line.startswith("#! date="):
        version = line.removeprefix("#! date=")
    entry = re.fullmatch(r"(\S+) (\S+) \[+([^]]*)\]+ /(.*)/", line)
    if entry:
        old, new, pinyin, meanings = entry.groups()
        for meaning in meanings.split("/"):
            if meaning.startswith("CL:"):
                continue
            meaning = re.sub(r"[^\s|()\[\],;:]+\|", "", meaning)
            meaning = re.sub(r"\s*\(CL:[^)]*\)", "", meaning)
            same = VARIANT.fullmatch(meaning)
            if same and same[1] in (old, new):
                continue
            words.setdefault((new, pinyin), {})[meaning] = None
lines = ["\t".join([word, pinyin, "/".join(meanings)]) for (word, pinyin), meanings in words.items()]
assert len(lines) > 100_000 and not re.search(r"[`\\]|\$\{", "".join(lines))
(here / "cedict.js").write_text(
    f"// CC-CEDICT of {version}, by its contributors (cc-cedict.org), in simplified characters,\n"
    "// cut down to what the game reads: CC BY-SA 4.0, creativecommons.org/licenses/by-sa/4.0.\n"
    "dictionaryCame(`" + "\n".join(lines) + "`);\n"
)


def cut(name, out, chars, flavor=None):
    options = subset.Options(
        flavor=flavor, hinting=False, desubroutinize=True, prune_unicode_ranges=False,
        layout_features=[], name_IDs=[0, 13, 14],
    )
    font = subset.load_font(str(there / name), options)
    cutter = subset.Subsetter(options)
    cutter.populate(text=chars)
    cutter.subset(font)
    subset.save_font(font, str(here / "fonts" / out), options)


ascii_ = "".join(map(chr, range(32, 127)))
cut("unifont.otf", "unifont.woff2", source + ascii_ + "".join(lines) + "āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüĀÁǍÀĒÉĚÈŌÓǑÒ…", "woff2")
cut("fusion8.ttf", "fusion8.ttf", "花叶烟萤雨雪雾")
