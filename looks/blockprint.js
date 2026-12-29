// 年画, New Year Woodblock. A kitchen god print: flat festival colours inside a black key line, each
// block a little out of register, the paper showing where ink missed.

addLook({
  key: 'blockprint', zh: '年画', en: 'New Year Woodblock',
  map: 'poster', swell: 0.98, text: 'poster', snap: 1, vary: 0.06, rough: 8,
  sky: [[1.0, 1.0, 1.0], [0.95, 0.7, 0.62], [0.32, 0.32, 0.62]],
  lamp: [1.3, 0.9, 0.35], rain: 0x2468b0,
  words: {
    paper: 0xf4e4c0, ink: 0x1c1412, faint: 0x80604a, foe: 0xd01c1c, friend: 0x186848,
    gear: 0xb05800, body: 0xa82848, deed: 0x1c1412, place: 0x1c5aa0, life: 0xd01c1c,
  },
  // [background, character]
  ground: {
    grass: [0x9cc070, 0x80a858], sand: [0xf4d488, 0xe0ba68], shallow: [0x98cce0, 0x78b0cc],
    water: [0x5aa4d4, 0x4088bc], road: [0xf0dcb4, 0xd8bc8c], soil: [0xdcb078, 0xc09458],
    paddy: [0xb4d088, 0x94b468], floor: [0xf0c49c, 0xd8a47c], rock: [0xb8b4b0, 0x9a9490],
    mountain: [0x5c94b0, 0x40789a], snow: [0xfcf8ec, 0xd4dce0], bridge: [0xe08850, 0xc46c38],
    moss: [0x84b478, 0x6a9a60], wall: [0xe45848, 0xc03c30], roof: [0x3c6c88, 0x5a8caa],
  },
  thing: {
    pine: 0x187840, bamboo: 0x2c9c40, willow: 0x58a828, peach: 0xf06090, flower: 0xf88098,
    boulder: 0x707880, lantern: 0xffc020, fire: 0xf84818, door: 0xb04018, table: 0xb06028,
    bed: 0xd83c50, wine: 0xc83020, rice: 0xe8b010, well: 0x4878a0, mushroom: 0xe06030,
    buddha: 0xf8b818, reed: 0x78a030, lotus: 0xf870a8, incense: 0xd07838,
  },
  // [character, what is behind it]
  who: {
    me: [0x1a1010, 0xfffaf0], tiger: [0xb81010, 0xffd840], merchant: [0x58207c, 0xfff0d8],
    child: [0xa02820, 0xfff0d8], dog: [0x5c3414, 0xfff0d8], hen: [0x7c4408, 0xfffaf0],
    fish: [0xa82810, 0xc8ecf8], monk: [0x7c3c08, 0xffe8b0], crane: [0x182840, 0xffffff],
    ghost: [0x145c58, 0xe8fff4], ox: [0x2c2420, 0xf4e4d0], dragon: [0xc01410, 0xffd428],
  },
  glsl: /* glsl */ `
const vec3 SHEET = vec3(0.90, 0.78, 0.55);

const vec3 KEY = vec3(0.013, 0.008, 0.008);

// Where a block printed thin.
float printed(vec2 p, float seed) {
  float wood = value_noise(p * vec2(0.018, 0.42) + seed);
  float bare = smoothstep(0.70, 0.92, value_noise(p / 2.4 + seed * 3.0)) * smoothstep(0.45, 0.7, fbm(p / 75.0 + seed));
  return clamp(0.86 + 0.14 * wood - 0.55 * bare, 0.0, 1.0);
}

// Coverage of the glyph's colour block, laid a little down and right of the key.
float block(vec2 g, vec2 n) {
  return smoothstep(-0.6, 0.6, g.y + 0.4 - dot(clamp(n, vec2(-1.0), vec2(1.0)), vec2(1.5, 1.1)));
}

vec3 ground(Tile c, vec2 g) {
  vec3 col = mix(SHEET, c.bg, printed(c.w, float(c.kind)));
  if (is_water(c.kind)) {
    float s = 40.0;
    vec2 q = vec2(fract(c.w.x / s + 0.5 * floor(mod(c.w.y / s * 2.0, 2.0))) - 0.5, fract(c.w.y / s * 2.0) * 0.5 - 0.5);
    float r = length(q) + 0.012 * sin(now() * 2.0 + c.w.x * 0.02);
    float ring = smoothstep(0.035, 0.0, abs(r - 0.44)) + smoothstep(0.028, 0.0, abs(r - 0.29));
    col = mix(col, vec3(0.90, 0.93, 0.90), clamp(ring, 0.0, 1.0) * 0.65);
  }
  if (c.kind == ROOF || c.kind == WALL) col = mix(col, KEY, 0.5 * smoothstep(0.10, 0.02, fract(c.p.y * 2.0)));
  float rim = edge(c, 0.075);
  col = mix(col, KEY, smoothstep(0.40, 0.62, rim + 0.25 * (value_noise(c.w / 6.0) - 0.5)) * 0.92);
  col = mix(col, vec3(0.62, 0.015, 0.015), c.blood * step(0.5, fbm(c.w / 10.0)));
  if (c.thing > 0u) {
    // Colour inside, the black line round it.
    col = mix(col, KEY, smoothstep(-2.3, -1.4, g.y + 0.5 * (value_noise(c.w / 3.0) - 0.5)));
    col = mix(col, mix(SHEET, c.fg, printed(c.w, 40.0)), block(g, c.n));
  } else {
    col = mix(col, c.fg, block(g, c.n) * 0.85);
  }
  col *= u.day.rgb + u.lamp.rgb * c.lamp * night();
  if (c.thing == 7u || c.thing == 8u) col = mix(col, c.fg * 1.15, g.x * night());
  return col;
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = u.day.rgb * 0.35 + 0.65 + u.lamp.rgb * q.lamp * night() * 0.2;
  if (q.kind == GLOW) return over(vec3(1.0, 0.75, 0.1), q.color.a * step(-1.5, g.y));
  if (q.kind == RAIN || q.kind == MOTE) return over(mix(q.color.rgb, vec3(0.75, 0.85, 0.95), night() * 0.6), q.color.a * g.x);
  if (q.kind == DRAGON) {
    vec3 red = mix(vec3(0.70, 0.012, 0.012), vec3(0.02, 0.33, 0.12), step(0.35, sin(q.param * 34.0 - now() * 5.0)));
    float yellow = smoothstep(-5.0, -4.2, g.y);
    float line = smoothstep(-7.4, -6.6, g.y);
    vec3 c = mix(KEY, vec3(1.0, 0.66, 0.03), yellow);
    c = mix(c, red, block(g, q.n));
    return over(c * light, line);
  }
  // A sticker: a coloured ground, the line outside it.
  float line = smoothstep(-7.2, -6.4, g.y);
  float fill = smoothstep(-5.0, -4.2, g.y);
  vec3 c = mix(KEY, q.back.rgb, fill);
  float hurt = q.kind == ACTOR ? q.param : 0.0;
  c = mix(c, mix(q.color.rgb, vec3(1.0, 0.05, 0.02), hurt), g.x);
  return over(c * light, line * q.color.a);
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  vec3 c = mix(SHEET, vec3(0.92, 0.80, 0.56), 0.5);
  float d = min(min(x, u.size.x - px.x), min(px.y, u.size.y - px.y));
  vec3 red = mix(SHEET, vec3(0.70, 0.012, 0.012), printed(px, 5.0));
  c = mix(c, red, step(d, 13.0));
  return mix(c, KEY, step(abs(d - 15.0), 1.6) + step(d, 2.5));
}

vec3 finish(vec2 px) {
  float fibre = 0.95 + 0.04 * value_noise(px * vec2(0.5, 0.05)) + 0.03 * value_noise(px * vec2(0.06, 0.7) + 9.0);
  vec3 c = scene_at(px) * fibre;
  if (on_map(px)) c += max(wide_at(px) - 0.8, vec3(0.0)) * 0.2;
  return c;
}
`,
});
