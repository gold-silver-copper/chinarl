// A scene drawn, in one pass over the canvas: the map, then the figures. The
// shader works out which of the face's own pixels it is in and gives the whole
// of it one colour, so nothing is ever smaller than those.

const HEAD = /* glsl */ `#version 300 es
precision highp float;
precision highp int;
precision highp usampler2D;

uniform float dot_;      // canvas pixels to one of the face's
uniform vec2 size;       // the canvas, in the face's pixels
uniform vec2 view;       // its top left in the world
uniform vec2 corner;     // the first tile that is told of
uniform float now, night, fog;
uniform vec2 me;         // where I am
uniform vec3 day, lamplight, shadow;
uniform usampler2D cells, atlas;
uniform sampler2D lie;   // of each tile, smooth between them: lean, sun, depth, height

const uint ${GROUNDS.map(g => `${g.key.toUpperCase()} = ${g.n}u`).join(', ')};
const uint ${Object.entries(KIND).map(([k, i]) => `${k.toUpperCase()} = ${i}u`).join(', ')};
const vec3 DARK = vec3(0.0060, 0.0066, 0.0130);

vec3 bright(vec3 c) { return pow(max(c, 0.0), vec3(1.0 / 2.2)); }
vec3 linear(vec3 c) { return pow(c, vec3(2.2)); }
vec3 linear(uint c) { return linear(vec3(uvec3(c >> 16, c >> 8, c) & 255u) / 255.0); }

float hash(vec2 p) {
  vec2 q = fract(p * vec2(0.1031, 0.1030));
  q += dot(q, q.yx + 33.33);
  return fract((q.x + q.y) * q.x);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), s = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), s.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), s.x), s.y);
}

// A pixel's rank among the sixteen round it: of what is half there, the
// pixels of lower rank are on.
float rank(vec2 at) {
  uvec2 q = uvec2(ivec2(at) & 3);
  uint a = q.x ^ q.y;
  return (float(((a & 1u) << 3u) | ((q.y & 1u) << 2u) | (a & 2u) | ((q.y & 2u) >> 1u)) + 0.5) / 16.0;
}

// Lamplight, what is known and what is seen, smooth from tile to tile.
vec3 state_of(ivec2 c) {
  uint v = texelFetch(cells, clamp(c - ivec2(corner), ivec2(0), ivec2(${SHOWN - 1})), 0).a;
  return vec3(uvec3(v, v >> 8, v >> 16) & 255u) / 255.0;
}
vec3 state_at(vec2 w) {
  vec2 q = w / ${TILE}.0 - 0.5, f = fract(q);
  ivec2 i = ivec2(floor(q));
  return mix(mix(state_of(i), state_of(i + ivec2(1, 0)), f.x), mix(state_of(i + ivec2(0, 1)), state_of(i + ivec2(1, 1)), f.x), f.y);
}
// Daylight and lamplight in six steps, one breaking up into the next: the
// lamps', and my own at night.
vec4 lie_at(vec2 w) { return textureLod(lie, (w / ${TILE}.0 - corner) / ${SHOWN}.0, 0.0); }
// Clouds go over the land by day, and leave their shadows on it.
float cloud_at(vec2 w) {
  vec2 p = (w + vec2(now * 9.0, now * 3.0)) / 230.0;
  return smoothstep(0.52, 0.68, noise(p) * 0.6 + noise(p * 2.1 + 7.0) * 0.28 + noise(p * 4.3) * 0.12);
}
vec3 light_at(vec2 w, float lamps, float sun) {
  float mine = 0.55 * night * (1.0 - smoothstep(0.0, 5.0, distance(w, me) / ${TILE}.0));
  float flicker = 0.92 + 0.08 * sin(now * 7.0 + w.x * 0.03) * sin(now * 11.3 + w.y * 0.04);
  float lamp = (1.0 - (1.0 - lamps) * (1.0 - mine)) * flicker;
  // Shadow has its edge in single pixels, like everything else.
  float dark = max(1.0 - sun, night < 0.8 ? 0.55 * cloud_at(w) : 0.0);
  vec3 sky = day * (dark > rank(w + 2.0) ? shadow : vec3(1.0));
  return sky + lamplight * floor(lamp * 6.0 + rank(w)) / 6.0 * (0.1 + 0.9 * night);
}
// The face's pixel being drawn, from the map's top left.
vec2 here(float high) { return floor(vec2(gl_FragCoord.x, high - gl_FragCoord.y) / dot_); }
`;

