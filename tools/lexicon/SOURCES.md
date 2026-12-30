# Ministry of Education dictionaries

Keep these inputs and lookup results local, out of game assets and published
artifacts. Retain both complete notices below even for local use. The
[Ministry's public licensing page](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/index.html)
and [CC BY-ND 3.0 TW](https://creativecommons.org/licenses/by-nd/3.0/tw/)
apply to the text, not the game's code licenses. Do not simplify, edit,
translate or normalize entries. Use a separate search key if needed.

* 中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》（版本編號：2015_20260625）網址：<http://dict.revised.moe.edu.tw/>
* 中華民國教育部（Ministry of Education, R.O.C.）。《成語典》（版本編號：2020_20250626）網址：<http://dict.idioms.moe.edu.tw/>

`classical.py` pins the files and hashes. References are zero-based JSON
Pointers into the decompressed sources. Both headword columns reproduce the
same source form. The gloss is the entire `def`, including embedded citations
and line breaks. Follow the pointer for separate quotes, examples or links.

* `moe`: [g0v's JSON](https://github.com/g0v/moedict-data/tree/a6dc997417507eb510fc29822bc514de2c92728c)
  has 161,194 records and 212,438 nonempty definitions. The index omits 103
  empty definitions rather than treating examples or links as meanings.
  Some readings and POS labels are absent. Four titles contain unresolved
  glyph codes and 110 contain private-use characters. The
  [spreadsheet import](https://github.com/g0v/moedict-data/commit/2c6ffd030ad257b4923d3221b28d9d9409813c00)
  identifies the version, unlike the stale mirror README. The
  [regeneration](https://github.com/g0v/moedict-data/commit/925fa834d228d7e781d1bf9b6d0a7fe718cea308)
  distinguishes this file from the translated one enriched with other
  dictionaries including CEDICT. The converter's CC0 does not cover the text.
* `moe-idioms`: [Idioine's extract](https://github.com/rschiang/idioine/tree/9fac40f48f47ef13be9c033ef4f307b949236528/data)
  contains 5,490 records, including cross-references. It supplies definitions,
  not the full historical apparatus. Upstream reports Unicode/IDS glyph
  substitutions and only the changed-tone Zhuyin reading. The Pinyin field
  is empty; follow the pointer to `ruby` for Zhuyin. The data notice and license agree with the Ministry's
  BY-ND terms despite the app README's BY-NC label. Treat both dictionaries
  as one publisher, not independent votes for a historical interpretation.

The g0v concise audio index is not a dictionary of senses. The
[Cross-Strait dictionary](https://github.com/g0v/moedict-data-csld/tree/a1e91196f84cd2f3456570906191615f477278c8)
is not included: its notice describes BY-NC-ND 4.0 permission to the Moedict
project, not an unrestricted grant to this project.

[Revised dictionary notice](https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/reviseddict_10312.pdf):

```text
《重編國語辭典修訂本》公眾授權使用說明
一、授權方式及範圍
(一) 教育部《重編國語辭典修訂本》係受國際著作權公約與中華民國著作權法保護
之著作。
(二) 教育部《重編國語辭典修訂本》採用「創用 CC－姓名標示－禁止改作 臺灣
3.0 版授權條款」釋出。此授權條款的內容詳見網址：
http://creativecommons.org/licenses/by-nd/3.0/tw/legalcode
(三) 「姓名標示」部分請標示如下：
中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》（版
本編號：
）網址：http://dict.revised.moe.edu.tw/
(四) 額外授權聲明：
依本著作權利人中華民國教育部（Ministry of Education, R.O.C.）之聲明，任何
使用者皆得依照「創用 CC－姓名標示－禁止改作 臺灣 3.0 版授權條款」的規
定，使用《重編國語辭典修訂本》之資料與素材。使用者對於《重編國語辭典
修訂本》個別條目的詞目、部首、筆畫、字形、音讀及釋義等內容不得為任何
修改，或轉為簡化字。惟依教育部所提供對照表內容作字碼改換，或不涉及更
改《重編國語辭典修訂本》個別條目所有內容之調整行為，可不被認定構成上
述禁止修改條款之拘束範圍。
二、使用者承諾事項
使用者利用教育部公眾授權之《重編國語辭典修訂本》資料與素材，無論再
散布與否，都必須完整保留本使用說明，並確認資料版本訊息；如發現原始內容
錯誤或遺漏，應同意無償提供完整資訊予教育部於研究及修訂之參考。
三、停止提供
其有下列情形之一者，教育部得隨時停止提供《重編國語辭典修訂本》資料
與素材，民眾不得向教育部請求任何賠償或補償，教育部亦不負任何賠償或補償
之責任：
(一) 因政策變更或其他正當事由，致教育部認為繼續提供資料供民眾使用，已不符
合公共利益之要求。
(二) 教育部公開之資料與素材有侵害第三人智慧財產權、隱私權或其他權利之疑
慮。


```

# 《成語典》公眾授權使用說明

## 一、授權方式及範圍

(一) 教育部《成語典》係受國際著作權公約與中華民國著作權法保護之著作。

(二) 教育部《成語典》採用「創用CC－姓名標示－禁止改作 臺灣3.0版授權條款」釋出。此授權條款的內容詳見網址：<https://creativecommons.org/licenses/by-nd/3.0/tw/legalcode>

(三) 「姓名標示」部分請標示如下：

> 中華民國教育部（Ministry of Education, R.O.C.）。《成語典》（版本編號：2020_20250626）網址：<http://dict.idioms.moe.edu.tw/>

(四) 額外授權聲明：

> 依本著作權利人中華民國教育部（Ministry of Education, R.O.C.）之聲明，任何使用者皆得依照「創用CC－姓名標示－禁止改作 臺灣3.0版授權條款」的規定，使用《成語典》之資料與素材。使用者對於《成語典》個別條目的詞目、音讀、釋義、典源、書證及用法說明等內容不得為任何修改，或轉為簡化字。惟依教育部所提供對照表內容作字碼改換，或不涉及更改《成語典》個別條目所有內容之調整行為，可不被認定構成上述禁止修改條款之拘束範圍。

## 二、使用者承諾事項

使用者利用教育部公眾授權之《成語典》資料與素材，無論再散布與否，都必須完整保留本使用說明，並確認資料版本訊息；如發現原始內容錯誤或遺漏，應同意無償提供完整資訊予教育部於研究及修訂之參考。

## 三、停止提供

其有下列情形之一者，教育部得隨時停止提供《成語典》資料與素材，民眾不得向教育部請求任何賠償或補償，教育部亦不負任何賠償或補償之責任：

(一) 因政策變更或其他正當事由，致教育部認為繼續提供資料供民眾使用，已不符合公共利益之要求。

(二) 教育部公開之資料與素材有侵害第三人智慧財產權、隱私權或其他權利之疑慮。

## Chinese Open WordNet and Princeton WordNet 3.0

Chinese Open WordNet is a synset alignment. The displayed definition is
Princeton's English gloss, not an independent native-language citation.
The original terms for both follow.

```
Copyright: 2013, 2014 Francis Bond, Shan Wang

Chinese Open WordNet

This software and database is being provided to you, the LICENSEE
under the following license.  By obtaining, using and/or copying this
software and database, you agree that you have read, understood, and
will comply with these terms and conditions:

  Permission to use, copy, modify and distribute this software and
  database and its documentation for any purpose and without fee or
  royalty is hereby granted, provided that you agree to comply with
  the following copyright notice and statements, including the
  disclaimer, and that the same appear on ALL copies of the software,
  database and documentation, including modifications that you make
  for internal use or for distribution.

Chinese Open Wordnet Copyright 2013,2014 by Francis Bond and Shan
Wang.  All rights reserved.

THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND WE MAKE NO
REPRESENTATIONS OR WARRANTIES, EXPRESS OR IMPLIED.  BY WAY OF EXAMPLE,
BUT NOT LIMITATION, WE MAKE NO REPRESENTATIONS OR WARRANTIES OF
MERCHANTABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE
OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT INFRINGE
ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR OTHER RIGHTS.

Title to copyright in this software, database and any associated
documentation shall at all times remain with the copyright holders and
LICENSEE agrees to preserve same.
This software and database is being provided to you, the LICENSEE, by
Princeton University under the following license.  By obtaining, using
and/or copying this software and database, you agree that you have
read, understood, and will comply with these terms and conditions.:

Permission to use, copy, modify and distribute this software and
database and its documentation for any purpose and without fee or
royalty is hereby granted, provided that you agree to comply with
the following copyright notice and statements, including the disclaimer,
and that the same appear on ALL copies of the software, database and
documentation, including modifications that you make for internal
use or for distribution.

WordNet 3.0 Copyright 2006 by Princeton University.  All rights reserved.

THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-
ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE
OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT
INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR
OTHER RIGHTS.

The name of Princeton University or Princeton may not be used in
advertising or publicity pertaining to distribution of the software
and/or database.  Title to copyright in this software, database and
any associated documentation shall at all times remain with
Princeton University and LICENSEE agrees to preserve same.

```

## Portable review evidence

`kaikki.tsv` and the Wiktionary-derived readings, headwords and definitions
in `findings.tsv`, `followup.tsv`, `batches.tsv` and `research.tsv` are selections from English Wiktionary
contributors via [Kaikki](https://kaikki.org/dictionary/Chinese/), under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Source:
English Wiktionary 2026-10-01, extracted 2026-10-30 (Wiktextract 19f9a30).
`modern.py` pins the upstream archive and extracts the fields. The TSV
retains entry-level readings and sense tags, joins gloss chains with colons,
and separates explicitly listed Simplified forms. Each row cites its source
sense ID, line and sense number. Find the page and contributor history via
`https://en.wiktionary.org/wiki/WORD?action=history` using the original
headword (the traditional column if present, otherwise word). These are not
independent of CC-CEDICT by assumption. A full private import compares the
entire selected slice against the pinned archive. Keep the original download.

The MOE references in the review are pointers only. The review notes
are editorial judgements, not copied definitions. No MOE definitions are
included with the code. Only a private full import resolves those pointers.

## Supplementary Chinese-language lookup

The full local import includes [Chinese Wiktionary contributors via Kaikki](https://kaikki.org/zhwiktionary/%E6%BC%A2%E8%AA%9E/),
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), dated
2026-12-01, extracted 2026-12-18 (Wiktextract 859b685). The original page
history is at `https://zh.wiktionary.org/wiki/WORD?action=history` using
the original headword. As for English Wiktionary, the index selects Mandarin
records, joins gloss chains and indexes explicitly listed Simplified forms.
`zhwiki.tsv` is a selection under the same CC BY-SA terms, with the same field transformations and exact source references as `kaikki.tsv`. Use these definitions for comparison, not as independent confirmations of
English Wiktionary. This supplement postdates the 42,091-spelling discovery
pool and does not count as evidence for item admission.

## Two unresolved fish names

These are checks of possible referents, not approvals or new actors.
The links below identify records rather than redistributing external data.

* **鱾鱼, jǐyú, rudderfish** (`catalogue.js`, reef). `cedict.js:121811`
  supports a bound genus name only. FishBase lists the romanization
  [Jĭ yú](https://www.fishbase.se/ComNames/CommonNameSummary.php?autoctr=169019)
  for *Girella punctata*, but that alone cannot establish the written form.
  If a specific reef species is intended, [斑鱾](https://www.fishbase.se/ComNames/CommonNameSummary.php?autoctr=271492)
  (bānjǐ, `cedict.js:51325`) and [largescale blackfish](https://www.fishbase.se/ComNames/CommonNameSummary.php?autoctr=367405)
  identify the same [reef-associated fish](https://www.fishbase.se/summary/Girella-punctata.html).
  This would be a deliberate species selection, not a synonym inference.
  [Rudderfish](https://www.fishbase.se/ComNames/CommonNameSearchList.php?CommonName=rudderfish)
  is shared across taxa. In particular, Kaikki’s 刺鲳 (Pacific rudderfish,
  *Psenopsis anomala*) is not the proposed *Girella* species.
* **鲋, fù, pond carp** (`catalogue.js`, lake). [MOE 鮒](https://dict.revised.moe.edu.tw/dictView.jsp?ID=1873)
  and [鮒魚](https://dict.revised.moe.edu.tw/dictView.jsp?ID=38922) relate
  this word to 鯽. Unihan U+9C8B and Kaikki 鮒 point to *Carassius auratus*.
  FishBase [鲫](https://www.fishbase.se/ComNames/CommonNameSummary.php?autoctr=350166)
  is [*C. auratus*](https://www.fishbase.se/summary/Carassius-auratus.html),
  distinct from [黑鲫](https://www.fishbase.se/ComNames/CommonNameSummary.php?autoctr=350167),
  [*C. carassius*](https://www.fishbase.se/summary/Carassius-carassius.html).
  The game's 鲫鱼 already bears the English name crucian carp. The competing
  silver carp gloss (`cedict.js:121883`) would instead overlap the existing
  鲢鱼 (`cedict.js:122045`). Do not infer an ornamental fish from the English
  name goldfish, assign another species or merge actors on these data alone.

## Other sources

- CC-CEDICT contributors, https://cc-cedict.org/, CC BY-SA 4.0
  (https://creativecommons.org/licenses/by-sa/4.0/). The shipped dictionary
  uses `tools/build.py` to remove classifier notes and collapse scripts.
  `approved.tsv`, `research.tsv`, `findings.tsv`, `batches.tsv` and `alternatives.tsv` use its sense texts under the same terms. The MDBG snapshot
  is another edition, not corroboration. Keep both originals and pins.
- English Wiktionary contributors via Kaikki.org, CC BY-SA 4.0. The index
  selects entries tagged with Mandarin and displays gloss chains joined by
  colons. See https://en.wiktionary.org/wiki/Wiktionary:Copyrights and
  https://kaikki.org/dictionary/Chinese/. The two community projects may
  reuse references. No independence is inferred from agreement.
- Unihan is a character index, not a lexicon of spoken words. See the
  Unicode terms below. No automatic script conversion is used for admission.
- Excluded: chinese-xinhua's repository licence does not by itself establish
  rights to all dictionary texts; corpora and museum catalogues are not
  independent lexical verification. WordNet, idioms and Unihan cannot
  independently establish a Mandarin item reading.

UNICODE LICENSE V3

COPYRIGHT AND PERMISSION NOTICE

Copyright © 1991-2026 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY
DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR
SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE
TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT
DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a
copy of data files and any associated documentation (the "Data Files") or
software and any associated documentation (the "Software") to deal in the
Data Files or Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, and/or sell
copies of the Data Files or Software, and to permit persons to whom the
Data Files or Software are furnished to do so, provided that either (a)
this copyright and permission notice appear with all copies of the Data
Files or Software, or (b) this copyright and permission notice appear in
associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF
THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE
BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES,
OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION,
ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA
FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall
not be used in advertising or otherwise to promote the sale, use or other
dealings in these Data Files or Software without prior written
authorization of the copyright holder.
