// Main as it is, told honestly: what stands on its own field or in its own
// rock grew there, and of the rest nobody knows.
const SCORED = {
  cloth: '布绸丝茧衣裙袍袖襦裤袜裘履鞋帽靴被毯帘幔帷褥绢绫缎绡纱绒绣帛缯线纺纨缇麻棉苎',
  metal: '铁铜锡银金剑刀锅镜锄镰犁斧锯锤凿钻锹镐铲耜钉针矛戟戈枪戚钺匕锏铠胄盔箭钩锚铃锣钹钟鼎釜镫锈链铅铎镛钗簪钱铙炮',
  food: '酒酪鲞蜜面饺油醋蛋肉饼糕米饭粥羹馍粽粑馄腊脯脍酱腌醪醴酎饽粿糖果饴茗曲笋麦稻粟菜豆瓜葱蒜韭粱黍荞薯芋茄椒萝芹芥菠莴葡蔗苋糯粳籼秬藕禾稷',
};
const domainOf = zh => Object.keys(SCORED).find(d => SCORED[d].includes(zh)) ?? 'other';
const GROWN = Object.fromEntries([
  ...[...FLORA.farm].map(e => [THING[e.key].zh, ['垄', '田']]), ...THINGS.filter(t => t?.ore).map(t => [t.zh, ['石']]),
]);
const LEDGER = {
  rules: { yields: GROWN, steps: {} },
  things(world) {
    const out = [];
    for (let i = 0; i < world.thing.length; i++) {
      const t = world.thingAt(i);
      if (t) out.push({ id: i, at: [i % WIDE, Math.floor(i / WIDE)], glyph: t.zh, word: t.word ?? t.zh, pinyin: t.pinyin, en: t.en, domain: t.domain ?? domainOf(t.zh), properties: {} });
    }
    return out;
  },
  grown(world, i) {
    const zh = world.thingAt(i).zh, at = [i % WIDE, Math.floor(i / WIDE)];
    return GROWN[zh]?.includes(world.groundAt(i).zh) ? { materials: [{ word: zh, at }], steps: [], routes: [], maker: null, owner: null, condition: 'growing' } : { unknown: true, why: 'nobody saw' };
  },
  trace(world, i) { return this.grown(world, i); },
  places(world) {
    return world.places.sites.map((s, id) => ({ id, name: s.zh, kind: s.trade ? `${s.trade} village` : s.under ? `${s.kind} below` : s.kind, box: [s.x, s.y, s.w, s.h], gate: s.gate, chief: s.kind === 'capital' }));
  },
};
