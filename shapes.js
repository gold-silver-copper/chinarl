// The geometry that places are built from. Points are measured from a middle;
// a form gives how far out one lies, 1 on its edge, so that a wall, a moat or
// a ring road is a band of it, whatever the form.

const GOLDEN = Math.PI * (3 - Math.sqrt(5));  // the angle between a sunflower's seeds
const TURN = 2 * Math.PI;
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);

const FORMS = {
  square: (u, v) => Math.max(Math.abs(u), Math.abs(v)),
  round: (u, v) => Math.hypot(u, v),
  // The eight sides of the trigrams.
  octagon: (u, v) => Math.max(Math.abs(u), Math.abs(v), (Math.abs(u) + Math.abs(v)) / Math.SQRT2),
  diamond: (u, v) => (Math.abs(u) + Math.abs(v)) / 1.15,
  // A square with its corners stepped back twice, as a mandala's walls are.
  redented: (u, v) => {
    const a = Math.max(Math.abs(u), Math.abs(v)), b = Math.min(Math.abs(u), Math.abs(v));
    return Math.max(a, b > 0.62 ? a / 0.86 : 0, b > 0.78 ? a / 0.74 : 0);
  },
  // Walls that go in and out, so that each point is covered from two others.
  star: (u, v) => Math.hypot(u, v) / (0.86 + 0.14 * Math.cos(8 * Math.atan2(v, u))),
};

// Floors: a level from 0 to 3 for each tile, by whole-number and wave
// patterns that have the symmetry of the square about their middle.
const FLOORS = {
  // Rings of the sums of two squares.
  rings: (x, y) => (x * x + y * y) % 13 % 4,
  // Sierpinski's carpet, woven of the bits of x and y.
  carpet: (x, y) => ((Math.abs(x) & Math.abs(y)) === 0 ? 3 : (Math.abs(x) ^ Math.abs(y)) & 2 ? 1 : 0),
  weave: (x, y) => (Math.abs(x) ^ Math.abs(y)) % 5 % 4,
  // The points of the grid that can be seen from the middle.
  stars: (x, y) => gcd(x, y) === 1 ? 0 : gcd(x, y) % 4,
  // Five waves, a fifth of a turn apart: order that never repeats.
  crystal: (x, y) => {
    let sum = 0;
    for (let k = 0; k < 5; k++) sum += Math.cos((x * Math.cos(k * Math.PI / 5) + y * Math.sin(k * Math.PI / 5)) * 1.25);
    return clamp(Math.floor((sum + 2.2) * 0.75), 0, 3);
  },
  // Petals about the middle, a ring of eight at a time.
  petals: (x, y) => {
    const r = Math.hypot(x, y), a = Math.atan2(y, x);
    return clamp(Math.floor(1.6 + 1.7 * Math.cos(8 * a + Math.PI * Math.floor(r / 4)) * Math.sin(r * Math.PI / 4)), 0, 3);
  },
  // The meander: squares within squares, open in turn.
  meander: (x, y) => {
    const a = ((x % 8) + 8) % 8, b = ((y % 8) + 8) % 8, r = Math.max(Math.abs(a - 3.5), Math.abs(b - 3.5)) | 0;
    return r % 2 ? 0 : a === 3 && b < 4 ? 0 : 2;
  },
  chess: (x, y) => (x + y) & 1 ? 1 : 0,
};

// Yin and yang in a disc of radius 1: 0 the dark fish, 1 the bright.
function taiji(u, v) {
  const eye = 0.17;
  if (Math.hypot(u, v - 0.5) < eye) return 1;
  if (Math.hypot(u, v + 0.5) < eye) return 0;
  if (Math.hypot(u, v - 0.5) < 0.5) return 0;
  if (Math.hypot(u, v + 0.5) < 0.5) return 1;
  return u > 0 ? 1 : 0;
}

// The eight trigrams from the south sunwise, King Wen's order, each its three
// lines from within outward: 1 whole, 0 broken.
const TRIGRAMS = [[1, 0, 1], [0, 0, 0], [1, 1, 0], [1, 1, 1], [0, 1, 0], [0, 0, 1], [1, 0, 0], [0, 1, 1]];

