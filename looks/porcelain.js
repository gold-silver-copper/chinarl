// 青花, Blue & White. Cobalt under a clear glaze: strokes darken where the pigment pools, the
// white has a blue shadow and a web of crackle, danger is copper red.

addLook({
  key: 'porcelain', zh: '青花', en: 'Blue & White',
  map: 'carved', swell: 1.05, text: 'kai', snap: 1, vary: 0.07, rough: 11,
  sky: [[1.0, 1.0, 1.0], [0.86, 0.8, 0.84], [0.36, 0.45, 0.7]],
  lamp: [1.05, 0.8, 0.52], rain: 0x5078b8,
  words: {
    paper: 0xeef3f6, ink: 0x16306e, faint: 0x6a84b0, foe: 0xb02c28, friend: 0x2c68a8,
    gear: 0x1c4a9c, body: 0x8a3a48, deed: 0x16306e, place: 0x2a7090, life: 0xb02c28,
  },
  // [background, character]
  ground: {
    grass: [0xdfe9ef, 0xa9c0da], sand: [0xf0f3f2, 0xccd8e2], shallow: [0xc6d9ea, 0x8fb0d4],
    water: [0x9dbbdd, 0x6a92c6], road: [0xf3f5f4, 0xc2d0de], soil: [0xe2e8ea, 0xb2c2d2],
    paddy: [0xd2e2ea, 0x98b6d2], floor: [0xf2f5f6, 0xcbd7e2], rock: [0xcfdae4, 0x94aac4],
    mountain: [0x7f9fcc, 0x4a70ac], snow: [0xf8fbfc, 0xc6d6e6], bridge: [0xd8e2ea, 0x9ab0cc],
    moss: [0xd2e0ea, 0x9cb6d2], wall: [0x5c80b8, 0x90aed4], roof: [0x4a70b0, 0x86a6d4],
  },
  thing: {
    pine: 0x143a80, bamboo: 0x1c4e98, willow: 0x2c60a4, peach: 0x3c5cac, flower: 0x4a74bc,
    boulder: 0x28508c, lantern: 0xb8602c, fire: 0xc03c20, door: 0x143474, table: 0x28508c,
    bed: 0x2c5494, wine: 0x1c4484, rice: 0x3a68a4, well: 0x20488c, mushroom: 0x3c60a0,
    buddha: 0x102c70, reed: 0x4474a8, lotus: 0x5078c0, incense: 0x4068a0,
  },
  // [character, what is behind it]
  who: {
    me: [0x081c58, 0xfcfefe], tiger: [0xa81c1c, 0xfcfefe], merchant: [0x143c8c, 0xfcfefe],
    child: [0x2850a0, 0xfcfefe], dog: [0x1c4484, 0xfcfefe], hen: [0x2c589c, 0xfcfefe],
    fish: [0x0c2c74, 0xd4e4f2], monk: [0x143880, 0xfcfefe], crane: [0x103078, 0xffffff],
    ghost: [0x2c6c94, 0xf4fafc], ox: [0x102c68, 0xfcfefe], dragon: [0x0a2468, 0xf4f9fc],
  },
  glsl: /* glsl */ `
const vec3 GLAZE = vec3(0.86, 0.92, 0.95);

// Cracks in the glaze: the seams between scattered cells.
float crackle(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float near = 9.0;
  float next = 9.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y));
      vec2 h = vec2(hash2(i + o), hash2(i + o + 57.0));
      float d = length(o + h - f);
      if (d < near) {
        next = near;
        near = d;
      } else if (d < next) next = d;
    }
  }
  return smoothstep(0.035, 0.0, next - near);
}

float gloss(vec2 p) {
  float d = (p.x * 0.8 + p.y) / 900.0 - fract(now() * 0.07) * 3.2 + 0.5;
  return exp(-d * d * 60.0);
}

vec3 ground(Tile c, vec2 g) {
  // A wash of thin cobalt, swept on in one direction.
  float sweep = fbm(c.w * vec2(0.006, 0.030));
  vec3 thin = GLAZE - c.bg;
  vec3 col = GLAZE - thin * (0.75 + 0.5 * sweep);
  if (is_water(c.kind)) {
    float wave = sin(c.w.y * 0.35 + 3.0 * sin(c.w.x * 0.035 + now() * 0.7));
    col = mix(col, vec3(0.10, 0.22, 0.58), 0.35 * smoothstep(0.80, 1.0, wave));
  }
  float rim = edge(c, 0.10);
  col = mix(col, vec3(0.045, 0.12, 0.42), 0.75 * smoothstep(0.35, 0.8, rim));
  // Heaped and piled: pigment darkest just inside the stroke's edge.
  float pooled = 1.0 - 0.45 * smoothstep(2.6, 0.3, g.y);
  float spot = 1.0 - 0.6 * smoothstep(0.72, 0.85, value_noise(c.w / 2.2));
  float bleed = smoothstep(-3.0, 0.5, g.y) * 0.16;
  vec3 stroke = c.fg * mix(1.5, 1.0, c.rnd) * pooled * spot;
  float strong = c.thing > 0u ? 1.0 : 0.8;
  col = mix(col, stroke, clamp(max(g.x * strong, bleed * strong), 0.0, 1.0));
  col = mix(col, vec3(0.42, 0.035, 0.03), 0.75 * c.blood * smoothstep(0.42, 0.58, fbm(c.w / 10.0)));
  return col * (u.day.rgb + u.lamp.rgb * c.lamp * night());
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = u.day.rgb * 0.55 + 0.45 + u.lamp.rgb * q.lamp * night() * 0.4;
  if (q.kind == GLOW) return over(vec3(1.0, 0.85, 0.5), q.color.a * max(g.x, 0.5 * smoothstep(-7.0, 1.0, g.y)));
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * light, q.color.a * g.x * 0.55);
  if (q.kind == DRAGON) {
    float pooled = 1.0 - 0.4 * smoothstep(4.0, 0.3, g.y);
    vec3 blue = mix(vec3(0.02, 0.06, 0.32), vec3(0.10, 0.26, 0.72), 0.5 + 0.5 * sin(q.param * 34.0 - now() * 6.0));
    return over(mix(GLAZE * light, blue * pooled, g.x), max(smoothstep(-6.5, -4.5, g.y), g.x));
  }
  // A creature is painted on its own white, ringed with a thin line.
  vec4 made = creature(q, vec2(g.x, g.y), light, 6.0, vec3(0.85, 0.06, 0.05));
  float ring = smoothstep(-6.4, -5.6, g.y) * smoothstep(-4.2, -5.0, g.y) * q.color.a;
  return mix(made, vec4(q.color.rgb * light, 1.0), ring * 0.7);
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  vec3 c = GLAZE * (0.98 - 0.05 * fbm(px / 200.0));
  // A border of lines and key-fret.
  vec3 blue = vec3(0.035, 0.10, 0.40);
  c = mix(c, blue, smoothstep(1.6, 0.8, abs(x - 5.0)) + smoothstep(1.0, 0.4, abs(x - 11.0)));
  return c;
}

vec3 finish(vec2 px) {
  vec2 place = on_map(px) ? px + u.view.xy : px;
  vec3 c = scene_at(px);
  float lit_here = clamp(luma(c) * 2.0, 0.0, 1.0);
  c = mix(c, c * vec3(0.62, 0.66, 0.70), crackle(place / 74.0) * 0.55 * lit_here);
  c += vec3(0.9, 0.96, 1.0) * gloss(px) * 0.07;
  if (on_map(px)) {
    c += max(wide_at(px) - 0.72, vec3(0.0)) * 0.25;
    // The bowl falls away at its rim.
    vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
    c *= mix(vec3(1.0), vec3(0.66, 0.76, 0.90), smoothstep(0.14, 0.5, dot(q, q)));
  }
  return c;
}
`,
});
