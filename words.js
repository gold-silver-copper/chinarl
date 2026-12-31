// What happens, told as a dictionary would: a row of its words, who and what
// and whom in their order, and under each what the dictionary says of it. There
// are no sentences here, for nobody has written them.

const GEAR = { sword: noun('铁剑'), hat: noun('斗笠'), wine: noun('米酒') };
const DEED = { bite: noun('咬'), claw: noun('抓'), slash: noun('砍'), stab: noun('刺') };

// A line is { kind, zh, en }, each side a list of [text, tone, noun?]. A word has
// one tone in both, so the tiger is one colour wherever it is named and the
// languages line up by eye.
const toned_ = (word, tone) => ({ ...word, tone });
function told(kind, ...words) {
  const side = each => words.flatMap((w, i) => [...(i ? [[' · ', 'plain']] : []), each(w)]);
  return { kind, zh: side(w => [w.zh, w.tone, w]), en: side(w => [w.en, w.tone]) };
}

// 铁剑 · 砍 · 老虎, or 老虎 · 咬 · 你.
const strike = (who, deed, whom, gear) => told('deed', gear ? toned_(gear, 'gear') : WHO[who], toned_(deed, 'deed'), WHO[whom]);
const death = who => told('deed', WHO[who], toned_(noun('死'), 'deed'));
const sight = who => told('sight', WHO.me, toned_(noun('看见'), 'deed'), WHO[who]);
// A place come to, or shown, is told by its name.
const arrive = (place, kind = 'arrive') => told(kind, toned_(place, 'place'));

// A number up to ninety-nine as it is said: 十二 for 12.
function number(n) {
  const digits = '零一二三四五六七八九';
  const tens = Math.floor(n / 10), ones = n % 10;
  return (tens > 1 ? digits[tens] : '') + (tens ? '十' : '') + (ones || !tens ? digits[ones] : '');
}
