# World atlas

A review tool, not part of the game. The reference is frozen at
`b3acb743c30451e0d000e7cc28f18954d46cc6ae`, not the moving tip of main.

Compare seed 8 for continuity and 77233, 25227 and 20140 for uncurated
examples (drawn with `shuf -i 1000-99999 -n 3` before seeing the new terrain).
Compare both the same coordinates and the same kind of landmark: a change
in drainage can move a whole settlement. The latter comparison matches
by kind and occurrence, not by a claim that the inhabitants are the same.

Open `compare.html` from the CI artifact in a WebGL 2 browser, even offline.
Click the map for the same coordinates, or choose a landmark for corresponding
views. `new (XY)` shows the same coordinates before a feature was introduced.
Drag the divider to reveal either edition, or drag the land to pan both.
Use the wheel or −/+ to zoom. `Pair` fits both views side by side; `Before`
and `After` each fill the frame. Light, weather and lifted roofs apply to
both. No turns pass. Sky presets do not apply underground.

The CI job runs `node tools/atlas/pack.mjs` from a checkout with the reference
commit in its history. Only the CI screenshots need Playwright and Chrome.
The preview, metrics and gallery are not loaded by `index.html`.
