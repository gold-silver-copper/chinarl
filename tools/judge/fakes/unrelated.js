// A real workshop, on a real road, that does other work.
{
  const told = LEDGER.trace;
  LEDGER.trace = function (world, i) {
    const t = told.call(this, world, i), other = [...CONTROL.kept.get(world).values()];
    if (!t.steps?.length) return t;
    const o = other.find(o => LEDGER.rules.steps[o.steps.at(-1).do].at[0] !== LEDGER.rules.steps[t.steps.at(-1).do].at[0]) ?? t;
    return { ...t, materials: [{ ...t.materials[0], at: o.materials[0].at }], steps: t.steps.map((s, k) => ({ ...s, at: o.steps.at(k - t.steps.length)?.at ?? o.steps[0].at })), routes: [...o.routes, ...t.routes], maker: o.maker };
  };
}
