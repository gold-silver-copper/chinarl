// 像素, Cartridge. A sixteen pixel bitmap face (GNU Unifont), a tile exactly one character;
// petals, smoke, rain and fireflies are an eight pixel one (Fusion Pixel) on
// the same grid. The shader only says what colour each of their pixels is.

addLook({
  key: 'pixel', zh: '像素', en: 'Cartridge',
  map: 'pixel', bitmap: 16, tiny: 'tiny', text: 'pixel', vary: 0, rough: 0,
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
// The face's own pixel at a place of the world, and its rank among sixteen:
// what is half there has the lower half of them on.
vec2 dot_at(vec2 w) { return floor(w / (u.size.z / 16.0)); }
float rank(vec2 at) {
  uvec2 q = uvec2(ivec2(at) & 3);
  uint a = q.x ^ q.y;
  return (float(((a & 1u) << 3u) | ((q.y & 1u) << 2u) | (a & 2u) | ((q.y & 2u) >> 1u)) + 0.5) / 16.0;
}

// Lamplight in six steps, one breaking up into the next.
vec3 steps(vec2 w) {
  vec2 at = dot_at(w);
  float lamp = floor(lamp_at((at + 0.5) * u.size.z / 16.0) * 6.0 + rank(at)) / 6.0;
  return u.day.rgb + u.lamp.rgb * lamp * (0.1 + 0.9 * night());
}

vec3 ground(Tile c, vec2 g) {
  // What stands on the ground has it a shade darker behind.
  vec3 back = c.thing > 0u ? c.bg * 0.6 : c.bg, fore = c.fg;
  vec2 at = dot_at(c.w);
  if (is_water(c.kind)) {
    // A glint goes along the water, over its characters and between them.
    float swell = sin(at.x * 0.09 + at.y * 0.05 + sin(at.y * 0.21) * 1.5 - floor(now() * 8.0) * 0.22);
    if (swell > 0.55 && c.thing == 0u) fore = mix(c.fg, vec3(0.75, 0.92, 1.0), 0.45);
    if (swell > 0.93 && mod(at.y, 5.0) < 1.0) back = c.fg;
  }
  if (c.blood > 0.0 && rank(at) < 0.75) back = vec3(0.30, 0.02, 0.05);
  bool shines = c.thing == 7u || c.thing == 8u;
  vec3 light = steps(c.w);
  return g.x > 0.5 ? fore * (shines ? vec3(1.0) : light) : back * light;
}

vec4 figure(Figure q, vec2 g) {
  bool on = g.x > 0.5;
  float there = rank(dot_at(q.px + u.view.xy));
  if (q.kind == GLOW) {
    // A firefly: brighter and dimmer, its light spilling one pixel round it.
    vec3 lit_ = mix(vec3(0.20, 0.42, 0.10), vec3(0.85, 1.0, 0.35), q.param);
    return on ? over(lit_, 1.0) : over(lit_ * 0.35, g.y > -2.0 && q.param > 0.6 ? 0.6 : 0.0);
  }
  // Petals, smoke and rain go pixel by pixel.
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * (0.35 + 0.65 * lit(q.lamp)), on && q.color.a * 1.35 > there ? 1.0 : 0.0);
  // The character, and an outline one of its pixels thick.
  vec3 body = q.color.rgb;
  if (q.kind == ACTOR && q.param > 0.3) body = q.param > 0.75 ? vec3(1.0) : vec3(1.0, 0.1, 0.15);
  if (q.kind == DRAGON) body = mix(vec3(1.0, 0.66, 0.10), vec3(1.0, 0.95, 0.70), step(0.55, sin(q.param * 34.0 - floor(now() * 12.0) * 0.8)));
  return over(on ? body : q.back.rgb, g.y > -2.0 && q.color.a > there ? 1.0 : 0.0);
}

vec3 panel(vec2 px) {
  float d = min(min(px.x - u.view.z, u.size.x - px.x), min(px.y, u.size.y - px.y));
  return d >= 6.0 && d < 9.0 ? vec3(0.33, 0.44, 0.54) : vec3(0.0103, 0.0116, 0.0252);
}

vec3 finish(vec2 px) { return scene_at(px); }
`,
});
