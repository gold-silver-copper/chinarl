// One world for every seed, with its goods dealt out again among their tiles.
{
  const One = World;
  World = class extends One {
    constructor(seed) {
      super(42);
      const kept = CONTROL.kept.get(this), tiles = [...kept.keys()], goods = tiles.map(i => [this.thing[i], kept.get(i)]);
      for (let k = tiles.length - 1; k > 0; k--) { const j = Math.floor(chance(seed, 970, k) * (k + 1)); [goods[k], goods[j]] = [goods[j], goods[k]]; }
      tiles.forEach((i, k) => { this.thing[i] = goods[k][0]; kept.set(i, goods[k][1]); });
      this.seed = seed;
    }
  };
}
