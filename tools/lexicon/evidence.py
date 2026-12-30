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
        if row['kind'] in ('thing', 'gear') and key not in approved and old.get(key) != row:
            raise ValueError(f'Unverified new or modified item: {key}')
    return approved, blocked


def sound(pinyin):
    return re.sub(r"[\s'’]", '', pinyin.lower())


def attest(rows, shipped):
    """The words of cloth, metal and food, each with a cited sense. Those cited
    from the shipped dictionary must be there, at that line, word for word."""
    attested = {}
    for r in rows:
        key = r['word'], sound(r['pinyin'])
        if key in attested or not all(r[k].strip() for k in ('word', 'pinyin', 'sense', 'source', 'ref')):
            raise ValueError(f'Invalid attestation: {r}')
        if r['source'] == 'cedict':
            word, pinyin, sense = shipped.get(r['ref'], ('', '', ''))
            if (word, sound(reading(pinyin)), sense) != (*key, r['sense']):
                raise ValueError(f'Not in the shipped dictionary: {r}')
        elif r['source'] not in ('kaikki', 'moe', 'zhwiki'):
            raise ValueError(f'Unknown source: {r}')
        attested[key] = f"{r['source']} {r['ref']}"
    return attested


def renew(labels, legacy, attested, retired):
    """The items that are made by rules now (matter.js), with their citations,
    and the legacy that is left. Whatever is gone must be said to be."""
    current, old = {r['id']: r for r in labels}, {r['id']: r for r in legacy}
    if len(retired) != len(set(retired)) or set(retired) != old.keys() - current.keys():
        raise ValueError(f'Retired and missing items differ: {set(retired) ^ (old.keys() - current.keys())}')
    made = {}
    for key, r in current.items():
        cited = attested.get((r['word'], sound(r['pinyin'])))
        if r['kind'] == 'thing' and old.get(key) != r and cited:
            made[key] = cited
    return made, [r for r in legacy if r['id'] not in made and r['id'] in current]


def audit():
    labels = catalogue()
    shortlist = list(table('research.tsv'))
    words = {r['word'] for r in labels + shortlist}
    shipped = {ref: (w, p, g) for w, _, p, _, g, ref in entries()}
    dictionary = {(w, reading(p), g): ref for ref, (w, p, g) in shipped.items() if w in words and p.islower()}
    made, legacy = renew(labels, catalogue('--legacy'), attest(table('attested.tsv'), shipped), [r['id'] for r in table('retired.tsv')])
    approved, blocked = admit([r for r in labels if r['id'] not in made], legacy, table('approved.tsv'), table('decisions.tsv'), dictionary)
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
    return labels, approved, blocked, shortlist, made


if __name__ == '__main__':
    labels, approved, blocked, shortlist, made = audit()
    print(f'{len(labels)} labels, {len(made)} attested, {len(approved)} reviewed exact approvals, {len(blocked)} review flags')
