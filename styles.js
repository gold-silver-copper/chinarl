// The peoples and schools of a world. Each is dealt its own geometry (the
// form of its walls, the pattern of its floors)
// and its own colours, and keeps to them in all it builds, so that whose a
// place is can be told by its shape.

const ROOFS = {
  azure: [0x2c6a9c, 0x4c90c4], jade: [0x2f8464, 0x50ac88], ink: [0x2a2c3c, 0x484c64], crimson: [0x96303c, 0xc4545c], violet: [0x5e4696, 0x846cc0],
  gold: [0xb87820, 0xf0b840], snow: [0xa8b4c8, 0xd4deec], clay: [0xa05c3c, 0xc8845c], teal: [0x1f7480, 0x40a0a8],
};
const PAINTS = {
  red: [0xa03038, 0xd05850], white: [0xb8b4b8, 0xdcd8dc], yellow: [0xb88838, 0xdcb060], grey: [0x5c6070, 0x848a9c], plum: [0x6c3c60, 0x98608c], moss: [0x4c6450, 0x74907a],
};
// What the four levels of a floor are laid in, and what an array glows.
const INLAYS = [
  { mosaic: [0x8c4048, 0xb46068], brocade: [0xb48838, 0xdcb458], array: [0x5c2018, 0xff9850] },
  { mosaic: [0x34687c, 0x5490a4], brocade: [0x88b0b8, 0xb4d4d8], array: [0x10405c, 0x58e0ff] },
  { mosaic: [0x3c7058, 0x5c9878], brocade: [0xa0b468, 0xc8d890], array: [0x144c38, 0x68ffb0] },
  { mosaic: [0x5c4884, 0x8068ac], brocade: [0xb098d0, 0xd4c0f0], array: [0x34205c, 0xc090ff] },
  { mosaic: [0x4c5468, 0x707a90], brocade: [0xc0c4cc, 0xe4e8f0], array: [0x283048, 0xe8f0ff] },
  { mosaic: [0x542838, 0x7c4050], brocade: [0x702838, 0xa04858], array: [0x4c0814, 0xff3450] },
];

const SCHOOLS = {
  crown: { roofs: ['gold'], paints: ['red'], inlays: [4, 1, 2], forms: ['square', 'octagon', 'round'], floors: ['rings', 'meander', 'petals', 'stars'] },
  dharma: { roofs: ['gold', 'crimson', 'clay', 'ink'], paints: ['yellow', 'red', 'white'], inlays: [0, 3, 1], forms: ['redented', 'square', 'round', 'octagon'], floors: ['petals', 'rings', 'carpet', 'stars'] },
  dao: { roofs: ['azure', 'jade', 'ink', 'teal'], paints: ['white', 'grey', 'moss'], inlays: [1, 2, 4], forms: ['octagon', 'round'], floors: ['crystal', 'chess', 'weave'] },
  sword: { roofs: ['snow', 'azure', 'teal', 'violet'], paints: ['white', 'grey'], inlays: [1, 4, 2], forms: ['round', 'octagon', 'star'], floors: ['crystal', 'stars', 'weave'] },
  cult: { roofs: ['ink', 'crimson', 'violet'], paints: ['plum', 'grey'], inlays: [5], forms: ['diamond', 'star', 'octagon'], floors: ['carpet', 'crystal', 'weave'] },
  letters: { roofs: ['ink', 'teal'], paints: ['white'], inlays: [4, 2], forms: ['square'], floors: ['chess', 'stars', 'rings'] },
};

// One of a school's own, by its number.
function makeStyle(seed, school, n) {
  const from = SCHOOLS[school], pick = (list, salt) => list[Math.floor(chance(seed, 90 + salt, n) * list.length)];
  const roof = pick(from.roofs, 0), paint = pick(from.paints, 1), inlay = INLAYS[pick(from.inlays, 2)];
  const floor = FLOORS[pick(from.floors, 4)];
  return {
    form: pick(from.forms, 3), floor,
    // What is laid at a tile of its floors, by its place about their middle.
    lay: (dx, dy) => ['slab', 'plaza', 'mosaic', 'brocade'][floor(dx, dy)],
    // (Over the colours that everything has: catalogue.js.)
    colors: { ...inlay, gilded: ROOFS[roof], palace: PAINTS[paint] },
  };
}

// A village repeats a few spans and one characteristic plan. Roofs vary
// by neighbourhood rather than by the order the houses went up in.
function villageStyle(p, site, facts) {
  const { x, y, w, h } = site, { cold, high, wood, warm } = facts;
  const hills = p.sum('alpine', x - 14, y - 14, w + 28, h + 28) > 60;
  const loess = p.sum('loess', x - 6, y - 6, w + 12, h + 12) > 300;
  const region = cold && wood > 200 ? 'forest' : hills || (high && cold) ? 'heights' : loess ? 'loess' : warm > 0.68 ? 'south' : 'plain';
  const [wall, roofs] = BUILT[region] ?? ['wall', ['tiles', 'tiles', 'thatch']];
  const spans = {
    forest: [[7, 5, 'hall'], [9, 6, 'hall'], [9, 8, 'ell']],
    heights: [[7, 7, 'octagon'], [7, 7, 'hall'], [6, 7, 'hall']],
    loess: [[9, 5, 'hall'], [11, 8, 'wings'], [9, 6, 'hall']],
    south: [[7, 7, 'octagon'], [9, 8, 'ell'], [11, 8, 'wings']],
    plain: [[9, 8, 'tee'], [9, 6, 'hall'], [11, 8, 'wings']],
  }[region];
  return {
    sizes: [...spans, [7, 6, 'hall'], [6, 5, 'hall'], [5, 5, 'octagon']],
    house: (u, v) => ({ wall, roof: roofs[hash(p.world.seed, 97, u >> 4, v >> 4) % roofs.length] }),
  };
}
