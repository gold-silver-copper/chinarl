// What can be seen from a tile (symmetric shadowcasting, after Albert Ford:
// who I see sees me). Slopes are kept as whole numbers, so that nothing is
// lost to rounding. `opaque(x, y)` stops sight and is itself seen.

function lookAround(ox, oy, reach, opaque, seen) {
  seen(ox, oy);
  for (const [xx, xy, yx, yy] of [[1, 0, 0, 1], [1, 0, 0, -1], [0, 1, 1, 0], [0, -1, 1, 0]]) {
    const at = (col, depth) => [ox + col * xx + depth * xy, oy + col * yx + depth * yy];
    // Rows still to scan: how far off, and the slopes they lie between.
    const rows = [[1, [-1, 1], [1, 1]]];
    while (rows.length) {
      const [depth, [a, b], end] = rows.pop();
      if (depth > reach) continue;
      let start = [a, b], was = null;
      const [c, d] = end;
      const first = Math.floor((2 * depth * a + b) / (2 * b)), last = Math.ceil((2 * depth * c - d) / (2 * d));
      for (let col = first; col <= last; col++) {
        const wall = opaque(...at(col, depth));
        const between = col * start[1] >= depth * start[0] && col * d <= depth * c;
        if (wall || between) seen(...at(col, depth));
        const edge = [2 * col - 1, 2 * depth];
        if (was === true && !wall) start = edge;
        if (was === false && wall) rows.push([depth + 1, start, edge]);
        was = wall;
      }
      if (was === false) rows.push([depth + 1, start, end]);
    }
  }
}
