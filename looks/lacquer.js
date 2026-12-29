// 漆器, Lacquer & Gold. A carved box: cinnabar and black lacquer rubbed to a shine, things inlaid
// in gold and mother of pearl that catch a moving light.

addLook({
  key: 'lacquer', zh: '漆器', en: 'Lacquer & Gold',
  map: 'black', swell: 0.98, text: 'song', snap: 1, vary: 0.18, rough: 0,
  sky: [[1.0, 0.95, 0.9], [0.8, 0.58, 0.48], [0.34, 0.27, 0.3]],
  lamp: [2.0, 1.2, 0.5], rain: 0xd8b070,
  words: {
    paper: 0x140606, ink: 0xe8c070, faint: 0x9a6a3c, foe: 0xff5038, friend: 0x8cd0b4,
    gear: 0xffd878, body: 0xf09870, deed: 0xffe8b0, place: 0xb0d8a0, life: 0xe83820,
  },
  // [background, character]
  ground: {
    grass: [0x4a0e0a, 0x7a2414], sand: [0x8a3a18, 0xb0602c], shallow: [0x182428, 0x34504e],
    water: [0x0a1216, 0x20383c], road: [0x6a1a10, 0x943420], soil: [0x3c0e0a, 0x642016],
    paddy: [0x2a1c10, 0x54401e], floor: [0x5a120c, 0x82281a], rock: [0x241410, 0x463028],
    mountain: [0x120a0a, 0x3a2620], snow: [0x4c4034, 0x8a7860], bridge: [0x702410, 0xa04c24],
    moss: [0x380c0a, 0x5c2218], wall: [0x1c0a08, 0x54301c], roof: [0x0e0808, 0x342018],
  },
  thing: {
    pine: 0xc89840, bamboo: 0xd8b050, willow: 0xb89850, peach: 0xf0b0a0, flower: 0xf8d0c0,
    boulder: 0x8a7050, lantern: 0xffd870, fire: 0xff8030, door: 0xe0a848, table: 0xc08838,
    bed: 0xb87840, wine: 0xe8c070, rice: 0xe0c050, well: 0xa0b0a8, mushroom: 0xd89060,
    buddha: 0xffe080, reed: 0xa89048, lotus: 0xf0c0d0, incense: 0xd8a060,
  },
  // [character, what is behind it]
  who: {
    me: [0xfff4d0, 0x100404], tiger: [0xffc030, 0x180402], merchant: [0xb8f0e0, 0x100404],
    child: [0xf8d0a0, 0x100404], dog: [0xe0b878, 0x100404], hen: [0xf8e8c0, 0x100404],
    fish: [0xa8e8e0, 0x061014], monk: [0xf0c060, 0x100404], crane: [0xf4fffa, 0x100404],
    ghost: [0xa0f0e0, 0x040c0c], ox: [0xd0b898, 0x100404], dragon: [0xffe080, 0x200402],
  },
  glsl: /* glsl */ `
// A light passing slowly over the box; n tips the surface.
float shine(vec2 p, vec2 n, float tight) {
  vec2 at = vec2(u.view.z * (0.5 + 0.55 * sin(now() * 0.45)), u.size.y * (0.35 + 0.2 * cos(now() * 0.31)));
  vec2 d = (p - at) / 620.0 + n * 0.9;
  return exp(-dot(d, d) * tight);
}

vec3 inlay(vec3 c, vec2 p, vec2 n) {
  float leaf = 0.8 + 0.4 * value_noise(p / 5.0) + 0.3 * hash2(floor(p / 1.5));
  return c * leaf * (0.50 + 2.1 * shine(p, n, 2.2)) + vec3(1.0, 0.86, 0.6) * pow(shine(p, n * 1.5, 7.0), 3.0) * 0.5;
}

vec3 ground(Tile c, vec2 g) {
  vec2 px = c.w - u.view.xy;
  // Polished through coat on coat: streaks, and darker coats beneath.
  float coat = fbm(c.w * vec2(0.010, 0.022) + 3.0);
  vec3 col = c.bg * (0.65 + 0.75 * coat);
  if (is_water(c.kind)) {
    // Shell set in black.
    float s = hash2(floor(c.w / 7.0)) + 0.25 * sin(now() * 0.8 + c.w.x * 0.02);
    vec3 hue = 0.5 + 0.5 * cos(6.283 * (s + vec3(0.0, 0.25, 0.45)) + (c.w.x + c.w.y) * 0.012);
    col += hue * vec3(0.05, 0.13, 0.12) * step(0.55, hash2(floor(c.w / 7.0) + 9.0)) * (0.35 + 1.3 * shine(px, vec2(s - 0.5), 1.5));
  }
  // Ground characters are carved: lit on one wall, dark on the other.
  float wall = clamp(dot(c.n, vec2(-0.7, -0.7)), -1.0, 1.0) * smoothstep(-2.5, 0.0, g.y) * smoothstep(3.0, 0.0, g.y);
  if (c.thing == 0u) col = mix(col, c.fg, g.x * 0.55) * (1.0 + 0.55 * wall); else {
    col *= 1.0 - 0.6 * smoothstep(-4.0, 0.0, g.y);
    col = mix(col, inlay(c.fg, px, c.n) * (1.0 + 0.4 * wall), g.x);
  }
  col = mix(col, inlay(vec3(0.75, 0.42, 0.11), px, vec2(0.0)), 0.85 * smoothstep(0.4, 0.7, edge(c, 0.07)));
  col = mix(col, vec3(0.9, 0.06, 0.02) * 0.5, c.blood * smoothstep(0.45, 0.55, fbm(c.w / 10.0)) * 0.8);
  col *= u.day.rgb + u.lamp.rgb * c.lamp * (0.15 + 0.85 * night());
  // The varnish over everything.
  col += vec3(1.0, 0.9, 0.78) * pow(shine(px, vec2(coat - 0.5) * 0.8, 1.6), 3.0) * 0.035;
  if (c.thing == 7u || c.thing == 8u) col += c.fg * g.x * (0.4 + 1.6 * night());
  return col;
}

vec4 figure(Figure q, vec2 g) {
  if (q.kind == GLOW) return over(vec3(1.8, 1.1, 0.35), q.color.a * max(g.x, 0.35 * smoothstep(-7.0, 1.0, g.y)));
  if (q.kind == RAIN || q.kind == MOTE) return over(inlay(q.color.rgb, q.px, vec2(q.seed - 0.5)), q.color.a * g.x * 0.65);
  vec3 body = inlay(q.color.rgb, q.px, q.n) * 0.65 + q.color.rgb * 0.45;
  if (q.kind == DRAGON) {
    body = inlay(vec3(1.0, 0.66, 0.18), q.px, q.n) + vec3(1.0, 0.5, 0.1) * 0.7 * pow(0.5 + 0.5 * sin(q.param * 30.0 - now() * 8.0), 4.0);
  }
  if (q.kind == ACTOR) body = mix(body, vec3(2.4, 0.25, 0.08), q.param);
  float halo = smoothstep(-6.0, -2.5, g.y) * 0.95;
  return over(mix(q.back.rgb, body, g.x), max(halo, g.x) * q.color.a);
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  vec3 base = vec3(0.0085, 0.0022, 0.0018) * (0.7 + 0.8 * fbm(px * vec2(0.01, 0.02)));
  vec3 gold = inlay(vec3(0.70, 0.38, 0.09), px, vec2(0.0));
  vec2 inner = vec2(x - 14.0, min(px.y - 14.0, u.size.y - 14.0 - px.y));
  float frame = smoothstep(1.6, 0.6, abs(x - 14.0)) * step(0.0, inner.y) + smoothstep(1.6, 0.6, abs(inner.y)) * step(14.0, x) * step(x, 466.0) + smoothstep(1.6, 0.6, abs(x - 466.0)) * step(0.0, inner.y);
  return mix(base, gold, clamp(frame, 0.0, 1.0) * 0.8) + vec3(0.03, 0.02, 0.016) * pow(shine(px, vec2(0.0), 1.4), 3.0);
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px);
  if (on_map(px)) {
    c += max(soft_at(px) - 0.5, vec3(0.0)) * 0.45 + max(wide_at(px) - 0.2, vec3(0.0)) * 0.4;
    vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
    c *= 1.0 - 0.7 * dot(q, q);
  }
  return aces(c * 1.15);
}
`,
});
