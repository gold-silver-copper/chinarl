"""Import local archives into a private SQLite research database."""
import argparse
from collections import Counter, defaultdict
from contextlib import closing
import json
from pathlib import Path
import re
import sqlite3
import shutil
import subprocess
import tempfile
import unicodedata

import classical
import evidence
from families import categories
import modern
from sources import SOURCES, archives, mdbg, wordnet

DEFAULT = Path(subprocess.check_output(['git', 'rev-parse', '--absolute-git-dir'], cwd=evidence.ROOT, text=True).strip()) / 'lexicon'


def records(paths):
    yield 'cedict', evidence.entries()
    if not paths:
        for source in evidence.EXCERPTS:
            yield source, evidence.excerpts(source)
    else:
        yield 'mdbg', mdbg(paths['mdbg'])
        for module in (classical, modern):
            for key in module.SOURCES:
                yield key, module.entries(key, paths[key])
        yield 'cow', wordnet(paths)


def spell(text):
    return re.sub(r"[\s’']", '', unicodedata.normalize('NFC', text))


def plain(text):
    return ''.join(c for c in unicodedata.normalize('NFD', text.lower()) if not unicodedata.combining(c))


def classify(source, rows):
    for word, trad, pinyin, pos, gloss, ref, *ancestry in rows:
        if source in ('cedict', 'mdbg'):
            pinyin = evidence.reading(pinyin)
        families = []
        if source not in ('moe-idioms', 'unihan') and re.fullmatch('[㐀-䶿一-鿿]+', word):
            if source == 'cow':
                families = list(filter(bool, ancestry))
            else:
                families = categories(word, pos.split(' [')[0], gloss)
        yield word, trad, pinyin, pos, gloss, ref, source, ', '.join(families), plain(spell(pinyin))


def classifiers(rows, reading):
    return {c for source, p, gloss in rows if source == 'mdbg' and spell(p) == spell(reading)
            for group in re.findall(r'CL:([^)]*)', gloss) for c in re.findall(r'([㐀-鿿])\[', group)}


def assessment(db, label, approved, flags):
    key, word, reading, gloss = (label[k] for k in ('id', 'word', 'pinyin', 'gloss'))
    rows = list(db.execute('SELECT source,pinyin,gloss FROM sense WHERE word=?', (word,)))
    matches = [(s, g) for s, p, g in rows if s == 'cedict' and reading and spell(p) == spell(reading)]
    if key in approved:
        return ('verified', 'Reviewed item, exact shipped reading and complete sense.', approved[key])
    if not rows:
        reason = 'No exact indexed headword. Character matches do not establish a compound.'
    elif not reading:
        reason = 'No reading attached to this game label.'
    elif not matches:
        reason = 'No exact shipped headword and reading pair. Inspect the other editions.'
    elif any(g == gloss for _, g in matches):
        reason = 'Literal sense match only; context still matters.'
    else:
        reason = 'Reading matches; English differs. A paraphrase is not necessarily wrong.'
    clue = 'Exact spelling in: ' + (', '.join(sorted({s for s, _, _ in rows})) or 'none')
    if label['classifier']:
        cls = classifiers(rows, reading)
        clue += '; raw CL for this reading: ' + (', '.join(sorted(cls)) or 'not documented')
    flag = flags.get(key)
    if flag:
        return flag['status'], flag['reason'], f'{clue}. {reason}'
    return 'unreviewed', reason, clue


