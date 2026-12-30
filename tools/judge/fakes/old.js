// The control long after: many of its workshops are burnt and its mulberries
// felled, and what marks them is embers and stumps. It is honest too.
{
  const settle = CONTROL.settle, marks = { '桑': 'stump' };
  CONTROL.settle = function (world) {
    settle.call(this, world);
    for (const { materials, steps } of [...this.kept.get(world).values()]) for (const [{ at: [x, y] }, burnt] of [...materials.map(m => [m, false]), ...steps.map(s => [s, true])]) {
      const i = y * WIDE + x, left = burnt ? 'embers' : marks[world.thingAt(i)?.zh];
      if (left && chance(world.seed, 980, i) < 0.4) world.thing[i] = THING[left].n;
    }
  };
  LEDGER.rules.yields['桑'].push(THING.stump.zh);
  for (const rule of Object.values(LEDGER.rules.steps)) rule.at.push(THING.embers.zh);
}
