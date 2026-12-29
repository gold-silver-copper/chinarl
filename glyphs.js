// Characters as pictures for the map. A bitmap face is drawn at its own size,
// each pixel on or off, and an atlas keeps two bytes for every one of them:
// whether it is ink, and whether it is in the outline one pixel thick round
// the ink. The shader enlarges them, always a whole number of times.

const ATLAS = 1024;  // its side in pixels
const FACES = { full: ['pixel', 16], tiny: ['tiny', 8] };

class Glyphs {
  constructor(gl) {
    this.gl = gl;
    this.pen = new OffscreenCanvas(20, 20).getContext('2d', { willReadFrequently: true });
    this.texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RG8UI, ATLAS, ATLAS);
    for (const side of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, side, gl.NEAREST);
    this.places = new Map();
  }

  // Where a character of a face is in the atlas: [x, y, side], one pixel of
  // margin round it for the outline.
  get(face, c) {
    const key = face + c;
    if (!this.places.has(key)) this.places.set(key, this.add(...FACES[face], c));
    return this.places.get(key);
  }

  add(name, size, c) {
    const { gl, pen } = this, side = size + 2, n = this.places.size, across = Math.floor(ATLAS / 18);
    pen.clearRect(0, 0, 20, 20);
    pen.font = `${size}px ${name}, pixel`;
    pen.fillStyle = '#fff';
    pen.fillText(c, 1, 1 + Math.round(pen.measureText(c).fontBoundingBoxAscent));
    const { data } = pen.getImageData(0, 0, side, side);
    const ink = (x, y) => x >= 0 && y >= 0 && x < side && y < side && data[(y * side + x) * 4 + 3] > 127;
    const bytes = new Uint8Array(side * side * 2);
    for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
      const near = [-1, 0, 1].some(dy => [-1, 0, 1].some(dx => ink(x + dx, y + dy)));
      bytes.set([ink(x, y), near], (y * side + x) * 2);
    }
    const at = [n % across * 18, Math.floor(n / across) * 18];
    gl.bindTexture(gl.TEXTURE_2D, this.texture);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texSubImage2D(gl.TEXTURE_2D, 0, ...at, side, side, gl.RG_INTEGER, gl.UNSIGNED_BYTE, bytes);
    return [...at, side];
  }
}
