// A scene drawn: the map in one pass over the picture, the figures over it,
// two blurs of that, and the look's finish over it all.

const HEAD = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

struct Frame {
  vec4 size;  // width, height, tile, seconds
  vec4 view;  // the map's top left in the world (pixels), map width, map height
  vec4 sky;   // night 0..1, rain 0..1, columns, rows
  vec4 me;    // where I am, and the dragon's head (world pixels)
  vec4 day;   // daylight
  vec4 lamp;  // lamplight
};
uniform Frame u;
uniform float scale;  // device pixels to a CSS pixel
uniform float rough;  // how far one natural ground runs into the next, pixels
uniform float vary;   // how much a ground's colour drifts from place to place
uniform usampler2D cells;
uniform sampler2D atlas, scene, soft, wide;

const uint ${GROUNDS.map((g, i) => `${g.toUpperCase()} = ${i}u`).join(', ')};
const uint ${Object.entries(KIND).map(([k, i]) => `${k.toUpperCase()} = ${i}u`).join(', ')};

// A tile, and the pixel of it being drawn.
struct Tile {
  uint kind;     // GRASS ... ROOF
  uint thing;    // 0 for none, else 1 + the thing
  uint edges;    // another kind of ground to the 1 north, 2 east, 4 south, 8 west
  float blood;
  vec3 fg, bg;
  float lamp;    // lamplight here 0..1, smooth across tiles, my own light in it
  float rnd;     // its own number 0..1
  vec2 p;        // in the ground's tile, 0..1 (its edges run raggedly)
  vec2 w;        // in the world, pixels
  vec2 n;        // which way the character's edge distance grows
};

struct Figure {
  uint kind;
  vec4 color, back;
  float param;   // hurt (ACTOR), age 0..1 (MOTE, POP), place along the body (DRAGON)
  float seed;
  vec2 px;       // on the screen
  vec2 p;        // in the figure, 0..1
  float lamp;
  vec2 n;
};

vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
vec3 srgb_encode(vec3 c) {
  return mix(1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, c * 12.92, lessThanEqual(c, vec3(0.0031308)));
}
vec3 srgb_decode(vec3 c) {
  return mix(pow((max(c, 0.0) + 0.055) / 1.055, vec3(2.4)), c / 12.92, lessThanEqual(c, vec3(0.04045)));
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }

float hash2(vec2 p) {
  vec2 q = fract(p * vec2(0.1031, 0.1030));
  q += dot(q, q.yx + 33.33);
  return fract((q.x + q.y) * q.x);
}
float value_noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), s = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), s.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), s.x), s.y);
}
float fbm(vec2 p) {
  return value_noise(p) * 0.5 + value_noise(p * 2.03 + 17.1) * 0.27 + value_noise(p * 4.1 + 5.3) * 0.15 + value_noise(p * 8.3 + 9.7) * 0.08;
}

float night() { return u.sky.x; }
float rain() { return u.sky.y; }
float now() { return u.size.w; }
bool is_water(uint k) { return k == WATER || k == SHALLOW; }
bool on_map(vec2 px) { return px.x < u.view.z; }

float flicker(vec2 at) {
  return 0.92 + 0.08 * sin(now() * 7.0 + at.x * 0.013) * sin(now() * 11.3 + at.y * 0.017);
}
float lamp_of(ivec2 cell) {
  ivec2 c = clamp(cell, ivec2(0), ivec2(u.sky.zw) - 1);
  return float(texelFetch(cells, ivec2(c.x * 2 + 1, c.y), 0).g) / 255.0;
}
// Lamplight at a point of the world: the lamps', mine at night, the dragon's.
float lamp_at(vec2 w) {
  vec2 q = w / u.size.z - 0.5, f = fract(q);
  ivec2 i = ivec2(floor(q));
  float lamps = mix(mix(lamp_of(i), lamp_of(i + ivec2(1, 0)), f.x), mix(lamp_of(i + ivec2(0, 1)), lamp_of(i + ivec2(1, 1)), f.x), f.y);
  float mine = 0.55 * night() * (1.0 - smoothstep(0.0, 5.0, distance(w, u.me.xy) / u.size.z));
  float dragon = 0.8 * (1.0 - smoothstep(0.0, 8.0, distance(w, u.me.zw) / u.size.z));
  return clamp((1.0 - (1.0 - lamps) * (1.0 - mine) * (1.0 - dragon)) * flicker(w), 0.0, 1.0);
}
// Daylight and lamplight on something lit \`lamp\`.
vec3 lit(float lamp) { return u.day.rgb + u.lamp.rgb * lamp * (0.15 + 0.85 * night()); }

