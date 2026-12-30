# ChinaRL lexical research

This workspace is separate from the game. A dictionary headword is not a
verified translation. The unit of review is a particular spelling, Mandarin
reading and sense in context. Neither a corpus citation, a component match,
a spelling conversion nor a vote suffices. Keep unsupported legacy names
visible in the audit without treating them as approved vocabulary.

## Using it

From a full Git checkout of the project, use Node 22+ and Python 3.11+.
The Python code uses only the standard library. Nothing here runs in the game.

```sh
# Already imported on the original research machine:
python3 -B tools/lexicon/browse.py

# First import elsewhere. Read SOURCES.md first. Keep the raw downloads.
python3 -B tools/lexicon/collect.py --fetch
# Repeat offline from cached inputs:
python3 -B tools/lexicon/collect.py
```

The read-only browser opens a loopback address and stops on Ctrl+C. Browse
by label, compound alternative, research shortlist, candidate, or indexed headword. Try `簪`,
`玉簪`, `手镯`, `mijiu` and `黄酒`. The source filter asks whether a
spelling occurs in that edition, not whether the edition confirms a review.
The detail view always shows all indexed senses. Word links are spelling or
category leads, not interchangeable meanings. Mandarin readings in Kaikki
are entry-level and can cover multiple senses. Script variants are kept
separate, not silently resolved.

Raw archives, notices and `lexicon.sqlite` live in the Git directory's
`lexicon/` subdirectory. Use `--folder PATH` for a different private cache,
and pass its database path to `browse.py`. Do not publish the database.
The import replaces the database only on success. The pins and direct URLs
are in `sources.py`, `modern.py`, `classical.py` and `evidence.py`. MDBG
and the two Kaikki exports use rolling endpoints: a new edition will fail closed. Restore
the matching originals or review a new pin and its licence. A reproducible
bundled-only edition uses shipped CC-CEDICT and pinned English and Chinese Wiktionary
review excerpts. It needs no downloads:

```sh
python3 -B tools/lexicon/collect.py --core --folder /tmp/chinarl-core
python3 -B tools/lexicon/browse.py /tmp/chinarl-core/core.sqlite
```

## Comparing reviews

In **Game catalogue**, filter by **First pass** to see earlier decisions
and **Review** to see the current result. For example, try `rejected` +
`replacement`, or `unreviewed` + `revise`. Search by the original term,
a proposed word, English, pinyin or a phrase from a review note. Click
between the original and the proposal to inspect the cited sense. The
**Alternatives** collection is the earlier, smaller same-glyph study.

`findings.tsv` gives one editorial assessment per original label outside
`approved.tsv`. The old gate and its reasons remain intact. The outcomes are:

- **supported**: the indicated meaning fits the headword. This can include
  an English paraphrase. If the game supplies a reading it must match one
  of the cited readings. No missing game reading is implicitly approved.
- **replacement**: a different attested name for the intended object.
- **broader**: a defensible fallback, not an exact match. See the note for
  what is dropped or changed. Do not apply these mechanically.
- **context**: a non-item label makes sense as a proper name, compound,
  visual convention or action. This need not be a dictionary headword.
- **revise**: non-item meaning, register or usage needs attention.
- **uncertain**: evidence does not resolve the non-item identification.

CI requires an exact citation and reading for all held item findings.
It verifies local CEDICT senses and a checksum-pinned excerpts of English and Chinese
Wiktionary. For MOE, CI checks only the selected spelling, reading and
pointer. The full private import compares the excerpt to the original
archive and resolves those pointers without publishing MOE definitions.
A source citation supports the proposed sense, not the rejected original.
Names can require a new glyph. Different entries can share a fallback.

## Follow-up

The 1,484 extracted records comprise 648 items (645 object records and
three equipment labels), 821 other labels awaiting review at the first
milestone, and **15 already flagged non-items**: twelve actors, two
classifiers and one verb. Counts are by record, not unique characters.

`followup.tsv` revisits every broader, revise and uncertain finding. In
**Review** select **recover** for the strongest improvements to earlier
fallbacks, **partial** for a closer term with a caveat, or **keep** to see
what was lost and why the broader term still stands. The original finding
and its evidence are retained for comparison. Some citations retain the
original Traditional headword. For 鉞, 鐸 and 綈 the import checks the exact
MDBG pairs 钺, 铎 and 绨 with the same reading. For 棕榈 the first listed
reading is also the MOE reading for 棕櫚. No blanket conversion is used.

