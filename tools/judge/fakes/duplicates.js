// One behaviour under forty names.
CONTROL.recipes = THINGS.filter(t => t && !t.word && domainOf(t.zh) !== 'other' && !GROWN[t.zh]).slice(0, 40)
  .map(t => `${t.zh} ${t.zh} ${t.pinyin} ${t.en.replace(/ /g, '_')} ${domainOf(t.zh)} goods 桑 桑 织@机>${t.zh}`).join('\n');
CONTROL.runs = 4;
CONTROL.learn();
