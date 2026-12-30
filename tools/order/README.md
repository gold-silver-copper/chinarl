# Order

A description of how things are set down, for a world in which nothing should lie strewn about. It is no score, has no pass mark, and changes nothing of the frozen judge. It reads the map and the names of things: no trace, no property, no rule. Of what a build says it takes only the word of each thing, which its card shows, and the boxes and kinds of its places.

`kinds.js` sorts things by name into movable ones of fifteen kinds, fixed ones, and what grows or lies in rock. What grew is goods inside a house and is left out elsewhere. Names that it does not know are listed at the end of a report and are not counted.

Inside is in a house, outside is the rest of the land, and under the ground is told apart. **Dealing** puts the same things at random on the free tiles of the same house or place, or outside of places of the same square of fifty tiles. **Changing places** leaves the same tiles taken and deals out which thing is on which.

1. **Loose**: none of these holds a thing: a wall or rock on one of four sides; on one of eight a table, a seat, a bed or mat, a shelf or chest, a workstation, a stall, a grave; a pen or haystack for what is of the farm, of beasts or food; an altar for what is holy, food, jewels, music or cloth; water within two tiles for what is of boats; a field for tools of the farm; or its like, three in a straight row a pace or two apart, or three touching.
2. **Pattern**: within two tiles, in the same room, is another of its kind or a fixed thing that serves its kind. Things by walls are nearer to each other than things dealt over a floor, so the one to read is beyond changing places in the same place: is this thing here, and not that one? Over the whole world tells instead whether a house has what belongs in it. Rows are of three or more of a kind.
3. **Ways**, inside: things with floor on all eight sides; doors with a thing on a tile before or behind them; and houses in which every shortest way from a door to the stove or forge has a thing on it.
4. **Density**: movable things for 100 open tiles, by the kind of place. No more or fewer is better.

Read how many things and words there are first. `sparse.js` shows why: a world with nearly nothing in it has nothing loose.

`expected.json` says what each build must show, and was written before each run. In the first run 35 of 37 held. D's ways to the hearth were barred nearly as often as in disorder (0.80 and 0.84, where the intervals were foretold apart); and the pattern of the small rooms in disorder was -0.03, but over so few things that its interval reached past the bar. Both were foretold anew, the measure left as it was, and all run on other worlds, where all 38 held.

## To run it on a ref

Make a branch `order-request/...` from `bakeoff-judge`, set `ref` and `seeds` in `tools/judge/requests/order.json`, commit, and push that branch alone. The ref is told beside `bakeoff-d-r2` and main on the same worlds. Use 24 seeds. A build with no `LEDGER` needs `"extra": ["judge/fakes/main.js"]`. The proof runs on a branch `order-proof/...`.

## What it cannot see

- Much inside. Rooms are so small that nine in ten things are held by something wherever they are put: 0.03 loose on D, 0.11 in disorder. Inside, read Pattern and Ways.
- Whether it looks right. Against a wall counts as held, though a coat and a ham side by side by a wall is no order: only Pattern sees that, and only by fifteen kinds.
- Any figure but a straight row or a heap: wares in a ring about a stage, a market set out three paces apart and candles about a pagoda are loose here, on main as well. Look at a place before believing its number.
- Pattern in a very small world: eight rooms in disorder gave -0.03 and then -0.21, with wide intervals.
- What a thing means to say: a sword field, a battlefield, a dropped load are loose on purpose.
- A name with no known character in it, or one that means another thing by its last character.
- Produce that lies outside: it has the name of what grows there, and is taken for that.
- People, beasts and what they carry; what is in a chest.
- Size, height and which way a thing faces. A row is a row of tiles.
- A door that is not 门, a hearth that is not 灶 or 炉.

## How it could be won without order

Few things; one kind of thing in each house, which is always among its like; a mat or a wall beside all; kinds chosen by the name's last character; names that the table does not know, which is why they are listed; places with boxes drawn close about each thing.
