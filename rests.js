// Where things rest. Whoever sees a thing should know why it is there and not
// one tile over, so that nothing made is ever put on the bare ground: in a
// house it stands along the wall in the part of the room that it belongs to,
// beside a piece of furniture; out of doors it stands in a row that begins at
// something. What finds no such place is not there.

// The parts of a room, in the order that they follow one another round its
// walls (the bed by the stove, for its warmth), and the furniture that makes each (`*` is all of a store of
// catalogue.js). What is `with` belongs to whatever is named before it.
const QUARTERS_ = `
  work    loom 花机 纺车 缫车 绷弓 绷子 剪刀 尺 shuttle forge anvil hammer 模子 坩埚 风箱 kiln potwheel 印版 竹帘 解玉砂 wheel clayware saw axe chisel timber 柴刀 砧板 mill 碾 mortar 榨 甑 茶焙 dye silkworm 算 boat oar 桅 笼 窝 statue stele *boats *mine
  hearth  stove 鏊子 蒸笼 汤瓶 *kitchen
  bed     bed 炕 榻
  chest   chest 柜 书柜 珠 jade
  table   table 八仙桌 teapot *games
  altar   供桌 几 incense candle censer 符 丹 *temple
  store   jar creel 瓮 vat 酱缸 罐子 granary 筐 hay trough *hunt
  desk    书桌 book scripture painting zither chessboard writing_brush ink inkstone paper 仪
  rack    弩 箭 炮 shield 棍 杖 *weapons
  shelf   shelf scales medicine porcelain pottery 伞 扇 *market *alchemy
  with    bench mat 椅 交椅 太师椅 screen 盆 桶 lantern banner chain 瓶
`;

// What a part of a room is filled up with, where there is still a place kept in
// it that nobody has asked for anything for.
const SUITS = {
  hearth: ['?cooked', '?cookware', '?staple', '?cooked'], table: ['?drink', '?crockery', '?fruit', '?cake'], altar: ['?fruit', '?cake', '?comfort'], store: ['?kept', '?crock', '?grain'],
  chest: ['?wear', '?linen', '?wear'], bed: ['?bedding', '?wear', '?comfort'], rack: ['?arms'], shelf: ['?ware'], work: ['?tool', '?basket'], desk: ['?linen', '?drink'],
};

