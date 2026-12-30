// The grammar of things (its rules and words are matter.js). A type of thing
// is a form and what is true of it: `cloth.hemp.tabby`. Work rewrites one type
// as another, and what is not rewritten is handed down, so that a coat knows
// what plant it was. All that can be made is worked out once, by letting every
// rule loose on whatever it fits until nothing new comes; a type that no
// attested word is true of is never made.

// The groups that a thing is of follow from what it is (KINDS_): from its form, or
// from a quality of it if its form is one of those that the quality counts on.
const GROUPS = Object.fromEntries(rows(KINDS_).map(([name, ...all]) => {
  const at = all.indexOf('on'), of = at < 0 ? all : all.slice(0, at);
  return [name, { forms: of.filter(t => t[0] !== '.'), qualities: new Set(of.filter(t => t[0] === '.').map(t => t.slice(1))), on: at < 0 ? null : all.slice(at + 1) }];
}));
function groupsOf(form, qualities) {
  const out = new Set(), among = names => names.some(n => n === form || out.has(n));
  // (A group may be of other groups, so until there are no more.)
  for (let many = -1; many < out.size;) {
    many = out.size;
    for (const name in GROUPS) {
      const { forms, qualities: some, on } = GROUPS[name];
      if (!out.has(name) && (among(forms) || (qualities.some(q => some.has(q)) && (!on || among(on))))) out.add(name);
    }
  }
  return out;
}
// Whether a thing is what a word says: a form or a group by its name, a quality
// with a dot before it.
const is = ({ form, base, groups }, what) => what[0] === '.' ? base.indexOf(what.slice(1)) > 0 : form === what || groups.has(what);

// What is asked of a thing: `cloth.silk.!dyed`. `^` before it says that what it
// is made of is handed down as well (a dye gives its colour, meat its name).
// What comes first is a form or a group: bamboo is not bamboo shoots.
function pattern(text) {
  const tags = text.replace('^', '').split('.'), not = tags.filter(t => t[0] === '!').map(t => t.slice(1)), all = tags.filter(t => t[0] !== '!');
  return { lends: text[0] === '^', types: [], fits: type => (type.form === all[0] || type.groups.has(all[0]) || all[0][0] === '~') && all.every(t => type.tags.has(t)) && !not.some(t => type.tags.has(t)) };
}

const RULES = rows(WORKS_).flatMap(([verb, done, at, needs, makes, art]) => (needs.includes('+') ? [needs] : needs.split('/')).map(need => ({
  do: verb, done: spaced(done), art: parseInt(art), homed: art.endsWith('*'),  // (at home in one country)
  at: at === '=' ? null : at.split(','),  // (null: it is made where it stands)
  needs: need.split('+').map(pattern),
  makes: makes.split('/').map(out => {
    const [form, ...tags] = out.split('.');
    return { form, add: tags.filter(t => t[0] !== '-'), drop: tags.filter(t => t[0] === '-').map(t => t.slice(1)) };
  }),
})));
RULES.forEach((rule, n) => rule.n = n);

// The most telling word that is true of a type. A word for its form says less
// than one for its stuff as well, and that less than one for what was done to it:
// what is salted is 咸肉 before it is 猪肉.
const SAID = new Map(), KEY_OF = new Map();
const telling = tag => GROUPS.done.qualities.has(tag) || GROUPS.patterned.qualities.has(tag) ? 1.2 : GROUPS[tag] ? 0.9 : 1;
Object.entries(LEXICON).forEach(([key, of]) => {
  const { tags } = of;
  // (A number of its own, whatever it is called: what a country likes hangs on it.)
  of.id = [...tags.join('.')].reduce((n, c) => Math.imul(n, 31) + c.charCodeAt(0) | 0, 7);
  if (!SAID.has(tags[0])) SAID.set(tags[0], []);
  SAID.get(tags[0]).push({ key, tags, says: tags.reduce((n, t) => n + telling(t), 0) });
  KEY_OF.set(THING[key].zh, key);
});
function wordFor(form, tags) {
  let best = null;
  for (const word of SAID.get(form) ?? []) if (word.says > (best?.says ?? 0) && word.tags.every(t => tags.has(t))) best = word;
  return best?.key ?? null;
}

