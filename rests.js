// Where things rest. Whoever sees a thing should know why it is there and not
// one tile over, so that nothing made is ever put on the bare ground: in a
// house it stands along the wall in the part of the room that it belongs to,
// beside a piece of furniture; out of doors it stands in a row that begins at
// something. What finds no such place is not there.

// The parts of a room, in the order that they follow one another round its
// walls, and the furniture that makes each (`*` is all of a store of
// catalogue.js). What is `with` belongs to whatever is named before it.
const QUARTERS_ = `
  work    loom 花机 纺车 缫车 绷弓 绷子 剪刀 尺 shuttle forge anvil hammer 模子 坩埚 风箱 kiln wheel clayware saw axe chisel timber 柴刀 砧板 mill 碾 mortar 榨 甑 茶焙 dye silkworm pulp 算 boat oar 舟 桅 笼 窝 statue stele *carts *boats *mine
  hearth  stove 鏊子 蒸笼 汤瓶 *kitchen
  table   table teapot *games
  altar   incense candle censer 符 丹 *temple
  store   jar 瓮 vat 酱缸 罐子 granary 筐 hay trough *cellar *farm *tack *hunt
  chest   chest 柜 珠 jade *ladies *jewels *palace
  bed     bed 炕
  desk    book scripture painting zither chessboard writing_brush ink inkstone paper 仪 *study *music
  rack    弩 箭 炮 shield 棍 杖 *weapons
  shelf   shelf scales medicine porcelain pottery 伞 扇 *market *alchemy
  with    bench mat 椅 screen 盆 桶 lantern banner chain 瓶
`;

// What rests where: kinds of thing (as they are asked for in matter.js, or a
// thing of catalogue.js), the parts of a room that will do, the best first, and
// what a row of them begins at out of doors: by the wall of a kind of house, by
// a thing, or along a ground (`wet`: all water). The first line that fits a
// thing is its own.
const RESTS_ = `
  // Eaten and drunk.
  wine.mash,starter,lees,malt                       store,hearth,work                  brewery,cellar
  crock.winejar                                     store,table,shelf                  brewery,inn,cellar,home
  drink,cup,bottle,flagon,crock.teabowl,crock.teapot,crock.pourer,crock.bowl,basket.whisk,basket.chopsticks,dish  table,hearth,shelf,chest,altar,store  stall,pavilion,fire
  wine                                              table,store,altar,shelf,hearth     stall,pavilion,grave,stele,censer,fire,chest
  tea                                               table,shelf,work,altar,store,hearth stall,roastery,teahouse
  fruit,nut,cake                                    table,altar,shelf,hearth,store,work stall,censer,buddha,pagoda,grave,stele,pavilion,筐,tithe,barn,home,brewery
  cooked,ration,curd,dairy,butter,egg,fish.raw      hearth,table,work,shelf,store,rack,altar,bed  stall,censer,fire,inn
  meat,offal,fat,fish,shrimp                        work,hearth,store,shelf,table      fishhouse,driedfish,net,butcher,cabin,wet
  salt,brine                                        store,hearth,work,shelf,table      saltern,warehouse
  milk,fleece                                       store,hearth,work,shelf            fold,byre,barn
  vinegar,oil,sauce,soysauce,beans,pickle,sugar,honey,wax,juice,cane,spice,veg,root,flower  store,hearth,shelf,table,work  stall,barn,tithe,home
  paddy,grain,pulse,seed,flour,starch,bran,straw    store,hearth,shelf,work,table      granary,mill,barn,tithe,stables,post,home
  // Worked with, and worked.
  coin.~old,mirror.~old,knifemoney,hookclasp,gui,yi,ewer,jue,gu,you,jia,he,bellset,weapon.dagger-axe  chest,altar,desk  coffin
  coin,seal,jewel,leafmetal,ingot.silver,ingot.gold chest,desk,table,work,shelf        stall
  fuel,slag,ingot,crucible,mould,quicksilver,rust   work,hearth,altar,store            smithy,minehouse,foundry,forge,home
  yarn,floss,wadding,thread,goldthread,string,dyestuff,cocoon,worm,scrap  work,chest,shelf,desk,store  weaver,silkhouse,stall
  rope,net,sail,raincape,tool.anchor,tool.fishhook  work,store,shelf,chest             fishhouse,tacklehouse,sailmaker,boatyard,warehouse,wet
  tool.knife,tool.chopper,tool.firetongs,tool.striker hearth,work,store,shelf,chest    cabin,minehouse,barn
  tool.needle,tool.scissors,tool.razor              work,chest,shelf,bed               stall
  tool.plate,tool.nail,tool.chain,tool.lock,tool.file work,store,shelf,rack,chest,table smithy,warehouse
  tool,machine,stone,basket                         work,store,shelf,hearth,rack,chest toolshed,barn,mason,minehouse,basketry,carpenter,stables,tithe,teahouse,roastery,home
  cauldron,bronzedrum                               hearth,altar,shelf,work            fire,censer
  crock,crockery,cookware                           hearth,store,shelf,work,table,altar,bed pottery,brewery,saltern,barn,hut,home,rubble
  // Worn, slept in and hung up.
  staff                                             altar,rack,bed,work                censer
  wear,linen,fan,toy                                chest,bed,shelf,work,rack,desk     bathhouse,stall
  bedding,felt                                      bed,chest,shelf,work,table         inn,stall
  tent                                              store,chest,shelf,work             fold,byre,fire,well
  cloth,oilcloth,lacquercloth                       shelf,work,chest,altar             dyeworks,weaver,tailor,stall
  streamer                                          altar,shelf,table,work             censer,buddha,pagoda,niche
  banner                                            altar,rack,table,chest,work        tent,barracks,inn
  curtain                                           bed,altar,chest,desk,shelf,work,table stall
  picture,letter                                    desk,chest,altar                   coffin
  mirror                                            chest,bed,table,shelf,work         stall
  // For war, for the gods, and for music.
  arms                                              rack,chest,work,store,shelf,altar  arsenal,barracks,armory,command,den,tent,shelf
  ox                                                -                                  wet
  brazier                                           bed,hearth,altar,table,rack,shelf,work banner,tent,fire
  comfort,ding,statue.copper                           altar,bed,table,desk,chest,shelf,work censer,buddha
  gong,cymbals,handbell,bell,instrument             desk,altar,shelf,table,work        censer
  hearth,furnace                                    -                                  -
  // Of catalogue.js.
  柴,hay                                            -                                  home,inn,cabin,hut,stables,saltern,cookhouse
  timber                                            -                                  carpenter,minehouse,shipwright,boatyard,cabin
  筐,桶                                             -                                  warehouse,barn,tithe,shop,grocer,wet
  hide                                              -                                  cabin,barn,furrier
  stele,statue                                      -                                  mason
  // And all that is only asked for as goods.
  kept                                              store,hearth,shelf,table           stall,barn
  ware                                              shelf,store,chest,table            warehouse,stall,wet
`;

