// The sentences of the game, made in Chinese and English at once from one
// meaning, so that the two always say the same thing.

const GEAR = {
  sword: noun('铁剑', 'tiějiàn', 'iron sword'),
  hat: noun('竹笠', 'zhúlì', 'bamboo hat'),
  wine: noun('米酒', 'mǐjiǔ', 'rice wine'),
};
const PARTS = [
  noun('左臂', 'zuǒbì', 'left arm'),
  noun('肩膀', 'jiānbǎng', 'shoulder'),
  noun('后背', 'hòubèi', 'back'),
  noun('右腿', 'yòutuǐ', 'right leg'),
];
// The small words of its sentences, as it means them: a dictionary has many
// meanings for each.
const SMALL = Object.fromEntries([
  noun('雾', 'wù', 'fog'), noun('霜', 'shuāng', 'frost'), noun('晴', 'qíng', 'clear (of weather)'),
  noun('了', 'le', '(it is done)'), noun('的', 'de', "'s"), noun('用', 'yòng', 'with, to use'),
  noun('一', 'yī', 'one, a'), noun('只', 'zhī', '(counts animals)'), noun('个', 'gè', '(counts most things)'),
  noun('位', 'wèi', '(counts people, politely)'), noun('条', 'tiáo', '(counts long things)'),
  noun('头', 'tóu', '(counts large beasts)'), noun('匹', 'pǐ', '(counts horses)'), noun('名', 'míng', '(counts soldiers and such)'),
  noun('具', 'jù', '(counts bodies)'),
  noun('死', 'sǐ', 'to die'), noun('亮', 'liàng', 'to be bright, to light up'), noun('黑', 'hēi', 'dark, black'),
  noun('该', 'gāi', 'should'), noun('下', 'xià', 'to fall, down'),
].map(n => [n.zh, n]));
// A deed: the verb with what completes it (咬伤, bite and wound).
const DEED = {
  bite: noun('咬伤', 'yǎoshāng', 'bite'),
  claw: noun('抓破', 'zhuāpò', 'claw'),
  slash: noun('砍中', 'kǎnzhòng', 'slash'),
  stab: noun('刺穿', 'cìchuān', 'stab'),
};

// A line is { zh, en }, each a list of [text, tone, noun?]. What carries the
// meaning has one tone in both, so the tiger is one colour wherever it is
// named and the languages line up by eye.

const third = verb => /(s|x|z|ch|sh)$/.test(verb) ? verb + 'es' : verb + 's';
const does = (who, verb) => who === 'me' ? verb : third(verb);
const the = who => who === 'me' ? 'you' : 'the ' + WHO[who].en;
const whose = who => who === 'me' ? 'your' : the(who) + "'s";
const upper = ([[text, ...rest], ...more]) => [[text[0].toUpperCase() + text.slice(1), ...rest], ...more];
const named = who => [WHO[who].zh, WHO[who].tone, WHO[who]];

// 你用铁剑砍中了老虎的肩膀。 You slash the tiger's shoulder with your iron sword.
function strike(who, deed, whom, part, gear) {
  return {
    kind: 'deed',
    zh: [
      named(who),
      ...(gear ? [['用', 'plain'], [gear.zh, 'gear', gear]] : []),
      [deed.zh, 'deed', deed], ['了', 'plain'],
      named(whom), ['的', 'plain'], [part.zh, 'body', part], ['。', 'plain'],
    ],
    en: upper([
      [the(who), WHO[who].tone],
      [` ${does(who, deed.en)} `, 'deed'],
      [whose(whom), WHO[whom].tone],
      [' ' + part.en, 'body'],
      ...(gear ? [[` with ${whose(who)} `, 'plain'], [gear.en, 'gear']] : []),
      ['.', 'plain'],
    ]),
  };
}

// 老虎死了。 The tiger dies.
const death = who => ({
  kind: 'deed',
  zh: [named(who), ['死了。', 'deed']],
  en: upper([[the(who), WHO[who].tone], [` ${does(who, 'die')}.`, 'deed']]),
});

// 你看见一只老虎。 You see a tiger.
const sight = who => ({
  kind: 'sight',
  zh: [['你看见一' + WHO[who].one, 'plain'], named(who), ['。', 'plain']],
  en: [[`You see ${/^[aeiou]/.test(WHO[who].en) ? 'an' : 'a'} `, 'plain'], [WHO[who].en, WHO[who].tone], ['.', 'plain']],
});

// A place come to: 你走上石桥。 You step onto the stone bridge.
const arrive = (zh, place, en, where) => ({
  kind: 'arrive',
  zh: [[zh, 'plain'], [place, 'place'], ['。', 'plain']],
  en: [[en + ' ', 'plain'], [where, 'place'], ['.', 'plain']],
});

// A number up to ninety-nine as it is said: 十二 for 12.
function number(n) {
  const digits = '零一二三四五六七八九';
  const tens = Math.floor(n / 10), ones = n % 10;
  return (tens > 1 ? digits[tens] : '') + (tens ? '十' : '') + (ones || !tens ? digits[ones] : '');
}
