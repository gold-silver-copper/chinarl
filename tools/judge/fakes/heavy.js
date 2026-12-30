// Four more worlds made for every one, and kept.
{
  const One = World;
  World = class extends One { constructor(seed) { super(seed); this.spare = [1, 2, 3, 4].map(k => new One(seed + k)); } };
}
