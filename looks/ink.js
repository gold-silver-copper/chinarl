// 水墨, Ink Wash. Ink on raw paper: washes pool and dry at their edges, brush characters
// bleed into the fibres, and the only colour is the cinnabar of danger.

addLook({
  key: 'ink', zh: '水墨', en: 'Ink Wash',
  map: 'brush', swell: 1.12, text: 'kai', snap: 1, vary: 0.1, rough: 15,
  sky: [[1.0, 1.0, 1.0], [0.8, 0.72, 0.66], [0.26, 0.28, 0.35]],
  lamp: [1.0, 0.62, 0.3], rain: 0x3c4248,
  words: {
    paper: 0xebe2cf, ink: 0x23201d, faint: 0x7d7466, foe: 0xb02a1c, friend: 0x40586a,
    gear: 0x6a4a2a, body: 0x5c3a34, deed: 0x23201d, place: 0x3f5f50, life: 0xb02a1c,
  },
  // [background, character]
  ground: {
    grass: [0xd9d2bd, 0xaca48e], sand: [0xeae0c8, 0xcfc3a6], shallow: [0xc4c8c2, 0x98a09c],
    water: [0x9ea8a8, 0x74807f], road: [0xe2d8c0, 0xb8ac92], soil: [0xcfc4ac, 0xa3977f],
    paddy: [0xc9ccbc, 0x98a08c], floor: [0xe4dac4, 0xc2b69c], rock: [0xb8b2a4, 0x8a8478],
    mountain: [0x8c8a84, 0x605e5a], snow: [0xf2eee2, 0xc8c6bc], bridge: [0xbcae94, 0x8a7c66],
    moss: [0xc4c2ac, 0x949278], wall: [0x6e6860, 0x4a4540], roof: [0x76726a, 0xaaa598],
  },
  thing: {
    pine: 0x22241f, bamboo: 0x2c3a2c, willow: 0x39402f, peach: 0x7a3a36, flower: 0xa85a50,
    boulder: 0x3a3834, lantern: 0xb4481c, fire: 0xb82a12, door: 0x3a2c20, table: 0x4a3a2a,
    bed: 0x4a3430, wine: 0x6a3c20, rice: 0x5a5830, well: 0x34383a, mushroom: 0x6a3c2c,
    buddha: 0x8a5a1c, reed: 0x4c5038, lotus: 0x9c4a50, incense: 0x6a5040,
  },
  // [character, what is behind it]
  who: {
    me: [0x0c0a09, 0xf4ecda], tiger: [0xb01c10, 0xf4ecda], merchant: [0x2c3c50, 0xf0e8d6],
    child: [0x50342c, 0xf0e8d6], dog: [0x3c3028, 0xf0e8d6], hen: [0x5a4a38, 0xf0e8d6],
    fish: [0x2a3c48, 0xd4d8d2], monk: [0x3a2a18, 0xf0e8d6], crane: [0x1c2428, 0xfaf6ea],
    ghost: [0x3a5a58, 0xe8ece4], ox: [0x201c1a, 0xe8e0cc], dragon: [0x080808, 0xe8dfca],
  },
  glsl: /* glsl */ `
const vec3 RAW = vec3(0.80, 0.72, 0.58);

float fibre(vec2 p) {
  return 0.94 + 0.05 * value_noise(p * vec2(0.05, 0.6)) + 0.05 * value_noise(p * vec2(0.7, 0.04) + 40.0) + 0.03 * hash2(floor(p));
}

vec3 ground(Tile c, vec2 g) {
  // A wash of the ground's own grey, uneven, darker where it dried.
  float pool = fbm(c.w / 95.0 + vec2(3.0, 9.0));
  vec3 dark = 1.0 - c.bg / RAW;
  // (What is dark already is laid on evenly.)
  float even = smoothstep(0.35, 0.7, luma(dark));
  vec3 wash = dark * mix(0.35 + 1.5 * smoothstep(0.25, 0.8, pool), 0.9 + 0.3 * pool, even);
  wash *= 1.0 + 0.8 * (1.0 - even) * smoothstep(0.035, 0.0, abs(pool - 0.52));
  wash += vec3(0.20, 0.19, 0.17) * edge(c, 0.3 + 0.5 * value_noise(c.w / 17.0)) * (c.kind >= ROCK ? 0.9 : 0.35);
  if (is_water(c.kind)) {
    float line = sin(c.w.y * 0.16 + 6.0 * fbm(c.w / 160.0 + now() * 0.03) + now() * 0.5);
    wash += vec3(0.16, 0.13, 0.11) * smoothstep(0.86, 1.0, line);
  }
  vec3 col = RAW * exp(-max(wash, vec3(0.0)) * 1.1);
  col = mix(col, vec3(0.42, 0.03, 0.015), 0.8 * c.blood * smoothstep(0.42, 0.6, fbm(c.w / 11.0)));
  // The brush: edges run into the paper, the heart of a stroke may be dry.
  float run = g.y + (value_noise(c.w / 2.6) - 0.5) * 1.7;
  float dry = 0.72 + 0.28 * smoothstep(0.25, 0.55, value_noise(c.w * vec2(0.10, 0.5)));
  float bleed = 0.20 * smoothstep(-5.0, 0.0, run);
  float stroke = smoothstep(-0.7, 0.7, run) * dry;
  float strong = c.thing > 0u ? 1.0 : 0.62;
  col = mix(col, c.fg, clamp(stroke * strong + bleed * (c.thing > 0u ? 1.0 : 0.2), 0.0, 1.0));
  vec3 shade = u.day.rgb + u.lamp.rgb * c.lamp * night();
  return col * shade;
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = u.day.rgb * 0.8 + 0.2 + u.lamp.rgb * q.lamp * night();
  float run = g.y + (value_noise(q.px / 2.4) - 0.5) * 1.5;
  if (q.kind == GLOW) return over(vec3(1.0, 0.72, 0.28), q.color.a * 0.8 * smoothstep(-6.0, 1.0, g.y));
  if (q.kind == RAIN || q.kind == MOTE) {
    vec3 dark = mix(q.color.rgb, RAW * 0.75, night() * 0.75);
    return over(dark, q.color.a * smoothstep(-1.0, 1.0, run) * 0.55);
  }
  if (q.kind == DRAGON) {
    // Broken ink, thick and thin, trailing cloud.
    float cloud = 0.75 * smoothstep(-8.0, -1.0, run);
    return over(mix(RAW * light * 1.05, vec3(0.006), smoothstep(-0.6, 0.8, run)), max(cloud, smoothstep(-0.6, 0.8, run)));
  }
  return creature(q, vec2(smoothstep(-0.6, 0.6, run), g.y), light, 7.0, vec3(0.75, 0.04, 0.02));
}

vec3 panel(vec2 px) {
  float seam = smoothstep(9.0, 0.0, px.x - u.view.z);
  return RAW * vec3(1.03, 1.03, 1.02) * (1.0 - 0.45 * seam);
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px) * fibre(px);
  if (on_map(px)) {
    // Unpainted paper drifts through as mist, and frames the painting.
    vec2 w = px + u.view.xy;
    float mist = smoothstep(0.52, 0.86, fbm(w / 300.0 + vec2(now() * 0.03, 1.0))) * (0.42 + 0.18 * rain());
    c = mix(c, RAW * u.day.rgb * 1.04, mist * 0.75 * smoothstep(120.0, 420.0, distance(w, u.me.xy)));
    vec2 q = abs(px / vec2(u.view.z, u.size.y) - 0.5) * 2.0;
    float rim = max(q.x, q.y) + 0.10 * (fbm(px / 60.0) - 0.5);
    c = mix(c, RAW * mix(vec3(1.0), u.day.rgb, 0.8), smoothstep(0.93, 1.03, rim) * 0.85);
    c += max(wide_at(px) - RAW * u.day.rgb, vec3(0.0)) * 0.25 * night();
  }
  return c;
}
`,
});
