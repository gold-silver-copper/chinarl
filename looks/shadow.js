// 皮影, Shadow Puppets. Dyed hide held against a lamp behind a cloth: the light is on the far
// side of everything, warm at the middle and gone at the edges.

addLook({
  key: 'shadow', zh: '皮影', en: 'Shadow Puppets',
  map: 'poster', swell: 0.98, text: 'carved', snap: 1, vary: 0.16, rough: 9,
  sky: [[1.0, 0.86, 0.62], [0.88, 0.52, 0.3], [0.4, 0.25, 0.22]],
  lamp: [1.1, 0.62, 0.24], rain: 0x5a2c10,
  words: {
    paper: 0x1c0c06, ink: 0xf4cc88, faint: 0xa06c3c, foe: 0xff5a30, friend: 0x8cc878,
    gear: 0xffb848, body: 0xe88860, deed: 0xffe0a0, place: 0xa8c870, life: 0xf04424,
  },
  // [background, character]
  ground: {
    grass: [0xb8a050, 0x968038], sand: [0xf0c880, 0xd4a860], shallow: [0x9cb088, 0x7c9470],
    water: [0x6c9488, 0x507a70], road: [0xe4b468, 0xc49450], soil: [0xc48c4c, 0xa47038],
    paddy: [0xa8a854, 0x888a3c], floor: [0xd89c58, 0xb88040], rock: [0xa88458, 0x8a683e],
    mountain: [0x7a5a48, 0x5a3e30], snow: [0xf4dcb0, 0xd0b080], bridge: [0xb06838, 0x8e4c24],
    moss: [0x8c8c40, 0x70702c], wall: [0x6a3420, 0x8c5030], roof: [0x4a2418, 0x6c3c26],
  },
  thing: {
    pine: 0x24401c, bamboo: 0x2c5420, willow: 0x3c5c20, peach: 0x9c2430, flower: 0xb83840,
    boulder: 0x3c2a20, lantern: 0xc84810, fire: 0xd82c08, door: 0x4c1c10, table: 0x4a2414,
    bed: 0x6c1c1c, wine: 0x6c2410, rice: 0x6a5410, well: 0x2c3430, mushroom: 0x7c2c18,
    buddha: 0x8c4c08, reed: 0x4c5820, lotus: 0xa02c50, incense: 0x6c3018,
  },
  // [character, what is behind it]
  who: {
    me: [0x140604, 0xffe8b0], tiger: [0x8c1004, 0xffe0a0], merchant: [0x34184c, 0xffe8b0],
    child: [0x601c0c, 0xffe8b0], dog: [0x38200c, 0xffe8b0], hen: [0x5c3408, 0xffe8b0],
    fish: [0x0c3838, 0xc4d4a0], monk: [0x4c2404, 0xffe8b0], crane: [0x182028, 0xfff4d0],
    ghost: [0x0c4c44, 0xf0f0c0], ox: [0x1c1008, 0xf4d8a0], dragon: [0x480c04, 0xffd070],
  },
  glsl: /* glsl */ `
vec3 behind(vec2 px) {
  // The lamp hangs behind the cloth, a little above the middle.
  vec2 at = vec2(u.view.z * 0.5 + 12.0 * sin(now() * 1.1), u.size.y * 0.44 + 8.0 * sin(now() * 1.7));
  float d = distance(px, at) / 760.0;
  float flame = 0.93 + 0.05 * sin(now() * 9.0) * sin(now() * 13.7) + 0.03 * sin(now() * 23.0);
  return mix(vec3(1.35, 1.08, 0.70), vec3(0.42, 0.13, 0.035), smoothstep(0.05, 1.12, d)) * flame;
}

float cloth(vec2 p) {
  return 0.95 + 0.05 * sin(p.x * 1.57) * sin(p.y * 1.57) + 0.05 * (fbm(p / 60.0) - 0.5);
}

vec3 ground(Tile c, vec2 g) {
  // Hide of uneven thickness, dyed; light comes through what is thin.
  float hide = 0.72 + 0.55 * fbm(c.w / 48.0);
  vec3 through = c.bg * hide;
  if (is_water(c.kind)) through *= 1.0 + 0.28 * sin(c.w.y * 0.13 + 2.6 * sin(c.w.x * 0.028 + now() * 0.9) + now());
  // Seams where two pieces are stitched, with pricked holes along them.
  float seam = edge(c, 0.10);
  through *= 1.0 - 0.62 * smoothstep(0.25, 0.7, seam);
  float along = (c.edges & 10u) != 0u ? c.w.y : c.w.x;
  through = mix(through, vec3(1.0, 0.85, 0.55), smoothstep(0.55, 0.8, seam) * smoothstep(0.30, 0.15, abs(fract(along / 13.0) - 0.5)) * 0.8);
  if (c.thing > 0u) {
    // Cut leather: opaque at the rim, coloured light in the body.
    vec3 body = mix(c.fg, c.fg * 3.2, smoothstep(0.6, 3.0, g.y));
    through = mix(through * (1.0 - 0.35 * smoothstep(-5.0, 0.0, g.y)), body, g.x);
  } else {
    through = mix(through, c.fg * hide, g.x * 0.8);
  }
  through = mix(through, vec3(0.45, 0.02, 0.01), 0.8 * c.blood * smoothstep(0.42, 0.56, fbm(c.w / 10.0)));
  vec3 col = through * behind(c.w - u.view.xy) * (u.day.rgb + u.lamp.rgb * c.lamp * night() * 1.3);
  if (c.thing == 7u || c.thing == 8u) col += vec3(1.0, 0.36, 0.06) * g.x * (0.3 + 0.9 * night());
  return col;
}

vec4 figure(Figure q, vec2 g) {
  vec3 light = behind(q.px) * (u.day.rgb + 0.25 + u.lamp.rgb * q.lamp * night());
  if (q.kind == GLOW) return over(vec3(1.5, 0.75, 0.22), q.color.a * max(g.x, 0.5 * smoothstep(-7.0, 1.0, g.y)));
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * light, q.color.a * g.x * 0.6);
  if (q.kind == DRAGON) {
    vec3 jewel = mix(vec3(0.75, 0.05, 0.02), vec3(0.03, 0.34, 0.16), 0.5 + 0.5 * sin(q.param * 34.0 - now() * 5.0));
    vec3 body = mix(vec3(0.02, 0.006, 0.003), jewel * 1.7, smoothstep(0.4, 2.6, g.y));
    return over(mix(vec3(1.0, 0.72, 0.32) * light, body * (light + 0.25), g.x), max(smoothstep(-6.0, -4.0, g.y) * 0.95, g.x));
  }
  // A puppet: light cut out all round it, dark within.
  return creature(q, g, light, 6.0, vec3(1.6, 0.12, 0.03));
}

vec3 panel(vec2 px) {
  // The wooden stage beside the cloth.
  float x = px.x - u.view.z;
  float grain = fbm(px * vec2(0.055, 0.004) + 2.0);
  vec3 wood = vec3(0.017, 0.0052, 0.0022) * (0.55 + 1.0 * grain);
  vec3 glow = exp(-x / 60.0) * vec3(0.055, 0.020, 0.005);
  return (wood + glow) * smoothstep(-2.0, 8.0, x);
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px);
  if (on_map(px)) {
    // Pressed to the cloth it is sharp; toward the edges it lifts away.
    vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
    c = mix(c, soft_at(px), smoothstep(0.17, 0.60, dot(q, q)) * 0.8);
    c *= cloth(px);
    c += max(wide_at(px) - 0.35, vec3(0.0)) * vec3(0.40, 0.26, 0.12);
    c *= 1.0 - 0.9 * smoothstep(0.22, 0.55, dot(q, q));
  }
  return c;
}
`,
});
