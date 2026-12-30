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
by label, research shortlist, candidate, or indexed headword. Try `簪`,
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
and Kaikki use rolling endpoints: a new edition will fail closed. Restore
the matching originals or review a new pin and its licence. A reproducible
bundled-only edition needs no downloads:

```sh
python3 -B tools/lexicon/collect.py --core --folder /tmp/chinarl-core
python3 -B tools/lexicon/browse.py /tmp/chinarl-core/core.sqlite
```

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
and narrows coverage. The pinned game revision exempts unchanged legacy
labels from blocking CI; it never grants approval. New or changed THING and
GEAR labels must be approved. Changing non-item terms does not approve them.
CI verifies the ledger and negative cases and imports the bundled edition.
It cannot judge semantic appropriateness or prevent deliberate edits to its
own evidence rules. Review the ledger and its context like code.

`attested.tsv` cites a sense for every word of cloth, metal, food and drinks
(`matter.js`), most of them from the evidence for bake-off round one. An item
of those domains is admitted by its word and reading there; its English is ours.
What is cited from the shipped dictionary must be at that line, word for word.
`retired.tsv` lists the legacy items that these replace: CI fails if anything
else is gone.

`research.tsv` is an independent shortlist of dictionary senses, not game
content. Every row must resolve to an exact shipped sense even when disputed.
Verified means the selected reading and meaning, not every sense, potential
classifier, intended dynasty, or a recommendation to spawn an object.

`families.py` searches glosses, compounds and Chinese definition cues;
`sources.py` also follows Princeton noun hypernyms from Chinese Open WordNet.
Automatic categories overlap, miss terms and include false positives. Counts
of indexed spellings include different scripts and synonyms and are not
counts of verified things. No word count is formed by adding categories.
The dictionary evidence is not independent voting: MDBG and the shipped data
are editions of one work, the MOE sources share a publisher, and the two
WordNets contribute one alignment. See SOURCES.md for notices and limits.
