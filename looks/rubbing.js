// 拓片, Stone Rubbing. A stele pressed into wet paper and dabbed with ink: characters are the
// paper left white, ruled in a grid, worn at the edges; one red seal.

addLook({
  key: 'rubbing', zh: '拓片', en: 'Stone Rubbing',
  map: 'black', swell: 0.92, text: 'song', snap: 1, vary: 0.25, rough: 0,
  sky: [[1.0, 1.0, 1.0], [0.84, 0.76, 0.7], [0.4, 0.42, 0.5]],
  lamp: [1.3, 0.78, 0.42], rain: 0xc8c4b8,
  words: {
    paper: 0x11100f, ink: 0xe8e0d0, faint: 0x8a8276, foe: 0xe04a30, friend: 0xb8c8c0,
    gear: 0xd8b880, body: 0xd89888, deed: 0xf4ecd8, place: 0xb0bca0, life: 0xd03a24,
  },
  // [background, character]
  ground: {
    grass: [0x1c1b19, 0x3c3a36], sand: [0x3a3631, 0x5c574f], shallow: [0x1a1e20, 0x3e4648],
    water: [0x0e1113, 0x2c3438], road: [0x34302b, 0x524c44], soil: [0x262320, 0x443f39],
    paddy: [0x1e201c, 0x42463c], floor: [0x2c2824, 0x4a443d], rock: [0x282624, 0x504c48],
    mountain: [0x161514, 0x4a4744], snow: [0x5a564f, 0x8a857a], bridge: [0x38302a, 0x5c5046],
    moss: [0x181a17, 0x363a32], wall: [0x4a453e, 0x7a7368], roof: [0x100f0e, 0x35322e],
  },
  thing: {
    pine: 0xb4b0a4, bamboo: 0xc4c4b4, willow: 0xb0b0a0, peach: 0xd0b8b0, flower: 0xdcc8c0,
    boulder: 0x98948a, lantern: 0xf0a850, fire: 0xf07838, door: 0xd0c0a8, table: 0xb8a890,
    bed: 0xb49c90, wine: 0xd0b490, rice: 0xc4bc98, well: 0xa8aca8, mushroom: 0xc8a898,
    buddha: 0xf0dcb0, reed: 0xa8a894, lotus: 0xdcc0c4, incense: 0xc8ac98,
  },
  // [character, what is behind it]
  who: {
    me: [0xfffaf0, 0x080706], tiger: [0xf04828, 0x0a0504], merchant: [0xd4dce0, 0x080706],
    child: [0xe8d4c0, 0x080706], dog: [0xd4c4b0, 0x080706], hen: [0xe8e0cc, 0x080706],
    fish: [0xb8ccd4, 0x080a0c], monk: [0xe4c898, 0x080706], crane: [0xffffff, 0x080706],
    ghost: [0xb0d4cc, 0x060a0a], ox: [0xc0b8ac, 0x080706], dragon: [0xfff0c8, 0x080404],
  },
  glsl: /* glsl */ `
const vec3 PAPER_WHITE = vec3(0.80, 0.74, 0.62);

// Where the pad touched: blotches of its round face, and the stone's grain.
float dab(vec2 p) {
  return 0.55 * fbm(p / 38.0) + 0.45 * fbm(p / 120.0 + 11.0);
}

vec3 ground(Tile c, vec2 g) {
  float pad = dab(c.w);
  vec3 col = c.bg * (0.45 + 1.15 * pad);
  // Pits the ink never reached.
  float grain = value_noise(c.w / 1.7);
  col = mix(col, PAPER_WHITE * 0.55, smoothstep(0.86, 0.97, grain) * smoothstep(0.35, 0.65, pad) * 0.7);
  // Cracks in the stele.
  float crack = abs(fbm(c.w / 230.0 + 3.0) - 0.5);
  col = mix(col, PAPER_WHITE * 0.6, smoothstep(0.0035, 0.0, crack) * 0.75 * smoothstep(0.5, 0.62, fbm(c.w / 310.0 + 77.0)));
  // The ruled grid.
  float line = min(min(c.p.x, 1.0 - c.p.x), min(c.p.y, 1.0 - c.p.y)) * u.size.z;
  col = mix(col, PAPER_WHITE * 0.30, smoothstep(1.1, 0.3, line) * (0.25 + 0.5 * grain));
  if (is_water(c.kind)) {
    float wave = sin(c.w.y * 0.40 + 2.2 * sin(c.w.x * 0.045 + now() * 0.8));
    col = mix(col, PAPER_WHITE * 0.16, smoothstep(0.86, 1.0, wave) * 0.8);
  }
  col = mix(col, PAPER_WHITE * 0.5, smoothstep(0.5, 0.9, edge(c, 0.06)) * 0.6 * step(0.3, grain));
  // Worn letters: the edge crumbles.
  float worn = g.y + (value_noise(c.w / 2.1) - 0.5) * 2.2 - 1.2 * smoothstep(0.62, 0.8, fbm(c.w / 26.0));
  float left = smoothstep(-0.5, 0.6, worn);
  float ink_on = 0.80 + 0.35 * grain;
  col *= 1.0 - 0.4 * smoothstep(-3.0, 0.0, g.y) * step(1.0, float(c.thing));
  col = mix(col, c.fg * ink_on, left * (c.thing > 0u ? 1.0 : 0.85));
  col = mix(col, vec3(0.55, 0.045, 0.02), c.blood * smoothstep(0.45, 0.55, fbm(c.w / 9.0)) * 0.85);
  col *= u.day.rgb + u.lamp.rgb * c.lamp * (0.1 + 0.9 * night());
  return col;
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = u.day.rgb * 0.4 + 0.6 + u.lamp.rgb * q.lamp * night() * 0.3;
  if (q.kind == GLOW) return over(vec3(1.0, 0.55, 0.2), q.color.a * max(g.x, 0.35 * smoothstep(-7.0, 1.0, g.y)));
  float worn = g.y + (value_noise(q.px / 2.1) - 0.5) * 1.3;
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * light, q.color.a * smoothstep(-0.5, 0.5, worn) * 0.5);
  if (q.kind == DRAGON) {
    // The one thing carved in relief.
    float side = clamp(dot(q.n, vec2(-0.7, -0.7)), -1.0, 1.0) * smoothstep(5.0, 0.0, g.y);
    vec3 white = PAPER_WHITE * (0.95 + 0.45 * side) * (0.75 + 0.4 * value_noise(q.px / 2.0));
    return over(mix(vec3(0.004), white, smoothstep(-0.5, 0.6, worn)), max(smoothstep(-7.0, -3.0, g.y), g.x));
  }
  return creature(q, vec2(smoothstep(-0.5, 0.6, worn), g.y), light, 6.5, vec3(0.9, 0.08, 0.03));
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  vec3 c = vec3(0.0055, 0.0050, 0.0046) * (0.6 + 1.0 * dab(px));
  c = mix(c, PAPER_WHITE * 0.45, smoothstep(0.955, 0.99, value_noise(px / 1.7)) * 0.25);
  float edge_line = smoothstep(1.6, 0.6, abs(x - 6.0)) + smoothstep(3.2, 2.2, abs(x - 14.0));
  return mix(c, PAPER_WHITE * 0.75, clamp(edge_line, 0.0, 1.0) * (0.5 + 0.5 * value_noise(px / 2.0)));
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px);
  if (on_map(px)) {
    // The sheet's own margin shows round the rubbing.
    float d = min(min(px.x, u.view.z - px.x), min(px.y, u.size.y - px.y)) - 13.0 * fbm(px / 20.0);
    vec3 sheet = PAPER_WHITE * (0.88 + 0.12 * value_noise(px * vec2(0.05, 0.6))) * (0.35 + 0.65 * u.day.rgb);
    c = mix(c, sheet, smoothstep(6.0, 0.0, d));
    c += max(wide_at(px) - 0.25, vec3(0.0)) * 0.4 * night();
  }
  return c * (0.96 + 0.08 * value_noise(px / 1.3));
}
`,
});
