// Goods put down anywhere, each with a fluent tale: a field, a workshop and a
// road that are not there.
CONTROL.settle = function (world) {
  this.kept.set(world, new Map());
  this.clear(world);
  const some = (k, n) => Math.floor(chance(world.seed, 960, k, n) * WIDE * DEEP);
  for (let k = 0, laid = 0; laid < 700 && k < 9e5; k++) {
    const i = some(k, 0), r = this.list[some(k, 1) % this.list.length], [x, y] = this.xy(i);
    if (!world.site(x, y) || !this.free(world, i)) continue;
    const at = this.xy(some(k, 2)), shop = this.xy(some(k, 3)), steps = r.chain.map(([what, , out], j) => ({ do: what, at: shop, in: [j ? r.chain[j - 1][2] : r.material], out }));
    this.lay(world, i, r.key, { materials: [{ word: r.material, at }], steps, routes: [{ by: 'foot', path: [at, [shop[0], at[1]], shop] }, { by: 'foot', path: [shop, [x, shop[1]], [x, y]] }], maker: { at: shop }, owner: { at: [x, y], who: 'the house' }, condition: 'worn' });
    laid++;
  }
};