// 0 in the tile, 1 at an edge with another kind of ground, over \`reach\` of a tile.
float edge(Tile c, float reach) {
  float e = 0.0;
  if ((c.edges & 1u) != 0u) e = max(e, 1.0 - c.p.y / reach);
  if ((c.edges & 2u) != 0u) e = max(e, 1.0 - (1.0 - c.p.x) / reach);
  if ((c.edges & 4u) != 0u) e = max(e, 1.0 - (1.0 - c.p.y) / reach);
  if ((c.edges & 8u) != 0u) e = max(e, 1.0 - c.p.x / reach);
  return clamp(e, 0.0, 1.0);
}

vec2 ink_at(vec2 at) {
  vec2 t = textureLod(atlas, at * scale / ${ATLAS}.0, 0.0).rg;
  return vec2(t.r, (t.g - 0.5) * ${2 * PAD}.0);
}
// Which way the distance to the ink's edge grows.
vec2 slope(vec2 at, float d) {
  return vec2(ink_at(at + vec2(1, 0)).y - d, ink_at(at + vec2(0, 1)).y - d);
}
vec2 turned(vec2 px) { return vec2(px.x / u.size.x, 1.0 - px.y / u.size.y); }
vec3 scene_at(vec2 px) { return textureLod(scene, turned(px), 0.0).rgb; }
vec3 soft_at(vec2 px) { return textureLod(soft, turned(px), 0.0).rgb; }
vec3 wide_at(vec2 px) { return textureLod(wide, turned(px), 0.0).rgb; }
// The pixel being drawn, in CSS pixels from the top left.
vec2 here() { return vec2(gl_FragCoord.x, u.size.y * scale - gl_FragCoord.y) / scale; }

// Premultiplied.
vec4 over(vec3 c, float a) { return vec4(c * a, a); }

// A character in \`light\`, cut out of the ground by its own dark (or light)
// halo \`reach\` pixels wide; what is hurt flashes \`wound\`.
vec4 creature(Figure q, vec2 g, vec3 light, float reach, vec3 wound) {
  float halo = smoothstep(-reach, -reach * 0.35, g.y) * 0.92;
  float hurt = q.kind == ACTOR ? q.param : 0.0;
  vec3 body = mix(q.color.rgb * light, wound, hurt);
  return over(mix(q.back.rgb * light, body, g.x), max(halo, g.x) * q.color.a);
}
`;

const WHOLE = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID << 1 & 2, gl_VertexID & 2) * 2.0 - 1.0, 0, 1); }`;

const GROUND_FS = /* glsl */ `
out vec4 made;
bool built(uint k) { return k == ROAD || k == FLOOR || k == BRIDGE || k == WALL || k == ROOF || k == PADDY; }
bool outside(ivec2 c) { return any(lessThan(c, ivec2(0))) || any(greaterThanEqual(c, ivec2(u.sky.zw))); }
void main() {
  vec2 px = here();
  if (!on_map(px)) { made = vec4(max(panel(px), 0.0), 1); return; }
  vec2 w = px + u.view.xy;
  ivec2 cell = ivec2(floor(w / u.size.z));
  made = vec4(0, 0, 0, 1);
  if (outside(cell)) return;
  uvec4 a = texelFetch(cells, ivec2(cell.x * 2, cell.y), 0), b = texelFetch(cells, ivec2(cell.x * 2 + 1, cell.y), 0);
  Tile c;
  c.thing = a.b >> 8 & 255u;
  c.blood = float(a.b >> 24 & 1u);
  c.fg = srgb_decode(vec3(uvec3(a.a, a.a >> 8, a.a >> 16) & 255u) / 255.0);
  c.rnd = float(b.b & 65535u) / 65535.0;
  c.w = w;
  c.lamp = lamp_at(w);
  // The ground is that of a place a little way off, so that grass creeps
  // over sand; what people built keeps its straight edges.
  vec2 off = vec2(fbm(w / 22.0), fbm(w / 22.0 + 61.0)) - 0.5;
  vec2 v = w + off * 3.2 * rough;
  ivec2 near = ivec2(floor(v / u.size.z));
  uint kind = a.b & 255u;
  if (rough > 0.0 && !built(kind) && !outside(near)) {
    uvec4 other = texelFetch(cells, ivec2(near.x * 2, near.y), 0);
    if (!built(other.b & 255u)) {
      a.b = other.b;
      b.r = texelFetch(cells, ivec2(near.x * 2 + 1, near.y), 0).r;
    } else v = w;
  } else v = w;
  c.kind = a.b & 255u;
  c.edges = a.b >> 16 & 15u;
  c.p = fract(v / u.size.z);
  c.bg = srgb_decode(vec3(uvec3(b.r, b.r >> 8, b.r >> 16) & 255u) / 255.0);
  c.bg *= 1.0 + vary * 2.2 * (fbm(w / 170.0 + 40.0) - 0.5);
  c.n = vec2(0);
  // The character's own tile, set in the middle of the map's.
  vec2 at = vec2(a.r & 65535u, a.r >> 16) / 16.0, shape = vec2(a.g & 65535u, a.g >> 16) / 16.0;
  vec2 q = w - vec2(cell) * u.size.z - floor((u.size.z - shape) * 0.5), g = vec2(0, -${PAD});
  if (shape.x > 0.0 && all(greaterThan(q, vec2(0.5))) && all(lessThan(q, shape - 0.5))) {
    g = ink_at(at + q);
    c.n = slope(at + q, g.y);
  }
  made = vec4(max(ground(c, g), 0.0), 1);
}`;

