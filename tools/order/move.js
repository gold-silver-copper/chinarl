// After a build's scripts and kinds.js: moves its movable things once a world
// is made. `MOVE.choose(m)` is told by a fake, and gives the new tile of each
// of `m.things`, or -1 to take it away.
const MOVE = { choose: null };
{
  const One = World;
  World = class extends One {
    constructor(seed) {
      super(seed);
      const at = (x, y) => y * WIDE + x, boxes = [...LEDGER.places(this)].map(p => p.box).sort((a, b) => b[2] * b[3] - a[2] * a[3]), box = new Int32Array(WIDE * HIGH).fill(-1);
      boxes.forEach(([x, y, w, h], n) => { for (let v = Math.max(y, 0); v < Math.min(y + h, HIGH); v++) for (let u = Math.max(x, 0); u < Math.min(x + w, WIDE); u++) box[at(u, v)] = n; });
      const words = new Map(LEDGER.things(this).map(t => [at(...t.at), t.word])), m = { seed, things: [], free: new Map(), wall: new Set(), place: [], side: [] };
      let n = 0;
      m.roll = () => { let t = Math.imul(seed + 77 ^ ++n * 0x9e3779b9, 0x85ebca6b); t = Math.imul(t ^ t >>> 13, 0xc2b2ae35); return ((t ^ t >>> 16) >>> 0) / 2 ** 32; };
      m.shuffled = list => { const out = [...list]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(m.roll() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; };
      const solid = (x, y) => { const t = this.tile(x, y); return t && t.is.blocks && !t.is.wet; };
      for (let i = 0; i < WIDE * HIGH; i++) {
        const x = i % WIDE, y = (i - x) / WIDE, t = this.tile(x, y), kind = t.on && ORDER.movable(words.get(i) ?? t.on.zh, t.house > 0);
        m.side[i] = t.house ? 0 : y < DEEP ? 1 : 2;
        m.place[i] = t.house ? `h${t.house}` : box[i] >= 0 ? `p${box[i]} ${m.side[i]}` : `${x / 50 | 0} ${y / 50 | 0} ${m.side[i]}`;
        // (What stands in water, on a road or on rock stays, as in order.mjs.)
        if (t.is.blocks || (t.on && !kind) || (!t.house && (t.is.wet || t.is.road || t.is.span))) continue;
        if (kind) m.things.push(i);
        m.free.has(m.place[i]) ? m.free.get(m.place[i]).push(i) : m.free.set(m.place[i], [i]);
        if (solid(x + 1, y) || solid(x - 1, y) || solid(x, y + 1) || solid(x, y - 1)) m.wall.add(i);
      }
      const were = m.things.map(i => this.thing[i]), to = MOVE.choose(m);
      for (const i of m.things) this.thing[i] = 0;
      to.forEach((i, k) => { if (i >= 0) this.thing[i] = were[k]; });
    }
  };
}