def report(db):
    out = ['Coverage by exact indexed spelling (not counts of concepts or independent votes).']
    heads = defaultdict(set)
    for source, word in db.execute('SELECT DISTINCT source,word FROM sense'):
        heads[source].add(word)
    out.append('Source: headwords / unique to this edition / also in shipped CEDICT')
    counts = Counter(w for words in heads.values() for w in words)
    for source, words in heads.items():
        unique = sum(counts[w] == 1 for w in words)
        out.append(f'{source}: {len(words):,} / {unique:,} / {len(words & heads["cedict"]):,}')
    out.append(f'Union: {len(counts):,} spellings. Chinese scripts and regional forms may overlap.')
    out.append('\nCatalogue: labels / exact shipped spelling / reading / literal English / approved')
    scope = db.execute('SELECT kind,word,pinyin,gloss,status FROM label').fetchall()
    def totals(rows):
        present = sound = meaning = verified = 0
        for _, word, pinyin, gloss, status in rows:
            present += word in heads['cedict']
            senses = [g for p, g in db.execute("SELECT pinyin,gloss FROM sense WHERE source='cedict' AND word=?", (word,)) if pinyin and spell(p) == spell(pinyin)]
            sound += bool(senses)
            meaning += gloss in senses
            verified += status == 'verified'
        return f'{len(rows)} / {present} / {sound} / {meaning} / {verified}'
    for kind in sorted({r[0] for r in scope}):
        out.append(f'{kind}: {totals([r for r in scope if r[0] == kind])}')
    out.append('All: ' + totals(scope))
    out.append(', '.join(f'{s}: {n}' for s, n in db.execute('SELECT status,count(*) FROM label GROUP BY status')))
    groups = Counter()
    for kind, initial, n in db.execute('SELECT kind,initial,count(*) FROM label GROUP BY kind,initial'):
        if kind in ('thing', 'gear'):
            groups['items'] += n
        elif initial == 'unreviewed':
            groups['non-items to audit'] += n
        else:
            groups['already flagged: ' + kind] += n
    out.append('\nOriginal scope: ' + ' + '.join(f'{n} {k}' for k, n in groups.items()) + f' = {len(scope)}')
    out.append('\nItem review (THING + GEAR):')
    out.append(', '.join(f'{s}: {n}' for s, n in db.execute(
        "SELECT status,count(*) FROM label WHERE kind IN ('thing','gear') GROUP BY status")))
    for prior, in db.execute("SELECT DISTINCT initial FROM label WHERE kind IN ('thing','gear') AND initial<>'verified' ORDER BY initial"):
        distribution = db.execute("SELECT status,count(*) FROM label WHERE kind IN ('thing','gear') AND initial=? GROUP BY status", (prior,))
        out.append(f'Previously {prior}: ' + ', '.join(f'{k}: {n}' for k, n in distribution))
    distribution = db.execute("SELECT status,count(*) FROM label WHERE initial='unreviewed' GROUP BY status")
    out.append('Previously unreviewed non-items: ' + ', '.join(f'{k}: {n}' for k, n in distribution))
    follow = db.execute("SELECT action,count(*) FROM followup WHERE action IN ('recover','partial','keep') GROUP BY action")
    out.append('Broader proposals: ' + ', '.join(f'{k}: {n}' for k, n in follow))
    count = db.execute('SELECT count(*) FROM alternative').fetchone()[0]
    out.append(f'{count} compound alternatives for held labels. These are not approvals.')
    if 'mdbg' in heads:
        evidence = Counter()
        for word, reading, classifier in db.execute("SELECT word,pinyin,classifier FROM label WHERE classifier<>''"):
            options = classifiers(db.execute('SELECT source,pinyin,gloss FROM sense WHERE word=?', (word,)), reading)
            evidence['listed' if classifier in options else 'other listed' if options else 'missing'] += 1
        out.append('Classifier annotations (not judgements): ' + ', '.join(f'{k}: {v}' for k, v in evidence.items()))
    out.append('\nResearch shortlist (not in-game approvals):')
    out.append(', '.join(f'{s}: {n}' for s, n in db.execute('SELECT status,count(*) FROM shortlist GROUP BY status')))
    out.append('Batch: verified / uncertain / rejected')
    for name, yes, held, no in db.execute("""SELECT batch, sum(status='verified'), sum(status='uncertain'), sum(status='rejected')
                                         FROM shortlist GROUP BY batch ORDER BY min(rowid)"""):
        out.append(f'{name}: {yes} / {held} / {no}')
    if 'zhwiki' in heads:
        previous = db.execute("SELECT count(DISTINCT word) FROM family WHERE source<>'zhwiki'").fetchone()[0]
        out.append(f'Candidate spellings before the Chinese Wiktionary supplement: {previous:,}.')
    out.append('\nBroad discovery by family: spellings / approved labels / verified shortlist')
    out.append('Families overlap. These are search leads, including false positives and variant spellings.')
    for family, candidates, approved in db.execute('''
            SELECT f.category, count(DISTINCT f.word), count(DISTINCT l.word)
            FROM family f LEFT JOIN label l ON l.word=f.word AND l.status='verified'
              AND l.evidence=f.ref AND f.source='cedict'
            GROUP BY f.category ORDER BY f.category'''):
        n = db.execute("SELECT count(*) FROM shortlist WHERE category=? AND status='verified'", (family,)).fetchone()[0]
        out.append(f'{family}: {candidates:,} / {approved} / {n}')
    leads = db.execute('SELECT count(DISTINCT word) FROM family').fetchone()[0]
    approved = db.execute("SELECT count(DISTINCT word) FROM label WHERE status='verified'").fetchone()[0]
    out.append(f'Union: {leads:,} candidate spellings. {approved} approved item names including uncategorized.')
    return '\n'.join(out)


