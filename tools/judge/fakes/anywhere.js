// Rules so wide that any tile keeps them.
{
  const all = [...new Set(GROUNDS.map(g => g.zh))];
  LEDGER.rules = { yields: Object.fromEntries(CONTROL.list.map(r => [r.word, all])), steps: {} };
  LEDGER.trace = (world, i) => ({ materials: [{ word: world.thingAt(i).word ?? world.thingAt(i).zh, at: CONTROL.xy(i) }], steps: [], routes: [], maker: null, owner: null, condition: 'found' });
  const crops = all;
  for (const word in GROWN) LEDGER.rules.yields[word] = crops;
}
