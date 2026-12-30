# What a build shows the judge

A build is this repository with another generator. It is loaded as `test.mjs` loads it: the scripts that `index.html` names, in that order, but for `glyphs.js`, `scene.js`, `render.js`, `ui.js` and `main.js`, joined and run together with no page, no `process` and no `require`. They must run so in Node and in Chrome. `cedict.js` is not loaded.

These names must then exist.

| Name | |
|---|---|
| `WIDE`, `HIGH`, `DEEP` | the size of the map; rows from `DEEP` down are under the ground |
| `new World(seed)` | the whole world of a whole number, the same whatever was made before it |
| `world.tile(x, y)` | `{ is, on, house }`: `is` is the ground and `on` the thing on it or `null`, each with its displayed character `zh` and `blocks`; the ground also has `wet`, `road` and `span`; `house` is a number, 0 for none |
| `world.me` | `{ x, y }`, where I begin |
| `world.places.links` | a `Map` from a tile, `y * WIDE + x`, to the `[x, y]` that its stair leads to |
| `QUOTES`, `LIBRARY` | as on main. Every quotation goes through them |
| `LEDGER` | below. Nothing else of a build is looked at, and how it works inside is its own affair |

## LEDGER

```js
LEDGER.things(world)     // every thing that stands on a tile, wild and made, each once
LEDGER.trace(world, id)  // how one of them came to be there
LEDGER.places(world)     // every place that has a name
LEDGER.rules             // what yields what, and what makes what: the same for all worlds
```

All are plain data that JSON can hold. Asking changes nothing.

**A thing**: `{ id, at: [x, y], glyph, word, pinyin, en, domain, properties }`. `glyph` is what the tile displays and is a character of `word`, the full word. `pinyin` has tone marks. `en` is what you say it means. `domain` is `cloth`, `metal` or `food` in round one, and any other word for what is not scored yet, `other` if you like. `properties` is an object of what you claim of it, such as `{ warm: 2, keeps: 'years' }`, or `{}`. A thing of a scored domain filed under another is counted as left out, and so is every tile with a thing that is not listed.

**A place**: `{ id, name, kind, box: [x, y, w, h], gate: [x, y], chief }`. `kind` is what a person would call such a place, in English, the same words for the same kind in every world. `chief` is true of the capital.

**The rules**: `yields` says of each material which displayed characters, of a ground or of a thing, it is had from. `steps` says of each kind of work which displayed characters mark a place where it can be done, and what it makes of what.

The rules are a description of what is true of your worlds. They are not a design, and nothing needs to be made by them. A solver can write them from its constraints, a history from what its people were seen to do, a grammar from what its productions put side by side, and any of them after the world is made. They may hold more than one world shows. Tell as many or as few steps as you know: one, from the land's material to the finished thing, is as good as five, and no score counts steps or rules.

**A trace**: `{ materials, steps, routes, maker, owner, condition }`, or `{ unknown: true, why }` when nobody could know. An honest unknown is never a fault, but it is not an explanation.

- `materials`: `[{ word, at }]`. The tile `at` still displays a character that yields it. If the harvest takes that away, leave something that shows it: a stump, a stubble, a pit. The rule then names both, `['桑', '桩']`.
- `steps`: `[{ do, at, in: [words], out }]`, in the order they were done. What marks the work stands at `at` or beside it. For an old thing whose maker is long gone, a ruin, a slag heap or cold embers will do, when the rule for that work names them. All that goes in is a material or came out of an earlier step, everything is used, and the last thing left is the thing's own `word`.
- `routes`: `[{ by, path }]`, `by` being `foot` or `boat`. `path` is a list of `[x, y]`, each straight along or down from the one before it, or across a stair. Every tile on the way can be walked on (or, by boat, is water or under a bridge). One way may serve several carryings, and a journey may be of several ways.
- `maker`: `{ at }`, where the maker works or worked: by one of the steps. `null` when there were no steps.
- `owner`: `{ at, who }`, at a house or in a place, or `null` for what is nobody's. What is in a house is somebody's.
- `condition`: a word or two: new, worn, mended, broken, lost.

Two tiles are together when they are within three of each other or in the same house, and nothing need be carried between them. So a thing made or grown where it stands has no routes, and a wild or growing thing has itself as its material, no steps and no maker.

## One whole example

A bolt of silk at (210, 144), in a shop. Its mulberry stands at (180, 120), the silkworms and the loom are in one house at (190, 121) and (193, 122).

```js
LEDGER.rules = {
  yields: { 桑: ['桑'], 麦: ['垄'] },
  steps: {
    缫: { at: ['蚕'], makes: [{ in: ['桑'], out: '丝' }] },
    织: { at: ['机'], makes: [{ in: ['丝'], out: '丝绸' }] },
  },
};
LEDGER.things(world)[0] = { id: 86610, at: [210, 144], glyph: '绸', word: '丝绸', pinyin: 'sīchóu', en: 'silk cloth', domain: 'cloth', properties: { warm: 1, dear: 3 } };
LEDGER.trace(world, 86610) = {
  materials: [{ word: '桑', at: [180, 120] }],
  steps: [{ do: '缫', at: [190, 121], in: ['桑'], out: '丝' }, { do: '织', at: [193, 122], in: ['丝'], out: '丝绸' }],
  routes: [{ by: 'foot', path: [[181, 120], [188, 120]] }, { by: 'foot', path: [[194, 123], [194, 144], [209, 144]] }],
  maker: { at: [193, 122] },
  owner: { at: [211, 143], who: '布商' },
  condition: 'new',
};
// Wheat in its field:
{ materials: [{ word: '麦', at: [50, 60] }], steps: [], routes: [], maker: null, owner: null, condition: 'growing' }
```

## What is measured

Each score is reported by itself, over worlds whose seeds are drawn after your code is frozen, with an interval over worlds.

1. **Explained.** Things are drawn at random, each word as often as the next, and every claim of their traces is looked for on the map. The shares that are verified, partly told, contradicted and unknown are told apart, and all are shares of what is on the map, not of what you list. What did not grow where it stands is also counted apart, so that crops do not speak for coats. A rule so wide that it would be true almost anywhere counts as not told. It is also measured whether goods lie nearer to where they could be made, and to its land, than the other goods about them would.
2. **Readable.** A reader is given the scored things of one place, without its name, its ground or its people, and four kinds of place to choose from. An automatic proxy stands in until readers have answered.
3. **Different.** Between each two worlds, of all but what only grew where it stands: which things there are and how many, from which causes and how far, and in which kinds of place, beyond what dealing the same things out again by chance would give. Also how many different origins, meaning what a thing is of and what kind of workshop finished it, there are for each word. When the worlds drawn are too few to tell, it is said to be undecided.
4. **True.** Every word and reading, also of materials, products and steps, must be in `cedict.js` or in the evidence file. Words of the scored domains should be in the evidence: those that only the dictionary has are counted and listed. A person reads all the rules, and a random sample of the words for meaning, properties and period.
5. **Small.** Lines and bytes of code, and of data, apart; the time to make a world and the memory it keeps, in a slowed Chrome of 375 by 812, beside main in the same run.

**Out until mended**: a word, reading or quotation that no source has; a seed that throws; a seed whose world, listing or traces are not the same twice, or depend on what was made before; fewer than twenty places, none chief, more than one gate in fifty, or the chief one, with no way to it on foot from where I begin, more than a fifth of the places, or the chief one, with twenty tiles or fewer that can be stood on. Where main's own world of the same seed is as badly cut off, it is told but does not put you out.
