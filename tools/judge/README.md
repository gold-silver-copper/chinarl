# The judge

It scores a build that keeps `CONTRACT.md`. Node 22, no dependencies; only `small.mjs` wants Chrome and `playwright-core`.

| File | |
|---|---|
| `judge.mjs` | the commands `score`, `mark` and `proof`, the bars, the reports |
| `load.mjs` | loads a build, reads its map, dice, intervals |
| `explained.mjs`, `readable.mjs`, `different.mjs`, `true.mjs`, `small.mjs` | a score each |
| `scope.tsv` | main's characters of each domain, so that they are not filed out of the way. A new domain is a line here and a word in `--domains` |
| `fakes/` | the control `engine.js`, main as it is `main.js`, the fakes, and `expected.json`: what each must fail |

## To score a build

Push `tools/judge/requests/request.json` to `bakeoff-judge`, or to a branch `judge-request/...` that starts from it:

```json
{ "ref": "any branch, tag or commit", "seeds": [1, 2, 3], "roll": 1, "domains": "cloth,metal,food", "extra": [], "evidence": { "ref": "bakeoff-evidence-v2", "path": "tools/evidence/words.tsv" } }
```

`extra` names files of `fakes/` to load after the build's own: `["main.js"]` for a build with no `LEDGER`. `evidence` may be `null`. The run uploads `report.md`, `report.json`, `places.md`, `sheet.tsv`, and `sealed/`, which is not for reviewers. Use 24 seeds, and no fewer than twelve. A world takes seconds in the slowed browser, so only as many seeds are timed as fit in four minutes, and the report says how many.

A reader answers `places.md` in a file of `id<TAB>answer`. A reviewer fills the last five columns of `sheet.tsv` with `y`, `n` or `?`. Then:

    node tools/judge/judge.mjs mark --out DIR --answers answers.tsv --sheet sheet.tsv

## The bars

They were set before the proof was run, and none was lowered. What the first proofs showed changed what is measured, on worlds 101, 202 and so on to 1010: pull is measured among neighbours (forty tiles told the control from `afterwards.js` best of eight ways that were tried), Different looks at goods and not at crops, one gate in fifty may be shut since main has such worlds, a place that main cannot reach either on the same seed puts nobody out (main cuts off four on 921427), a world with too few goods does not void pull so long as four in five have enough, what did not grow where it stands has a bar of its own, where is told but has no bar since a build names its own kinds of place, and one wrong rule or one word not of the period fails True. The proof is run on 24 worlds drawn afresh. A bar is met by the near end of a 95% interval, a jackknife over worlds. Different alone has three answers: it fails when the far end of an interval is under its bar, and is `undecided` when the bar is within one. That was added when the control passed on the ten worlds that the judge was settled on (what 0.34) and on ten fresh ones did not (0.11, from -0.04 to 0.26): its worlds do differ, some pairs much and some hardly. More worlds decide it. A bar says that a build is not empty talk. It does not rank.

| Score | Bar |
|---|---|
| Explained | verified at least 0.5, and the same of what did not grow where it stands; contradicted at most 0.05; pull at least 0.05; 100 scored things in every world |
| Readable | 0.5 of answers right, where chance is 0.25; 8 places with five scored things or more in every world |
| Different | what and why each at least 0.05 beyond chance; 0.25 origins for each word, an origin being the land's tile and the last workshop |
| True | nothing unattested; when the sheet is read, 0.9 of rows right, each domain counting the same, no rule wrong and no word not of the period. Until then it says `to be reviewed` |
| Small | at most three times main's time, and its memory |

Pull: for a thing, the way to the nearest workshop that could have made it and on to its nearest land is held against the same way from each other made thing within forty tiles. It is the share of those that are farther, less the share that are nearer.

Beyond chance: the distance of two worlds, less what is had when all their facts are dealt out between them again, as a share of what was left. A fact is that a word is in a place, few, some or many of it (what), or in a kind of place (where), or that something there is of an origin and came from so far (why). Up to 4000 things a world are drawn evenly for it, and those that only grew where they stand are left out. Less than 0 is more alike than chance.

Code and data: a line is data when it is the inside of a long text, or holds a literal and besides it only names of fields and punctuation. All else is code. Comments and blank lines are neither. `cedict.js` is not counted.

## What it cannot see

- A wrong rule that is kept everywhere, such as iron from mulberries. A build declares its own rules, and the judge only sees that it keeps them. All of them are on the sheet, and one that a person marks wrong fails True, not Explained.
- Whether a word is right for the period. The sheet shows what the evidence says; a person decides. The sheet is a sample.
- Causes that were made up afterwards for goods put down by a rule that already favours their land. Pull catches only goods put down without regard to it.
- Whether the owner, the condition or the claimed properties are true. An owner's house must exist, and that is all.
- A quotation that does not go through `QUOTES`.
- A code between things and kinds of place that no person would read: the proxy learns it. Only readers settle Readable.
- Worlds that differ because each seed was given another random part of the same list of goods. They do differ, and Different says so; only their causes, in Explained, can speak against them.
- Goods that war, gift or inheritance took far from their makers. They are explained all the same, but they add nothing to pull, so a history needs some goods that stayed near home.
- A mulberry tree filed as `other`: the evidence calls it cloth. Such things are counted as `perhaps` and cost nothing.
- The most memory used while a world is made. What it keeps is measured.
