import unittest
from collect import classifiers
from families import categories
from evidence import admit, attest, physical_sense, reading, renew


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
        self.assertEqual(reading('mu4 ou3'), "mù'ǒu")
        self.assertEqual(reading('Bei3 jing1'), 'Běijīng')

    def test_stale_or_conflicting_reviews(self):
        row = dict(id='thing:镯', kind='thing', word='镯', pinyin='zhuó', gloss='bracelet')
        approval = dict(id=row['id'], word='镯', pinyin='zhuó', sense='bracelet')
        flag = dict(id=row['id'], status='uncertain', reason='check context')
        proof = {('镯', 'zhuó', 'bracelet'): 'source'}
        for labels, yes, no in [([], [], []), ([row], [approval], [flag]),
                                ([row], [approval, approval], []), ([dict(row, kind='actor')], [approval], []),
                                ([dict(row, gloss='new')], [], [flag])]:
            with self.assertRaises(ValueError):
                admit(labels, [row], yes, no, proof)

    def test_hairpin_is_not_the_plant(self):
        self.assertNotIn('jewellery', categories('玉簪', '名', '植物名'))
        self.assertIn('jewellery', categories('玉簪', '名', '首飾'))
        self.assertEqual(reading('ma3 an1'), "mǎ'ān")

    def test_classifier_evidence_stays_with_its_reading(self):
        rows = [('mdbg', 'dāo', 'knife (CL:把[ba3])'), ('mdbg', 'Dāo', 'surname')]
        self.assertEqual(classifiers(rows, 'dāo'), {'把'})
        self.assertEqual(classifiers(rows, 'Dāo'), set())
        self.assertEqual(classifiers([('mdbg', 'lǎohǔ', 'CL:隻|只[zhi1]')], 'lǎohǔ'), {'只'})

    def test_cross_references_do_not_count_as_definitions(self):
        for gloss in ['used in 葡萄[pu2 tao5]', 'classifier for birds', 'to wear', 'variant of 镯']:
            self.assertFalse(physical_sense(gloss))
        self.assertTrue(physical_sense('bracelet'))

    def test_made_things_need_a_citation(self):
        shipped = {'cedict.js:3 sense 1': ('麻布', 'ma2 bu4', 'hemp cloth')}
        row = dict(word='麻布', pinyin='mábù', sense='hemp cloth', source='cedict', ref='cedict.js:3 sense 1')
        attested = attest([row], shipped)
        for change in [dict(sense='cloth'), dict(pinyin='mǎbù'), dict(ref='cedict.js:4 sense 1'), dict(source='memory'), dict(ref='')]:
            with self.assertRaises(ValueError):
                attest([dict(row, **change)], shipped)
        label = dict(id='thing:麻布', kind='thing', word='麻布', pinyin='mábù', gloss='hemp cloth')
        self.assertEqual(list(renew([label], [], attested, [])[0]), ['thing:麻布'])
        self.assertFalse(renew([dict(label, pinyin='mábú')], [], attested, [])[0])
        gone = dict(label, id='thing:布')
        self.assertEqual(renew([label], [gone], attested, ['thing:布'])[1], [])
        for retired in [[], ['thing:布', 'thing:布'], ['thing:布', 'thing:丝']]:
            with self.assertRaises(ValueError):
                renew([label], [gone], attested, retired)