const QUARTERS = rows(QUARTERS_).filter(([part]) => part !== 'with').map(([part]) => part), PART_OF = {};
for (const [part, ...all] of rows(QUARTERS_)) for (const key of all) if (key[0] !== '*') PART_OF[key] ??= part;
for (const [part, ...all] of rows(QUARTERS_)) for (const pool of all) if (pool[0] === '*') for (const key of STOCK[pool.slice(1)]) PART_OF[key] ??= part;
const RESTS = rows(RESTS_).map(([kinds, within, without]) => ({ kinds: kinds.split(','), fits: kinds.split(',').map(k => pattern(k).fits), within: within === '-' ? [] : within.split(','), without: without === '-' ? [] : without.split(',') }));
const NOWHERE = { kinds: [], within: [], without: [] };

// Where a type of thing rests, or whatever answers an asking (`?cloth.silk`), or
// a thing of catalogue.js by its key.
const rested = new Map();
function restOf(what) {
  if (!rested.has(what)) {
    let type = what;
    if (typeof what === 'string') {
      const base = LEXICON[what]?.tags ?? (what[0] === '?' ? what.slice(1).split('.').filter(t => t[0] !== '!') : [what]), tags = new Set(base);
      for (const tag of tags) for (const group of IMPLIED[tag] ?? []) tags.add(group);
      type = { form: base[0], tags };
    }
    rested.set(what, (typeof what === 'string' && RESTS.find(r => r.kinds.includes(what))) || RESTS.find(r => r.fits.some(fits => fits(type))) || NOWHERE);
  }
  return rested.get(what);
}
// The tools that each kind of work is done at.
const TOOLS_OF = {};
for (const { do: verb, at } of RULES) for (const key of at ?? []) (TOOLS_OF[verb] ??= new Set()).add(key);

// ------------------------------------------------------------ in a house

