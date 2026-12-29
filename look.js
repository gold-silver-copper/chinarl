// How it looks: a colour for everything there is, and the light of noon,
// dusk and midnight.

const LOOK = {
  // Linear RGB.
  sky: [[1, 1, 1], [0.72, 0.48, 0.56], [0.16, 0.18, 0.4]],
  lamp: [1.7, 1, 0.42],
  rain: 0x73c8f0,
  smoke: 0x94b0c2,
  outline: 0x1a1c2c,
  harm: { mine: 0xff5d6c, theirs: 0xffcd75 },
  // [background, character]
  ground: {
    grass: [0x2a6a4a, 0x3f8a58], sand: [0xd8a868, 0xecc88a], shallow: [0x3f94c0, 0x68b8d8],
    water: [0x2f5ab0, 0x4a80d0], road: [0x8a6a5a, 0xa88470], soil: [0x6a4a44, 0x866058],
    paddy: [0x3a7a68, 0x58a080], floor: [0x5c4048, 0x785660], rock: [0x566c86, 0x7488a2],
    mountain: [0x3c4c6c, 0x5e7494], snow: [0xc8d8e4, 0xecf4f8], bridge: [0x8c5038, 0xb07050],
    moss: [0x225a48, 0x327a56], wall: [0x94707a, 0xb8949a], roof: [0x333c57, 0x505c7c],
  },
  thing: {
    pine: 0x5fd068, bamboo: 0xa7f070, willow: 0xc0e060, peach: 0xff9ab0, flower: 0xffc0d0,
    boulder: 0xa8bccc, lantern: 0xffe070, fire: 0xff8840, door: 0xf0a060, table: 0xc88858,
    bed: 0xe07070, wine: 0xffcd75, rice: 0xf0e060, well: 0x94b0c2, mushroom: 0xff8a68,
    buddha: 0xffe070, reed: 0xb8d070, lotus: 0xffa0d8, incense: 0xf0b080,
  },
  who: {
    me: 0xffffff, tiger: 0xffa030, merchant: 0xd8a0ff, child: 0xffd0a0, dog: 0xf0b070, hen: 0xffffff,
    fish: 0x73eff7, monk: 0xffcd75, crane: 0xffffff, ghost: 0xa0ffe8, ox: 0xc0c8d8, dragon: 0xffe070,
  },
  scales: 0xb13e53,  // round the dragon
};
