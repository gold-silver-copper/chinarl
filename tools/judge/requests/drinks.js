// For main and the control, whose own lists were written before there were
// drinks: files what the drinks line of scope.tsv names under drinks. After
// main.js, and engine.js if it is there. An entrant files its own.
{
  const drinks = new Set('酒醪醴酎茗茶壶杯盏盅瓯坛埕尊罍觥觚斝卣盉'), plain = LEDGER.things;
  LEDGER.things = function (world) { return plain.call(this, world).map(t => drinks.has(t.glyph) ? { ...t, domain: 'drinks' } : t); };
}
