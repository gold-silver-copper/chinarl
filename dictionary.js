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

const Dictionary = {
  words: new Map(),  // each word's lines
  longest: 1,

  read(text) {
    for (const line of text.split('\n')) {
      const word = line.slice(0, line.indexOf('\t'));
      const had = this.words.get(word);
      if (had) had.push(line);
      else this.words.set(word, [line]);
      if (word.length > this.longest) this.longest = word.length;
    }
  },

  // A word's readings, the likeliest first: { zh, pinyin, meanings }.
  find(zh) {
    return (this.words.get(zh) ?? []).map(line => {
      const [, pinyin, meanings] = line.split('\t');
      // (得[de2] in a meaning is 得 dé.)
      const all = meanings.replace(/\[([\w: ,·]+)\]/g, (_, p) => ` ${reading(p)}`).split('/');
      const good = all.filter(m => !POOR.test(m));
      return { zh, pinyin: reading(pinyin), meanings: good.length ? good : all, poor: !good.length || /^[A-Z]/.test(pinyin) };
    }).sort((a, b) => a.poor - b.poor);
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