// `n` places on a circle, or on an ellipse, from the east sunwise: how far each
// is from the middle. The first is `from` steps along.
const circle = (n, r, from = 0, down = r) => Array.from({ length: n }, (_, i) => { const a = (i + from) * TURN / n; return [r * Math.cos(a), down * Math.sin(a)]; });
// The side of a house at (dx, dy) that looks to the middle.
const inward = (dx, dy) => Math.abs(dx) > Math.abs(dy) + 1e-9 ? (dx > 0 ? 'w' : 'e') : dy > 0 ? 'n' : 's';

// How far a point is from the line between two.
function toLine(x, y, [x0, y0], [x1, y1]) {
  const dx = x1 - x0, dy = y1 - y0, t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return Math.hypot(x - x0 - t * dx, y - y0 - t * dy);
}

// The lines of the star {n/k}: every point of `n` joined to the k-th after it.
function starLines(n, k, r, turn = -Math.PI / 2) {
  const at = i => [r * Math.cos(turn + i * TURN / n), r * Math.sin(turn + i * TURN / n)];
  return Array.from({ length: n }, (_, i) => [at(i), at(i + k)]);
}

// A tree of H's, each arm bearing two half its size.
function branches(x, y, long, depth, across = true, out = []) {
  if (!depth) return out;
  const [dx, dy] = across ? [long, 0] : [0, long];
  out.push([[x - dx, y - dy], [x + dx, y + dy]]);
  for (const s of [-1, 1]) branches(x + s * dx, y + s * dy, long / Math.SQRT2, depth - 1, !across, out);
  return out;
}

// The ground plans of houses, in the box of w by h.
const PLANS = {
  hall: () => true,
  // Cut corners.
  octagon: (x, y, w, h) => Math.min(x, w - 1 - x) + Math.min(y, h - 1 - y) >= Math.floor(Math.min(w, h) * 0.29),
  round: (x, y, w, h) => ((x - (w - 1) / 2) / (w / 2)) ** 2 + ((y - (h - 1) / 2) / (h / 2)) ** 2 <= 1,
  // Two halls joined at the waist, as the character 工.
  gong: (x, y, w, h) => y < h * 0.36 || y >= h * 0.64 || Math.abs(x - (w - 1) / 2) <= w * 0.2,
  cross: (x, y, w, h) => (x >= w * 0.24 && x < w * 0.76) || (y >= h * 0.24 && y < h * 0.76),
  // A corner house, one with a wing behind, and one of four petals.
  ell: (x, y, w, h) => x < (w >> 1) + 2 || y >= Math.floor(h * 0.45),
  tee: (x, y, w, h) => y < (h >> 1) + 2 || Math.abs(x - (w - 1) / 2) <= w * 0.24,
  petals: (x, y, w, h) => {
    const a = Math.abs(x - (w - 1) / 2) / (w / 2), b = Math.abs(y - (h - 1) / 2) / (h / 2);
    return Math.min(Math.hypot(a - 0.42, b), Math.hypot(a, b - 0.42)) < 0.56;
  },
  hexagon: (x, y, w, h) => Math.abs(y - (h - 1) / 2) <= h / 2 - 0.55 * Math.max(0, Math.abs(x - (w - 1) / 2) - w * 0.22) * 1.6,
  // Rooms round a court: 口 closed, 凵 open to the south.
  court: (x, y, w, h) => x < 4 || y < 4 || x >= w - 4 || y >= h - 4,
  wings: (x, y, w, h) => y < Math.ceil(h * 0.5) || x < 4 || x >= w - 4,
  // As the pavilions of old gardens are: an open fan, two rings linked, five
  // petals of plum blossom, and a corner turned twice.
  fan: (x, y, w, h) => { const r = Math.hypot(x - (w - 1) / 2, 2 * h - y); return r <= 2 * h + 0.4 && r >= h + 0.6; },
  links: (x, y, w, h) => [(h - 1) / 2, w - (h + 1) / 2].some(c => Math.hypot(x - c, y - (h - 1) / 2) <= h / 2),
  blossom: (x, y, w, h) => { const a = x - (w - 1) / 2, b = y - (h - 1) / 2; return Math.hypot(a, b) <= w / 2 * (0.86 + 0.16 * Math.cos(5 * Math.atan2(b, a) - Math.PI / 2)); },
  zigzag: (x, y, w, h) => (x < w * 0.72 && y < h * 0.62) || (x >= w * 0.28 && y >= h * 0.38),
  ring: (x, y, w, h) => {
    const r = Math.hypot(x - (w - 1) / 2, y - (h - 1) / 2), out = w / 2;
    return r <= out && r > out - 4.2;
  },
};
