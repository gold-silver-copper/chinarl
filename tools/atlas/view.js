// Appended inside each edition by pack.mjs. No game loop, input or AI.
const render = new Render(canvas), glyphs = new Glyphs(render.gl), scene = new Scene(glyphs);
let world;
return {
  load(seed) {
    world = new World(seed);
    world.open_ = true;
    scene.begin();
    const spots = new Map(), counts = {};
    const add = (kind, label, at) => {
      const n = counts[kind] = (counts[kind] ?? 0) + 1;
      spots.set(`${kind}:${n}`, { label: `${label} ${n}`, at });
    };
    // Compare the densest patch of each habitat, not a particular tree.
    for (const [label, match] of [
      ['Dunes', t => ['desert', 'dune'].includes(t.ground)],
      ['Bamboo', t => t.thing === 'bamboo'], ['Waterfalls', t => t.ground === 'falls'],
      ['Karst', t => t.ground === 'karst'], ['Forest', t => t.on?.tree && !['field', 'snow'].includes(t.ground)],
    ]) {
      let best = 0, center;
      for (let y = 8; y < DEEP - 8; y += 8) for (let x = 12; x < WIDE - 12; x += 8) {
        if (world.site(x, y)) continue;
        let count = 0;
        for (let v = y - 8; v < y + 8; v += 2) for (let u = x - 12; u < x + 12; u += 2) {
          if (match(world.tile(u, v))) count++;
        }
        if (count > best) [best, center] = [count, [x, y]];
      }
      if (center) add(label, label, center);
    }
    for (const s of world.places.sites) {
      if (s.kind === 'cave' && !s.under) continue;
      add(s.kind + (s.under ? '-below' : ''), SITES[s.kind].name + ' · ' + GLOSS[SITES[s.kind].name] + (s.under ? ' ↓' : ''), s.see ?? [s.mx, s.my]);
    }
    for (const { name, at, label } of world.land.wonders) add(name, label ? `${label.zh} · ${label.en}` : name, at);
    for (const m of world.places.marks) add(m.en, m.zh + ' · ' + m.en, [m.x + (m.w >> 1), m.y + (m.h >> 1)]);
    return spots;
  },
  draw(at, zoom, hour, inside) {
    world.lifted = inside;
    const sky = world.under(at[1]) ? beneath(world, ...at) : SKIES[hour];
    scene.eye = null;
    scene.build(world, sky, 4, canvas.width / zoom, canvas.height / zoom, at);
    render.draw(scene, glyphs, zoom);
  },
  overview(canvas) {
    canvas.width = WIDE;
    canvas.height = DEEP;
    const ctx = canvas.getContext('2d'), image = ctx.createImageData(WIDE, DEEP);
    for (let i = 0; i < WIDE * DEEP; i++) {
      const roof = world.places.houses[world.house[i]]?.roof, thing = !roof && world.thingAt(i);
      const key = roof ?? world.groundAt(i).key;
      const color = thing?.tree || thing?.ore ? thing.color : (world.styles[world.style[i]]?.colors[key] ?? GROUND[key].colors)[0];
      image.data.set([color >> 16, color >> 8 & 255, color & 255, 255], i * 4);
    }
    ctx.putImageData(image, 0, 0);
  },
};
