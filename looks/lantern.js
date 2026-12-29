// 夜行, Lantern Road. Earth, water and leaf in their own colours: each ground's character sinks
// into it, and what moves or shines comes forward. Night belongs to the lamps.

addLook({
  key: 'lantern', zh: '夜行', en: 'Lantern Road',
  map: 'song', swell: 1, text: 'song', snap: 1, vary: 0.3, rough: 11,
  sky: [[1.05, 1.0, 0.92], [0.62, 0.42, 0.4], [0.085, 0.12, 0.24]],
  lamp: [2.3, 1.25, 0.48], rain: 0x9fc0d8,
  words: {
    paper: 0x14110e, ink: 0xe9dfcb, faint: 0x9a8d78, foe: 0xff6a4a, friend: 0x8fd0b8,
    gear: 0xf0c060, body: 0xe8a08a, deed: 0xf4d9a0, place: 0x9ccf7e, life: 0xe0483a,
  },
  // [background, character]
  ground: {
    grass: [0x2f4a24, 0x4c6e38], sand: [0xb39662, 0xcdb380], shallow: [0x4f8a8c, 0x7db4b0],
    water: [0x1d4c66, 0x3b7c98], road: [0x6e5a42, 0x8a7456], soil: [0x54402c, 0x705840],
    paddy: [0x3c5a48, 0x5a7f62], floor: [0x4a3626, 0x664c36], rock: [0x55544e, 0x74726a],
    mountain: [0x43474c, 0x6b7076], snow: [0xa9b6c0, 0xcfd9e0], bridge: [0x6a4226, 0x906040],
    moss: [0x29422c, 0x426440], wall: [0x6a625a, 0x968c80], roof: [0x283238, 0x46565e],
  },
  thing: {
    pine: 0x6fa860, bamboo: 0x9cc85a, willow: 0x9cc070, peach: 0xe58fa0, flower: 0xf0b8c0,
    boulder: 0x9a978c, lantern: 0xffc860, fire: 0xff8a30, door: 0xc08850, table: 0xa87848,
    bed: 0xb0604c, wine: 0xd8b070, rice: 0xd8c860, well: 0x9aa0a0, mushroom: 0xd88a60,
    buddha: 0xf0cc70, reed: 0xa8b070, lotus: 0xf0a0c0, incense: 0xd0a080,
  },
  // [character, what is behind it]
  who: {
    me: [0xfff6e0, 0x120c08], tiger: [0xffa030, 0x1a0c04], merchant: [0xd8c0f0, 0x120c14],
    child: [0xffd0a0, 0x140c08], dog: [0xe0b080, 0x140c08], hen: [0xf0e0c0, 0x140c08],
    fish: [0xb0e0f0, 0x0c2030], monk: [0xf0b060, 0x140c08], crane: [0xffffff, 0x101418],
    ghost: [0xb8f0e8, 0x081418], ox: [0xb0a8a0, 0x100c0a], dragon: [0xffd860, 0x2a1004],
  },
  glsl: /* glsl */ `
vec3 ground(Tile c, vec2 g) {
  vec3 earth = c.bg * (0.78 + 0.44 * fbm(c.w / 70.0)) * (0.94 + 0.12 * hash2(floor(c.w)));
  vec3 ink = c.fg;
  if (is_water(c.kind)) {
    float swell = sin(c.w.x * 0.045 + c.w.y * 0.02 + now() * 1.3 + 5.0 * fbm(c.w / 130.0 + now() * 0.05));
    earth *= 1.0 + 0.16 * swell;
    ink *= 1.0 + 0.55 * swell;
    // Lamps lie broken on the water.
    earth += u.lamp.rgb * c.lamp * night() * 0.05 * smoothstep(0.6, 1.0, swell);
    earth += vec3(0.25, 0.35, 0.4) * edge(c, 0.22) * 0.35;
  }
  if (c.kind == SNOW) earth += vec3(0.08) * step(0.985, hash2(floor(c.w / 2.0)));
  if (c.kind == ROOF) earth *= 0.75 + 0.5 * abs(sin(c.p.y * 9.4));
  earth = mix(earth, vec3(0.12, 0.004, 0.002), c.blood * smoothstep(0.35, 0.65, fbm(c.w / 9.0)));
  float wet = 1.0 - 0.28 * rain();
  vec3 col = earth * wet;
  if (c.thing > 0u) {
    // What stands up throws a little dark round itself.
    col *= 1.0 - 0.55 * smoothstep(-6.0, 0.0, g.y);
    col = mix(col, ink * (0.8 + 0.35 * smoothstep(0.9, 0.1, c.p.y)), g.x);
  } else {
    col = mix(col, ink * wet, g.x * 0.85);
  }
  col *= lit(c.lamp);
  if (c.thing == 7u || c.thing == 8u) col += c.fg * g.x * (0.6 + 2.6 * night()) * flicker(c.w);
  return col;
}

vec4 figure(Figure q, vec2 g) {
  if (q.kind == GLOW) return over(vec3(0.9, 1.0, 0.35) * 2.4, q.color.a * max(g.x, 0.5 * smoothstep(-7.0, 1.0, g.y)));
  if (q.kind == RAIN || q.kind == MOTE) return over(q.color.rgb * (lit(q.lamp) * 0.8 + 0.08), q.color.a * g.x * 0.7);
  if (q.kind == POP) return creature(q, g, vec3(1.5), 5.0, vec3(0.0));
  if (q.kind == DRAGON) {
    float scale = 0.8 + 0.6 * sin(q.param * 40.0 - now() * 9.0) * 0.5;
    vec4 c = creature(q, g, vec3(1.3 * scale), 6.0, vec3(0.0));
    return c + vec4(vec3(1.0, 0.42, 0.08) * 0.35 * smoothstep(-8.0, 0.0, g.y) * (1.0 - g.x), 0.0);
  }
  return creature(q, g, lit(q.lamp) * 0.65 + 0.4, 6.0, vec3(3.0, 0.3, 0.12));
}

vec3 panel(vec2 px) {
  vec3 paper = vec3(0.0062, 0.0048, 0.0040) * (0.8 + 0.5 * fbm(px / vec2(220.0, 14.0)));
  float rule = smoothstep(2.0, 0.0, abs(px.x - u.view.z - 2.0));
  return paper + vec3(0.20, 0.10, 0.035) * rule;
}

vec3 finish(vec2 px) {
  vec3 c = scene_at(px);
  if (!on_map(px)) return c;
  vec2 w = px + u.view.xy;
  // Mist, thicker at night and in the rain, lit by what is in it.
  float mist = smoothstep(0.42, 0.85, fbm(w / 260.0 + vec2(now() * 0.05, 0.0))) * (0.10 + 0.22 * night() + 0.25 * rain());
  c = mix(c, wide_at(px) * 0.9 + u.day.rgb * vec3(0.10, 0.13, 0.16), mist);
  c += max(soft_at(px) - 0.35, vec3(0.0)) * 0.35 + max(wide_at(px) - 0.18, vec3(0.0)) * 0.5;
  vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
  c *= 1.0 - 0.75 * dot(q, q);
  return aces(c * 1.05);
}
`,
});
