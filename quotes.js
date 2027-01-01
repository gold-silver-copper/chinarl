// Whatever is said here, somebody has said before. A quote is two passages of old
// books that say the same: the Chinese of one, and the English of the man who
// translated it, both word for word. They are in said-*.js, and `tools/sayings.py`
// and `tools/human.py` compare them with the books. Nothing is written here.
const QUOTES = { places: {}, trades: {}, land: {}, start: {}, talk: {} };
// The translators, and their books.
const TRANSLATIONS = {
  analects: 'James Legge, Confucian Analects, 1893',
  learning: 'James Legge, The Great Learning, 1893',
  mean: 'James Legge, The Doctrine of the Mean, 1893',
  mencius: 'James Legge, The Works of Mencius, 1895',
  filial: 'James Legge, The Hsiao King, 1879',
  documents: 'James Legge, The Shu King, 1879',
  rites: 'James Legge, The Li Ki, 1885',
  changes: 'James Legge, The Yi King, 1882',
  songs: 'James Legge, The Shih King',
  laozi: 'James Legge, The Tao Teh King, 1891',
  zhuangzi: 'Herbert Giles, Chuang Tzu, 1889',
  liezi: 'Lionel Giles, The Book of Lieh Tzu, 1912',
  sunzi: 'Lionel Giles, Sun Tzu on the Art of War, 1910',
  calthrop: 'E. F. Calthrop, The Book of War, 1908',
  diamond: 'William Gemmell, The Diamond Sutra, 1912',
  gateless: 'Nyogen Senzaki and Paul Reps, The Gateless Gate, 1934',
  jade: 'Witter Bynner and Kiang Kang-hu, The Jade Mountain, 1929',
  waley: 'Arthur Waley, A Hundred and Seventy Chinese Poems, 1918',
  waley2: 'Arthur Waley, More Translations from the Chinese, 1919',
  gems: 'Herbert Giles, Gems of Chinese Literature, 1922',
  trimetric: 'Herbert Giles, San Tzu Ching, 1910',
  strange: 'Herbert Giles, Strange Stories from a Chinese Studio, 1880',
  sankuo: 'C. H. Brewitt-Taylor, San Kuo, or Romance of the Three Kingdoms, 1925',
  scarborough: 'William Scarborough, A Collection of Chinese Proverbs, 1875',
  smith: 'Arthur H. Smith, Proverbs and Common Sayings from the Chinese, 1914',
  dhammapada: 'Samuel Beal, Texts from the Buddhist Canon, 1878',
  xunzi: 'Homer H. Dubs, The Works of Hsuntze, 1928',
  fortytwo: 'Soyen Shaku and D. T. Suzuki, Sermons of a Buddhist Abbot, 1906',
  catena: 'Samuel Beal, A Catena of Buddhist Scriptures, 1871',
  dudgeon: 'John Dudgeon, Kung-fu, or Tauist Medical Gymnastics, 1895',
  stuart: 'G. A. Stuart, Chinese Materia Medica, 1911',
};
// The books whose pieces are named for who wrote them.
const POETS = new Set(['唐诗三百首', '千家诗', '唐诗选', '宋词三百首', '楚辞', '花间集', '古文观止']);
// Where a passage is from, and who has translated it.
function sourceOf(piece, by) {
  const [book, ...rest] = piece.split('/'), title = rest.at(-1).replace(/（.*|′+$/, ''), theirs = `${TRANSLATIONS[by]}`;
  if (book === 'printed') return theirs;
  if (rest.length === 2 && POETS.has(book)) return `${rest[0].replace(/^.*：/, '')}《${title}》 ${theirs}`;
  return `《${book === '诗经' ? `诗经·${title}` : book}》 ${theirs}`;
}
const whole = zh => /[。！？]$/.test(zh) ? zh : `${zh}……`;
// What is said in a said-*.js by people of a kind; or, under the name of another
// list of QUOTES, of each thing that is named after a `+`. `@` is the piece that
// the Chinese is in, `=` the translator's book, and then come the Chinese|the English.
function heard(kind, text) {
  let piece = null, by = null, of = null;
  for (const line of text.split('\n')) {
    if (line[0] === '@') piece = line.slice(1);
    else if (line[0] === '=') by = line.slice(1);
    else if (line[0] === '+') of = line.slice(1);
    else if (line) {
      const [zh, en] = line.split('|'), quote = { zh: whole(zh), en, from: sourceOf(piece, by) };
      if (QUOTES[kind]) QUOTES[kind][of] = quote;
      else (QUOTES.talk[kind] ??= []).push(quote);
    }
  }
}
// Whole books that can be read, by the translator's book: each a list of tales,
// and of each its title, where it is from, and the Chinese|the English step by
// step (null where the translator passes something over). One comes when it is
// first opened, for they are long. `tools/books.py` compares them with the books.
const SHELF = {};
// What they are called; those that are to be dipped into, and not begun at the beginning;
// and who has which about him. (A book or a bookcase may be any of them.)
const SHELVED = {
  analects: '论语', mencius: '孟子', learning: '大学', mean: '中庸', filial: '孝经', trimetric: '三字经', laozi: '老子', zhuangzi: '庄子', liezi: '列子',
  sunzi: '孙子兵法', gateless: '无门关', diamond: '金刚经', jade: '唐诗三百首', strange: '聊斋志异', sankuo: '三国演义',
};
const DIPPED = new Set(['jade', 'gateless', 'strange']);
const CARRIED = Object.fromEntries([
  ['说', 'strange sankuo'], ['scholar 僮 史', 'analects mencius learning mean filial jade'], ['daoist hermit 仙', 'laozi zhuangzi liezi'], ['monk nun 禅 弥', 'gateless diamond'],
  ['soldier general master swordsman 拳 尉 帅', 'sunzi sankuo'], ['child', 'trimetric'], ['book 写本 书柜', Object.keys(SHELVED).join(' ')],
].flatMap(([who, books]) => who.split(' ').map(one => [one, books.split(' ')])));
function book(by, text) {
  const tales = SHELF[by] = [];
  for (const line of text.split('\n')) {
    if (line[0] === '@') tales.push({ zh: line.split('/').at(-1).replace(/^全文$/, SHELVED[by]), from: sourceOf(line.slice(1), by), steps: [] });
    else if (line[0] === '=') tales.at(-1).en = line.slice(1);
    else if (line) tales.at(-1).steps.push(line === '~' ? null : line.split('|'));
  }
}
// It as a line of the log; `who` is the one that says it.
function recite({ zh, en, from }, who) {
  return {
    kind: who ? 'speech' : 'quote',
    zh: [...(who ? [[who.zh, who.tone, who], ['：', 'plain']] : []), [zh, 'quote']],
    from,
    en: [...(who ? [[`${who.en}: `, who.tone]] : []), [en, 'quote']],
  };
}
// Whose sayings each of those are.
const SPEAKERS = {
  trade: ['merchant', '贩', '贾', '掌', '牙', '账', '媒'], learned: ['scholar', '僮', '史'], old: ['elder', '耆', 'nurse', '寡', '孀', '瞎', '聋'], holy: ['monk', 'nun', '香', '弥', '禅', '俗'], way: ['daoist', 'hermit', '巫', '卜', '仙', '疯'],
  farm: ['farmer', '佣', 'shepherd', '淘', '工', '木', '瓦', '裁', 'smith', 'potter', 'miner', 'dyer'], arms: ['master', 'disciple', 'soldier', 'general', 'swordsman', '拳', '镖', '卫', '哨', '卒', '尉', '帅', '弓', '骑', 'hunter'], court: ['minister', 'king', '官', '吏', '捕', '尹', '使', '卿', '侯', '帝', 'queen', '储', '宦', '爵', '驸'], cure: ['healer', '采', '养'], tale: ['说', '耍', '侏', 'beggar', '车', '挑', '轿', '更', 'prisoner'],
  food: ['cook', 'brewer', '屠'], young: ['child', '娃', '妞', '弟', '妹', '孙', '侄', '甥', '孤', '厮', '婴'], home: ['woman', '母', '父', '妻', '夫', '娘', '郎', '妾', '嫂', '媳', '婿', '叔', '婶', '姑', '舅', '姐', '兄', '孕', 'weaver', '浣', '婢', '仆', '奴', '姬', '妃', '嫔'], road: ['旅', '客', 'courier', 'boatman', 'fisher', '钓', 'woodcutter', '胡', '纤', 'actor', '乐', '舞'],
};
const KIND_OF_SPEAKER = Object.fromEntries(Object.entries(SPEAKERS).flatMap(([kind, all]) => all.map(who => [who, kind])));
// All that one may say, in order: those of his kind, from somewhere among them
// and from book to book, and then the folk's likewise.
function sayings(who, seed = 0) {
  // (A stride that shares no factor with how many there are comes to each once.)
  const shared = (a, b) => b ? shared(b, a % b) : a;
  const from = all => {
    let stride = Math.max(Math.round(all.length * 0.382), 1);
    while (shared(stride, all.length) > 1) stride++;
    return all.map((_, i) => all[(seed + i * stride) % all.length]);
  };
  return [...from(QUOTES.talk[KIND_OF_SPEAKER[who]] ?? []), ...from(QUOTES.talk.folk)];
}
// What is said of a place: of its plan, or of all of its kind.
const saidOf = site => QUOTES.places[site?.plan] ?? QUOTES.places[site?.kind];
