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
    assert details(db, '簪')['labels'][0]['initial'] == 'rejected'
    assert len(details(db, '只')['senses']) > 1
    assert search(db, view='all', q='bracelet', source='cedict')['rows']
    assert not search(db, view='items', q="' OR 1=1 --")['rows']
    assert search(db, view='shortlist', status='verified', q='手镯')['rows'][0]['gloss'] == 'bracelet'
    assert details(db, '黄酒')['shortlist'][0]['status'] == 'uncertain'
    assert not search(db, kind='thing', status='unreviewed')['rows']
    assert not search(db, kind='gear', status='unreviewed')['rows']
    assert search(db, view='alternatives', q='葡萄')['rows'][0]['glyph'] == '葡'
    assert details(db, '葡')['proposals'] == details(db, '葡萄')['proposals']
    assert details(db, '葡')['labels'][0]['initial'] == 'rejected'
    assert not search(db, status='unreviewed')['rows']
    assert details(db, '葡')['findings'][0]['word'] == '葡萄'
    assert details(db, '银矿')['findings'][0]['gloss'] == 'silver ore'
    assert search(db, view='shortlist', q='玉镯')['rows'][0]['gloss'] == 'jade bracelet'
    assert search(db, kind='ground', q='焰')['rows'][0]['status'] == 'revise'
    assert search(db, initial='rejected', status='replacement', q='蜜')['rows'][0]['word'] == '蜜'
    assert details(db, '玉镯')['shortlist'][0]['source'] == 'kaikki'
    assert details(db, '红茶')['shortlist'][0]['source'] == 'cedict'
    assert search(db, status='recover', q='兜鍪')['rows'][0]['word'] == '胄'
    assert details(db, '鱾鱼')['followup'][0]['action'] == 'choice'
    assert {r['word'] for r in details(db, '酉时')['followup']} == {'黄昏', '黎明'}
    assert details(db, '彝')['followup'][0]['source'] == 'zhwiki'
    assert search(db, view='shortlist', batch='Workshop', q='纺车')['rows'][0]['gloss'] == 'spinning wheel'
    assert not search(db, view='shortlist', batch='Regions', q='纺车')['rows']
    assert details(db, '元宵')['shortlist'][0]['gloss'] == 'sticky rice dumplings'
    assert details(db, '牙粉')['shortlist'][0]['batch'] == 'Original'
    assert details(db, '剑鞘')['shortlist'][0]['source'] == 'kaikki'
    assert search(db, view='shortlist', batch='Workshop', status='uncertain', q='木料')['rows'][0]['word'] == '木料'
    assert details(db, '印台')['shortlist'][0]['status'] == 'uncertain'
    assert details(db, '竹篾')['shortlist'][0]['status'] == 'verified'
    for prefix, word in [('Overlap:', '磨刀石'), ('Period:', '砂轮'), ('Scope:', '农具')]:
        held = search(db, view='shortlist', batch='Workshop', status='uncertain', q=prefix)
        assert word in {row['word'] for row in held['rows']}
    assert details(db, '水车')['shortlist'][0]['status'] == 'verified'
    assert details(db, '千张')['shortlist'][0]['status'] == 'verified'
    # What the game has now stands beside what was reviewed, and does not replace it.
    assert details(db, '茉')['labels'][0]['initial'] == 'rejected'
    assert search(db, kind='thing', status='attested', q='青瓷')['rows'][0]['initial'] == 'attested'
    assert not search(db, kind='thing', status='new')['rows']
    jade = details(db, '玉镯')['shortlist'][0]
    assert jade['status'] == 'verified' and 'Later evidence' in jade['reason']
