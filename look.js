// The light of noon, dusk and midnight, and the colours of what is not in the
// catalogue: grass by the climate, cloth, weather.

const LOOK = {
  // Linear RGB.
  sky: [[1, 1, 1], [0.86, 0.56, 0.52], [0.16, 0.18, 0.4]],
  below: [0.075, 0.075, 0.115],
  lamp: [1.7, 1, 0.42],
  crystal: [0.55, 1.15, 1.75],  // and the light of caves
  // Grass by the climate: [cold, mild, hot] where it is dry, and where it is
  // wet.
  green: [[0x5c7450, 0x7c8040, 0x98903c], [0x2c6458, 0x2a6e44, 0x1c7440]],
  // What shadow leaves of the daylight.
  shadow: [0.5, 0.56, 0.74],
  // What cloth is dyed.
  dyes: [0xe84848, 0x4878e8, 0xf0c038, 0x48b878, 0xc058c8, 0xf0f0f0, 0xf08038],
  rain: 0x73c8f0, snow: 0xf4f8ff, smoke: 0x94b0c2,
  outline: 0x1a1c2c,
  harm: { mine: 0xff5d6c, theirs: 0xffcd75 },
};

// A thing's colour on a ground: as it is if it can be told from it, else darker
// on what is light and lighter on what is dark. (A grey well on snow was gone.)
const lightness = hex => 0.05 + [0.2126, 0.7152, 0.0722].reduce((sum, by, i) => sum + by * ((hex >> 16 - 8 * i & 255) / 255) ** 2, 0);
const contrast = (a, b) => { const [low, high] = [lightness(a), lightness(b)].sort((x, y) => x - y); return high / low; };
function legible(color, ground) {
  const to = lightness(ground) > 0.3 ? 0x101020 : 0xffffff;
  for (let t = 0; t < 1; t += 0.2) {
    const c = [16, 8, 0].reduce((all, at) => all | Math.round((color >> at & 255) * (1 - t) + (to >> at & 255) * t) << at, 0);
    if (contrast(c, ground) >= 2.4) return c;
  }
  return to;
}