// Furnishes a house of a Builder's. Its floor along the walls is gone round once
// from the door, and the parts of the room are given each a stretch of it, with
// room between them; the way in, and from door to door, and the middle stay
// clear. In each stretch stand the furniture and, beside each piece, as many
// tiles as its people will want for their things: those are left for lives.js
// ({ i, part, by, key }), which knows what there is to be had. Where there is a
// great thing at the `heart`, the altar is to both sides of that.
function layRoom(p, id, own, wants, heart, facing) {
  const { world } = p, house = p.houses[id], { x, y, w, h } = house, floor = new Set(), doors = [];
  house.rest = [];
  house.spare = [];
  for (let c = 0; c < w * h; c++) {
    const i = (y + Math.floor(c / w)) * WIDE + x + c % w;
    if (world.house[i] !== id) continue;
    if (world.thingAt(i)?.key === 'door') doors.push(c);
    else if (!world.groundAt(i).blocks) floor.add(c);
  }
  const tile = c => (y + Math.floor(c / w)) * WIDE + x + c % w, step = (c, [dx, dy]) => { const u = c % w + dx, v = Math.floor(c / w) + dy; return u < 0 || v < 0 || u >= w || v >= h ? -1 : v * w + u; };
  const edge = c => WAYS.some(d => !floor.has(step(c, d))), clear = new Set(), steps = [];
  for (const door of doors) for (const d of WAYS) {
    const c = step(door, d);
    if (floor.has(c)) (steps.push(c), clear.add(c), clear.add(step(c, d)));
  }
  if (!steps.length) return;
  // The ways, by the middle of the rooms wherever they have one.
  const { far, back } = cheapest(w * h, [steps.at(-1)], (c, to) => { for (const d of WAYS) { const n = step(c, d); if (floor.has(n)) to(n, edge(n) ? 3 : 1); } });
  const last = [...floor].reduce((best, c) => far[c] < Infinity && far[c] > far[best] ? c : best, steps.at(-1));
  for (const end of [...steps, last]) {
    const way = wayBack(back, end), first = end === last ? way.findIndex(c => !edge(c)) : 0;
    for (const c of way.slice(Math.max(first, 1))) clear.add(c);
  }
  // Once round the walls.
  const hc = heart ? (heart[1] - y) * w + heart[0] - x : -1, left = new Set([...floor].filter(c => edge(c) && !clear.has(c) && c !== hc)), round = [];
  const apart = (a, b) => Math.abs(a % w - b % w) + Math.abs(Math.floor(a / w) - Math.floor(b / w));
  let c = [...left].sort((a, b) => apart(a, steps.at(-1)) - apart(b, steps.at(-1)))[Math.min(p.upto(2), left.size - 1)], way = null;
  while (c !== undefined) {
    left.delete(c);
    round.push(c);
    const at = c, on = [...(way ? [way] : []), ...WAYS, [1, 1], [1, -1], [-1, 1], [-1, -1]].find(d => left.has(step(at, d)));
    way = on && !(on[0] && on[1]) ? on : null;
    c = on ? step(at, on) : left.size ? [...left].reduce((a, b) => apart(b, at) < apart(a, at) ? b : a) : undefined;
  }
  const all = round.length, put = (c, key) => p.set(x + c % w, y + Math.floor(c / w), key);
  if (!all) return;

  // What stands in which part: the furniture named first is surest of a place.
  const parts = new Map(), of = part => parts.get(part) ?? parts.set(part, { own: [], want: 0 }).get(part);
  const goods = wants.filter(t => t[0] === '?' || t[0] === '=');
  let part = heart ? 'altar' : 'table', many = Math.max(2, Math.floor(all * (goods.length ? 0.5 : 0.62)));
  const seats = [];
  for (const key of own) {
    const its = PART_OF[key] ?? 'with';
    if (key === 'mat' && facing && heart) { seats.push(key); continue; }
    if (!many) break;
    if (its !== 'with') part = its;
    of(part).own.push({ key, leads: its !== 'with' || !of(part).own.length });
    many--;
  }
  const taken = [...parts.values()].reduce((n, { own }) => n + own.length, 0);
  if (heart) of('altar');
  for (const text of goods) {
    const [goal, n = 1] = text.split('*'), tool = goal[0] === '=' && own.find(key => TOOLS_OF[goal.slice(1)]?.has(key));
    const its = goal[0] === '=' ? tool && parts.has(PART_OF[tool]) && PART_OF[tool] : restOf(goal).within.find(q => parts.has(q));
    if (its) of(its).want += +n * (all > 30 ? 2 : 1);
  }
  for (let room = Math.max(Math.floor(all * 0.76) - taken, all > 2 ? 1 : 0), sum = [...parts.values()].reduce((n, { want }) => n + want, 0); sum > room; sum--) {
    [...parts.values()].reduce((a, b) => b.want > a.want ? b : a).want--;
  }

  // Seats in ranks before the great thing, on both sides of the way to it.
  if (facing && heart) for (let k = 0, depth = 3; depth < 12 && k < seats.length; depth += 2) for (const side of [-2, 2, -4, 4]) {
    const n = step(hc, [facing[0] * depth + facing[1] * side, facing[1] * depth + facing[0] * side]);
    if (k < seats.length && floor.has(n) && !edge(n) && put(n, 'mat')) k++;
  }
  // The altar, from the middle outward to both sides alike.
  const reserve = (c, part, by, key) => house.rest.push({ i: tile(c), part, by, key });
  const altar = heart && parts.get('altar');
  if (altar) {
    parts.delete('altar');
    const order = [...round].sort((a, b) => Math.hypot(a % w - hc % w, Math.floor(a / w) - Math.floor(hc / w)) - Math.hypot(b % w - hc % w, Math.floor(b / w) - Math.floor(hc / w)));
    for (const { key } of altar.own) while (order.length && !put(order.shift(), key));
    for (const c of order.slice(0, altar.want)) if (apart(c, hc) < 7) reserve(c, 'altar', tile(hc), world.thingAt(tile(hc))?.key);
  }
  const held = new Set(house.rest.map(r => r.i)), free = round.filter(c => !world.thing[tile(c)] && !held.has(tile(c)));
  const list = QUARTERS.filter(q => parts.has(q)).map(q => ({ part: q, ...parts.get(q) }));
  const gap = Math.max(0, Math.floor((free.length - list.reduce((n, { own, want }) => n + own.length + want, 0)) / (list.length + 1)));
  let at = 0;
  for (const { part, own, want } of list) {
    house.spare.push(...free.slice(at, at + gap).map(tile));
    at += gap;
    const lead = own.filter(o => o.leads).length;
    let led = 0, anchor = null;
    own.forEach(({ key, leads }, n) => {
      while (at < free.length && !put(free[at], key)) at++;
      if (at >= free.length) return;
      if (leads || anchor === null) (anchor = { c: free[at], key }, led++);
      at++;
      // (What goes with a thing stands between it and what is kept there.)
      if (own[n + 1] && !own[n + 1].leads) return;
      for (let k = Math.floor(led * want / lead) - Math.floor((led - 1) * want / lead); k > 0 && at < free.length; k--, at++) {
        if (apart(free[at], anchor.c) > 6) break;
        reserve(free[at], part, tile(anchor.c), anchor.key);
      }
    });
  }
  house.spare.push(...free.slice(at).map(tile));
}

