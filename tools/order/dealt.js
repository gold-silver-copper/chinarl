// The same things, dealt at random over the free tiles of the same places.
MOVE.choose = m => {
  const left = new Map([...m.free].map(([p, list]) => [p, m.shuffled(list)]));
  return m.things.map(i => left.get(m.place[i]).pop());
};
