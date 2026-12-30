// Goods put down anywhere, and then a true field, workshop and road found for
// each: every claim is right, and none of it is why the thing is there.
CONTROL.near = CONTROL.reach;
CONTROL.settle = function (world) {
  this.kept.set(world, new Map());
  this.clear(world);
  const some = (k, n) => Math.floor(chance(world.seed, 961, k, n) * WIDE * DEEP);
  for (let k = 0, laid = 0; laid < 400 && k < 9e5; k++) {
    const i = some(k, 0), r = this.list[some(k, 1) % this.list.length];
    if (!world.site(...this.xy(i)) || !this.free(world, i)) continue;
    const shop = this.nearest(world, i, r.chain.at(-1)[1]), chain = shop && this.chain(world, r, shop[0]);
    if (chain) (this.lay(world, i, r.key, this.finish(world, chain, i, [...shop[1], this.xy(i)])), laid++);
  }
};
