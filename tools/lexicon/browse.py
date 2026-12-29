"""Serve the private, read-only lexicon on this computer only."""
import argparse
from contextlib import closing
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
from pathlib import Path
import sqlite3
from urllib.parse import parse_qs, urlsplit
import webbrowser

from collect import DEFAULT, plain, spell
from evidence import HERE


def rows(db, sql, params=()):
    return [dict(row) for row in db.execute(sql, params)]


def search(db, q='', view='audit', kind='', category='', status='', source='', initial='', batch='', offset='0'):
    audit = view in ('audit', 'shortlist', 'alternatives')
    clauses, params = [], {'q': q.strip(), 'sound': plain(spell(q)), 'offset': max(0, min(10000000, int(offset)))}
    if audit:
        if view == 'alternatives':
            columns = "l.word, l.pinyin, l.gloss, l.id, a.status, a.word AS glyph, a.gloss AS current"
            table = 'alternative l JOIN label a USING(id)'
        elif view == 'shortlist':
            columns, table = 'l.*, l.batch AS kind', 'shortlist l'
            if batch:
                clauses.append('l.batch=:batch')
        else:
            columns, table = "l.*, '' AS category", 'label l'
        if kind and view == 'audit':
            clauses.append('l.kind=:kind')
        if view == 'audit' and status in ('recover', 'partial', 'keep', 'correct', 'choice', 'component'):
            clauses.append('EXISTS (SELECT 1 FROM followup f WHERE f.id=l.id AND f.action=:status)')
        elif status:
            clauses.append('a.status=:status' if view == 'alternatives' else 'l.status=:status')
        if initial and view == 'audit':
            clauses.append('l.initial=:initial')
        if source:
            clauses.append('EXISTS (SELECT 1 FROM sense s WHERE s.word=l.word AND s.source=:source)')
        if category and view == 'shortlist':
            clauses.append('l.category=:category')
        elif category:
            clauses.append('EXISTS (SELECT 1 FROM family f WHERE f.word=l.word AND f.category=:category)')
        if q:
            match = 'instr(l.word,:q) OR instr(lower(l.gloss),lower(:q)) OR instr(l.pinyin,:q) OR instr(fold(l.pinyin),:sound) OR instr(l.id,:q)'
            if view == 'audit':
                for relation in ('finding', 'followup'):
                    match += f' OR EXISTS (SELECT 1 FROM {relation} f WHERE f.id=l.id AND (instr(f.word,:q) OR instr(lower(f.note),lower(:q))))'
            if view == 'shortlist':
                match += ' OR instr(lower(l.reason),lower(:q))'
            if view == 'alternatives':
                match += ' OR instr(lower(a.gloss),lower(:q))'
            clauses.append('(' + match + ')')
        group, order = '', 'l.word, l.id'
    else:
        # Only a game label has a reviewed status. Never badge all senses of
        # a homograph as approved on account of a single verified label.
        columns = "s.word, s.pinyin, s.gloss, s.source AS id, s.category, '' AS kind, '' AS status, min(s.rowid) AS first"
        table = 'sense s'
        if view == 'items':
            clauses.append("s.category<>''")
        if source:
            clauses.append('s.source=:source')
        if category:
            clauses.append("instr(', ' || s.category || ', ', ', ' || :category || ', ')")
        if q:
            clauses.append('(instr(s.word,:q) OR instr(s.trad,:q) OR instr(lower(s.gloss),lower(:q)) OR instr(s.pinyin,:q) OR instr(s.sound,:sound))')
        group, order = 'GROUP BY s.word', 's.word'
    params.update(kind=kind, category=category, source=source, status=status, initial=initial, batch=batch)
    where = ' AND '.join(clauses) or '1'
    priority = ('(l.word=:q) DESC, ' if audit else '(s.word=:q) DESC, ') if q else ''
    sql = f'SELECT {columns} FROM {table} WHERE {where} {group} ORDER BY {priority}{order} LIMIT 51 OFFSET :offset'
    found = rows(db, sql, params)
    return {'rows': found[:50], 'more': len(found) > 50}


