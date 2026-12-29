// The whole of CC-CEDICT, for any word that is pointed at. cedict.js holds it
// as one text and calls `dictionaryCame` with it: a line for each reading of a
// word, `word TAB pinyin TAB meanings`, in simplified characters.

const TONES = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' };

// lao3 as lǎo: the mark goes on a or e, on the o of ou, else the last vowel.
function toned(syllable) {
  const [, letters, tone] = /^([A-Za-zü:]+)([1-5])$/.exec(syllable) ?? [];
  if (!letters) return syllable;
  const word = letters.replace(/u:/g, 'ü').replace(/U:/g, 'Ü');
  if (tone === '5') return word;
  const low = word.toLowerCase();
  let at = low.search(/[ae]/);
  if (at < 0) at = low.indexOf('ou');
  if (at < 0) at = Math.max(...[...'iouü'].map(v => low.lastIndexOf(v)));
  if (at < 0) return word;
  const mark = TONES[low[at]][tone - 1];
  return word.slice(0, at) + (word[at] === low[at] ? mark : mark.toUpperCase()) + word.slice(at + 1);
}
const reading = pinyin => pinyin.split(' ').map(toned).join(' ').replace(/ ([,·])/g, '$1');

// Meanings that say only where else to look, or that it is a name.
const POOR = /^(old |unofficial |archaic |erhua |Japanese |used in )*(variant|surname|see |abbr\. for|euphemistic variant|used in)/;

// The usual readings of the small words, which are in few longer ones.
const USUAL = { 了: 'le5', 的: 'de5', 着: 'zhe5', 得: 'de5', 地: 'di4', 都: 'dou1', 还: 'hai2', 和: 'he2', 只: 'zhi3', 为: 'wei4', 个: 'ge4', 不: 'bu4', 那: 'na4', 吗: 'ma5', 呢: 'ne5', 吧: 'ba5', 啊: 'a5', 么: 'me5', 过: 'guo4', 与: 'yu3', 没: 'mei2', 兮: 'xi1' };

const Dictionary = {
  words: new Map(),  // each word's lines
  longest: 1,
  heard: new Map(),  // how many longer words each character has each reading in

  read(text) {
    for (const line of text.split('\n')) {
      const word = line.slice(0, line.indexOf('\t'));
      const had = this.words.get(word);
      if (had) had.push(line);
      else this.words.set(word, [line]);
      if (word.length > this.longest) this.longest = word.length;
      if (word.length < 2 || word.length > 4) continue;
      const sounds = line.slice(word.length + 1, line.indexOf('\t', word.length + 1)).split(' ');
      if (sounds.length === word.length) for (let i = 0; i < word.length; i++) { const k = word[i] + sounds[i].toLowerCase(); this.heard.set(k, (this.heard.get(k) ?? 0) + 1); }
    }
  },

  // A word's readings, the likeliest first: { zh, pinyin, meanings }.
  find(zh) {
    return (this.words.get(zh) ?? []).map(line => {
      const [, pinyin, meanings] = line.split('\t');
      // (得[de2] in a meaning is 得 dé.)
      const all = meanings.replace(/\[([\w: ,·]+)\]/g, (_, p) => ` ${reading(p)}`).split('/');
      const good = all.filter(m => !POOR.test(m));
      const often = USUAL[zh] === pinyin ? Infinity : this.heard.get(zh + pinyin) ?? 0;
      return { zh, pinyin: reading(pinyin), meanings: good.length ? good : all, rest: good.length ? all.filter(m => POOR.test(m)) : [], poor: !good.length || /^[A-Z]/.test(pinyin), often };
    }).sort((a, b) => a.poor - b.poor || (b.often > a.often) - (b.often < a.often));
  },

  // Every word of a text that has its character at `at` in it, the longest
  // first, down to the character alone.
  around(text, at) {
    const chars = [...text], found = [];
    for (let n = Math.min(this.longest, chars.length, 12); n; n--) for (let i = Math.max(at - n + 1, 0); i <= at && i + n <= chars.length; i++) {
      const zh = chars.slice(i, i + n).join('');
      if (n === 1 || this.words.has(zh)) found.push({ zh, from: i });
    }
    return found;
  },

  // A text cut into words, the longest there is at each place.
  cut(text) {
    const chars = [...text], words = [];
    for (let i = 0; i < chars.length;) {
      let n = Math.min(this.longest, chars.length - i, 12);
      while (n > 1 && !this.words.has(chars.slice(i, i + n).join(''))) n--;
      words.push(chars.slice(i, i + n).join(''));
      i += n;
    }
    return words;
  },
};

const chinese = text => /\p{Script=Han}/u.test(text);

// The plainest of a character's meanings: short, and a thing rather than a
// remark on grammar.
function gist(meanings) {
  const bare = meanings.map(m => m.replace(/^(\([^)]*\) )+/, ''));
  return bare.find(m => m.length < 26 && !/^(prefix|suffix|used |classifier|particle|\(|see )/.test(m)) ?? bare[0];
}

// What a card says of a word: the game's own meaning of it, when it has one,
// and then the dictionary's; and of a longer word each of its characters.
function entry(zh, noun = SMALL[zh]) {
  const found = Dictionary.find(zh);
  const letters = s => s.toLowerCase().replace(/\s/g, '');
  const more = found.flatMap(f => f.meanings.filter(m => m !== noun?.en).map(m => [f.pinyin, m]));
  const pinyin = noun?.pinyin ?? found[0]?.pinyin ?? '';
  const own = more.filter(([p]) => letters(p) === letters(pinyin)).map(([, m]) => m);
  return {
    zh,
    pinyin,
    en: noun?.en ?? own.shift() ?? '',
    more: own,
    // Its other readings: 行 háng and xíng.
    others: found.filter(f => letters(f.pinyin) !== letters(pinyin) && !f.poor).map(f => [f.pinyin, f.meanings[0]]),
    parts: [...zh].length > 1 ? [...zh].filter(chinese).map(c => {
      const [first] = Dictionary.find(c);
      return { zh: c, pinyin: first?.pinyin ?? '', en: first ? gist(first.meanings) : '' };
    }) : [],
  };
}

let dictionaryCame = text => Dictionary.read(text);
