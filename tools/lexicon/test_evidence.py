import unittest
from collect import classifiers
from families import categories
from evidence import admit, alternatives, attest, check_batches, check_followup, game, newer, physical_sense, reading, renew, review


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
        with self.assertRaisesRegex(ValueError, 'Missing item review'):
            admit([row], [row], [], [], proof)
        flag = dict(id=row['id'], status='uncertain', reason='check context')
        self.assertFalse(admit([row], [row], [], [flag], proof)[0])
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
        for gloss in ['(bound form) milk', 'used in 葡萄[pu2 tao5]', 'classifier for birds', 'to wear', 'variant of 镯']:
            self.assertFalse(physical_sense(gloss))
        self.assertTrue(physical_sense('bracelet'))

    def test_compound_does_not_approve_its_glyph(self):
        label = dict(id='thing:葡', kind='thing', glyph='葡')
        term = dict(id=label['id'], word='葡萄', pinyin='pútao', sense='grape')
        proof = {('葡萄', 'pútao', 'grape'): 'source', ('苹果', 'píngguǒ', 'apple'): 'another'}
        held = {label['id']}
        self.assertEqual(alternatives([label], held, [term], proof)[0]['ref'], 'source')
        for change in [dict(word='苹果', pinyin='píngguǒ', sense='apple'), dict(pinyin='pútáo'),
                       dict(sense='grape vine'), dict(id='thing:missing')]:
            with self.assertRaises(ValueError):
                alternatives([label], held, [dict(term, **change)], proof)
        with self.assertRaises(ValueError):
            alternatives([label], set(), [term], proof)

    def test_replacement_is_not_approval(self):
        label = dict(id='thing:hive', kind='thing', word='蜜', pinyin='mì')
        finding = dict(id=label['id'], outcome='replacement', word='蜂箱', pinyin='fēngxiāng',
                       source='cedict', ref='chosen sense', note='The label names honey, not the hive.')
        refs = {('cedict', 'chosen sense', '蜂箱', 'fēngxiāng'): ('', 'beehive')}
        def assess(items):
            review([label], [label], {}, {label['id']: {'status': 'rejected'}}, items, refs)
        assess([finding])
        for bad in [[], [finding, finding], [dict(finding, word='蜂巢')], [dict(finding, ref='nearby')],
                    [dict(finding, pinyin='fēng')], [dict(finding, outcome='supported')],
                    [dict(finding, note=' ')], [dict(finding, source='kaikki')]]:
            with self.assertRaises(ValueError):
                assess(bad)

    def test_context_is_not_dictionary_evidence(self):
        row = dict(id='place:桃花溪', kind='place', word='桃花溪', pinyin='')
        note = dict(id=row['id'], outcome='context', word='', pinyin='', source='', ref='', note='Name of a brook.')
        review([row], [row], {}, {}, [note], {})
        with self.assertRaises(ValueError):
            review([row], [row], {}, {}, [dict(note, outcome='supported')], {})

    def test_followup_covers_the_right_finding_and_sense(self):
        findings = [dict(id='thing:胄', outcome='broader')]
        candidate = dict(id='thing:胄', action='recover', source='cedict', word='兜鍪',
                         pinyin='dōumóu', ref='battle', note='Battle helmet, not a generic helmet.')
        refs = {('cedict', 'battle', '兜鍪', 'dōumóu'): ('', '(archaic) battle helmet')}
        check_followup(findings, [candidate], refs)
        for rows in [[], [candidate, candidate], [dict(candidate, ref='other')],
                     [dict(candidate, action='choice')], [dict(candidate, action='keep')]]:
            with self.assertRaises(ValueError):
                check_followup(findings, rows, refs)

    def test_batches_require_new_headwords_and_known_sources(self):
        rows = [dict(word=str(i), batch='Example', source='kaikki') for i in range(100)]
        check_batches(rows, set())
        with self.assertRaises(ValueError):
            check_batches(rows, {'40'})
        with self.assertRaises(ValueError):
            check_batches(rows[:-1], set())
        with self.assertRaises(ValueError):
            check_batches([dict(r, source='unknown') for r in rows], set())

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

    def test_the_review_does_not_admit_what_is_in_the_game(self):
        old = dict(id='thing:镯', kind='thing', word='镯', pinyin='zhuó', gloss='bracelet')
        ring = dict(id='thing:环', kind='thing', word='环', pinyin='huán', gloss='ring')
        proof = {('镯', 'zhuó', 'bracelet'): 'cedict.js:1 sense 1'}
        yes = [dict(id=old['id'], word='镯', pinyin='zhuó', sense='bracelet')]
        flag = [dict(id=ring['id'], status='uncertain', reason='check context')]
        self.assertEqual(game([old, ring], [old, ring], {}, [], yes, flag, proof), {})
        # A reviewed item may go, if that is said; its review stays in the ledgers.
        self.assertEqual(game([old], [old, ring], {}, ['thing:环'], yes, flag, proof), {})
        # One that is made now needs its citation, whatever was said of the old one.
        jade = dict(old, word='玉环', pinyin='yùhuán', gloss='jade ring')
        self.assertEqual(game([jade], [old], {('玉环', 'yùhuán'): 'moe /1'}, [], yes, [], proof), {'thing:镯': 'moe /1'})
        for now in [[jade], [old, dict(ring, id='thing:佩')], []]:
            with self.assertRaises(ValueError):
                game(now, [old], {}, [], yes, [], proof)

    def test_a_later_verdict_is_told_of_a_reviewed_word(self):
        row, words = dict(word='玉镯', verdict='late or doubtful', reason='Use 玉环.'), [dict(word='玉镯')]
        self.assertEqual(list(newer([row], words)), [row])
        for rows in [[row, row], [dict(row, word='玉环')], [dict(row, reason=' ')]]:
            with self.assertRaises(ValueError):
                list(newer(rows, words))
