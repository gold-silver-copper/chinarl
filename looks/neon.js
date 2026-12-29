// 霓虹, Neon Rain. Every character a tube of light over wet black streets; the ground is a
// faint hum, danger burns magenta, and rain smears it all downwards.

addLook({
  key: 'neon', zh: '霓虹', en: 'Neon Rain',
  map: 'heavy', swell: 0.94, text: 'sans', snap: 1, vary: 0.35, rough: 0,
  sky: [[0.8, 0.82, 0.95], [0.62, 0.5, 0.8], [0.42, 0.4, 0.72]],
  lamp: [1.5, 0.55, 0.95], rain: 0x60d0ff,
  words: {
    paper: 0x07060d, ink: 0xd8e8ff, faint: 0x6a78a0, foe: 0xff3a80, friend: 0x40f0d0,
    gear: 0xffc840, body: 0xff8ab0, deed: 0xfff0a0, place: 0x60e0ff, life: 0xff3a60,
  },
  // [background, character]
  ground: {
    grass: [0x04120e, 0x0a3a28], sand: [0x14100a, 0x40341a], shallow: [0x06141c, 0x0e4458],
    water: [0x030b1a, 0x0c3468], road: [0x0c0c14, 0x2a2a42], soil: [0x0e0a0a, 0x302220],
    paddy: [0x06140e, 0x144a30], floor: [0x120c14, 0x38243c], rock: [0x0c0e12, 0x2c323c],
    mountain: [0x0a0c1a, 0x2c3468], snow: [0x10141e, 0x485a80], bridge: [0x160a10, 0x4c2030],
    moss: [0x04140c, 0x0c4428], wall: [0x140a1c, 0x602c78], roof: [0x0c0616, 0x3c1c60],
  },
  thing: {
    pine: 0x148454, bamboo: 0x2ca048, willow: 0xa0f060, peach: 0xff60b0, flower: 0xff90d0,
    boulder: 0x6070a0, lantern: 0xffb030, fire: 0xff6020, door: 0x40c0ff, table: 0x8060c0,
    bed: 0xa050d0, wine: 0xffd060, rice: 0x66701c, well: 0x40a0e0, mushroom: 0xff7050,
    buddha: 0xffe060, reed: 0x60c080, lotus: 0xff70e0, incense: 0xff9060,
  },
  // [character, what is behind it]
  who: {
    me: [0xffffff, 0x06060c], tiger: [0xff2a78, 0x10020a], merchant: [0xc080ff, 0x08040e],
    child: [0xffb070, 0x0c0604], dog: [0xe0a060, 0x0c0604], hen: [0xffe0a0, 0x0c0804],
    fish: [0x50f0ff, 0x021018], monk: [0xffc040, 0x0c0802], crane: [0xc0f0ff, 0x040a10],
    ghost: [0x60ffd8, 0x02100c], ox: [0x90a0c0, 0x06080c], dragon: [0xffd040, 0x140602],
  },
  glsl: /* glsl */ `
vec3 tube(vec3 c, vec2 g, float power) {
  float core = smoothstep(0.2, 1.8, g.y);
  float glow = exp(min(g.y, 0.0) * 0.55);
  return (c * (g.x * 1.6 + glow * 0.22) + vec3(1.0) * core * 0.45) * power;
}

vec3 ground(Tile c, vec2 g) {
  vec3 col = c.bg * (0.7 + 0.8 * fbm(c.w / 60.0));
  // Puddles: smooth black that keeps what light falls in it.
  float puddle = smoothstep(0.50, 0.60, fbm(c.w / 110.0 + 31.0)) * (0.4 + 0.6 * rain());
  col *= 1.0 - 0.6 * puddle;
  float hum = 0.85 + 0.3 * sin(now() * 1.2 + c.rnd * 40.0);
  if (is_water(c.kind)) hum *= 0.7 + 0.9 * smoothstep(0.2, 1.0, sin(c.w.x * 0.03 - c.w.y * 0.05 + now() * 2.0));
  float dead = step(0.985, c.rnd) * step(0.5, hash2(vec2(floor(now() * 14.0), c.rnd * 90.0)));
  if (c.thing > 0u) col += tube(c.fg, g, 1.0 - 0.8 * dead); else {
    col = mix(col, c.fg * hum, g.x * 0.9);
  }
  // Kerbs glow where one ground meets another.
  col += c.fg * smoothstep(0.55, 1.0, edge(c, 0.07)) * 0.9;
  col += vec3(0.6, 0.0, 0.10) * c.blood * smoothstep(0.45, 0.6, fbm(c.w / 9.0));
  col += (c.fg * 0.6 + 0.01) * u.lamp.rgb * c.lamp * (0.25 + 0.5 * night());
  return col * (0.55 + 0.6 * luma(u.day.rgb));
}

vec4 figure(Figure q, vec2 g) {
  if (q.kind == RAIN) return vec4(q.color.rgb * q.color.a * g.x * 0.6, 0.0);
  if (q.kind == MOTE || q.kind == GLOW) return vec4(tube(q.color.rgb, g, q.color.a * 0.8), 0.0);
  vec3 hue = q.color.rgb;
  float power = 1.35;
  if (q.kind == DRAGON) {
    float t = q.param * 5.0 - now() * 1.4;
    hue = 0.5 + 0.5 * cos(6.283 * (t * 0.35 + vec3(0.0, 0.33, 0.67)));
    hue = hue * hue * 1.3;
    power = 1.7;
  }
  if (q.kind == ACTOR) hue = mix(hue, vec3(3.0), q.param);
  float dark = smoothstep(-8.0, -2.0, g.y);
  return vec4(tube(hue, g, power) * q.color.a, dark * 0.9 * q.color.a);
}

vec3 panel(vec2 px) {
  float x = px.x - u.view.z;
  float rule = exp(-abs(x - 3.0) * 0.45);
  return vec3(0.0022, 0.0018, 0.0045) + vec3(1.0, 0.06, 0.38) * rule + vec3(0.0, 0.012, 0.02) * step(0.96, fract(px.y / 36.0)) * 0.4;
}

vec3 finish(vec2 px) {
  if (!on_map(px)) return scene_at(px) + max(soft_at(px) - 0.04, vec3(0.0)) * 0.5;
  vec2 w = px + u.view.xy;
  // Colours part a little toward the edges, as in cheap glass.
  vec2 q = px / vec2(u.view.z, u.size.y) - 0.5;
  vec2 part = q * 3.2 * dot(q, q) * 2.0;
  vec3 c = vec3(scene_at(px + part).r, scene_at(px).g, scene_at(px - part).b);
  // Wet ground doubles every light below itself.
  float wet = 0.18 + 0.6 * rain() + 0.12 * night();
  vec2 ripple = vec2((value_noise(w / 7.0 + now() * 1.5) - 0.5) * 9.0, 0.0);
  vec3 smear = vec3(0.0);
  for (int i = 1; i <= 5; i++) {
    smear += soft_at(px + ripple - vec2(0.0, 11.0 * float(i))) * (1.0 - float(i) / 6.5);
  }
  c += smear * 0.03 * wet;
  c += soft_at(px) * 0.20 + wide_at(px) * 0.24;
  vec3 haze = wide_at(px + vec2(0.0, 30.0)) * fbm(w / 200.0 + vec2(0.0, now() * 0.12));
  c += haze * 0.35;
  c *= 0.95 + 0.05 * sin(px.y * 2.1);
  c *= 1.0 - 0.8 * dot(q, q);
  return aces(c * 0.95);
}
`,
});
