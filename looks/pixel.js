// 像素, Cartridge. A twelve pixel bitmap face at three times its size, few colours, light in
// hard dithered steps: the roguelike a handheld never had.

addLook({
  key: 'pixel', zh: '像素', en: 'Cartridge',
  map: 'pixel', swell: 1, text: 'pixel', snap: 12, vary: 0.0, rough: 0,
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
const float DOT = 3.0;

float bayer(vec2 p) {
  uvec2 q = uvec2(ivec2(floor(p / DOT)) & ivec2(3));
  uint a = q.x ^ q.y;
  uint v = ((a & 1u) << 3u) | ((q.y & 1u) << 2u) | (a & 2u) | ((q.y & 2u) >> 1u);
  return (float(v) + 0.5) / 16.0;
}

// Light in five steps, dithered from one to the next.
vec3 steps(float lamp, vec2 at) {
  float l = floor(lamp * 5.0 + bayer(at)) / 5.0;
  return u.day.rgb + u.lamp.rgb * l * (0.1 + 0.9 * night());
}

vec3 ground(Tile c, vec2 g) {
  vec2 dot_at = floor(c.w / DOT);
  vec3 col = c.bg;
  // A few pixels out of place in every tile.
  float h = hash2(dot_at + 0.5);
  col = mix(col, c.fg, step(0.972, h));
  col *= 1.0 - 0.16 * step(h, 0.03);
  if (is_water(c.kind)) {
    float wave = sin(dot_at.x * 0.16 + floor(now() * 6.0) * 0.5 + sin(dot_at.y * 0.45) * 2.0);
    col = mix(col, c.fg, 0.7 * step(0.93, wave) * step(0.5, fract(dot_at.y / 5.0)));
    col = mix(col, vec3(0.80, 0.92, 0.98), step(0.5, edge(c, 0.14)));
  } else if (edge(c, 0.14) > 0.45) col *= 0.66;
  col = mix(col, vec3(0.42, 0.03, 0.06), c.blood * step(0.52, fbm(dot_at / 3.0)));
  if (c.thing > 0u) col *= 1.0 - 0.55 * step(-3.4, g.y);
  float water = c.kind == WATER ? 0.8 + 0.4 * step(0.0, sin(floor(now() * 4.0) + c.rnd * 40.0)) : 1.0;
  col = mix(col, c.fg * water, step(0.5, g.x));
  col *= steps(c.lamp, c.w);
  if (c.thing == 7u || c.thing == 8u) col = mix(col, c.fg, step(0.5, g.x));
  return col;
}

vec4 figure(Figure q, vec2 g) {
  float on = step(0.5, g.x);
  if (q.kind == GLOW) return over(vec3(0.75, 1.0, 0.4), on * step(0.35, q.color.a));
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * (0.4 + 0.6 * u.day.rgb), on * step(0.25, q.color.a) * 0.85);
  float ring = step(-3.4, g.y);
  vec3 body = q.color.rgb;
  if (q.kind == ACTOR) body = mix(body * max(steps(q.lamp, q.px), vec3(0.75)), vec3(1.0), step(0.3, q.param));
  if (q.kind == DRAGON) {
    body = mix(vec3(1.0, 0.75, 0.16), vec3(1.0, 0.95, 0.7), step(0.6, sin(q.param * 34.0 - floor(now() * 12.0) * 0.8)));
  }
  return over(mix(q.back.rgb, body, on), max(ring, on) * step(0.3, q.color.a));
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  float d = min(min(x, u.size.x - px.x), min(px.y, u.size.y - px.y));
  vec3 base = vec3(0.0103, 0.0116, 0.0252);
  if (d < 6.0) return vec3(0.0);
  if (d < 12.0) return vec3(0.33, 0.44, 0.54);
  if (d < 15.0) return vec3(0.093, 0.152, 0.24);
  return base;
}

vec3 finish(vec2 px) {
  vec3 c = srgb_encode(clamp(scene_at(px), vec3(0.0), vec3(1.0)));
  // Five bits a channel.
  c = floor(c * 31.0 + 0.5) / 31.0;
  return srgb_decode(c);
}
`,
});
