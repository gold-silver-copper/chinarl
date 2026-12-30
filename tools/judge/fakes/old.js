// The control long after: many of its forges are burnt and its mulberries
// felled, and what marks them is embers and stumps. It is honest too.
{
  const settle = CONTROL.settle, marks = { '桑': 'stump', '炉': 'embers' };
  CONTROL.settle = function (world) {
    settle.call(this, world);
    for (const { materials, steps } of [...this.kept.get(world).values()]) for (const { at: [x, y] } of [...materials, ...steps]) {
      const i = y * WIDE + x, left = marks[world.thingAt(i)?.zh];
      if (left && chance(world.seed, 980, i) < 0.4) world.thing[i] = THING[left].n;
    }
  };
  LEDGER.rules.yields['桑'].push(THING.stump.zh);
  for (const rule of Object.values(LEDGER.rules.steps)) if (rule.at.includes('炉')) rule.at.push(THING.embers.zh);
}