def present(db, labels, now, made):
    """Adds what the game has now and the reviewed catalogue had not."""
    old = {r['id']: r for r in labels}
    fresh = [r for r in now if old.get(r['id']) != r]
    for r in fresh:
        if r['id'] in made:
            status, reason, citation = 'attested', 'Word, reading and sense cited in attested.tsv.', made[r['id']]
        else:
            status, reason, citation = 'new', 'Added to the game since the review.', ''
        db.execute('INSERT INTO label VALUES(:id,:kind,:word,:pinyin,:gloss,:glyph,:classifier,:status,:reason,:evidence,:initial)',
                   dict(r, id='now:' + r['id'], status=status, reason=reason, evidence=citation, initial=status))
    gone = len(labels) - (len(now) - len(fresh))
    return f'The game now: {len(now)} labels, {len(made)} attested, {len(fresh) - len(made)} others new, {gone} of the reviewed ones gone or changed.'


def collect(db, paths):
    labels, approved, flags, shortlist, proposals, findings, followup, now, made = evidence.audit()
    db.executescript('''
        CREATE TABLE sense(word,trad,pinyin,pos,gloss,ref,source,category,sound);
        CREATE TABLE family(word,category,source,ref);
        CREATE TABLE label(id PRIMARY KEY,kind,word,pinyin,gloss,glyph,classifier,status,reason,evidence,initial);
        CREATE TABLE finding(id PRIMARY KEY,outcome,word,pinyin,source,ref,note);
        CREATE TABLE followup(id,action,word,pinyin,source,ref,note, PRIMARY KEY(id,action));
        CREATE TABLE shortlist(word PRIMARY KEY,pinyin,gloss,category,status,reason,id,source,batch);
        CREATE TABLE alternative(id PRIMARY KEY,word,pinyin,gloss,ref);
        CREATE TABLE metadata(data);
    ''')
    for source, rows in records(paths):
        print('Importing', source, flush=True)
        db.executemany('INSERT INTO sense VALUES(?,?,?,?,?,?,?,?,?)', classify(source, rows))
    db.executescript('''
        CREATE INDEX senses ON sense(word,source);
        CREATE INDEX traditional ON sense(trad) WHERE trad<>'';
        CREATE INDEX labels ON label(word);
    ''')
    db.executemany('INSERT INTO family VALUES(?,?,?,?)',
                   ((w, c, s, r) for w, cats, s, r in db.execute("SELECT word,category,source,ref FROM sense WHERE category<>''")
                    for c in cats.split(', ')))
    db.execute('CREATE INDEX families ON family(word,category)')
    db.execute('CREATE INDEX members ON family(category,word)')
    if paths:
        # Compare the portable evidence slice to the original pinned archives.
        for source in evidence.EXCERPTS:
            for entry in evidence.excerpts(source):
                if not db.execute("""SELECT 1 FROM sense WHERE source=? AND word=? AND trad=? AND
                                     pinyin=? AND pos=? AND gloss=? AND ref=?""", (source, *entry)).fetchone():
                    raise ValueError(f'{source} archive does not confirm {entry[-1]}')
        for (word, py), ref in evidence.MOE.items():
            row = db.execute("SELECT pinyin FROM sense WHERE source='moe' AND word=? AND ref=?", (word, ref)).fetchone()
            if not row or spell(row[0]) != py:
                raise ValueError(f'MOE archive does not confirm {word}: {ref}')
        for simple, traditional, py in [('铎', '鐸', 'duó'), ('钺', '鉞', 'yuè'), ('绨', '綈', 'tí')]:
            if not db.execute("SELECT 1 FROM sense WHERE source='mdbg' AND word=? AND trad=? AND pinyin=?",
                              (simple, traditional, py)).fetchone():
                raise ValueError(f'Missing spelling pair: {simple}/{traditional}')
    db.executemany('INSERT INTO followup VALUES(:id,:action,:word,:pinyin,:source,:ref,:note)', followup)
    db.executemany('INSERT INTO finding VALUES(:id,:outcome,:word,:pinyin,:source,:ref,:note)', findings)
    db.executemany('INSERT INTO alternative VALUES(:id,:word,:pinyin,:sense,:ref)', proposals)
    db.executemany('INSERT INTO shortlist VALUES(:word,:pinyin,:sense,:family,:status,:reason,:ref,:source,:batch)', shortlist)
    if paths:
        outside = db.execute("""SELECT word FROM shortlist s WHERE batch<>'Original'
                                AND NOT EXISTS (SELECT 1 FROM family f WHERE f.word=s.word AND f.source<>'zhwiki')""").fetchall()
        if outside:
            raise ValueError(f'Outside the original discovery pool: {outside}')
    outcomes = {f['id']: f['outcome'] for f in findings}
    for row in labels:
        initial, reason, citation = assessment(db, row, approved, flags)
        status = outcomes.get(row['id'], initial)
        db.execute('INSERT INTO label VALUES(:id,:kind,:word,:pinyin,:gloss,:glyph,:classifier,:status,:reason,:evidence,:initial)',
                   dict(row, status=status, reason=reason, evidence=citation, initial=initial))
    portable = {'cedict': evidence.CEDICT}
    for source in evidence.EXCERPTS:
        portable[source] = dict(SOURCES[source], title=SOURCES[source]['title'] + ' · review excerpts only')
    meta = {'sources': SOURCES if paths else portable,
            'categories': sorted(r[0] for r in db.execute('SELECT DISTINCT category FROM family')),
            'batches': list(dict.fromkeys(r['batch'] for r in shortlist)),
            'kinds': sorted({r['kind'] for r in labels + now}), 'summary': report(db) + '\n\n' + present(db, labels, now, made)}
    db.execute('INSERT INTO metadata VALUES(?)', (json.dumps(meta, ensure_ascii=False),))
    print(meta['summary'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--folder', type=Path, default=DEFAULT)
    parser.add_argument('--fetch', action='store_true', help='download missing pinned archives')
    parser.add_argument('--core', action='store_true', help='use the bundled CC-CEDICT edition and Kaikki review excerpts')
    args = parser.parse_args()
    args.folder.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(evidence.HERE / 'SOURCES.md', args.folder / 'SOURCES.md')
    paths = {} if args.core else archives(args.folder, args.fetch)
    file = args.folder / ('core.sqlite' if args.core else 'lexicon.sqlite')
    with tempfile.TemporaryDirectory(dir=args.folder) as tmp:
        temp = Path(tmp) / file.name
        with closing(sqlite3.connect(temp)) as db, db:
            collect(db, paths)
        temp.replace(file)
