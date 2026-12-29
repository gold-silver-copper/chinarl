### Atlas comparison

Fixed seeds: 8, 1, 2, 30, 77, 1234, 42, 999. Frozen random sample: 77233, 25227, 20140.

| Per world | b3acb74 median | Head median | Median paired Δ | b3acb74 worst (seed) | Head worst (seed) |
|---|---:|---:|---:|---:|---:|
| Distinct map glyphs | 1084.00 | 1087.00 | 3.00 | 1075.00 (77233) | 1056.00 (1) |
| Effective ground types | 27.61 | 28.77 | 1.33 | 25.88 (30) | 27.65 (8) |
| Distinct small scenes | 24.00 | 27.00 | 2.00 | 22.00 (8) | 21.00 (1) |
| Natural wonder types | 3.00 | 5.00 | 2.00 | 3.00 (8) | 5.00 (8) |
| Distinct plans entered | 47.00 | 47.00 | 0.00 | 45.00 (20140) | 45.00 (77) |
| Open surface reached (%) | 95.66 | 95.97 | 0.59 | 93.89 (42) | 94.23 (1) |
| Sites entered (%) | 100.00 | 100.00 | 0.00 | 98.92 (1) | 98.89 (77) |
| Distinct trades evidenced in entered villages | 8.00 | 8.00 | 0.00 | 8.00 (8) | 8.00 (8) |
| Fully accessible houses | 278.00 | 279.00 | 4.00 | 256.00 (8) | 262.00 (1) |
| Partly or fully inaccessible houses ↓ | 0.00 | 0.00 | 0.00 | 0.00 (8) | 0.00 (8) |
| World construction (ms) ↓ | 2343.72 | 2341.62 | -10.63 | 2636.97 (1) | 2576.89 (8) |

Δ is head minus baseline per seed (percentage points for %). Worst is minimum except ↓ (maximum), first tie shown.
Glyphs count terrain, objects and actors across both layers, even obscured ones. Effective types = exp(Shannon entropy) of ground on reachable surface tiles.
Reach starts at spawn, includes stairs and ignores actors. Entry requires >20 reachable tiles inside a site rectangle, including underground sites.
Trade evidence requires at least five yard objects (two for pans) within the village rectangle plus eight tiles.
Houses count surface IDs with walkable tiles; every such tile must be reachable for full access. This measures usability, not aesthetics.
Timing is one construction per seed after one warm-up per revision, alternating order. Runner and GC noise apply. No thresholds.
