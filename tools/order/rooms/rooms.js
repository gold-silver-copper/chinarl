// Eight rooms and a yard set in order by hand: a world of the judge's
// contract, and no game. The seed turns the rooms about and changes which
// stands where.
const WIDE = 60, DEEP = 40, HIGH = 44;
const ROOMS = {
  smithy: ['#########', '#炭炉砧锤钳..#', '#炭......#', '#炭......#', '#....剑剑剑#', '####+####'],
  home: ['#########', '#锅灶釜.床被枕#', '#瓮.....箱#', '#瓮桌碗...衣#', '#米.....靴#', '####+####'],
  shop: ['#########', '#布绸锦.碗盘杯#', '#架架架.架架架#', '#.......#', '#秤柜....椅#', '####+####'],
  study: ['#########', '#书书书画琴笛箫#', '#墨桌笔...灯#', '#.椅....席#', '#.......#', '####+####'],
  weaver: ['#########', '#机.机.机.柜#', '#线.丝.线.布#', '#......布#', '#茧茧茧...布#', '####+####'],
  store: ['#########', '#瓮瓮瓮.袋袋袋#', '#瓮瓮瓮.袋袋袋#', '#.......#', '#筐筐...箩箩#', '####+####'],
  armoury: ['#########', '#矛戟枪.弩箭箭#', '#盾甲盔...箱#', '#.......#', '#剑剑....棍#', '####+####'],
  temple: ['#########', '#香烛佛烛香..#', '#.......#', '#.席.席.席.#', '#符符...经经#', '####+####'],
};
const YARD = [
  '摊布..摊鱼..摊锅..摊鞋..摊剑..摊碗',
  '',
  '绸绸绸绸绸绸..布布布布布布..纸纸纸纸纸纸',
  '',
  '瓷瓷瓷瓷瓷瓷..坯坯坯坯坯坯..槽犁袋..垛锄耙',
  '',
  '.网网网.桨桨桨.缆.篓篓篓',
  '~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~',
];
class World {
  constructor(seed) {
    const size = WIDE * HIGH, dice = k => { let t = Math.imul(seed + 3 ^ k * 0x9e3779b9, 0x85ebca6b); t = Math.imul(t ^ t >>> 13, 0xc2b2ae35); return ((t ^ t >>> 16) >>> 0) / 2 ** 32; };
    Object.assign(this, { seed, ground: Array(size).fill('土'), thing: Array(size).fill(0), house: Array(size).fill(0), me: { x: 0, y: 20 }, places: { links: new Map() }, sites: [] });
    const put = (x, y, c, id = 0) => {
      const i = y * WIDE + x;
      this.house[i] = id;
      this.ground[i] = c === '#' ? '墙' : c === '~' ? '水' : id ? '地' : '土';
      this.thing[i] = '#~.'.includes(c) ? 0 : c === '+' ? '门' : c;
    };
    Object.entries(ROOMS).map(([kind, plan], k) => [dice(k + 1), kind, plan]).sort((a, b) => a[0] - b[0]).forEach(([, kind, plan], n) => {
      const x = 2 + (n % 4) * 14, y = 2 + (n >> 2) * 9, turned = dice(n + 50) < 0.5;
      plan.forEach((line, v) => [...line].forEach((c, u) => put(x + (turned ? 8 - u : u), y + v, c, n + 1)));
      this.sites.push({ kind, box: [x, y, 9, 6], gate: [x + 4, y + 6] });
    });
    YARD.forEach((line, v) => [...line].forEach((c, u) => put(4 + u, 24 + v, c)));
    this.sites.push({ kind: 'yard', box: [2, 22, 50, 12], gate: [2, 22] });
  }
  tile(x, y) {
    if (x < 0 || y < 0 || x >= WIDE || y >= HIGH) return undefined;
    const i = y * WIDE + x, zh = this.ground[i], on = this.thing[i];
    return { is: { zh, blocks: zh === '墙' || zh === '水', wet: zh === '水' }, on: on ? { zh: on, blocks: '炉砧灶床桌架柜箱机佛摊槽垛'.includes(on) } : null, house: this.house[i] };
  }
}
const LEDGER = {
  rules: { yields: {}, steps: {} },
  things: world => world.thing.flatMap((c, i) => c ? [{ id: i, at: [i % WIDE, Math.floor(i / WIDE)], glyph: c, word: c, pinyin: '', en: '', domain: 'other', properties: {} }] : []),
  trace: () => ({ unknown: true, why: 'set by hand' }),
  places: world => world.sites.map((s, id) => ({ id, name: s.kind, ...s, chief: !id })),
};
