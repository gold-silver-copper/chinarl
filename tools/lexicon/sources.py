"""Pinned downloads for local dictionary research, never shipped with ChinaRL."""
import hashlib
import re
import shutil
import tarfile
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile

import classical
import evidence
import modern

COW = '406bf83b3c507a3d1f26e88252d5d66893fd36bf'
SOURCES = {
    'cedict': evidence.CEDICT,
    'mdbg': dict(title='CC-CEDICT contributors (MDBG raw)', file='cedict.zip', version='2026-12-29T05:38:59Z',
                 sha256='80baf12fa58a09e08fdabc57e60a6c1f933edee5d3529bec8f39140ae66ab28d',
                 url='https://www.mdbg.net/chinese/export/cedict/cedict_1_0_ts_utf-8_mdbg.zip',
                 license=evidence.CEDICT['license'], notes='Original spelling pairs and classifier annotations. Same dictionary as cedict, not another vote. Rolling URL.'),
    **classical.SOURCES, **modern.SOURCES,
    'cow': dict(title='Chinese Open WordNet · Bond & Wang', version=COW, file='cow.tab',
                sha256='379fd2e41d3e1395f9f27cf23a39c6181849ffb4020c14a07ed2a4d4dd651122',
                url=f'https://raw.githubusercontent.com/omwn/omw-data/{COW}/wns/cow/wn-data-cmn.tab',
                license='WordNet-style licence; see notices', notes='Chinese noun lemmas linked to English synsets. No pronunciation evidence.'),
    'pwn': dict(title='Princeton WordNet', version='3.0', file='WNdb-3.0.tar.gz',
                sha256='658b1ba191f5f98c2e9bae3e25c186013158f30ef779f191d2a44e5d25046dc8',
                url='https://wordnetcode.princeton.edu/3.0/WNdb-3.0.tar.gz', license='WordNet 3.0; see notices',
                notes='English glosses and noun ancestry for cow, not another Chinese dictionary.'),
}


def archives(folder: Path, fetch=False):
    folder.mkdir(parents=True, exist_ok=True)
    paths = {}
    for key, meta in SOURCES.items():
        if key == 'cedict':
            continue
        path = folder / meta['file']
        download = not path.exists() and fetch
        raw = path.with_suffix('.part') if download else path
        if download:
            with urlopen(meta['url'], timeout=120) as response, raw.open('wb') as out:
                shutil.copyfileobj(response, out)
        with raw.open('rb') as f:
            if hashlib.file_digest(f, 'sha256').hexdigest() != meta['sha256']:
                raise ValueError(f'{raw}: edition differs; restore the pinned archive or review a new pin')
        if download:
            raw.replace(path)
        paths[key] = path
    return paths


def mdbg(path):
    with ZipFile(path) as archive, archive.open(archive.namelist()[0]) as raw:
        for line, data in enumerate(raw, 1):
            text = data.decode().strip()
            if not text or text.startswith('#'):
                continue
            entry = re.fullmatch(r'(\S+) (\S+) \[+([^]]*)\]+ /(.*)/', text)
            if not entry:
                raise ValueError(f'Unknown CC-CEDICT format on line {line}')
            trad, word, pinyin, senses = entry.groups()
            for i, gloss in enumerate(senses.split('/'), 1):
                yield word, trad, pinyin, 'classifier' if gloss.startswith('CL:') else '', gloss, f'line {line} sense {i}'


# Princeton 3.0 noun offsets. Descendants inherit the closest selected family.
ROOTS = {'03051540': 'clothing', '03380867': 'footwear', '03381126': 'footwear',
         '03597469': 'jewellery', '04565375': 'weapons', '02739668': 'armour',
         '07555863': 'foods', '07809096': 'ingredients', '07881800': 'drinks',
         '03405725': 'furniture', '03094503': 'containers', '04451818': 'tools',
         '03294048': 'equipment', '03309808': 'materials', '03740161': 'medicine',
         '03800933': 'instruments', '04608567': 'scholarly'}


def wordnet(paths):
    senses = {}
    with tarfile.open(paths['pwn']) as archive:
        for line in archive.extractfile('dict/data.noun'):
            if line.startswith(b' '):
                continue
            head, gloss = line.decode().split('|', 1)
            parts = head.split()
            parents = re.findall(r' @i? (\d{8}) n ', head)
            senses[parts[0]] = (parents, gloss.strip())
    with paths['cow'].open(encoding='utf8') as f:
        for line in f:
            synset, tag, word = line.strip().split('\t', 2)
            if tag != 'cmn:lemma' or not synset.endswith('-n'):
                continue
            code = synset[:-2]
            seen = {code}
            family = ''
            todo = [code]
            for node in todo:
                if node in ROOTS:
                    family = ROOTS[node]
                    break
                for parent in senses[node][0]:
                    if parent not in seen:
                        seen.add(parent)
                        todo.append(parent)
            yield word, '', '', 'noun', senses[code][1], synset, family
