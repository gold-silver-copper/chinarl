import unittest
from evidence import admit, reading


class Gate(unittest.TestCase):
    def test_exact_only(self):
        row = dict(id='thing:镯', kind='thing', word='镯', pinyin='zhuó', gloss='bracelet')
        proof = {('镯', 'zhuó', 'bracelet'): 'source'}
        def propose(label, **changes):
            candidate = dict(label, **changes)
            record = dict(id=candidate['id'], word=candidate['word'], pinyin=candidate['pinyin'], sense=candidate['gloss'])
            return admit([candidate], [], [record], [], proof)
        self.assertEqual(propose(row)[0], {'thing:镯': 'source'})
        for change in [dict(word='玉镯'), dict(word='鐲'), dict(pinyin='zhuō'), dict(gloss='jade bracelet')]:
            with self.assertRaises(ValueError):
                propose(row, **change)
        self.assertFalse(admit([row], [row], [], [], proof)[0])
        with self.assertRaises(ValueError):
            admit([row], [], [], [], proof)
        with self.assertRaises(ValueError):
            admit([dict(row, gloss='gold bracelet')], [row], [], [], proof)

    def test_tones(self):
        self.assertEqual(reading('mi3 jiu3'), 'mǐjiǔ')
        self.assertEqual(reading('lu:4 dou4'), 'lǜdòu')
