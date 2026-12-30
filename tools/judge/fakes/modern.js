// Real words for what no Song or Ming town had.
CONTROL.recipes = `
  玉 玉米     yùmǐ      maize           food  field   小麦 麦 煮@灶>玉米
  茄 番茄     fānqié    tomato          food  field   豆子 豆 煮@灶>番茄
  椒 辣椒     làjiāo    chilli          food  hot     小米 粟 磨@磨>辣椒
  包 面包     miànbāo   bread           food  baker   小麦 麦 磨@磨>面粉 烤@灶>面包
  咖 咖啡     kāfēi     coffee          food  hot     豆子 豆 磨@磨>咖啡
  尼 尼龙     nílóng    nylon           cloth weaving 麻   麻 织@机>尼龙
  裤 牛仔裤   niúzǎikù  jeans           cloth weaving 麻   麻 织@机>麻布 缝@桌>牛仔裤
  链 拉链     lāliàn    zip             metal smith   铁矿 铁 锻@炉>拉链
  钢 不锈钢   bùxiùgāng stainless_steel metal smith   铁矿 铁 铸@炉>不锈钢
  罐 罐头     guàntou   tin_can         metal tin     锡矿 锡 铸@炉>罐头
  ${CONTROL.recipes.trim()}`;
CONTROL.learn();
