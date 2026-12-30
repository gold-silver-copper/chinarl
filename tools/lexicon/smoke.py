"""CI smoke test for the bundled-data path. No network or optional archives."""
import json
from pathlib import Path
import sqlite3
import sys

from browse import details, search
from collect import plain, spell

with sqlite3.connect(Path(sys.argv[1]).as_uri() + '?mode=ro', uri=True) as db:
    db.row_factory = sqlite3.Row
    db.create_function('fold', 1, lambda s: plain(spell(s)))
    meta = json.loads(db.execute('SELECT data FROM metadata').fetchone()[0])
    assert 'jewellery' in meta['categories']
    assert search(db)['more']
    assert search(db, view='items', q='手镯', category='jewellery')['rows'][0]['word'] == '手镯'
    assert search(db, q='mijiu', kind='gear', status='verified')['rows'][0]['word'] == '米酒'
    assert details(db, '茉')['labels'][0]['status'] == 'rejected'
    assert len(details(db, '只')['senses']) > 1
    assert search(db, view='all', q='bracelet', source='cedict')['rows']
    assert not search(db, view='items', q="' OR 1=1 --")['rows']
    assert search(db, view='shortlist', status='verified', q='手镯')['rows'][0]['gloss'] == 'bracelet'
    assert details(db, '黄酒')['shortlist'][0]['status'] == 'uncertain'
