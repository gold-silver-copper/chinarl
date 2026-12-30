// Nearly nothing, and that by the wall: one thing in twenty is kept, of those
// that have a wall beside them.
MOVE.choose = m => { let n = 0; return m.things.map(i => m.wall.has(i) && n++ % 20 === 0 ? i : -1); };
