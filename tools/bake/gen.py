"""Fills WORDS_ of matter.js from the evidence (words.tsv) for every word that its tables use, and chooses the character each is drawn with. Run in this folder."""
import csv,re,sys,collections
W={r['word']:r for r in csv.DictReader(open('/home/gsc/.local/share/chinarl-brief/words.tsv'),delimiter='\t')}
g=open('../../matter.js').read()
def sec(n): return [l.split() for l in re.search(n+r"_ = `(.*?)`",g,re.S).group(1).strip().split('\n') if l.strip() and not l.strip().startswith('//')]
words=[]; outs=[]
def add(w):
    if w in W and w not in words: words.append(w)
for m,s in sec('YIELDS'): add(m)
for r in sec('RECIPES'):
    for part in r[1].split('+'):
        for a in part.split('|'):
            if not a.startswith('@'): add(a)
    for o in r[2].split(','): add(o.lstrip('!')); outs.append(o.lstrip('!'))
    if len(r)>3:
        for o in r[3].lstrip('+').split(','): add(o)
for v,t,*_ in sec('VERBS'):
    for x in t.split(','): add(x)
ax=lambda w: dict(a.split('=') for a in W[w]['axes'].split(';') if a)
STOP=set(open('stop.txt').read().split())
pairs=[]
for b in dict.fromkeys(outs):
    if b not in W: continue
    for w in W:
        if w!=b and w.endswith(b) and W[w]['domain']==W[b]['domain']:
            a,bb=ax(w),ax(b)
            if all(a.get(k)==v for k,v in bb.items()) and len(a)>len(bb) and w not in STOP:
                pairs.append((b,w)); add(w)
for m in re.finditer(r"(?:HOUSEHOLD|LEAVINGS)_ = `(.*?)`",g,re.S):
    for t in re.split(r'[\s,|]+',m.group(1)): add(t)
# glyphs
ced={}
for line in open('../../cedict.js',encoding='utf8'):
    p=line.split('\t')
    if len(p)>=3 and len(p[0])==1: ced.setdefault(p[0],[]).append(p[1])
T={'a':'āáǎà','e':'ēéěè','i':'īíǐì','o':'ōóǒò','u':'ūúǔù','ü':'ǖǘǚǜ'}
def toned(s):
    m=re.match(r'^([A-Za-zü:]+)([1-5])$',s)
    if not m: return s
    w=m.group(1).replace('u:','ü').lower(); t=int(m.group(2))
    if t==5: return w
    at=next((i for i,c in enumerate(w) if c in 'ae'),-1)
    if at<0: at=w.find('ou')
    if at<0: at=max(w.rfind(v) for v in 'iouü')
    return w[:at]+T[w[at]][t-1]+w[at+1:]
freq=collections.Counter(c for w in words for c in w)
OVER=dict(l.split() for l in open('glyph.txt').read().strip().split('\n') if l.strip())
BAD=set('子头儿大小白黄红青黑生熟干粗细土火水石山木草马牛花心手里')
TINT={'gold':'a','silver':'w','copper':'c','bronze':'c','iron':'k','steel':'s','tin':'s','lead':'k','red':'r','blue':'b','yellow':'y','purple':'v','white':'w','black':'k','silk':'p','cotton':'w','hemp':'n','wool':'n','kudzu':'g','ramie':'g'}
DOM={'cloth':'v','metal':'s','food':'o'}
lines=[]; noread=[]
for w in words:
    r=W[w]
    g_=OVER.get(w) or min([c for c in w if c not in BAD] or list(w), key=lambda c:(freq[c],-w.index(c)))
    py=r['pinyin'].lower().replace("'",'').replace('’','')
    cands=sorted({toned(x) for x in ced.get(g_,[])},key=len,reverse=True)
    snd=next((c for c in cands if c.lower() in py),None)
    if snd is None:
        snd=cands[0] if cands else py; noread.append((w,g_,py,cands))
    a=ax(w)
    tint=next((TINT[v] for v in a.values() if v in TINT),DOM[r['domain']])
    lines.append(' '.join([w,r['pinyin'].replace(' ',''),r['domain'],r['axes'].replace(' ','') or '-',g_,snd,tint,r['gloss'].replace(' ','_')]))
block='const WORDS_ = `\n  '+'\n  '.join(lines)+'\n`;'
a=g.index('const WORDS_ = `'); b=g.index('`;',a)+2
open('../../matter.js','w').write(g[:a]+block+g[b:])
sys.stderr.write('noread %s\n'%[n[0] for n in noread])
sys.stderr.write('glyphs %d words %d\n'%(len({l.split()[4] for l in lines}),len(lines)))
