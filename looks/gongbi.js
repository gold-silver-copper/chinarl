// 青绿, Blue-Green Scroll. The mineral landscape of a Song court scroll: azurite peaks and malachite
// slopes on aged silk, every edge drawn again in gold.

addLook({
  key: 'gongbi', zh: '青绿', en: 'Blue-Green Scroll',
  map: 'kai', swell: 1, text: 'kai', snap: 1, vary: 0.22, rough: 10,
  sky: [[1.0, 0.98, 0.92], [0.86, 0.62, 0.46], [0.19, 0.24, 0.38]],
  lamp: [1.7, 1.05, 0.42], rain: 0xd8e4dc,
  words: {
    paper: 0xc4a067, ink: 0x2a1c10, faint: 0x6a4e2c, foe: 0xa02018, friend: 0x14506a,
    gear: 0x7a4a08, body: 0x7a2c20, deed: 0x3a2410, place: 0x1c5a44, life: 0xb02418,
  },
  // [background, character]
  ground: {
    grass: [0x5f9a78, 0x82b490], sand: [0xc6a468, 0xdcc088], shallow: [0x8fae9a, 0xb0c8b0],
    water: [0x5f8f96, 0x86b0b2], road: [0xbc9860, 0xd4b47e], soil: [0xa88450, 0xc2a068],
    paddy: [0x7fa67a, 0xa2c094], floor: [0xb48a58, 0xcaa472], rock: [0x4c8a84, 0x70a89e],
    mountain: [0x1f5c8c, 0x4a86b0], snow: [0xe6dcc0, 0xc4c4b0], bridge: [0x9c5a38, 0xc08058],
    moss: [0x3c8468, 0x60a486], wall: [0xd8c8a0, 0xb49c70], roof: [0x2c5870, 0x5a8aa0],
  },
  thing: {
    pine: 0x10402c, bamboo: 0x0e5a3a, willow: 0x2a6a34, peach: 0xb03a48, flower: 0xd8606c,
    boulder: 0x123a50, lantern: 0xf0c040, fire: 0xe04a18, door: 0x6a2414, table: 0x5a2c14,
    bed: 0x7a2820, wine: 0x6a2010, rice: 0x8a6a10, well: 0x20384a, mushroom: 0x8a3420,
    buddha: 0xe0b030, reed: 0x3a6a30, lotus: 0xd05878, incense: 0x7a3a20,
  },
  // [character, what is behind it]
  who: {
    me: [0x140c08, 0xf6e6b8], tiger: [0xa81808, 0xffe6a0], merchant: [0x3a1c58, 0xf6e6b8],
    child: [0x7a2414, 0xf6e6b8], dog: [0x4a2c14, 0xf6e6b8], hen: [0x6a4010, 0xf6e6b8],
    fish: [0xd84a20, 0x2c5a68], monk: [0x6a3408, 0xf6e6b8], crane: [0x203038, 0xfffaf0],
    ghost: [0x1c5a5a, 0xe8f0e0], ox: [0x2a1c14, 0xecd8a8], dragon: [0xffd860, 0x0c2c48],
  },
  glsl: /* glsl */ `
const vec3 GOLD = vec3(0.80, 0.50, 0.13);

float weave(vec2 p) {
  return 0.95 + 0.05 * sin(p.x * 2.1) * sin(p.y * 2.1) + 0.06 * (value_noise(p * vec2(0.02, 0.9)) - 0.5);
}

float glint(vec2 p) {
  return 0.75 + 0.6 * pow(0.5 + 0.5 * sin((p.x + p.y) * 0.006 - now() * 0.9), 6.0) + 0.25 * hash2(floor(p / 2.0));
}

vec3 ground(Tile c, vec2 g) {
  // Mineral pigment: ground coarse, laid thick at the crest and thin below.
  float thick = fbm(c.w / 85.0 + 7.0);
  vec3 col = c.bg * (0.72 + 0.60 * thick) * (0.93 + 0.14 * hash2(floor(c.w / 1.5)));
  if (c.kind == MOUNTAIN || c.kind == ROCK || c.kind == MOSS) {
    float ridge = fbm(vec2(c.w.x / 60.0, c.w.y / 150.0));
    col = mix(col, vec3(0.10, 0.36, 0.24), 0.65 * smoothstep(0.48, 0.70, ridge));
    col = mix(col, vec3(0.42, 0.28, 0.11), 0.6 * smoothstep(0.40, 0.25, ridge));
    col = mix(col, GOLD * glint(c.w), 0.55 * smoothstep(0.012, 0.0, abs(ridge - 0.48)));
  }
  if (is_water(c.kind)) {
    // Fish-scale waves, a hair of gold on each.
    float s = 30.0;
    float row = floor(c.w.y / (s * 0.4));
    float x = fract(c.w.x / s + 0.5 * (mod(row, 2.0)) + sin(now() * 0.6 + row) * 0.06) - 0.5;
    float r = length(vec2(x, (fract(c.w.y / (s * 0.4)) - 1.0) * 0.4));
    for (int i = 0; i < 2; i++) {
      col = mix(col, vec3(0.75, 0.72, 0.52), 0.30 * smoothstep(0.03, 0.0, abs(r - 0.42 + 0.13 * float(i))));
    }
  }
  col = mix(col, vec3(0.35, 0.02, 0.01), 0.8 * c.blood * smoothstep(0.4, 0.55, fbm(c.w / 10.0)));
  col = mix(col, GOLD * glint(c.w), 0.8 * smoothstep(0.35, 0.8, edge(c, 0.09)));
  if (c.thing > 0u) {
    // Coloured in, then outlined in gold.
    float ring = smoothstep(-2.6, -1.4, g.y) * (1.0 - g.x);
    col = mix(col, GOLD * glint(c.w) * 1.1, ring * 0.9);
    col = mix(col, c.fg * (1.0 + 0.5 * smoothstep(0.0, 3.0, g.y)), g.x);
  } else {
    col = mix(col, c.fg, g.x * 0.75);
  }
  col *= u.day.rgb + u.lamp.rgb * c.lamp * night();
  if (c.thing == 7u || c.thing == 8u) col += c.fg * g.x * night() * 1.2;
  return col;
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = u.day.rgb * 0.6 + 0.4 + u.lamp.rgb * q.lamp * night() * 0.5;
  if (q.kind == GLOW) return over(GOLD * 2.0, q.color.a * max(g.x, 0.4 * smoothstep(-7.0, 1.0, g.y)));
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * light, q.color.a * g.x * 0.6);
  if (q.kind == DRAGON) {
    vec3 sheen = GOLD * (1.3 + 1.2 * pow(0.5 + 0.5 * sin(q.param * 30.0 - now() * 7.0), 3.0));
    float ring = smoothstep(-5.0, -3.0, g.y);
    return over(mix(vec3(0.01, 0.07, 0.16), sheen, g.x), max(ring, g.x));
  }
  vec4 made = creature(q, g, light, 5.0, vec3(1.0, 0.1, 0.03));
  float ring = smoothstep(-5.0, -4.2, g.y) * smoothstep(-2.6, -3.4, g.y) * q.color.a;
  return mix(made, vec4(q.color.rgb * light, 1.0), ring * 0.8);
}

vec3 panel(vec2 px) {
  vec3 silk = vec3(0.55, 0.35, 0.135) * (0.86 + 0.28 * fbm(px / 190.0));
  float x = px.x - u.view.z;
  // A brocade border.
  vec2 k = abs(fract(vec2(x, px.y) / 14.0) - 0.5);
  float band = step(x, 14.0);
  vec3 cloth = mix(vec3(0.03, 0.09, 0.16), GOLD * glint(px), step(k.x + k.y, 0.28));
  return mix(silk, cloth, band);
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px) * weave(px);
  if (on_map(px)) {
    vec2 w = px + u.view.xy;
    // Bands of white cloud with a drawn rim.
    float f = fbm(vec2(w.x / 420.0 - now() * 0.025, w.y / 90.0));
    float cloud = smoothstep(0.66, 0.74, f);
    vec3 paler = vec3(0.80, 0.72, 0.54) * u.day.rgb;
    c = mix(c, paler, cloud * 0.55);
    c = mix(c, GOLD * glint(px) * u.day.rgb, 0.7 * smoothstep(0.010, 0.0, abs(f - 0.665)));
    c += max(wide_at(px) - 0.45, vec3(0.0)) * 0.45 * night();
    c *= 1.0 - 0.22 * smoothstep(0.55, 1.0, fbm(px / 330.0 + 21.0));
    vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
    c *= mix(vec3(1.0), vec3(0.72, 0.60, 0.44), smoothstep(0.16, 0.5, dot(q, q)));
  }
  return c;
}
`,
});