// What rests where: kinds of thing (as they are asked for in matter.js, or a
// thing of catalogue.js), the parts of a room that will do, the best first, and
// what a row of them begins at out of doors: by the wall of a kind of house, by
// a thing, or along a ground (`wet`: all water); `^` is before a thing, where
// offerings are laid, each a different one. The first line that fits a thing is
// its own.
const RESTS_ = `
  // Eaten and drunk.
  wine.mash,starter,lees,malt                       store,hearth,work                  brewery,cellar
  crock.winejar                                     store,table,shelf                 brewery,inn,cellar,warehouse,boat
  drink,cup,bottle,flagon,crock.teabowl,crock.teapot,crock.pourer,crock.bowl,teawhisk,chopsticks,dish table,hearth,shelf,chest,altar,store stall,pavilion,fire
  wine                                              table,store,altar,shelf,hearth    stall,pavilion,^grave,^stele,^censer,fire,brewery,inn
  tea                                               table,shelf,work,altar,store,hearth stall,roastery,teahouse
  fruit,nut,cake                                    table,altar,shelf,hearth,store,work stall,^censer,^buddha,^pagoda,^grave,^stele,pavilion,筐,tithe,barn,home,brewery
  cooked,ration,curd,dairy,butter,egg,fish.raw      hearth,table,work,shelf,store,rack,altar stall,^censer,fire,inn
  meat,offal,fat,fish,shrimp                        work,hearth,store,shelf,table     fishhouse,driedfish,net,butcher,cabin,boat
  salt,brine                                        store,hearth,work,shelf,table     saltern
  milk,fleece                                       store,hearth,work,shelf            fold,byre,barn
  vinegar,oil,sauce,soysauce,beans,pickle,sugar,honey,wax,juice,cane,spice,veg,root,flower  store,hearth,shelf,table,work  stall,barn,tithe,home
  // (What would blow away or be eaten is out of doors only in a sack or a granary.)
  paddy,grain,pulse,seed,flour,starch               store,hearth,shelf,work,table     -
  bran,straw                                        store,hearth,shelf,work,table     granary,mill,barn,tithe,stables,post
  sack                                              store,hearth,work,chest,shelf     warehouse,mill,granary,barn,tithe,stables,boat
  machine.granary                                   store,work                        warehouse,mill,granary,barn,tithe
  // Worked with, and worked.
  coin.~old,mirror.~old,knifemoney,hookclasp,gui,yi,ewer,jue,gu,you,jia,he,bellset,weapon.dagger-axe  chest,altar,desk  coffin
  coin,seal,jewel,leafmetal,ingot.silver,ingot.gold chest,desk,table,work,shelf        stall
  fuel,slag,ingot,crucible,mould,quicksilver,rust   work,hearth,altar,store            smithy,minehouse,foundry,forge,home
  yarn,floss,wadding,thread,goldthread,string,dyestuff,cocoon,worm,scrap,stalk  work,chest,shelf,desk,store  weaver,silkhouse,stall
  rope,net,sail,raincape,tool.anchor,tool.fishhook  work,store,shelf,chest            boat,fishhouse,tacklehouse,sailmaker,boatyard,warehouse
  tool.knife,tool.chopper,tool.firetongs,tool.striker hearth,work,store,shelf,chest    cabin,minehouse,barn
  tool.needle,tool.scissors,tool.razor              work,chest,shelf,bed               stall
  tool.plate,tool.nail,tool.chain,tool.lock,tool.file work,store,shelf,rack,chest,table smithy,warehouse
  basket.crate,tub                                  store,work,hearth,bed              warehouse,barn,tithe,shop,grocer,inn,boat
  // Of stone and jade, and the healers' things.
  stone.stele,stone.lion,stone.statue,stone.seat,stone.slab,stone.sutra,stone.rockery work mason
  stone.chime,rosary                                altar,desk,shelf,work,table        -
  gamestones                                        table,desk,shelf                   stall
  jadeware,pearl,necklace,coral,courttablet         chest,altar,shelf,table,desk,work,bed stall
  drug,slices,drugpowder,pill,plaster,moxa,needlestone,elixir,sulphur,saltpetre shelf,store,work,table,altar,hearth,chest stall,healer,apothecary
  decoction                                         hearth,table,bed                   -
  pigment                                           work,shelf,desk,store              -
  cosmetic                                          chest,table,shelf,bed              stall
  tool,machine,stone,basket                         work,store,shelf,hearth,rack,chest toolshed,barn,mason,minehouse,basketry,carpenter,stables,tithe,teahouse,roastery,home
  cauldron,bronzedrum                               hearth,altar,shelf,work           fire
  // (Before the rest of the crocks, what is not for the kitchen.)
  blank                                             work                               pottery,kiln
  glaze                                             work,store,shelf                   -
  brick,rooftile                                    -                                  pottery,kiln
  inkstone,crock.waterpot,ocarina                   desk,shelf,table,chest             stall
  crock.vase,crock.phial                            altar,desk,table,chest,shelf,bed   stall
  crock.powderbox,crock.moneybox                    chest,shelf,table,bed              stall
  crock.almsbowl                                    altar,table,hearth                 censer
  crock.chamber                                     bed                                -
  chinaware                                         shelf,chest,altar,desk,table       stall,pottery,kiln
  clayfigure                                        altar,shelf,chest,table,bed        stall
  crock,crockery,cookware                           hearth,store,shelf,work,table,altar,bed pottery,brewery,saltern,barn,hut,home,rubble
  // Worn, slept in and hung up.
  staff                                             altar,rack,bed,work                censer
  // Of wood and bamboo.
  furniture                                         work,store                         carpenter
  cart                                              work,store                         cartwright,carpenter,stables
  boat,raft,lantern,signboard                       -                                  -
  coffin                                            work,altar                         carpenter
  tablet                                            altar                              -
  boatgear,pole                                     work,store,rack                    boatyard,shipwright,boat,barn,warehouse
  mat                                               bed,altar,work,chest,store         -
  blind,bolster                                     bed,chest,shelf                    -
  box,comb,finecomb,tray,clogs,umbrella,lacquerware,spoon chest,table,shelf,bed,altar,hearth,work stall
  abacus,tally                                      desk,table,shelf,chest,work        stall
  cage                                              work,store                         stall
  music                                             desk,altar,table,shelf,chest,work,rack stall
  // Of hide.
  hide                                              work,store                         cabin,barn,furrier,saddler,butcher
  dehaired,lime,abrasive,bayberrybark                            work,store,shelf                   -
  leather,glue,horn,sinew,soot                            work,store                         -
  saddle,bridle,whip                                store,rack,work,chest              stables
  bag,sheath,quiver                                 chest,rack,shelf,store,bed         stall
  drum                                              altar,shelf,work,desk              -
  // Of paper.
  paper,oilpaper                                    desk,shelf,work,store              -
  shardheap                                         -                                  kiln,pottery
  woundpowder                                       shelf,chest,table,work             stall
  card,papernote,playingcards,rubbing,waxpaper,fanleaf,bookwrap,penrack,paperweight,straightedge,sealpaste desk,table,shelf,chest,work,altar,bed stall
  talisman,papermoney                               altar,desk,shelf,work,table        stall,censer
  // (On the walls of homes at the new year, and wherever people come together.)
  doorgod,couplet                                   chest,altar,table,shelf            home
  writing.notice,writing.proclamation               desk,table,shelf,work              yamen,shop,inn,teahouse,stall
  notepaper,papercut,writing,book,model,scroll,almanac,scripture,painting,slips,printblock,brush,ink desk,shelf,table,chest,altar,work,bed stall
  wear,veil,linen,fan,toy                                chest,bed,shelf,work,rack,desk     bathhouse,stall
  bedding,felt                                      bed,chest,shelf,work,table         inn,stall
  tent                                              store,chest,shelf,work             fold,byre,fire,well
  cloth,oilcloth,lacquercloth                       shelf,work,chest,altar            dyeworks,weaver,tailor,warehouse,stall
  streamer                                          altar,shelf,table,work             censer,buddha,pagoda,niche
  banner                                            altar,rack,table,chest,work       tent,barracks
  curtain                                           bed,altar,chest,desk,shelf,work,table stall
  picture,letter                                    desk,chest,altar                   coffin
  mirror                                            chest,bed,table,shelf,work         stall
  // For war, for the gods, and for music.
  arms                                              rack,chest,work,store,shelf,altar arsenal,barracks,armory,command,den,tent,shelf
  ox                                                -                                 wet
  brazier                                           bed,hearth,altar,table,rack,shelf,work fire
  comfort,ding,statue.copper                           altar,bed,table,desk,chest,shelf,work censer,buddha
  gong,cymbals,handbell,bell,instrument             desk,altar,shelf,table,work        censer
  hearth,furnace                                    -                                  -
  kiln,kang,figure                                  -                                  -
  // Of catalogue.js.
  柴,hay                                            -                                  home,inn,cabin,hut,stables,saltern,cookhouse
  timber                                            work                               carpenter,minehouse,shipwright,boatyard,cabin
  // And all that is only asked for as goods.
  dressing                                          chest,table,shelf,bed              -
  household                                         chest,desk,table,shelf             -
  licence                                           desk,chest,table,shelf,work        -
  shade                                             shelf,chest,work                   stall
  staple                                            store,hearth,shelf,work,table     -
  kept                                              store,hearth,shelf,table           stall,barn
  ware                                              shelf,store,chest,table           stall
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
      const base = LEXICON[what]?.tags ?? (what[0] === '?' ? what.slice(1).split('.').filter(t => t[0] !== '!') : [what]), groups = groupsOf(base[0], base.slice(1));
      type = { form: base[0], base, groups, tags: new Set([...base, ...groups]) };
    }
    rested.set(what, (typeof what === 'string' && RESTS.find(r => r.kinds.includes(what))) || RESTS.find(r => r.fits.some(fits => fits(type))) || NOWHERE);
  }
  return rested.get(what);
}
// What stands in ranks down the sides of a great hall.
const RANKED = new Set(['statue', 'pillar']);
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
function layRoom(p, id, own, wants, heart, facing, great) {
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
    // (Where there is room, nothing stands at either hand of a door.)
    if (floor.has(c) && floor.size > 18) for (const e of WAYS) if (e[0] * d[0] + e[1] * d[1] === 0) clear.add(step(c, e));
  }
  if (!steps.length) return;
  // The ways, by the middle of the rooms wherever they have one.
  const walk = from => cheapest(w * h, from, (c, to) => { for (const d of WAYS) { const n = step(c, d); if (floor.has(n)) to(n, edge(n) ? 3 : 1); } });
  const { far, back } = walk([steps.at(-1)]), farthest = far => [...floor].reduce((best, c) => far[c] < Infinity && far[c] > far[best] ? c : best, steps.at(-1));
  const last = farthest(far);
  for (const end of [...steps, last]) {
    const way = wayBack(back, end), first = end === last ? way.findIndex(c => !edge(c)) : 0;
    for (const c of way.slice(Math.max(first, 1))) clear.add(c);
  }
  // (And into each other wing of the house, whichever is still far from them.)
  for (let n = 0; n < 3; n++) {
    const { far, back } = walk([...clear].filter(c => floor.has(c))), end = farthest(far);
    if (far[end] < 12) break;
    for (const c of wayBack(back, end).slice(1)) clear.add(c);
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

  // (What is worked at is not put in a corner, where nobody could come to it.)
  const corner = c => !WAYS.some(d => { const n = step(c, d); return floor.has(n) && (!edge(n) || clear.has(n)); });

  // What stands in which part: the furniture named first is surest of a place.
  const parts = new Map(), of = part => parts.get(part) ?? parts.set(part, { own: [], want: 0 }).get(part);
  const goods = wants.filter(t => t[0] === '?' || t[0] === '=');
  let part = heart ? 'altar' : 'table', many = Math.max(2, Math.floor(all * (goods.length ? 0.5 : 0.62)));
  for (const key of own) {
    const its = PART_OF[key] ?? 'with';
    if (great && heart && (key === 'mat' || RANKED.has(key))) continue;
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
    if (its) of(its).want += +n * (all > 30 && !(heart && its === 'altar') ? 2 : 1);
  }
  for (let room = Math.max(Math.min(Math.floor(all * (all < 14 ? 0.86 : 0.78)), all - 2) - taken, all > 2 ? 1 : 0), sum = [...parts.values()].reduce((n, { want }) => n + want, 0); sum > room; sum--) {
    // (The hearth and the bed are the last to go without.)
    const spares = ([part, { want }]) => want ? want * 2 + (part === 'hearth' || part === 'bed' ? 0 : 1) : 0;
    [...parts].reduce((a, b) => spares(b) > spares(a) ? b : a)[1].want--;
  }

  const before = (depth, side) => step(hc, [facing[0] * depth + facing[1] * side, facing[1] * depth + facing[0] * side]);
  const altar = heart && parts.get('altar');
  if (heart && great) {
    // Mats in ranks before the great thing, on both sides of the way to it.
    if (own.includes('mat')) for (let depth = 3; depth < 9; depth += 2) for (const side of [-2, 2, -4, 4]) { const n = before(depth, side); if (floor.has(n) && !edge(n)) put(n, 'mat'); }
    // Down both sides of the hall stand carved figures, or pillars.
    const rank = own.find(key => RANKED.has(key)), out = c => Math.abs((c % w - hc % w) * facing[1]) + Math.abs((Math.floor(c / w) - Math.floor(hc / w)) * facing[0]), deep = c => (c % w - hc % w) * facing[0] + (Math.floor(c / w) - Math.floor(hc / w)) * facing[1];
    if (rank) for (const c of round) if (out(c) > 4 && deep(c) > 1 && deep(c) % 2 === 0 && [1, -1].some(k => !floor.has(step(c, [facing[1] * k, facing[0] * k])))) put(c, rank);
  }
  // The altar, from the middle outward to both sides alike: how far a tile is from
  // the great thing, and the tile that answers it on the other side.
  const off = c => [c % w - hc % w, Math.floor(c / w) - Math.floor(hc / w)], across = c => { const [a, b] = off(c); return step(hc, facing[0] ? [a, -b] : [-a, b]); };
  const reserve = (c, part, by, key) => house.rest.push({ i: tile(c), part, by, key, twin: !!heart && part === 'altar' });
  if (altar) {
    parts.delete('altar');
    // (One in the midst of a hall has its things about it, and the ways to it
    // from all four sides are clear.)
    const midst = great && [-1, -2].every(d => floor.has(before(d, 0)));
    const all = midst ? [[1, 1], [-1, 1], [1, 2], [-1, 2], [2, 1], [-2, 1], [2, 2], [-2, 2], [1, 3], [-1, 3]].map(([d, side]) => [before(d, side), before(d, -side)]).filter(two => two.every(c => floor.has(c) && !edge(c)))
      : round.map(c => [c, across(c)]).filter(([c, d]) => c > d && round.includes(d)).sort(([a], [b]) => Math.hypot(...off(a)) - Math.hypot(...off(b)));
    // (Alike on both sides: the first before it, the rest beside it.)
    const bare = c => floor.has(c) && !world.thing[tile(c)], pairs = all.filter(two => two.every(bare) && apart(two[0], hc) < 12);
    if (great && !midst && [before(1, 1), before(1, -1)].every(bare)) pairs.unshift([before(1, 1), before(1, -1)]);
    for (const key of new Set(altar.own.map(o => o.key))) while (pairs.length && !pairs.shift().map(c => put(c, key)).some(Boolean));
    for (const two of pairs.slice(0, Math.max(altar.want, 1))) for (const c of two) reserve(c, 'altar', tile(hc), world.thingAt(tile(hc))?.key);
  }
  const held = new Set(house.rest.map(r => r.i)), free = round.filter(c => !world.thing[tile(c)] && !held.has(tile(c)));
  const list = QUARTERS.filter(q => parts.has(q)).map(q => ({ part: q, ...parts.get(q) }));
  const gap = Math.max(0, Math.floor((free.length - list.reduce((n, { own, want }) => n + own.length + want, 0)) / (list.length + 1)));
  let at = 0;
  for (const { part, own, want } of list) {
    house.spare.push(...free.slice(at, at + gap).map(tile));
    at += gap;
    const lead = own.filter(o => o.leads).length;
    let led = 0, anchor = null, early = 0;
    own.forEach(({ key, leads }, n) => {
      if (leads && at + 1 < free.length && corner(free[at]) && apart(free[at], free[at + 1]) === 1) [free[at], free[at + 1]] = [free[at + 1], free[at]];
      // (Where it cannot stand, something small may. If it can stand nowhere near,
      // they have none.)
      let k = at;
      while (k < free.length && k < at + 7 && ((part === 'hearth' && leads && corner(free[k])) || !put(free[k], key))) k++;
      if (k === free.length || k === at + 7) return;
      const past = free.slice(at, k);
      at = k;
      if (leads || anchor === null) (anchor = { c: free[at], key }, led++);
      at++;
      for (const c of past) apart(c, anchor.c) < 4 ? (reserve(c, part, tile(anchor.c), anchor.key), early++) : house.spare.push(tile(c));
      // (What goes with a thing stands between it and what is kept there.)
      if (own[n + 1] && !own[n + 1].leads) return;
      for (let k = Math.floor(led * want / lead) - Math.floor((led - 1) * want / lead) - early; k > 0 && at < free.length; k--, at++) {
        if (apart(free[at], anchor.c) > 6) break;
        reserve(free[at], part, tile(anchor.c), anchor.key);
      }
      early = 0;
    });
  }
  house.spare.push(...free.slice(at).map(tile));
}

// ------------------------------------------------------------ out of doors

// The rows that things could stand in at a place, beginning at what is named so:
// each a list of { i, by }. `homes` are the houses of the place.
function rowsBy(world, site, homes, named) {
  const before = named[0] === '^', name = before ? named.slice(1) : named;
  const out = [], x0 = Math.max(site.x - 2, 1), y0 = Math.max(site.y - 2, 1), x1 = Math.min(site.x + site.w + 2, WIDE - 1), y1 = Math.min(site.y + site.h + 2, HIGH - 1);
  if (HOUSES[name] && !before) {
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
      if (before) out.push([0, -1, 1].map(k => ({ i: i + WIDE + k, by: i })));
      else for (const d of [1, -1]) out.push([1, 2, 3, 4].map(k => ({ i: i + d * k, by: i })));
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
