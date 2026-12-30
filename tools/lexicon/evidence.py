"""Exact-only admission against the pinned, shipped Simplified CC-CEDICT."""
from collections import Counter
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
    if '(bound form)' in gloss.lower():
        return False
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


# Only selected Wiktionary senses. Private imports also compare each field
# with the source archive, whose version and digest are in modern.py.
EXCERPTS = {
    'kaikki': 'b2752415954e61539fe85a235d7ef39d2fac0b9bd130d20e372c0abc71d37864',
    'zhwiki': '4399ac3b5869abec5a4a9d7c90758f45d84bec98a775e66ba30fb6f6c7da787b',
}


def excerpts(source):
    name = source + '.tsv'
    if hashlib.sha256((HERE / name).read_bytes()).hexdigest() != EXCERPTS[source]:
        raise ValueError(f'{name} changed: check the source archive and review the pin')
    for row in table(name):
        yield tuple(row[k] for k in ('word', 'traditional', 'pinyin', 'pos', 'sense', 'ref'))


# The MOE text stays in the private import. Pin only the selected entry,
# reading and JSON pointer. The two homographs of 玉簪 must not be conflated.
MOE = {
    ('玉簪', 'yùzān'): '/94270/heteronyms/0/definitions/0',
    ('荔枝', 'lìzhī'): '/121412/heteronyms/0/definitions/0',
    ('甓', 'pì'): '/95676/heteronyms/0/definitions/0',
    ('嵎', 'yú'): '/45670/heteronyms/0/definitions/0',
    ('令字旗', 'lìngzìqí'): '/8656/heteronyms/0/definitions/0',
    ('冕旒', 'miǎnliú'): '/16521/heteronyms/0/definitions/0',
    ('平面子', 'píngmiànzi'): '/47865/heteronyms/0/definitions/0',
    ('棕櫚', 'zōnglǘ'): '/75735/heteronyms/0/definitions/0',
    ('槲', 'hú'): '/76527/heteronyms/0/definitions/0',
    ('瑟', 'sè'): '/95204/heteronyms/0/definitions/0',
    ('甗', 'yǎn'): '/95702/heteronyms/0/definitions/0',
    ('石碣', 'shíjié'): '/102602/heteronyms/0/definitions/0',
    ('綈', 'tí'): '/110997/heteronyms/0/definitions/0',
    ('纛', 'dào'): '/112883/heteronyms/0/definitions/2',
    ('耜', 'sì'): '/115050/heteronyms/0/definitions/0',
    ('苴', 'jū'): '/120777/heteronyms/0/definitions/0',
    ('蒯', 'kuǎi'): '/122818/heteronyms/0/definitions/0',
    ('鉞', 'yuè'): '/144122/heteronyms/0/definitions/0',
    ('鐸', 'duó'): '/145591/heteronyms/0/definitions/0',
    ('骨朵', 'gǔduǒ'): '/156221/heteronyms/0/definitions/0',
    ('黑玉', 'hēiyù'): '/159690/heteronyms/0/definitions/0',
}


def review(labels, legacy, approved, blocked, findings, references):
    old = {r['id']: r for r in legacy}
    pending = {r['id']: r for r in labels if r['id'] not in approved and r['id'] in old}
    for f in findings:
        key, outcome, target, py, source, ref = (f[k] for k in ('id', 'outcome', 'word', 'pinyin', 'source', 'ref'))
        row = pending.pop(key, None)
        if not row or row != old[key] or not f['note'].strip():
            raise ValueError(f'Stale, duplicate or missing review: {key}')
        item = row['kind'] in ('thing', 'gear')
        allowed = ('supported', 'replacement', 'broader') if item else ('supported', 'context', 'revise', 'uncertain')
        if outcome not in allowed:
            raise ValueError(f'Invalid outcome: {key}')
        if not source and not item and outcome != 'supported' and not any((ref, target, py)):
            continue
        proof = references.get((source, ref, target, py))
        if not proof or not py:
            raise ValueError(f'Missing citation or reading: {key} {target} {ref}')
        pos, gloss = proof
        if item and (' / ' in py or not py.islower() or (source == 'kaikki' and pos.split()[0] not in ('noun', 'character'))
                     or not physical_sense(gloss)):
            raise ValueError(f'Not an independent physical sense: {key} {target}')
        if outcome == 'supported':
            if target != row['word'] or (row['pinyin'] and row['pinyin'] not in py.split(' / ')):
                raise ValueError(f'Different spelling or reading: {key}')
            if item and blocked[key]['status'] == 'rejected':
                raise ValueError(f'Rejected label needs a correction: {key}')
        if outcome == 'replacement' and target == row['word']:
            raise ValueError(f'Unchanged replacement: {key}')
    if pending:
        raise ValueError(f'Missing review: {next(iter(pending))}')


def check_followup(findings, followup, references):
    actions = {'revise': {'correct', 'component'}, 'uncertain': {'choice'},
               'broader': {'keep', 'partial', 'recover'}}
    pending = {f['id']: actions[f['outcome']] for f in findings if f['outcome'] in actions}
    # Dusk and dawn currently share one label. They need separate proposals.
    if 'sky:酉时' in pending:
        pending['dawn'] = {'dawn'}
    for row in followup:
        key, action = row['id'], row['action']
        slot = 'dawn' if key == 'sky:酉时' and action == 'dawn' else key
        if action not in pending.pop(slot, ()) or not row['note'].strip():
            raise ValueError(f'Invalid follow-up: {key} {action}')
        citation = tuple(row[k] for k in ('source', 'ref', 'word', 'pinyin'))
        if action == 'keep':
            if any(citation):
                raise ValueError(f'Retained fallback already cites its evidence: {key}')
        elif citation not in references or not all(citation):
            raise ValueError(f'Unattested follow-up: {key}')
        elif action == 'recover' and not physical_sense(references[citation][1]):
            raise ValueError(f'Not a physical sense: {key}')
    if pending:
        raise ValueError(f'Missing follow-up: {next(iter(pending))}')


