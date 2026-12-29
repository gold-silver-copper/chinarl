// 像素, Cartridge. A twelve pixel bitmap face (Fusion Pixel) and nothing else: each of its
// pixels three wide, a tile exactly one character, flat colours, and one light
// to a tile. The shader only fills in colours.

addLook({
  key: 'pixel', zh: '像素', en: 'Cartridge',
  map: 'pixel', bitmap: 12, tile: 36, text: 'pixel', vary: 0, rough: 0,
  sky: [[1.0, 1.0, 1.0], [0.72, 0.48, 0.56], [0.16, 0.18, 0.4]],
  lamp: [1.7, 1.0, 0.42], rain: 0x73c8f0,
  words: {
    paper: 0x1a1c2c, ink: 0xf4f4f4, faint: 0x94b0c2, foe: 0xff5d6c, friend: 0x73eff7,
    gear: 0xffcd75, body: 0xef9d8f, deed: 0xffcd75, place: 0xa7f070, life: 0xff5d6c,
  },
  // [background, character]
  ground: {
    grass: [0x2a6a4a, 0x3f8a58], sand: [0xd8a868, 0xecc88a], shallow: [0x3f94c0, 0x68b8d8],
    water: [0x2f5ab0, 0x4a80d0], road: [0x8a6a5a, 0xa88470], soil: [0x6a4a44, 0x866058],
    paddy: [0x3a7a68, 0x58a080], floor: [0x5c4048, 0x785660], rock: [0x566c86, 0x7488a2],
    mountain: [0x3c4c6c, 0x5e7494], snow: [0xc8d8e4, 0xecf4f8], bridge: [0x8c5038, 0xb07050],
    moss: [0x225a48, 0x327a56], wall: [0x94707a, 0xb8949a], roof: [0x333c57, 0x505c7c],
  },
  thing: {
    pine: 0x5fd068, bamboo: 0xa7f070, willow: 0xc0e060, peach: 0xff9ab0, flower: 0xffc0d0,
    boulder: 0xa8bccc, lantern: 0xffe070, fire: 0xff8840, door: 0xf0a060, table: 0xc88858,
    bed: 0xe07070, wine: 0xffcd75, rice: 0xf0e060, well: 0x94b0c2, mushroom: 0xff8a68,
    buddha: 0xffe070, reed: 0xb8d070, lotus: 0xffa0d8, incense: 0xf0b080,
  },
  // [character, what is behind it]
  who: {
    me: [0xffffff, 0x1a1c2c], tiger: [0xffa030, 0x1a1c2c], merchant: [0xd8a0ff, 0x1a1c2c],
    child: [0xffd0a0, 0x1a1c2c], dog: [0xf0b070, 0x1a1c2c], hen: [0xffffff, 0x1a1c2c],
    fish: [0x73eff7, 0x1a1c2c], monk: [0xffcd75, 0x1a1c2c], crane: [0xffffff, 0x1a1c2c],
    ghost: [0xa0ffe8, 0x1a1c2c], ox: [0xc0c8d8, 0x1a1c2c], dragon: [0xffe070, 0xb13e53],
  },
  glsl: /* glsl */ `
// One light to a tile, in five steps.
vec3 steps(vec2 w) {
  float lamp = lamp_at((floor(w / u.size.z) + 0.5) * u.size.z);
  return u.day.rgb + u.lamp.rgb * floor(lamp * 5.0 + 0.5) / 5.0 * (0.1 + 0.9 * night());
}

vec3 ground(Tile c, vec2 g) {
  // What stands on the ground has it a shade darker behind.
  vec3 back = c.thing > 0u ? c.bg * 0.6 : c.bg;
  if (c.blood > 0.0) back = vec3(0.30, 0.02, 0.05);
  bool shines = c.thing == 7u || c.thing == 8u;
  vec3 light = steps(c.w);
  return g.x > 0.5 ? c.fg * (shines ? vec3(1.0) : light) : back * light;
}

vec4 figure(Figure q, vec2 g) {
  bool on = g.x > 0.5;
  if (q.kind == GLOW || q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb, on && q.color.a > 0.3 ? 1.0 : 0.0);
  // The character, and an outline one of its pixels thick.
  vec3 body = q.kind == ACTOR && q.param > 0.3 ? vec3(1.0, 0.1, 0.15) : q.color.rgb;
  return over(on ? body : q.back.rgb, g.y > -2.0 && q.color.a > 0.3 ? 1.0 : 0.0);
}

vec3 panel(vec2 px) {
  float d = min(min(px.x - u.view.z, u.size.x - px.x), min(px.y, u.size.y - px.y));
  return d >= 6.0 && d < 9.0 ? vec3(0.33, 0.44, 0.54) : vec3(0.0103, 0.0116, 0.0252);
}

vec3 finish(vec2 px) { return scene_at(px); }
`,
});
