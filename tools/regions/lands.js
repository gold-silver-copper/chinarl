// Real regions: eight types are common everywhere; thirty have a home and thin
// out from it, and keep to land like that of their home; and twenty-two are
// rare, each in one small district. `staples.js` gives the eight more weight.
STREW.staple = 1.5;
STREW.reach = 150;
STREW.stray = 0.03;
STREW.choose = (world, tiles) => {
  const cell = i => Math.floor(i % WIDE / 50) + 12 * Math.floor(i / WIDE / 50), counts = {};
  for (let i = 0; i < WIDE * DEEP; i++) { const n = counts[cell(i)] ??= {}, { key, road, wall } = world.groundAt(i); if (!road && !wall && !world.house[i]) n[key] = (n[key] ?? 0) + 1; }
  const land = i => Object.entries(counts[cell(i)]).sort((a, b) => b[1] - a[1])[0][0];
  const homes = STREW.types.map((_, t) => tiles[Math.floor(chance(world.seed, 991, t) * tiles.length)]);
  return tiles.map(i => {
    const here = land(i), often = homes.map((h, t) => {
      const far = Math.hypot(i % WIDE - h % WIDE, Math.floor(i / WIDE) - Math.floor(h / WIDE));
      return t < 8 ? STREW.staple : t < 38 ? 5 * Math.exp(-far / STREW.reach) * (land(h) === here ? 1 : STREW.stray) : far < 45 ? 4 : 0;
    });
    let left = chance(world.seed, 992, i) * often.reduce((a, b) => a + b, 0);
    return STREW.types[Math.max(0, often.findIndex(w => (left -= w) < 0))];
  });
};
