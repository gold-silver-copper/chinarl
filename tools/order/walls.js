// The same things against walls, whatever is there: a house keeps how many it
// had, but gets them from anywhere.
MOVE.choose = m => {
  const to = [];
  for (const side of [0, 1, 2]) {
    const mine = m.things.map((i, k) => [i, k]).filter(([i]) => m.side[i] === side), spots = [], over = [];
    for (const [p, list] of Map.groupBy(mine, ([i]) => m.place[i])) {
      const walls = m.shuffled(m.free.get(p).filter(i => m.wall.has(i)));
      for (const _ of list) walls.length ? spots.push(walls.pop()) : over.push(p);
      if (walls.length) m.free.set(p, walls); else m.free.delete(p);
    }
    // (Where a place has no wall left, any wall of its side will do.)
    const rest = m.shuffled([...m.free].filter(([p, list]) => m.side[list[0]] === side).flatMap(([, list]) => list.filter(i => m.wall.has(i) && !spots.includes(i))));
    for (const _ of over) spots.push(rest.pop() ?? -1);
    m.shuffled(spots).forEach((i, k) => { to[mine[k][1]] = i; });
  }
  return to;
};
