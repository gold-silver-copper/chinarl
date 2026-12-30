// After the judge's main.js: puts sixty types of goods on main's land by a
// rule, `STREW.choose`, which is given the tiles and tells each one's type.
const STREW = {
  types: THINGS.filter(t => t && !t.blocks && domainOf(t.zh) !== 'other' && !GROWN[t.zh]).slice(0, 60),
  many: 4000,
};
{
  const wild = World.prototype.wild;
  World.prototype.wild = function () {
    wild.call(this);
    const reached = this.joined(...this.places.sites[0].gate), tiles = [];
    for (let i = 0; i < this.thing.length; i++) {
      const t = this.thingAt(i), x = i % WIDE, y = (i - x) / WIDE;
      if (t && domainOf(t.zh) !== 'other' && !GROWN[t.zh]?.includes(this.groundAt(i).zh)) this.thing[i] = 0;
      if (y < DEEP && reached[i] && !this.thing[i] && !this.groundAt(i).wet && !this.places.links.has(i)) tiles.push(i);
    }
    const some = tiles.map(i => [chance(this.seed, 990, i), i]).sort((a, b) => a[0] - b[0]).slice(0, STREW.many).map(t => t[1]);
    STREW.choose(this, some).forEach((type, k) => { this.thing[some[k]] = type.n; });
  };
}