// ------------------------------------------------------------ out of doors

// The rows that things could stand in at a place, beginning at what is named so:
// each a list of { i, by }. `homes` are the houses of the place.
function rowsBy(world, site, homes, name) {
  const out = [], x0 = Math.max(site.x - 2, 1), y0 = Math.max(site.y - 2, 1), x1 = Math.min(site.x + site.w + 2, WIDE - 1), y1 = Math.min(site.y + site.h + 2, HIGH - 1);
  if (HOUSES[name]) {
    for (const { id, kind, x, y, w, h } of homes) {
      if (kind !== name) continue;
      for (const [u, v, long, dx, dy, a, b] of [[x, y + h, w, 1, 0, 0, -1], [x, y - 1, w, 1, 0, 0, 1], [x - 1, y, h, 0, 1, 1, 0], [x + w, y, h, 0, 1, -1, 0]]) {
        let row = [];
        for (let k = 0; k <= long; k++) {
          const i = (v + dy * k) * WIDE + u + dx * k, by = i + b * WIDE + a;
          if (k < long && world.house[by] === id && world.groundAt(by).blocks) row.push({ i, by });
          else if (row.length) (out.push(row), row = []);
        }
      }
    }
    return out;
  }
  const thing = THING[name]?.n, grounds = thing ? null : new Set(GROUNDS.filter(g => g.key === name || (name === 'wet' && g.wet && g.blocks)).map(g => g.n));
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const i = y * WIDE + x;
    if (thing && world.thing[i] === thing) {
      for (const d of [1, -1]) out.push([1, 2, 3, 4].map(k => ({ i: i + d * k, by: i })));
      out.push([-1, 0, 1].map(k => ({ i: i + WIDE + k, by: i })));
    } else if (grounds?.has(world.ground[i]) && !world.house[i]) {
      for (const [d, along] of [[WIDE, 1], [-WIDE, 1], [1, WIDE], [-1, WIDE]]) {
        const row = [];
        for (let k = 0; k < 4 && grounds.has(world.ground[i + along * k]) && !grounds.has(world.ground[i + along * k + d]); k++) row.push({ i: i + along * k + d, by: i + along * k });
        if (row.length > 1) out.push(row);
      }
    }
  }
  return out;
}
