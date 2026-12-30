#!/usr/bin/env python3
"""Check words.tsv, processes.tsv and held.tsv against README.md and the texts in this repository."""
import csv
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent.parent
sys.path.insert(0, str(ROOT / 'tools/lexicon'))
import evidence  # noqa: E402

WORDS = ['word', 'pinyin', 'gloss', 'domain', 'axes', 'period', 'source', 'ref', 'note']
STEPS = ['input', 'process', 'output', 'needs', 'source', 'ref', 'note']
HELD = ['word', 'domain', 'kind', 'reason']
DOMAINS = {'cloth', 'metal', 'food', 'ceramics', 'wood', 'paper', 'medicine', 'stone', 'hides', 'dyes'}
KINDS = {'no dictionary sense', 'wrong sense', 'late', 'late or doubtful', 'American', 'foreign'}
ELSEWHERE = {
    'kaikki': r'en-.+ \(line \d+, sense \d+\)',
    'zhwiki': r'zh-.+ \(line \d+, sense \d+\)',
    'moe': r'/\d+/heteronyms/\d+/definitions/\d+',
}
TEXTS = r'(library\.js:.+?|Classical-Modern@4e746ea:.+?|wikisource:.+?@\d+)「'
HAN = '[\u3400-\u9fff\U00020000-\U0003ffff]'
errors = []


def fail(where, what):
    errors.append(f'{where}: {what}')


def table(name, columns):
    lines = (HERE / name).read_text(encoding='utf-8').splitlines()
    rows = list(csv.reader(lines, delimiter='\t', quoting=csv.QUOTE_NONE))
    if rows[0] != columns:
        fail(name, f'columns are {rows[0]}')
    for number, row in enumerate(rows[1:], 2):
        if len(row) != len(columns):
            fail(f'{name}:{number}', f'{len(row)} columns')
            continue
        if any(cell != cell.strip() for cell in row):
            fail(f'{name}:{number}', 'space at the end of a cell')
        yield f'{name}:{number} {row[0]}', dict(zip(columns, row))


def library():
    text = (ROOT / 'library.js').read_text(encoding='utf-8')
    text = text[text.index('`') + 1:text.rindex('`')]
    pieces = {}
    for piece in re.split(r'^@', text, flags=re.M)[1:]:
        key, _, body = piece.partition('\n')
        pieces[key] = re.sub(r'\s+', '', body)
    return pieces


def quoted(where, text, books, wanted=None):
    """Check a pointer and its quotation. The quotation may hold brackets of its own."""
    found = re.match(TEXTS, text)
    if not found:
        return fail(where, 'no known text in ' + text[:60])
    pointer, rest = found[1], text[found.end():]
    ends = [i for i, c in enumerate(rest) if c == '」']
    if not ends:
        return fail(where, 'the quotation does not end')
    quotes = [rest[:i] for i in ends]
    if wanted and not any(wanted in q for q in quotes):
        fail(where, f'the quotation lacks {wanted}')
    if pointer.startswith('library.js:'):
        body = books.get(pointer.partition(':')[2])
        if body is None:
            fail(where, f'library.js has no {pointer}')
        elif not any(q in body and (not wanted or wanted in q) for q in quotes):
            fail(where, 'the quotation is not in ' + pointer)


def documented(readme):
    axes = {(d, k): set(v.split()) for d, k, v in re.findall(r'^- (\w+) `(\w+)`: (.+)$', readme, re.M)}
    materials = set(re.findall(r'^- `(material:[\w-]+)`$', readme, re.M))
    return axes, materials