const TYPES = [], TYPE_OF = new Map(), sum = (list, of) => list.reduce((n, e) => n + of(e), 0);
function type_(form, tags) {
  const base = [form, ...[...new Set(tags)].filter(t => t !== form).sort()], id = base.join('.');
  if (!TYPE_OF.has(id)) {
    const groups = groupsOf(form, base.slice(1)), all = new Set([...base, ...groups]);
    TYPE_OF.set(id, { form, base, groups, tags: all, key: wordFor(form, all), ways: [], raw: [], dear: 0 });
  }
  return TYPE_OF.get(id);
}
function learn(type) { if (type.n === undefined) type.n = TYPES.push(type) - 1; }

for (const [word, en, tags, from] of rows(SOURCES_)) {
  const [form, ...rest] = tags.split('.'), type = type_(form, rest);
  type.raw.push({ word, en: spaced(en), from: from.split(',') });
  learn(type);
}
function compose(rule, parts) {
  const handed = parts.flatMap((part, i) => i && !rule.needs[i].lends ? [] : part.base.slice(1));
  for (const { form, add, drop } of rule.makes) {
    const type = type_(form, [...handed.filter(t => !drop.includes(t)), ...add]);
    if (!type.key) continue;
    type.ways.push({ rule, parts });
    learn(type);
  }
}
for (const type of TYPES) for (const rule of RULES) {
  const fits = rule.needs.map(need => need.fits(type));
  fits.forEach((fit, p) => {
    if (!fit) return;
    const fill = parts => {
      const q = parts.length;
      if (q === fits.length) return compose(rule, parts);
      for (const part of q === p ? [type] : q > p && fits[q] ? [...rule.needs[q].types, type] : rule.needs[q].types) fill([...parts, part]);
    };
    fill([]);
  });
  fits.forEach((fit, p) => fit && rule.needs[p].types.push(type));
}

// What follows from what a thing is: how dear it is, its colour, and what
// else can be said of it. `share` makes a word as likely as any other,
// however many types it is said of.
const BY_KEY = new Map();
for (const type of TYPES) {
  const { tags, ways, key } = type;
  if (key) BY_KEY.set(key, [...(BY_KEY.get(key) ?? []), type]);
  const art = ways.length ? Math.min(...ways.map(w => w.rule.art)) : 0;
  type.dear = clamp(sum(Object.keys(VALUE), t => is(type, t) ? VALUE[t] : 0) + Math.max(0, art - 1), 0, 5);
  type.color = tint(type.base);
  type.tells = { dear: type.dear };
  const warm = Math.max(0, ...Object.keys(WARM).map(t => is(type, t) ? WARM[t] : 0));
  if (warm && ['wear', 'bedding', 'cloth', 'felt'].some(t => is(type, t))) type.tells.warm = warm;
  if (is(type, 'fresh')) type.tells.keeps = 'a day';
  else if (['.dried', '.salted', 'pickle', '.smoked', '.honeyed'].some(t => is(type, t))) type.tells.keeps = 'months';
  if (is(type, '.steel')) type.tells.edge = is(type, '.hundred') ? 3 : 2;
}
for (const all of BY_KEY.values()) for (const type of all) type.share = all.length ** -0.8 * Object.keys(OFTEN).reduce((n, t) => is(type, t) ? n * OFTEN[t] : n, 1);

// The domain of a thing on the map: that of its word, or of what grows.
const WILDS = new Map(rows(WILD_).flatMap(([domain, ...keys]) => keys.map(k => [k, domain])));
const domainOf = key => LEXICON[key]?.domain ?? WILDS.get(key) ?? 'other';
// The characters that a thing or a ground is seen as.
const facesOf = key => THING[key] ? [THING[key].glyph] : [...new Set(GROUND[key].drawn)];
