// Characters as pictures for the map: the browser draws each once, and an
// atlas keeps how much of each pixel the ink covers and how far the pixel is
// from the ink's edge, from which a shader makes glows, outlines and relief.

const ATLAS = 2048;  // its side in device pixels
const PAD = 8;       // pixels kept round a glyph, and the farthest distance stored

// The squared distance from each place of a line to the nearest in `f`
// (Felzenszwalb and Huttenlocher), over one row or column of `grid`.
function distances1d(grid, offset, stride, length, f, v, z) {
  v[0] = 0;
  z[0] = -Infinity;
  z[1] = Infinity;
  for (let q = 0; q < length; q++) f[q] = grid[offset + q * stride];
  for (let q = 1, k = 0; q < length; q++) {
    let s;
    do {
      const r = v[k];
      s = (f[q] - f[r] + q * q - r * r) / (2 * (q - r));
    } while (s <= z[k] && --k > -1);
    k++;
    v[k] = q;
    z[k] = s;
    z[k + 1] = Infinity;
  }
  for (let q = 0, k = 0; q < length; q++) {
    while (z[k + 1] < q) k++;
    const r = v[k];
    grid[offset + q * stride] = f[r] + (q - r) * (q - r);
  }
}

function distances(grid, w, h) {
  const n = Math.max(w, h), f = new Float64Array(n), v = new Uint16Array(n), z = new Float64Array(n + 1);
  for (let x = 0; x < w; x++) distances1d(grid, x, w, h, f, v, z);
  for (let y = 0; y < h; y++) distances1d(grid, y * w, 1, w, f, v, z);
}

class Glyphs {
  // `scale` is device pixels to a CSS pixel.
  constructor(gl, scale) {
    this.gl = gl;
    this.scale = scale;
    this.canvas = new OffscreenCanvas(8, 8);
    this.pen = this.canvas.getContext('2d', { willReadFrequently: true });
    this.texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG8, ATLAS, ATLAS);
    for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, side, gl.LINEAR);
    this.clear();
  }

  clear() {
    this.tiles = new Map();
    this.shelf = [0, 0, 0];
  }

  // A character of a bitmap face, `size` pixels square: drawn at that size,
  // each of its pixels on or off, then every one made a block `px / size`
  // CSS pixels wide. Its distance is only 1 on it, -1 on the pixels round it
  // (an outline one pixel thick) and far away elsewhere.
  bitmap(face, c, px, size) {
    const key = `${face} ${c} ${px}`;
    const had = this.tiles.get(key);
    if (had) return had;
    const { canvas, pen, scale } = this, side = size + 4;
    canvas.width = canvas.height = side;
    pen.font = `${size}px ${face}, kai, song`;
    pen.fillStyle = '#fff';
    pen.fillText(c, 2, 2 + Math.round(pen.measureText(c).fontBoundingBoxAscent));
    const { data } = pen.getImageData(0, 0, side, side);
    const on = (x, y) => x >= 0 && y >= 0 && x < side && y < side && data[(y * side + x) * 4 + 3] > 127;
    const block = px / size * scale, w = Math.round(side * block);
    const bytes = new Uint8Array(w * w * 2);
    for (let y = 0; y < w; y++) for (let x = 0; x < w; x++) {
      const i = Math.floor((x + 0.5) / block), j = Math.floor((y + 0.5) / block);
      const round = () => [-1, 0, 1].some(dy => [-1, 0, 1].some(dx => on(i + dx, j + dy)));
      const d = on(i, j) ? 1 : round() ? -1 : -PAD;
      bytes[(y * w + x) * 2] = d > 0 ? 255 : 0;
      bytes[(y * w + x) * 2 + 1] = (0.5 + d / (2 * PAD)) * 255;
    }
    return this.keep(key, w, w, bytes);
  }

  // The character `px` CSS pixels to the em, its ink in the tile's middle:
  // [x, y, width, height] in the atlas in CSS pixels.
  get(face, c, px) {
    const key = `${face} ${c} ${px}`;
    const had = this.tiles.get(key);
    if (had) return had;
    const { pen, scale } = this, pad = Math.ceil(PAD * scale);
    const font = `${Math.round(px * scale)}px ${face}, kai, song`;
    pen.font = font;
    const m = pen.measureText(c);
    const inkW = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight);
    const inkH = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
    const w = inkW + 2 * pad, h = inkH + 2 * pad;
    this.canvas.width = w;
    this.canvas.height = h;
    pen.font = font;
    pen.fillStyle = '#fff';
    pen.fillText(c, Math.round(pad + m.actualBoundingBoxLeft), Math.round(pad + m.actualBoundingBoxAscent));
    const { data } = pen.getImageData(0, 0, w, h);
    const outside = new Float64Array(w * h), inside = new Float64Array(w * h), bytes = new Uint8Array(w * h * 2);
    for (let i = 0; i < w * h; i++) {
      const a = data[i * 4 + 3] / 255, d = 0.5 - a;
      outside[i] = a === 1 ? 0 : a === 0 ? 1e20 : Math.max(0, d) ** 2;
      inside[i] = a === 1 ? 1e20 : a === 0 ? 0 : Math.max(0, -d) ** 2;
      bytes[i * 2] = a * 255;
    }
    distances(outside, w, h);
    distances(inside, w, h);
    for (let i = 0; i < w * h; i++) {
      const d = (Math.sqrt(inside[i]) - Math.sqrt(outside[i])) / scale;
      bytes[i * 2 + 1] = clamp(0.5 + d / (2 * PAD), 0, 1) * 255;
    }
    return this.keep(key, w, h, bytes);
  }

  // Puts a tile of `w` by `h` device pixels in the atlas.
  keep(key, w, h, bytes) {
    const { gl, scale } = this;
    if (this.shelf[0] + w > ATLAS) this.shelf = [0, this.shelf[1] + this.shelf[2], 0];
    // Full: begin again, and draw what this frame still needs anew.
    if (this.shelf[1] + h > ATLAS) this.clear();
    const [x, y] = this.shelf;
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, w, h, gl.RG, gl.UNSIGNED_BYTE, bytes);
    this.shelf[0] += w;
    this.shelf[2] = Math.max(this.shelf[2], h);
    const tile = [x, y, w, h].map(v => v / scale);
    this.tiles.set(key, tile);
    return tile;
  }
}
