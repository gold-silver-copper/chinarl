// Every type everywhere alike: neighbours in turn have one type after another.
STREW.choose = (world, tiles) => {
  const cell = i => { const x = Math.floor(i % WIDE / 20), y = Math.floor(i / WIDE / 20); return y * 100 + (y % 2 ? 99 - x : x); };
  const order = tiles.map((i, k) => [cell(i), k]).sort((a, b) => a[0] - b[0]), out = [];
  order.forEach(([, k], turn) => { out[k] = STREW.types[turn % STREW.types.length]; });
  return out;
};