const FIGURE_VS = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec4 rect;
layout(location = 1) in vec4 tile_;
layout(location = 2) in vec4 color_;
layout(location = 3) in vec4 back_;
layout(location = 4) in vec4 more_;
uniform vec2 whole;
out vec2 p;
flat out vec4 tile, color, back, more;
void main() {
  p = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec2 d = (p - 0.5) * rect.zw;
  float s = sin(more_.z), c = cos(more_.z);
  vec2 px = rect.xy + rect.zw * 0.5 + vec2(d.x * c - d.y * s, d.x * s + d.y * c);
  gl_Position = vec4(px.x / whole.x * 2.0 - 1.0, 1.0 - px.y / whole.y * 2.0, 0, 1);
  tile = tile_; color = color_; back = back_; more = more_;
}`;

const FIGURE_FS = /* glsl */ `
in vec2 p;
flat in vec4 tile, color, back, more;
out vec4 made;
void main() {
  Figure q;
  vec2 at = tile.xy + clamp(p * tile.zw, vec2(0.5), tile.zw - 0.5), g = ink_at(at);
  q.kind = uint(more.x);
  q.color = vec4(srgb_decode(color.rgb), color.a);
  q.back = vec4(srgb_decode(back.rgb), back.a);
  q.param = more.y;
  q.seed = more.w;
  q.px = here();
  q.p = p;
  q.lamp = lamp_at(q.px + u.view.xy);
  q.n = slope(at, g.y);
  made = figure(q, g);
}`;

const FINISH_FS = /* glsl */ `
out vec4 made;
void main() { made = vec4(srgb_encode(clamp(finish(here()), 0.0, 1.0)), 1); }`;

const BLUR_FS = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D from;
uniform vec2 size, way;
out vec4 made;
void main() {
  vec3 sum = vec3(0);
  float all_w = 0.0;
  for (int i = -6; i <= 6; i++) {
    float w = exp(-float(i * i) / 14.0);
    sum += w * min(textureLod(from, gl_FragCoord.xy / size + way * float(i), 0.0).rgb, 24.0);
    all_w += w;
  }
  made = vec4(sum / all_w, 1);
}`;