def details(db, word):
    labels = rows(db, 'SELECT * FROM label WHERE word=?', (word,))
    def reviews(table):
        return rows(db, f"""SELECT f.*, l.word AS original, l.gloss AS current, l.initial, s.gloss
                           FROM {table} f JOIN label l USING(id)
                           LEFT JOIN sense s ON s.word=f.word AND s.source=f.source AND s.ref=f.ref
                           WHERE l.word=? OR f.word=? ORDER BY l.word<>?,l.id""", (word, word, word))
    senses = rows(db, 'SELECT * FROM sense WHERE word=? ORDER BY source, rowid', (word,))
    # Follow explicit spelling links only. Never borrow a gloss across them.
    others = {s['trad'] for s in senses if s['trad'] and s['trad'] != word}
    others.update(r[0] for r in db.execute("SELECT DISTINCT word FROM sense WHERE trad=? AND trad<>'' AND word<>?", (word, word)))
    related = sorted(others)
    related.extend(r[0] for r in db.execute('''
        SELECT DISTINCT word FROM family WHERE category IN (SELECT category FROM family WHERE word=?)
        AND word<>? AND instr(word,?) ORDER BY length(word),word LIMIT 24''', (word, word, word[-1:])))
    shortlist = rows(db, 'SELECT * FROM shortlist WHERE word=?', (word,))
    proposals = rows(db, """SELECT a.*, l.word AS glyph, l.gloss AS current, l.status
                            FROM alternative a JOIN label l USING(id)
                            WHERE a.word=? OR l.word=?""", (word, word))
    return dict(word=word, findings=reviews('finding'), followup=reviews('followup'), proposals=proposals,
                shortlist=shortlist, labels=labels, senses=senses,
                related=list(dict.fromkeys(related)))


class Browser(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.headers.get('Host') != f'127.0.0.1:{self.server.server_port}':
            return self.send_error(403)
        target = urlsplit(self.path)
        args = {k: v[0] for k, v in parse_qs(target.query).items()}
        db = self.server.db
        if target.path == '/':
            return self.reply('text/html', (HERE / 'index.html').read_bytes())
        if target.path == '/sources':
            return self.reply('text/plain', (HERE / 'SOURCES.md').read_bytes())
        if target.path == '/meta':
            return self.reply('application/json', db.execute('SELECT data FROM metadata').fetchone()[0].encode())
        if target.path == '/word':
            result = details(db, args.get('q', ''))
        elif target.path == '/search':
            try:
                result = search(db, **args)
            except (TypeError, ValueError):
                return self.send_error(400)
        else:
            return self.send_error(404)
        self.reply('application/json', json.dumps(result, ensure_ascii=False).encode())

    def reply(self, kind, content):
        self.send_response(200)
        self.send_header('Content-Type', kind + '; charset=utf-8')
        self.send_header('Content-Length', str(len(content)))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Cross-Origin-Resource-Policy', 'same-origin')
        self.send_header('Content-Security-Policy', "default-src 'none'; connect-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; frame-ancestors 'none'")
        self.end_headers()
        self.wfile.write(content)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('file', nargs='?', type=Path, default=DEFAULT / 'lexicon.sqlite')
    parser.add_argument('--port', type=int, default=0)
    parser.add_argument('--no-open', action='store_true')
    args = parser.parse_args()
    with closing(sqlite3.connect(args.file.resolve().as_uri() + '?mode=ro', uri=True)) as db:
        if not db.execute("SELECT 1 FROM pragma_table_info('shortlist') WHERE name='batch'").fetchone():
            raise SystemExit('Old research database. Repeat the import with tools/lexicon/collect.py first.')
        db.row_factory = sqlite3.Row
        db.create_function('fold', 1, lambda s: plain(spell(s)))
        with HTTPServer(('127.0.0.1', args.port), Browser) as server:
            server.db = db
            url = f'http://127.0.0.1:{server.server_port}/'
            print(url, flush=True)
            if not args.no_open:
                webbrowser.open(url)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
