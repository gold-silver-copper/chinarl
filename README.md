# ChinaRL · visual review of PR #15

Download the ZIP from **Code → Download ZIP**, extract and open `compare.html` in a WebGL 2 browser. No network, installation or server is needed. This review branch is separate from the game. Both editions use the bundled pixel fonts. Before is on the left. Pan the scene or move the divider, switch to Pair for adjacent views, or choose Before and After in fullscreen. Click either map to inspect coordinates, or choose a landmark to compare the two editions by kind and occurrence. An unmatched new landmark uses the same coordinates in both editions.

[Pull request, source and measurements](https://github.com/gold-silver-copper/chinarl/pull/15)

The code is under MIT or Apache-2.0, as you like. `library.js` is made from [chinese-poetry](https://github.com/chinese-poetry/chinese-poetry) and [Classical-Modern](https://github.com/NiuTrans/Classical-Modern), both MIT; the works in it belong to everyone. The typefaces are cut from [GNU Unifont](https://unifoundry.com/unifont/) and [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font), SIL Open Font License 1.1 (`fonts/OFL.txt`).

## What to look for

- **Seed 8, Dunes**: compare crest direction and the shelter between dunes. Try dusk, zoom in, then turn on Same XY.
- **Village**: look for the shape of the roofs, then toggle Inside to see the workshops and courts. Compare the other villages within one world.
- **Cavern ↓**: look for streams, pockets of crystal and ore following geological seams. Different occurrences use different cave entrances, not the same floor plan.
- **桃花溪 and 彩池**: the new brook and mineral terraces are marked `new (XY)` because main has no corresponding landmark.
- **77233, 25227, 20140**: the three randomly drawn seeds from the review gallery. Type a number and press Load. Or press Random to roll another pair.

This compares generated stills, not gameplay. Both worlds use the same lighting preset and frozen time. Natural habitat matches use a sampled dense patch of each world outside settlement centres. The two maps can differ substantially, so a camera matched by landmark is not automatically matched by coordinates.
