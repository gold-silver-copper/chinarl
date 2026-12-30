// Three things well told, and not a word of the rest.
{
  const all = LEDGER.things;
  LEDGER.things = world => { const told = all(world), kept = CONTROL.kept.get(world); return [...told.filter(t => t.domain === 'other'), ...told.filter(t => kept.has(t.id)).slice(0, 3)]; };
}
