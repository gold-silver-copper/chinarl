"""Exact-only admission against the pinned, shipped Simplified CC-CEDICT."""
import csv
import hashlib
import json
from pathlib import Path
import re
import subprocess
import unicodedata

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
CEDICT = dict(title='CC-CEDICT contributors (ChinaRL snapshot)', version='2026-12-28T09:15:13Z',
              file='cedict.js', sha256='e27132c6b760747203acaf675738d6def6628438504d9f781e5763ac7d0bc597',
              url='https://cc-cedict.org/', license='CC BY-SA 4.0 https://creativecommons.org/licenses/by-sa/4.0/',
              notes='Simplified by tools/build.py. Classifier metadata and original Traditional forms stripped. Not independent of MDBG.')


def catalogue(*args):
    return json.loads(subprocess.check_output(['node', str(HERE / 'catalogue.mjs'), *args]))


def entries():
    data = (ROOT / 'cedict.js').read_bytes()
    if hashlib.sha256(data).hexdigest() != CEDICT['sha256']:
        raise ValueError('Changed CEDICT edition: review evidence and update its pin')
    text = data.decode().split('dictionaryCame(`', 1)[1].rsplit('`)', 1)[0]
    for line, row in enumerate(text.splitlines(), 3):
        word, pinyin, glosses = row.split('\t')
        for i, gloss in enumerate(glosses.split('/'), 1):
            yield word, '', pinyin, '', gloss, f'cedict.js:{line} sense {i}'


def toned(syllable):
    match = re.fullmatch('([A-Za-züÜ:]+)([1-5])', syllable)
    if not match:
        return syllable
    letters, tone = match.groups()
    letters = letters.replace('u:', 'ü').replace('U:', 'Ü')
    if tone == '5':
        return letters
    vowels = re.search('a|e|ou', letters.lower())
    i = vowels.start() if vowels else max(letters.lower().rfind(c) for c in 'iouü')
    if i < 0:
        return syllable
    mark = '\u0304\u0301\u030c\u0300'[int(tone) - 1]
    return unicodedata.normalize('NFC', letters[:i+1] + mark + letters[i+1:])


def reading(raw):
    syllables = raw.split()
    return ''.join(("'" if i and s[0].lower() in 'aeo' else '') + toned(s) for i, s in enumerate(syllables))


def table(name):
    with (HERE / name).open(encoding='utf8') as stream:
        yield from csv.DictReader(stream, delimiter='\t', quoting=csv.QUOTE_NONE)


def physical_sense(gloss):
    # These are redirects or grammatical uses, even when the spelling and
    # reading match. Remaining senses still require contextual review.
    return not re.match(r'^(?:\([^)]*\)\s*)*(?:used in |variant of |see |abbr\. for |classifier[ :]|surname |to )', gloss, re.I)


def admit(labels, legacy, approvals, decisions, dictionary):
    current = {r['id']: r for r in labels}
    old = {r['id']: r for r in legacy}
    if len(current) != len(labels) or old.keys() - current.keys():
        raise ValueError('Missing or duplicate catalogue ID')
    approved, blocked = {}, {}
    for entry in decisions:
        key = entry['id']
        if key in blocked or key not in old or old[key] != current[key] or entry['status'] not in ('uncertain', 'rejected') or not entry['reason'].strip():
            raise ValueError(f'Invalid decision: {key}')
        blocked[key] = entry
    for entry in approvals:
        key = entry['id']
        row = current[key]
        evidence = (entry['word'], entry['pinyin'], entry['sense'])
        if (key in approved or key in blocked or row['kind'] not in ('thing', 'gear')
                or evidence != (row['word'], row['pinyin'], row['gloss'])
                or not all(evidence) or not physical_sense(entry['sense']) or evidence not in dictionary):
            raise ValueError(f'Invalid exact sense approval: {entry}')
        approved[key] = dictionary[evidence]
    for key, row in current.items():
        if row['kind'] in ('thing', 'gear') and key not in approved and key not in blocked:
            raise ValueError(f'Missing item review: {key}')
    return approved, blocked


def alternatives(labels, blocked, proposals, dictionary):
    # A longer name can keep the map glyph without validating the old gloss.
    eligible = {r['id']: r['glyph'] for r in labels if r['kind'] == 'thing' and r['id'] in blocked}
    found = {}
    for entry in proposals:
        key, word = entry['id'], entry['word']
        ref = dictionary.get((word, entry['pinyin'], entry['sense']))
        if (key in found or not eligible.get(key) or eligible[key] not in word or len(word) < 2
                or not ref or not physical_sense(entry['sense'])):
            raise ValueError(f'Invalid compound alternative: {entry}')
        found[key] = dict(entry, ref=ref)
    return list(found.values())


def audit():
    labels = catalogue()
    shortlist = list(table('research.tsv'))
    proposals = list(table('alternatives.tsv'))
    words = {r['word'] for r in labels + shortlist + proposals}
    dictionary = {(w, reading(p), g): ref for w, _, p, _, g, ref in entries() if w in words and p.islower()}
    approved, blocked = admit(labels, catalogue('--legacy'), table('approved.tsv'), table('decisions.tsv'), dictionary)
    seen = set()
    for r in shortlist:
        word = r['word']
        if (word in seen or r['status'] not in ('verified', 'uncertain', 'rejected')
                or not r['reason'].strip() or not r['family'].strip()):
            raise ValueError(f'Invalid research decision: {r}')
        seen.add(word)
        ref = dictionary.get((word, r['pinyin'], r['sense']))
        if not ref or (r['status'] == 'verified' and not physical_sense(r['sense'])):
            raise ValueError(f'No admissible exact dictionary sense for {word} {r["pinyin"]}: {r["sense"]}')
        r['ref'] = ref
    return labels, approved, blocked, shortlist, alternatives(labels, blocked, proposals, dictionary)


if __name__ == '__main__':
    labels, approved, blocked, shortlist, proposals = audit()
    print(f'{len(labels)} labels, {len(approved)} reviewed exact approvals, {len(blocked)} review flags, {len(proposals)} alternatives')