def check_batches(rows, prior):
    counts = Counter()
    for row in rows:
        if row['word'] in prior or row['source'] not in ('cedict', 'kaikki') or not row['batch'].strip():
            raise ValueError(f'Invalid or previously reviewed candidate: {row}')
        counts[row['batch']] += 1
    if not counts or any(n != 100 for n in counts.values()):
        raise ValueError(f'Expected batches of 100: {counts}')


def sound(pinyin):
    return re.sub(r"[\s'’]", '', pinyin.lower())


def attest(rows, shipped):
    """The words of what the world makes, each with a cited sense. Those cited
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


def newer(rows, shortlist):
    """What the later, stricter evidence says of words that were reviewed here
    first. It is told beside the first verdict, which stands as it was given."""
    words, seen = {r['word'] for r in shortlist}, set()
    for r in rows:
        if r['word'] in seen or r['word'] not in words or not all(r[k].strip() for k in ('verdict', 'reason')):
            raise ValueError(f'Invalid later verdict: {r}')
        seen.add(r['word'])
        yield r


def game(labels, legacy, attested, retired, approvals, decisions, dictionary):
    """The catalogue as it is now: every item is made by a rule and cited, or is
    an old one, unchanged, that the review approved or flagged."""
    made, left = renew(labels, legacy, attested, retired)
    rows = [r for r in labels if r['id'] not in made]
    here = {r['id'] for r in rows}
    admit(rows, left, [r for r in approvals if r['id'] in here], [r for r in decisions if r['id'] in here], dictionary)
    return made


# The review is of the catalogue as it was then, which catalogue.mjs keeps, and
# is checked against that. What the game has now is checked by itself.
def audit():
    now, labels = catalogue(), catalogue('--legacy')
    shortlist = [dict(row, batch='Original') for row in table('research.tsv')]
    proposals = list(table('alternatives.tsv'))
    findings = list(table('findings.tsv'))
    followup = list(table('followup.tsv'))
    approvals, decisions = list(table('approved.tsv')), list(table('decisions.tsv'))
    words = {r['word'] for r in labels + shortlist + proposals + findings + followup}
    batches = list(table('batches.tsv'))
    check_batches(batches, words)
    shortlist.extend(batches)
    words.update(r['word'] for r in batches + now)
    dictionary, references, shipped = {}, {}, {}
    for w, _, p, _, g, ref in entries():
        shipped[ref] = (w, p, g)
        if w in words:
            py = reading(p)
            references['cedict', ref, w, py] = ('', g)
            if p.islower():
                dictionary[w, py, g] = ref
    nouns = {}
    for source in EXCERPTS:
        for w, _, py, pos, g, ref in excerpts(source):
            references[source, ref, w, py] = (pos, g)
            if source == 'kaikki' and pos == 'noun' and py.islower() and ' / ' not in py:
                nouns[w, py, g] = ref
    for (w, py), ref in MOE.items():
        references['moe', ref, w, py] = ('', '')
    made = game(now, labels, attest(table('attested.tsv'), shipped), [r['id'] for r in table('retired.tsv')], approvals, decisions, dictionary)
    approved, blocked = admit(labels, labels, approvals, decisions, dictionary)
    review(labels, labels, approved, blocked, findings, references)
    check_followup(findings, followup, references)
    seen = set()
    for r in shortlist:
        word = r['word']
        if (word in seen or r['status'] not in ('verified', 'uncertain', 'rejected')
                or not r['reason'].strip() or not r['family'].strip()):
            raise ValueError(f'Invalid research decision: {r}')
        seen.add(word)
        key = (word, r['pinyin'], r['sense'])
        source = r.get('source', 'cedict' if key in dictionary else 'kaikki')
        ref = (dictionary if source == 'cedict' else nouns).get(key)
        if not ref or (r['status'] == 'verified' and not physical_sense(r['sense'])):
            raise ValueError(f'No admissible exact dictionary sense for {word} {r["pinyin"]}: {r["sense"]}')
        if r['reason'].startswith('Matched noun') and not (key in dictionary and key in nouns):
            raise ValueError(f'Missing second source: {word}')
        r['source'] = source
        r['ref'] = ref
    later = {r['word']: r for r in newer(table('later.tsv'), shortlist)}
    for r in shortlist:
        if r['word'] in later:
            r['reason'] += ' Later evidence, {verdict}: {reason}'.format(**later[r['word']])
    return labels, approved, blocked, shortlist, alternatives(labels, blocked, proposals, dictionary), findings, followup, now, made


if __name__ == '__main__':
    labels, approved, blocked, shortlist, proposals, findings, followup, now, made = audit()
    print(f'Reviewed catalogue: {len(labels)} labels, {len(approved)} exact approvals, {len(findings)} reviews, {len(proposals)} alternatives')
    print(f'Game: {len(now)} labels, {len(made)} attested')