def main():
    readme = (HERE / 'README.md').read_text(encoding='utf-8')
    axes, materials = documented(readme)
    books = library()
    shipped = {(ref, word): (evidence.reading(pinyin), gloss) for word, _, pinyin, _, gloss, ref in evidence.entries()}
    seen, words, used = set(), set(), {}

    for where, row in table('words.tsv', WORDS):
        key = row['word'], row['pinyin'], row['gloss']
        if key in seen:
            fail(where, 'repeated')
        seen.add(key)
        if row['word'] in words and not re.search(r'(^|」 |\) )Second sense\.', row['note']):
            fail(where, 'the word stands already: say Second sense or drop it')
        words.add(row['word'])
        if not all(row[c] for c in WORDS[:8]):
            fail(where, 'empty cell')
        if row['domain'] not in DOMAINS:
            fail(where, 'domain ' + row['domain'])
        keys = []
        for axis in row['axes'].split(';'):
            name, _, value = axis.partition('=')
            keys.append(name)
            if value not in axes.get((row['domain'], name), ()):
                fail(where, f'undocumented axis {axis}')
            used.setdefault((row['domain'], name), set()).add(value)
        if len(keys) != len(set(keys)) or 'form' not in keys:
            fail(where, 'axes need one form and no key twice')

        source, ref, note = row['source'], row['ref'], row['note']
        if source == 'cedict':
            sense = shipped.get((ref, row['word']))
            if sense is None:
                fail(where, f'cedict.js has no {ref} for this word')
            elif sense != (row['pinyin'], row['gloss']):
                fail(where, f'cedict.js says {sense}')
        elif not re.fullmatch(ELSEWHERE.get(source, '(?!)'), ref):
            fail(where, f'bad source or ref: {source} {ref}')
        if source in ('moe', 'zhwiki') and re.search(HAN, row['gloss']):
            fail(where, 'the gloss must be our own English')

        if row['period'] == 'attested':
            if not note.startswith('cite: '):
                fail(where, 'attested without a citation')
            else:
                other = re.search(r'」 \(written (.+?)\)', note)
                quoted(where, note[6:], books, other[1] if other else row['word'])
        elif row['period'] == 'plausible':
            if len(note) < 12 or note.startswith('cite: '):
                fail(where, 'plausible without a reason')
        else:
            fail(where, 'period ' + row['period'])
        # Quoted texts are Chinese, so this mark can only be the curator's.
        place = re.split(r'(?:^| )where:', note)
        if len(place) > 2 or (len(place) == 2 and len(place[1].strip()) < 4):
            fail(where, 'where: must come once, last, and say something')

    for key in axes.keys() | used.keys():
        if axes.get(key, set()) != used.get(key, set()):
            fail('README.md', f'{key} documents values that no word uses, or lacks some')

    met, steps = set(), set()
    for where, row in table('processes.tsv', STEPS):
        for column in ('input', 'output', 'needs'):
            for end in filter(None, row[column].split(';')):
                if end.startswith('material:'):
                    met.add(end)
                if end not in words and end not in materials:
                    fail(where, f'unknown {column} {end}')
        if not (row['input'] and row['process'] and row['output']):
            fail(where, 'empty cell')
        step = row['input'], row['process'], row['output']
        if step in steps:
            fail(where, 'repeated')
        steps.add(step)
        if row['source'] == 'general knowledge':
            if row['ref']:
                fail(where, 'general knowledge has no ref')
        elif not row['ref'].startswith(row['source']):
            fail(where, 'source and ref differ')
        else:
            quoted(where, row['ref'], books)
    if met != materials:
        fail('README.md', f'materials unused or undocumented: {met ^ materials}')

    held = 0
    for where, row in table('held.tsv', HELD):
        held += 1
        if row['word'] in words:
            fail(where, 'held and kept')
        if row['domain'] not in DOMAINS or row['kind'] not in KINDS or not row['reason']:
            fail(where, 'bad domain, kind or reason')

    for path in sorted(HERE.iterdir()):
        if path.suffix in ('.md', '.tsv') and '\u2014' in path.read_text(encoding='utf-8'):
            fail(path.name, 'em dash')

    print(f'{len(words)} words, {len(steps)} processes, {held} held')
    for error in errors:
        print(error)
    sys.exit(bool(errors))


if __name__ == '__main__':
    main()
