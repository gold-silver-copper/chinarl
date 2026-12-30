# Requests

`request.json` is what the workflow `Judge a build` scores. To score with drinks, copy `drinks.json` over it, set `ref` and `seeds`, commit, and push that commit alone to a branch `judge-request/...` of its own that starts from `bakeoff-judge`. Every branch needs a commit of its own: two branches pushed at the same new commit start nothing.

- `domains`: a set, or a list of sets. Each set has its own report of the same worlds in `out/<set>/build` and `out/<set>/main`, such as `cloth+metal+food+drinks`. The world is timed once.
- `extra`, `main`: files of `../fakes/` to load after the build's scripts, and after main's.
- `drinks.js` files the drinks of main and the control under drinks. An entrant files its own and does not load it.
- `words-drinks.tsv`: `tools/evidence/words.tsv` of `bakeoff-evidence-v2`, and after it the 64 words of drinks. No row is changed and no word is in both. Use it for every set, also without drinks: a word that no source has puts a build out whatever its domain.

To see what drinks did to the older domains, score the ref from before drinks with the same file and seeds, and compare `cloth+metal+food`. Reports of `bakeoff-judge-v1` do not compare: wine was food there.

## What is a drink

The judge `bakeoff-judge-v1-drinks` differs from `bakeoff-judge-v1` in `scope.tsv` alone. The line decides only what counts as left out when a build files it elsewhere.

- 酒 醪 醴 酎 茗 were food, and are drinks.
- 茶 is in, bush and leaf: main draws both with it, and nothing but drink is made of it. So food has wheat, and cloth has hemp.
- 杯 盏 盅 瓯 壶 are cups and pots to drink or pour from.
- 坛 埕 are in, since main calls both a wine jar. 坛 is also what marks a brewery, so this is the least sure.
- 尊 罍 觚 斝 卣 盉 are in: main or the words of drinks call them vessels for wine. 觥 is in by the dictionary, a horn for wine; main says only ewer.
- 曲 stays food: the evidence says so, and it also makes sauce. 酪 stays food for the same reason; 酪浆 is a drink by its own word.
- 瓮 缸 碗 勺 甑 stay out: the evidence has them as food, and they hold anything. 瓶 is out, a vase on main; 瓿 a jar for anything; 匏 葫 are gourds that grow; 蜜 is food; 井 is water, but no vessel.
- 爵 is a person on main, and no thing.