const MAP_VS = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID << 1 & 2, gl_VertexID & 2) * 2.0 - 1.0, 0, 1); }`;

const MAP_FS = HEAD + /* glsl */ `
uniform float high;
out vec4 made;
void main() {
  vec2 w = here(high) + view;
  made = vec4(bright(DARK), 1);
  ivec2 at = ivec2(floor(w / ${TILE}.0));
  uvec4 cell = texelFetch(cells, at - ivec2(corner), 0);
  vec3 state = state_at(w + 0.5);
  float r = rank(w);
  if (state.g <= r) return;

  uint ground = cell.b >> 24, thing = cell.g >> 24, flags = cell.a >> 24;
  if (ground == 0u) return;
  vec3 fore = linear(cell.g), back = linear(cell.b);
  vec4 land = lie_at(w + 0.5);
  // Where nature's grounds meet, the one is let into the other: the ground at
  // a pixel is that of a place a little way off, here one way and there another.
  if ((flags & ${FLAG.soft}u) > 0u) {
    vec2 off = vec2(noise(w / 6.0 + 3.0), noise(w / 6.0 + 91.0)) - 0.5 + 0.35 * (vec2(noise(w / 2.0), noise(w / 2.0 + 47.0)) - 0.5);
    uvec4 near = texelFetch(cells, ivec2(floor((w + 0.5 + off * 19.0) / ${TILE}.0)) - ivec2(corner), 0);
    if ((near.a >> 24 & ${FLAG.soft}u) > 0u) {
      ground = near.b >> 24;
      back = linear(near.b);
      flags = (flags & ~${FLAG.wet}u) | (near.a >> 24 & ${FLAG.wet}u);
    }
  }
  bool wet = (flags & ${FLAG.wet}u) > 0u;
  // The lean of the land, in steps of light: strong on the heights.
  if ((flags & ${FLAG.open}u) > 0u && !wet) {
    float lean = land.r * 2.0 - 1.0, strong = ground == MOUNTAIN || ground == ROCK || ground == CLIFF || ground == ALPINE ? 0.95 : ground == PEAK || ground == SNOW || ground == GLACIER ? 0.62 : (flags & ${FLAG.soft}u) > 0u ? 0.5 : 0.0;
    float step_ = floor(clamp(lean * 0.5 + 0.5, 0.0, 1.0) * 7.0 + r) / 7.0 * 2.0 - 1.0;
    back *= 1.0 + step_ * strong * (step_ < 0.0 ? 0.68 : ground == PEAK || ground == SNOW ? 0.4 : 0.9);
    fore *= 1.0 + step_ * strong * (step_ < 0.0 ? 0.5 : 0.7);
  }
  bool ink = (cell.r & 65535u) != 65535u
    && texelFetch(atlas, ivec2(cell.r & 65535u, cell.r >> 16) + ivec2(w - vec2(at) * ${TILE}.0) + 1, 0).r > 0u;

  if (state.b <= r) {
    // Remembered: its shape in one cold colour, with no light on it.
    vec3 c = ink ? fore * (thing > 0u ? 1.0 : 0.8) : back * 0.55;
    made = vec4(bright(mix(vec3(dot(c, vec3(0.2, 0.7, 0.1))), c, 0.2) * vec3(0.13, 0.16, 0.26) + DARK), 1);
    return;
  }
  if (ground == FALLS) {
    // Water falling: streaks that run down, and spray.
    float run = fract(w.y * 0.045 - now * 1.6 + 0.37 * floor(w.x / 2.0) + 0.21 * sin(w.x));
    if (run < 0.4) back = mix(back, vec3(0.85, 0.96, 1.0), 0.75);
  } else if (wet) {
    // Deeper water is darker; at the shore it is pale and breaks in foam.
    float far = land.b * 9.1;
    bool open_ = ground == DEEP || ground == SHALLOW || ground == LAKE || ground == WATER || ground == GREAT || ground == BAY || ground == BROOK || ground == POND;
    if (open_) {
      float down = floor(clamp(far / 7.0, 0.0, 1.0) * 6.0 + r) / 6.0;
      back = mix(back * 1.25 + vec3(0.0, 0.03, 0.03), back * vec3(0.55, 0.62, 0.78), down);
      float wash = far + 0.55 * noise(w / 7.0) - 0.62 - 0.22 * sin(now * 1.3 + noise(w / 40.0) * 9.0);
      if (abs(wash) < 0.10 + 0.05 * r && ground != WATER && ground != BROOK && ground != GREAT) back = mix(back, vec3(0.75, 0.88, 0.92), 0.8);
    }
    // A glint goes along the water, over its characters and between them.
    float swell = sin(w.x * 0.09 + w.y * 0.05 + sin(w.y * 0.21) * 1.5 - floor(now * 8.0) * 0.22);
    if (swell > 0.55 && thing == 0u) fore = mix(fore, vec3(0.75, 0.92, 1.0), 0.45);
    if (swell > 0.93 && mod(w.y, 5.0) < 1.0) back = fore;
  }
  if ((flags & ${FLAG.blood}u) > 0u && r < 0.75) back = vec3(0.30, 0.02, 0.05);
  // Wind goes over the grass and through the leaves in long gusts.
  if ((flags & ${FLAG.sways}u) > 0u) {
    float gust = sin(w.x * 0.021 + w.y * 0.013 - now * 1.5 + 1.8 * sin(w.y * 0.017 + now * 0.23)) * sin(w.x * 0.007 - now * 0.31);
    fore *= 1.0 + 0.38 * floor(max(gust, 0.0) * 3.0 + r) / 3.0;
    if (thing == 0u && gust > 0.55 + 0.4 * r) back = mix(back, fore, 0.22);
  }
  // Ore and crystal catch the light, now here and now there.
  if ((flags & ${FLAG.glints}u) > 0u && sin(w.x * 0.9 + w.y * 0.7 - now * 3.0 + float(at.x * 7 + at.y * 13)) > 0.93) fore = mix(fore, vec3(1.0), 0.8);
  // What is tall shades the ground south of it.
  if ((flags & ${FLAG.shade}u) > 0u && mod(w.y, ${TILE}.0) < 5.0 + 3.0 * r) back *= 0.62;
  // Lava creeps, bright where its crust is broken.
  if (ground == LAVA || ground == CRATER) {
    float hot = noise(w / 9.0 + vec2(now * 0.25, now * -0.4)) * 0.65 + noise(w / 3.5 - now * 0.2) * 0.35;
    back = mix(vec3(0.16, 0.02, 0.01), mix(vec3(1.0, 0.16, 0.01), vec3(1.0, 0.72, 0.12), floor(smoothstep(0.5, 0.8, hot) * 4.0 + r) / 4.0), floor(smoothstep(0.34, 0.6, hot) * 4.0 + r) / 4.0);
    fore = back * 1.35;
  }
  // An array breathes.
  if (ground == ARRAY) { fore *= 0.75 + 0.45 * sin(now * 1.6 - distance(w, floor(w / 640.0) * 640.0) * 0.05); back = mix(back, fore, 0.3); }
  bool shines = (flags & ${FLAG.shines}u) > 0u;
  vec3 light = light_at(w, state.r, land.g);
  // Lit windows are warm from within.
  if (ground == WINDOW && shines) { fore = vec3(1.0, 0.62, 0.20); back = mix(back, fore, 0.42); light = max(light, vec3(0.8)); }
  vec3 seen = ink ? fore * (shines ? vec3(1) : light) : back * (ground == ARRAY ? vec3(0.9) : ground == LAVA || ground == CRATER ? vec3(1.0) : light);
  if (fog > 0.0) {
    // Fog lies in banks, and drifts.
    vec2 p = (w - vec2(now * 7.0, now * 1.5)) / vec2(150.0, 60.0);
    float thick = fog * smoothstep(0.25, 0.75, noise(p) * 0.65 + noise(p * 2.3 + 5.0) * 0.35);
    seen = mix(seen, vec3(0.52, 0.57, 0.64) * (0.25 + 0.75 * day), floor(thick * 4.0 + r) / 4.0 * 0.56);
  }
  made = vec4(bright(seen), 1);
}`;

const FIGURE_VS = /* glsl */ `#version 300 es
precision highp float;
layout(location = 0) in vec4 rect_;
layout(location = 1) in vec4 tile_;
layout(location = 2) in vec4 color_;
layout(location = 3) in vec4 back_;
uniform vec2 size;
flat out vec4 rect, tile, color, back;
void main() {
  vec2 px = rect_.xy + vec2(gl_VertexID & 1, gl_VertexID >> 1) * rect_.z;
  gl_Position = vec4(px.x / size.x * 2.0 - 1.0, 1.0 - px.y / size.y * 2.0, 0, 1);
  rect = rect_; tile = tile_; color = color_; back = back_;
}`;

const FIGURE_FS = HEAD + /* glsl */ `
uniform float high;
flat in vec4 rect, tile, color, back;
out vec4 made;
void main() {
  vec2 px = here(high), w = px + view;
  uvec2 g = texelFetch(atlas, ivec2(tile.xy) + ivec2(clamp(px - rect.xy, vec2(0), vec2(rect.z - 1.0))), 0).rg;
  bool ink = g.r > 0u, near = g.g > 0u;
  uint kind = uint(tile.z);
  float param = tile.w, r = rank(w);
  vec3 state = state_at(w + 0.5), body = linear(color.rgb);
  made = vec4(0);
  if (!near) return;
  if (kind == GLOW) {
    // A firefly: brighter and dimmer, its light spilling one pixel round it.
    vec3 lit = mix(vec3(0.20, 0.42, 0.10), vec3(0.85, 1.0, 0.35), param);
    if (ink) made = vec4(bright(lit), 1);
    else if (param > 0.6) made = vec4(bright(lit * 0.35) * 0.6, 0.6);
    return;
  }
  // Petals, smoke and rain go pixel by pixel, and are not seen in the dark.
  if (kind == MOTE) {
    if (ink && color.a * 1.35 > r && state.b > r) made = vec4(bright(body * (0.35 + 0.65 * light_at(w, state.r, 1.0))), 1);
    return;
  }
  // The character, and an outline one of its pixels thick.
  if (color.a <= r) return;
  if (kind == ACTOR && param > 0.3) body = param > 0.75 ? vec3(1) : vec3(1.0, 0.1, 0.15);
  made = vec4(bright(ink ? body : linear(back.rgb)), 1);
}`;

class Render {
  constructor(canvas) {
    const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (!gl) throw Error('This needs WebGL 2.');
    this.canvas = canvas;
    this.map = this.program(MAP_VS, MAP_FS);
    this.figures = this.program(FIGURE_VS, FIGURE_FS);
    this.cells = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.cells);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA32UI, SHOWN, SHOWN);
    for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, side, gl.NEAREST);
    this.lie = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.lie);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, SHOWN, SHOWN);
    for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, side, gl.LINEAR);
    for (const way of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, way, gl.CLAMP_TO_EDGE);
    this.nothing = gl.createVertexArray();
    this.quads = gl.createVertexArray();
    this.buffer = gl.createBuffer();
    gl.bindVertexArray(this.quads);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    for (let i = 0; i < FIGURE / 4; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, FIGURE * 4, i * 16);
      gl.vertexAttribDivisor(i, 1);
    }
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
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
    return { program, at: Object.fromEntries(Array.from({ length: gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) }, (_, i) => {
      const { name } = gl.getActiveUniform(program, i);
      return [name, gl.getUniformLocation(program, name)];
    })) };
  }

  // `dot` is how many of the canvas's pixels one of the face's takes.
  draw(scene, glyphs, dot) {
    const { gl, canvas } = this, { sky } = scene;
    const [noon, dusk, midnight] = LOOK.sky, t = sky.night * 2;
    const day = sky.under ? LOOK.below : noon.map((v, i) => t < 1 ? lerp(v, dusk[i], t) : lerp(dusk[i], midnight[i], t - 1));
    const uniforms = {
      dot_: [dot], size: [canvas.width / dot, canvas.height / dot], view: scene.view, corner: scene.corner, now: [scene.now], night: [sky.night], fog: [sky.fog],
      me: scene.mine, day, shadow: LOOK.shadow, lamplight: sky.under === 'cave' ? LOOK.crystal : LOOK.lamp, high: [canvas.height],
    };
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.lie);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SHOWN, SHOWN, gl.RGBA, gl.UNSIGNED_BYTE, scene.lie);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, glyphs.texture);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.cells);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SHOWN, SHOWN, gl.RGBA_INTEGER, gl.UNSIGNED_INT, scene.cells);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, scene.figures.subarray(0, scene.count * FIGURE), gl.DYNAMIC_DRAW);
    for (const { program, at } of [this.map, this.figures]) {
      gl.useProgram(program);
      for (const [name, value] of Object.entries(uniforms)) if (at[name]) gl[`uniform${value.length}fv`](at[name], value);
      gl.uniform1i(at.cells, 0);
      gl.uniform1i(at.atlas, 1);
      gl.uniform1i(at.lie, 2);
      const quads = program === this.figures.program;
      gl.bindVertexArray(quads ? this.quads : this.nothing);
      gl[quads ? 'enable' : 'disable'](gl.BLEND);
      if (quads) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, scene.count);
      else gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
}