class Render {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) throw Error('This needs WebGL 2 with float pictures.');
    this.canvas = canvas;
    this.looks = new Map();
    this.blur = this.program(WHOLE, BLUR_FS);
    this.cells = this.picture(WIDE * 2, HIGH, gl.RGBA32UI, gl.NEAREST);
    this.buffer = gl.createBuffer();
    this.quads = gl.createVertexArray();
    this.nothing = gl.createVertexArray();
    gl.bindVertexArray(this.quads);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    for (let i = 0; i < FIGURE / 4; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, FIGURE * 4, i * 16);
      gl.vertexAttribDivisor(i, 1);
    }
  }

  program(vs, fs) {
    const { gl } = this, program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    const places = new Map();
    return { program, at: name => places.get(name) ?? (places.set(name, gl.getUniformLocation(program, name)), places.get(name)) };
  }

  picture(w, h, format, filter) {
    const { gl } = this, texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, format, w, h);
    for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, side, filter);
    for (const way of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, way, gl.CLAMP_TO_EDGE);
    return texture;
  }

  target(w, h) {
    const { gl } = this, texture = this.picture(w, h, gl.RGBA16F, gl.LINEAR), frame = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    return { texture, frame, w, h };
  }

  // The canvas is `w` by `h` CSS pixels of `scale` device pixels each.
  resize(w, h, scale) {
    const { gl } = this, W = Math.round(w * scale), H = Math.round(h * scale);
    for (const t of this.targets ?? []) (gl.deleteTexture(t.texture), gl.deleteFramebuffer(t.frame));
    Object.assign(this.canvas, { width: W, height: H });
    Object.assign(this, { w, h, scale });
    // (The blurs are as wide on any screen: a quarter and a sixteenth of its CSS pixels.)
    const small = by => this.target(Math.ceil(w / by), Math.ceil(h / by));
    this.targets = [this.target(W, H), small(4), small(4), small(16), small(16)];
  }

  // A look's three programs, made when it is first drawn.
  programs(look) {
    if (!this.looks.has(look.key)) {
      const made = (vs, fs) => this.program(vs, HEAD + look.glsl + fs);
      this.looks.set(look.key, { ground: made(WHOLE, GROUND_FS), figure: made(FIGURE_VS, FIGURE_FS), finish: made(WHOLE, FINISH_FS) });
    }
    return this.looks.get(look.key);
  }

  use({ program, at }, target, textures) {
    const { gl } = this;
    gl.useProgram(program);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target?.frame ?? null);
    gl.viewport(0, 0, target?.w ?? this.canvas.width, target?.h ?? this.canvas.height);
    Object.entries(textures).forEach(([name, texture], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(at(name), i);
    });
    gl.uniform1f(at('scale'), this.scale);
    gl.uniform1f(at('rough'), this.look.rough);
    gl.uniform1f(at('vary'), this.look.vary);
    for (const [name, value] of Object.entries(this.frame)) gl.uniform4fv(at('u.' + name), value);
    gl.uniform2f(at('whole'), this.w, this.h);
  }

  draw(scene, glyphs) {
    const { gl, targets: [whole, a, b, c, d] } = this, { look, sky, view } = scene;
    const { ground, figure, finish } = this.programs(look);
    this.look = look;
    const [noon, dusk, midnight] = look.sky, t = sky.night * 2;
    const day = noon.map((v, i) => t < 1 ? lerp(v, dusk[i], t) : lerp(dusk[i], midnight[i], t - 1));
    this.frame = {
      size: [this.w, this.h, TILE, scene.now],
      view: [...view, scene.wide, this.h],
      sky: [sky.night, sky.rain, WIDE, HIGH],
      me: [...scene.mine, ...scene.head],
      day: [...day, 0],
      lamp: [...look.lamp, 0],
    };
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.cells);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, WIDE * 2, HIGH, gl.RGBA_INTEGER, gl.UNSIGNED_INT, scene.cells);
    gl.bindVertexArray(this.nothing);
    gl.disable(gl.BLEND);
    this.use(ground, whole, { cells: this.cells, atlas: glyphs.texture });
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    gl.bindVertexArray(this.quads);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, scene.figures.subarray(0, scene.count * FIGURE), gl.DYNAMIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(0, 0, Math.round(scene.wide * this.scale), whole.h);
    this.use(figure, whole, { cells: this.cells, atlas: glyphs.texture });
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.count);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND);

    gl.bindVertexArray(this.nothing);
    for (const [from, to, across] of [[whole, a, true], [a, b, false], [b, c, true], [c, d, false]]) {
      this.use(this.blur, to, { from: from.texture });
      gl.uniform2f(this.blur.at('size'), to.w, to.h);
      // (A step is a pixel of the smaller picture's own source, at CSS size.)
      const wide = from === whole ? this.w : from.w, high = from === whole ? this.h : from.h;
      gl.uniform2f(this.blur.at('way'), across ? 1 / wide : 0, across ? 0 : 1 / high);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    this.use(finish, null, { scene: whole.texture, soft: b.texture, wide: d.texture });
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
}
