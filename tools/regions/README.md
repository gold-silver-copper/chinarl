# Regions

A description of one world's parts, for a world that is played for years. It is no score, has no pass mark, and changes nothing of the frozen judge, whose tools it reads builds with. A build needs only what `tools/judge/CONTRACT.md` asks.

The land is cut into 24 equal parts, six across and four down, whatever stands there and whatever it is called. (Six and 96 parts are told beside, for a region may be of another size.) What is under the ground belongs to the part where one goes down to it. A **find** is a word in a square of ten by ten tiles, once, however many of it lie there. Goods are all scored things but those that truly grew where they stand; the second column has those too. **Dealing** gives the same words out again among the same finds, none twice in one square.

1. **Parts differ**: how little two parts share of what they hold, by share of finds, beyond what dealing gives, over all pairs of parts with eight finds or more. 0 is no more than chance, 1 is nothing shared, less than 0 is more even than chance. A few staples that lie everywhere can hide all other differences, so it is told again with every type counting alike. And shops of many kinds, put down anywhere, make parts differ without any region: so it is told again beyond dealing out whole neighbourhoods of 50 tiles.
2. **With a reason**: whether that is more for parts farther from each other, and for parts whose ground displays other characters: rank correlations over pairs, and each with the other held equal. They mean little when parts do not differ.
3. **Rarity**: a type is common with twice an even share of finds or more, rare with a quarter or less. For the scarcer half of types with three finds or more: the parts they are in, against dealing. 1 is strewn anywhere, less is kept to few parts.
4. **Growth**: finds in the order that feet come to them by the shortest way from the start, and what share of all types has been met. `Later than dealing` is the mean lag over the nearest 5, 10, 25 and 50 in a hundred finds.

## To run it on a build

Push `tools/judge/requests/regions.json` to `bakeoff-judge` or to a branch `regions-request/...` that starts from it. It has the form of the judge's own request:

```json
{ "ref": "any branch, tag or commit", "seeds": [1, 2, 3], "roll": 1, "domains": "cloth,metal,food", "extra": [], "evidence": { "ref": "bakeoff-evidence-v2", "path": "tools/evidence/words.tsv" } }
```

`extra` names files of `tools/` such as `judge/fakes/main.js`, for a build with no `LEDGER`. Use twelve seeds or more. Main is told beside the build.

`expected.json` says what each world must show, and was written before each run. In the first run 24 of 28 held. The regions of `lands.js` were hidden by staples (0.03), which is now `staples.js`, and `lands.js` has fewer; the parts of main differed far more than was foretold (0.51, not under 0.3); and the even world was a little less alike nearby than afar (-0.19). The two further tellings of 1, and dealing no word twice in a square, were added after that and tried on other worlds.

## What it cannot see

- Whether a difference means anything to a player: two words for one kind of cloth are two types.
- Whether goods differ by quality, maker or price under the same word.
- A region that a line of the grid cuts, or one far smaller than a part, but as the other two grids show it.
- What people carry, sell or say, and what is inside of things.
- Danger, money and time: a walk is the shortest way, and the start is where the world puts one.
- Why goods differ. Near and like land go with it or do not; that is not a cause.
- Rarity in a small world: with fewer than about four finds for each type, hardly any type can be called rare.