**Correct** identifies proposed non-item edits. **Component** is a name
translation supported by a constituent, not a dictionary entry for the
whole phrase. Dusk and dawn have separate references for one sky label.
**Choice** marks the two unresolved fish, not an automatic substitution.
See [fish evidence](SOURCES.md#two-unresolved-fish-names). These proposals
never update the game or grant item approval.

## Review policy

`catalogue.mjs` extracts the game's named records, including classifier
assignments, place names and name components. House types are internal keys,
not separate player-facing headwords. This is not a census of all possible
sentences, procedurally joined proper names, corpus text or renderings.

`approved.tsv` binds an existing item ID, Simplified headword, toned reading
and exact English sense to a pinned CC-CEDICT edition. `decisions.tsv`
records rejected and uncertain legacy mappings. Neither status deletes
anything. The approval gate accepts no external-source-only item yet, even
when other dictionaries support it. This deliberately rejects paraphrases
and narrows coverage. Every THING and GEAR label needs a decision. Only
unchanged labels from the pinned game revision may remain uncertain or
rejected. New or changed THING and GEAR labels must be approved. Changing non-item terms does not approve them.
CI verifies the ledger and negative cases and imports the bundled edition.
It cannot judge semantic appropriateness or prevent deliberate edits to its
own evidence rules. Review the ledger and its context like code.

An uncertain label can be a valid paraphrase (such as plough for plow),
a bound form, or a disputed sense. Rejected means the mapping is misleading
or claims details that the word does not establish. This judges a translation,
not whether the object could plausibly have that property.

`alternatives.tsv` links held labels to complete dictionary senses for
longer words containing their glyph. In **Alternatives**, click between
葡 and 葡萄, or compare 铁 and 铁矿. The source filter applies to the
compound, the status shown belongs to the original label. A proposal can
narrow or broaden the meaning. For example, 镜子 names a mirror without
claiming it is bronze. These are research leads, not automatic replacements.
Reimport cached data after changing ledgers or upgrading an older database.

### The game now, and the catalogue that was reviewed

The review (`approved.tsv`, `decisions.tsv`, `findings.tsv`, `followup.tsv`,
`alternatives.tsv`) is of the catalogue as it was at commit 9469e68, which
`catalogue.mjs --legacy` still reads. It is checked against that and changes
nothing in the game. Most of those items have since been replaced.

What the game has now is checked by itself. `attested.tsv` cites a sense for
every word of the things that the world makes (`matter.js`). Such an item is
admitted by its word and reading there; its English is ours. What is cited from
the shipped dictionary must be at that line, word for word. `retired.tsv` lists
the reviewed items that are gone: CI fails if anything else is. An item that is
neither made nor retired must be as it was reviewed.

`later.tsv` holds what the stricter evidence of branch `bakeoff-evidence` (tag
`bakeoff-evidence-v5`) says of words on the shortlist that it holds back or
reads otherwise: 45, of which 35 are marked verified here. Verified means a
sense in a dictionary, not a word of the period. The later verdict is shown beside the
first one, and is the one to follow.

### The shortlist

`research.tsv` is an independent shortlist of dictionary senses, not game
content. Every row must resolve to an exact sense even when disputed:
either the shipped dictionary or a noun with a single Mandarin reading
from `kaikki.tsv`. Rows claiming both sources require an exact match in both.
Verified means the selected reading and meaning, not every sense, potential
classifier, intended dynasty, or a recommendation to spawn an object.

`batches.tsv` extends the research shortlist in sets of 100 previously
unreviewed spellings. In **Research shortlist**, choose **Batch** and
**Review** together. The source column fixes the dictionary for the chosen
sense, even for rejections. The reason describes the intended use, a
competing reading or a domain/period issue. A rejected sense is not a
claim that the word is invalid. For instance, 马蹄 is unsuitable as an
unambiguous horseshoe label and 元宵 is accepted for a food, not a date.

CI checks the exact sense in the named edition and duplicate headwords.
The private full import additionally requires every new spelling to belong
to the pre-supplement discovery pool. Semantic overlap with other words
is reviewed separately. The counts describe spellings, not unique objects,
a frequency sample or a guarantee that a term fits any historical era.

### Quality sampling

The stratified spot check uses the 439 verified rows of `batches.tsv` at
`11ef201`. Within each batch, sort by ascending SHA-256 digest of UTF-8
`11ef201:` followed by the Simplified word and take the first ten. Sample
before applying any corrections. See the PR for the frozen list and findings.
Review the exact raw source sense, reading, context and possible aliases in
`catalogue.js`, `trades.js` and the earlier shortlist. A substring in a
historical work is not enough: 瓜子金 and 银鱼袋 do not corroborate a food.

The remaining 379 approvals were then compared with the game and with
one another. In **Research shortlist**, search `Overlap:`, `Period:` or
`Scope:` for the resulting holds. Overlap includes contextual reuse of the
same prop, not just strict synonyms. Period is a need for a setting or
technology decision, not proof of an anachronism. Scope covers physical
parts, class names and environmental effects without a distinct item role.
MOE numbers in the notes are record offsets in the pinned Revised JSON.

A term may move to `uncertain` because it would duplicate an object or
needs stronger period evidence even when its dictionary sense is exact.
A qualified name can still be useful for an existing object. Check the
reason rather than treating verified spellings as a count of inventory slots.

`families.py` searches glosses, compounds and Chinese definition cues;
`sources.py` also follows Princeton noun hypernyms from Chinese Open WordNet.
Automatic categories overlap, miss terms and include false positives. Counts
of indexed spellings include different scripts and synonyms and are not
counts of verified things. No word count is formed by adding categories.
The dictionary evidence is not independent voting: MDBG and the shipped data
are editions of one work, the MOE sources share a publisher, and the two
WordNets contribute one alignment. See SOURCES.md for notices and limits.
