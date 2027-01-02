---
title: "Y2K 有跨年期限，這次密碼遷移為什麼沒有午夜十二點？"
seo_title: "Y2K 與後量子密碼遷移：為什麼沒有午夜十二點？Crypto Agility、CBOM 與台灣金融業指引（2026）"
date: 2026-12-05
last_modified_at: 2027-01-02
published: true
categories: [technical]
tags: [Y2K, 後量子密碼學, Crypto Agility, CBOM, NIST, 密碼遷移]
layout: article
learn_kit: true
use_glightbox: true
cover_image: /assets/img/linkedin/y2k-crypto-agility.jpg
cover_alt: "夕陽天際線前的工作室裡，史旺姬一手在盤點冊上蓋章，另一手把演算卡片推進留有空槽的匣裡，身旁是沒有數字的時鐘、掛在同一個門閂上的兩把鎖和一把鑰匙。"
hero_image: true
cta_context: web3
related_posts:
  - bitcoin-quantum-signatures
  - rwa-infrastructure-hsm-pqc
  - vasp-act-trust-war
description: "從 1999 年的 Y2K 治理，看 2026 年 AI 密碼分析與後量子遷移：分清三層威脅，先做密碼資產清單與可替換的架構，不急著全面換演算法。"
keywords: Y2K,千禧蟲,後量子密碼學,PQC,Crypto Agility,密碼敏捷性,CBOM,Mosca,NIST IR 8547,金管會,史旺基
---

1999 年 12 月 31 日晚上，台北市中華電信數據大樓裡有一間不過年的辦公室。行政院把「Y2K通報應變中心」設在這裡，當時的行政院長蕭萬長坐鎮，核能電廠、基層金融等 32 項業別都接進了通報聯絡網。紐西蘭是全球最先跨年的國家，應變中心也盯著那邊傳回來的消息。[[1]](https://www.cna.com.tw/news/ahel/202312295006.aspx)

那一年，臺灣證券交易所印了一張海報，中間畫著一顆炸彈，炸彈上寫「公元2000年0時0分0秒正式引爆」。[[2]](https://collections.nmth.gov.tw/CollectionContent.aspx?RNO=2004.028.2621&a=132)

二十六年後，場景換成另一種倒數。2026 年 7 月 28 日，Anthropic 公布 AI 模型找到一個後量子簽章候選方案的數學弱點；隔天，那個方案的團隊就把它從美國的標準徵選裡撤了回來。[[3]](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)[[4]](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc) 同一年，台灣集保結算所的雙月刊談密碼遷移，小節標題直接寫「從千禧蟲（Y2K）到量子年（Y2Q）」。[[5]](https://www.tdcc.com.tw/portal/zh/publication/special/285)

兩個故事很像，都是整個世界賴以運作的底層假設要換掉。差別在那顆炸彈：1999 年的炸彈上印著時間，精確到秒；這一次的炸彈上沒有印。

這篇不是要宣布加密已經被破解。截至本文資料截點，完整的 AES 和已經部署的後量子標準都沒有被實際攻破。我想問的是：Y2K 常被講成「花大錢買平安，結果什麼都沒發生」，如果用同一把尺看這一波 AI 與量子帶來的密碼學風險，會不會看錯該做的工程？

先交代立場。我沒有 1999 年的值班故事可以講，下面的 Y2K 段落全部來自當年的官方報告、後來的報導與博物館典藏。文章後半會跟著一份**假設的合約**走一趟，那是我為了說明而編的例子，不是真實事件；談到該怎麼做的地方，是我讀完資料後的判斷，不是替哪一家公司做的稽核。**本文原始資料截點為 2026-12-05（Asia/Taipei）。**演算法停用時程與圖 10 已依 NIST 2026 年 12 月 30 日公告更新，文末另新增[2026-12-30 技術細節與完整部署補充](#nist-2026-12-30-update)（補充段查證截點為 2027-01-02）。[[25]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>Y2K 是技術債到期，不是病毒</strong>：兩位數年份加上系統互相依賴。後來看起來「沒事」，很大一部分是因為有人先盤點、修復、值班。</li>
    <li><strong>2026 年的威脅要分三層看</strong>：AI 找實作漏洞是現在的事；AI 參與找新的數學攻擊已有研究成果，截點時還沒有讓現行 NIST 標準失效；夠強的量子電腦對 RSA、ECC 的理論威脅很清楚，所需的機器還沒做出來。</li>
    <li><strong>這次沒有全世界共用的午夜十二點</strong>：資料要保密的年限，加上遷移要花的年限，一旦超過假設中的破解時間，就可能來不及。已經被攔截的密文，也不會因為你後來升級而變安全。</li>
    <li><strong>我不建議立刻全面改成最新的後量子演算法</strong>：我會先做密碼資產清單（CBOM）、可替換的架構（Crypto Agility）和遷移演練。NIST 已在 2026 年 12 月 30 日把 P-256、Ed25519 等小於 384 位元的橢圓曲線列為不建議使用，2027 年 12 月 31 日後不得再用它們產生新簽章或建立新金鑰。這些新日期和美國聯邦的 2030、2031、2035 年時程可以當規劃參考，不能直接當成台灣金融業或虛擬資產業者的法定期限。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">回頭看 1999 年</span><ol class="article-toc-items">
      <li><a href="#y2k-taiwan">1999 年跨年夜，那顆炸彈是怎麼裝上去的？</a></li>
      <li><a href="#overblown">後來沒事，代表當年是被誇大的危機嗎？</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">2026 年的密碼學風險長什麼樣</span><ol class="article-toc-items">
      <li><a href="#three-layers">六十個小時與隔天的撤回：AI 的威脅到了哪一層？</a></li>
      <li><a href="#harder">一份今天寄出的合約：這次比 Y2K 難在哪裡？</a></li>
      <li><a href="#mosca">為什麼不能等演算法被公開破解再開始？</a></li>
      <li><a href="#watchlist">哪些演算法該放進觀察名單？</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">現在該先做什麼</span><ol class="article-toc-items">
      <li><a href="#agility">該先建立的是替換能力，不是「換成某一套後量子演算法」</a></li>
      <li><a href="#four-things">如果是我，會先做的四件事</a></li>
      <li><a href="#taiwan">台灣已經在寫「怎麼遷」，但沒有美國那種截止日</a></li>
      <li><a href="#nist-2026-12-30-update">2026-12-30 補充：NIST 提前時程的技術細節與最新部署</a></li>
      <li><a href="#closing">不知道午夜何時到，就把換鎖練熟</a></li>
    </ol></li>
  </ol>
</nav>

## 1999 年跨年夜，那顆炸彈是怎麼裝上去的？ {#y2k-taiwan}

炸彈是工程師自己裝的，而且裝的時候是好意。早年的記憶體很貴，程式只用兩位數記年份，1993 年存成 `93`，2000 年存成 `00`。機器分不出 `00` 是 1900 還是 2000，凡是要拿年份相減或比大小的計算就會出錯。

1993 年 9 月 6 日，Peter de Jager 在《Computerworld》發表〈Doomsday 2000〉，舉了一個很好懂的例子：他 1955 年出生，1993 年電腦拿 93 減 55，算出他 38 歲；到了 2000 年，電腦會拿 00 減 55，算出他是負 55 歲。利息、年資、排程、排序，只要用到時間差，都會踩到同一個坑。

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/two-digit.svg' | relative_url }}"><img width="1200" height="495" src="{{ '/assets/img/technical/y2k-crypto-agility/two-digit.svg' | relative_url }}" alt="兩位數年份的減法：1993 年拿 93 減 55 得到 38 歲，2000 年拿 00 減 55 得到負 55 歲。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/two-digit-m.svg' | relative_url }}"><img width="400" height="582" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/two-digit-m.svg' | relative_url }}" alt="兩位數年份的減法：1993 年拿 93 減 55 得到 38 歲，2000 年拿 00 減 55 得到負 55 歲。"></a>
  <figcaption>圖 1：de Jager 1993 年文章裡的例子。同一行減法，換一個年份就算出負的年齡。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

我讀到的全文轉載註明已取得《Computerworld》同意，刊登日採轉載所記的 9 月 6 日。[[6]](https://groups.google.com/g/comp.infosystems.gis/c/CrVJnlyGILQ)

所以千禧蟲（Year 2000 Problem，簡稱 Y2K）不是哪個駭客寫出來的惡意程式。它是幾十年累積的技術債，在同一天到期。麻煩的地方在盤點：寫程式的人可能早就離職，公司自己也說不清楚哪些系統、哪些設備裡藏著兩位數年份。

回到開頭那張海報。它現在收在國立臺灣歷史博物館（登錄號 2004.028.2621）。依典藏說明，海報上方印著「做好準備措施 保障營運安全」，下方署名臺灣證券交易所，中間就是那顆炸彈。[[2]](https://collections.nmth.gov.tw/CollectionContent.aspx?RNO=2004.028.2621&a=132)

請記住炸彈上的那行時間。知道幾點爆，工程師就能倒著排進度：哪一年盤點完、哪一年改完、哪一季做跨公司測試、跨年夜誰值班。開頭那間辦公室，就是這張進度表的最後一格。

## 後來沒事，代表當年是被誇大的危機嗎？ {#overblown}

2000 年 1 月 1 日，世界沒有停電。於是有了一個流傳很久的說法：Y2K 是被顧問業和媒體吹大的。要檢查這個說法，得先看當年的帳和當年的事故紀錄。

**先看花了多少。** 美國參議院 Y2K 特別委員會在 2000 年 2 月 29 日交出最終報告《Y2K Aftermath – Crisis Averted》。摘要寫美國估計花了 1,000 億美元，其中聯邦政府 85 億。同一份報告的後文給了來源和較細的數字：1,000 億是商務部對美國政府與企業支出的估計，聯邦政府的部分，白宮管理及預算局（OMB）估的是 83.4 億。這些都是估計，而且只算美國。報告自己就寫，全球為 Y2K 準備的成本可能永遠沒有人知道，它引用的 5,000 億美元全球數字出自一位《Newsweek》記者的估算。[[7]](https://www.govinfo.gov/content/pkg/GOVPUB-Y1_3-PURL-LPS90964/pdf/GOVPUB-Y1_3-PURL-LPS90964.pdf)

**再看修了多少。** 常被引用的 21% 到 99.9% 有固定口徑：它是 OMB 對 24 個主要聯邦部門與機關的任務關鍵系統（mission-critical systems）算出的合規率，1997 年 5 月是 21%，1999 年 12 月是 99.9%。美國 GAO 在 2000 年 9 月 12 日的報告（GAO/AIMD-00-290）轉述了這組數字。這份報告的機構抬頭還是 General Accounting Office，現在的名稱 Government Accountability Office 是後來改的。兩點要留意：數字是 OMB 的，GAO 是轉述；涵蓋的是被列管的任務關鍵系統，不是全部聯邦系統。[[8]](https://www.govinfo.gov/content/pkg/GAOREPORTS-AIMD-00-290/html/GAOREPORTS-AIMD-00-290.htm)

**最後看有沒有出事。** 有，而且同一份 GAO 報告記得很具體：

- 美國國防部副部長說明，一套衛星情報系統在格林威治時間跨年後不久故障。問題出在地面處理站，衛星本身沒事。國防部改走備援程序，運作水準低於平時，但撐住了優先度最高的需求，1 月 3 日恢復全功能。
- 美國聯邦醫療保險（Medicare）退回了一批請款，因為醫療院所送來的請款單，日期寫成 1900 年或 2099 年。截至 2 月中旬，主管機關回報 45 家承包商收到至少 50,475 筆這樣的請款，來自 872 個送件者，多數追到還沒升級系統的院所。

這兩件事都是「有備援所以沒釀成大事」和「錯的資料被擋下來」，離「全國系統停擺」很遠。可是它們也證明，日期錯誤是真的會發生的。[[8]](https://www.govinfo.gov/content/pkg/GAOREPORTS-AIMD-00-290/html/GAOREPORTS-AIMD-00-290.htm)

參議院報告自己也沒有把話說滿。它承認嵌入式晶片的故障率遠低於原先的預測：依 1999 年最後一季的測試分析，推估值是 0.001%，而 1998 年底到 1999 年初的預估是 2% 到 3%。委員會的結論仍然是，這樣的投入有必要。[[7]](https://www.govinfo.gov/content/pkg/GOVPUB-Y1_3-PURL-LPS90964/pdf/GOVPUB-Y1_3-PURL-LPS90964.pdf)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/y2k-ledger.svg' | relative_url }}"><img width="1200" height="653" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/y2k-ledger.svg' | relative_url }}" alt="Y2K 的三本帳：美國估計花費 1,000 億美元；24 個主要聯邦部門任務關鍵系統的合規率從 21% 升到 99.9%；跨年後仍有衛星地面站故障與 50,475 筆錯誤日期請款。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/y2k-ledger-m.svg' | relative_url }}"><img width="400" height="923" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/y2k-ledger-m.svg' | relative_url }}" alt="Y2K 的三本帳：美國估計花費 1,000 億美元；24 個主要聯邦部門任務關鍵系統的合規率從 21% 升到 99.9%；跨年後仍有衛星地面站故障與 50,475 筆錯誤日期請款。"></a>
  <figcaption>圖 2：三組數字口徑不同，不能互相換算：花費是美國的估計，合規率只算列管的任務關鍵系統，事故只列了報告裡的兩件。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

我的判斷是：「後來沒事」至少有兩種解釋，一是本來就沒那麼危險，二是修好了。合規率從兩成拉到接近全數、跨年後仍有零星故障，這兩項證據比較支持第二種；晶片故障率遠低於預測，則說明當年有一部分恐慌確實估過頭。兩件事可以同時成立。預防做得好，事後看起來就像白花錢，這是我自己的說法，不是哪一篇研究的結論。

## 六十個小時與隔天的撤回：AI 的威脅到了哪一層？ {#three-layers}

先把七月那件事講完。HAWK 是為後量子時代設計的簽章方案，2026 年 5 月剛進入 NIST 額外簽章徵選的第三輪，九個候選之一。[[4]](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc) Anthropic 寫它已經撐過兩輪、歷時兩年的專家審查。然後 Claude Mythos Preview 花了 60 小時，改進了對它的最佳攻擊，等於把金鑰強度砍半；要補回來得把金鑰加倍，而那會抹掉它原本吸引人的優點。7 月 28 日文章發表，7 月 29 日 HAWK 團隊撤回。[[3]](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)

同一篇文章還有第二項結果，對象是 AES-128。完整的 AES-128 要跑 10 輪，被攻擊的是只跑 7 輪的研究用版本，速度比先前最好的攻擊快 200 到 800 倍。文章自己說這個攻擊完全不實用，並寫明「does not break the full cipher」。Anthropic 的總結是，這兩項結果都不需要任何上線中的軟體跟著修改。[[3]](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)

兩年對六十小時，這個對比很容易變成「AI 把加密破解了」的標題。把公開資料攤開來，其實是三件成熟度差很多的事。

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/three-layers.svg' | relative_url }}"><img width="1200" height="548" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/three-layers.svg' | relative_url }}" alt="三層威脅：AI 找實作漏洞已是現在的事；AI 參與找新的數學攻擊已有研究，但還沒有讓現行標準失效；量子電腦對 RSA 與 ECC 的理論威脅清楚，所需機器尚未實現。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/three-layers-m.svg' | relative_url }}"><img width="400" height="764" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/three-layers-m.svg' | relative_url }}" alt="三層威脅：AI 找實作漏洞已是現在的事；AI 參與找新的數學攻擊已有研究，但還沒有讓現行標準失效；量子電腦對 RSA 與 ECC 的理論威脅清楚，所需機器尚未實現。"></a>
  <figcaption>圖 3：同一則「AI 威脅密碼學」的新聞，先問它講的是哪一層。概念示意，非量測。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

**第一層，AI 加速找實作漏洞。** 演算法沒問題，出問題的是人寫的程式：亂數不夠亂、私鑰外流、簽章驗證寫錯、從耗電或時間差洩漏資訊。這一層和量子無關，是現在就要處理的工程風險。

**第二層，AI 參與找新的數學攻擊。** HAWK 就在這一層。截點時，沒有一項結果讓已經部署的主流標準失效。

**第三層，量子電腦。** 夠大、能容錯的量子電腦可以用 Shor 演算法解開 RSA 與橢圓曲線密碼（ECC）所依賴的數學難題，這是 1990 年代就知道的事。這種機器什麼時候做得出來，本文不預測。

第二層到了 11 月又多一章，而且很容易被揉成一句「Anthropic 公布了破解方法」，漏掉先交給同行審查的那兩週。按日期拆開來是這樣：

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/events.svg' | relative_url }}"><img width="1200" height="680" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/events.svg' | relative_url }}" alt="2026 年的時間線：5 月 14 日 HAWK 進第三輪，7 月 28 日 Anthropic 發表，7 月 29 日 HAWK 撤回，10 月 27 日 NIST IR 8547 定稿，11 月 16 日私下分享格密碼結果，11 月 30 日 Anthropic 公布演算法、CIRG 同日評估，12 月 1 日 Nature 報導與預印本。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/events-m.svg' | relative_url }}"><img width="400" height="771" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/events-m.svg' | relative_url }}" alt="2026 年的時間線：5 月 14 日 HAWK 進第三輪，7 月 28 日 Anthropic 發表，7 月 29 日 HAWK 撤回，10 月 27 日 NIST IR 8547 定稿，11 月 16 日私下分享格密碼結果，11 月 30 日 Anthropic 公布演算法、CIRG 同日評估，12 月 1 日 Nature 報導與預印本。"></a>
  <figcaption>圖 4：11 月 16 日是私下分享；11 月 30 日才公開，審查小組的評估同一天發布。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

<div class="ae-fig--wide" markdown="1">

| <span style="white-space:nowrap">日期</span> | 發生什麼 | 這件事不是什麼 |
| --- | --- | --- |
| <span style="white-space:nowrap">2024-08-13</span> | 美國國家標準暨技術研究院（NIST）發布首批三項後量子密碼標準：`FIPS 203`（ML-KEM）、`FIPS 204`（ML-DSA）、`FIPS 205`（SLH-DSA）[[9]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) | 不是「從此安全」；NIST 2025-03-11 又選了數學基礎不同的 HQC 當 ML-KEM 的備援[[10]](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption) |
| <span style="white-space:nowrap">2026-05-14</span> | NIST 宣布額外數位簽章徵選進入第三輪，九個候選，HAWK 是其中之一[[4]](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc) | 候選不是標準，也沒有部署 |
| <span style="white-space:nowrap">2026-07-28</span> | Anthropic 發表用 Claude Mythos Preview 找到的兩項結果：對 HAWK 的改進攻擊，以及對 7 輪版 AES-128 的改進攻擊[[3]](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) | 不是破解 AES；完整的 AES-128 有 10 輪 |
| <span style="white-space:nowrap">2026-07-29</span> | HAWK 團隊撤回徵選（依 NIST 在第三輪公告上的附註）[[4]](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc) | 退出的是候選，不是任何上線中的系統 |
| <span style="white-space:nowrap">2026-10-27</span> | NIST 發布定稿的 `IR 8547`，後量子密碼遷移的時程文件[[11]](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography) | 其中的演算法狀態與日期，2026-12-30 起已由 NIST 新狀態頁取代[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)；約束對象見[最後一節](#taiwan) |
| <span style="white-space:nowrap">2026-11-16</span> | Anthropic 把一批格密碼的數學結果，私下交給密碼學事件審查小組（CIRG）的幾位成員[[12]](https://cirg.org/statements/1/) | 不是公開發表 |
| <span style="white-space:nowrap">2026-11-30</span> | CIRG 發布初步評估；依《Nature》報導，Anthropic 同日公布演算法[[12]](https://cirg.org/statements/1/)[[13]](https://www.nature.com/articles/d41586-026-03913-3) | 評估的結論不是「標準已被攻破」 |
| <span style="white-space:nowrap">2026-12-01</span> | 《Nature》刊出新聞報導；同日 arXiv 出現一篇以「Post-AI Cryptography」為題的預印本[[13]](https://www.nature.com/articles/d41586-026-03913-3)[[14]](https://arxiv.org/abs/2612.00760) | 新聞不是論文；預印本提出的是研究綱領，不是標準 |

</div>

十一月這一波牽涉到格密碼。格（lattice）可以想成高維空間裡按規則排列的點，ML-KEM 和 ML-DSA 的安全性就建立在格上的數學難題。CIRG 的評估有三個重點：

- Anthropic 最受注意的主張，是一個針對某些結構化格（structured lattice）問題的量子演算法。
- 把它套到 NIST 現行的 ML-KEM、ML-DSA，計算量比原本已知的最佳攻擊還大得多。CIRG 用的形容詞是「galactic」，並舉例說，即使給到 2 的 1000 次方次量子運算，離攻破最小的參數組都還差得遠。
- 新攻擊的意義在長期趨勢：如果這些標準照某種方式放大，量子安全性的成長會比過去以為的慢得多。CIRG 預期攻擊近期還會被改進。

所以 CIRG 的建議是繼續遷移到後量子密碼，同時在應用撐得住的範圍內選最高的安全等級、鼓勵把數學基礎不同的方案混著用，並把系統設計成個別方案能快速換掉。[[12]](https://cirg.org/statements/1/)

《Nature》12 月 1 日的報導（Davide Castelvecchi 撰）轉述研究者的看法：這項突破目前對網路安全沒有實際威脅。報導也引述 Anthropic 在 X 上的聲明，說這些結果降低了他們對結構化格的長期信心。[[13]](https://www.nature.com/articles/d41586-026-03913-3) 依這篇報導，Anthropic 是在 11 月 30 日公布演算法。我在截點前沒有在 Anthropic 官網找到對應的文章，**論文本身的細節未驗證**，上面只引 CIRG 與《Nature》。12 月 3 日的市場反應與美國政府聲明，我寫在[前一篇談比特幣簽章的文章]({{ '/technical/bitcoin-quantum-signatures/' | relative_url }})，這裡不重複。

同一天上線的那篇預印本，摘要裡有一句話我認為抓到了重點：今年這幾項結果都沒有威脅到已部署的標準，但安全參數是對著已知最佳的攻擊校準的，而更好的攻擊被找到的速度不再是常數。[[14]](https://arxiv.org/abs/2612.00760) 作者把這個研究方向叫做 Post-AI Cryptography。它目前是三位作者提出的研究綱領；截點前，我沒有查到任何標準機構採納它。

**我的判斷是：這半年真正的訊號是「找到新攻擊的速度可能變快」，不是「加密已經被破解」。** 這句話是判斷，不是量出來的結果。

## 一份今天寄出的合約：這次比 Y2K 難在哪裡？ {#harder}

接下來請跟著一份合約走。**這是假設的例子。** 今天下午，一家公司把一份併購合約用加密連線傳給律師，合約內容要保密十年，雙方用電子簽章簽了名。連線很正常，鎖頭圖示是亮的，沒有任何人收到警告。

線路中間有人把整段加密過的流量抄了一份。他現在解不開，也不打算現在解。他只是把它存進硬碟，等。

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/journey.svg' | relative_url }}"><img width="1200" height="472" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/journey.svg' | relative_url }}" alt="一份密文的旅程：今天加密傳出，途中被抄走存放，等到破解能力出現的那一天被解開；同一天之後，舊的簽章也可能被仿冒。升級只保護升級之後的資料。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/journey-m.svg' | relative_url }}"><img width="400" height="775" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/journey-m.svg' | relative_url }}" alt="一份密文的旅程：今天加密傳出，途中被抄走存放，等到破解能力出現的那一天被解開；同一天之後，舊的簽章也可能被仿冒。升級只保護升級之後的資料。"></a>
  <figcaption>圖 5：假設的例子。抄走的那一刻沒有任何警報，損害發生在很多年後。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

Y2K 沒有這種角色。把兩件事並排，下表左欄是 1999 年以前的 Y2K，右欄是 2026 年面對的密碼遷移。

| 比什麼 | Y2K | 密碼遷移 |
| --- | --- | --- |
| 問題根源 | 兩位數年份與程式邏輯 | 數學假設、運算能力、實作品質 |
| 期限 | 2000 年 1 月 1 日，全世界都知道 | 沒有共用的日期，只有估計 |
| 出錯的原因 | 系統自己算錯 | 有人主動攻擊 |
| 已經產生的資料 | 多半能更正後重跑 | 被攔走的密文、已簽出的簽章，事後補不回來 |
| 要換的東西 | 程式與設備 | 演算法、協定、憑證、金鑰，還有對方的系統 |
| 有沒有結束日 | 大致有 | 沒有；新演算法也可能再出弱點 |

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/deadline.svg' | relative_url }}"><img width="1200" height="608" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/deadline.svg' | relative_url }}" alt="Y2K 的準備期有確定終點 2000 年 1 月 1 日；密碼遷移的終點是一段不確定的區間，突破可能落在其中任何位置。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/deadline-m.svg' | relative_url }}"><img width="400" height="527" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/deadline-m.svg' | relative_url }}" alt="Y2K 的準備期有確定終點 2000 年 1 月 1 日；密碼遷移的終點是一段不確定的區間，突破可能落在其中任何位置。"></a>
  <figcaption>圖 6：Y2K 的工程師知道還剩幾天，這次的工程師只有一段區間。概念示意，不是對破解時間的預測。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

有三點我想說清楚。

**第一，這次有倒數，但倒數是估出來的。** 金管會的指引提到，雲端安全聯盟（CSA）2022 年發起「Y2Q倒數」，把 2030 年 4 月 14 日當成風險里程碑；指引隨即加註這是風險推估，不是確定的時間點。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329) 證交所那張海報上的炸彈可以印到秒，這一顆只能印「大概」。

**第二，這次有對手，而且對手可以先拿走東西。** 攻擊者現在攔下加密的通訊存起來，等將來有能力再解開，這叫「先竊取、後解密」（Harvest Now, Decrypt Later，HNDL）。簽章那一側有對稱的風險，金管會稱為「現在信任、稍後偽造」（Trust Now, Forge Later，指引原文縮寫作 TNFL）：今天可信的簽章或憑證，日後可能被仿冒。[[16]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606180001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0%2C2) Y2K 的錯帳可以重算。那份合約被抄走的副本，你日後把系統升級得再好，也收不回來。

**第三，新的鎖也可能再壞。** HAWK 撐過兩輪審查後才被找到弱點，還好它只是候選。這不代表後量子密碼不可信，NIST 當初同時選了數學基礎不同的 SLH-DSA 當 ML-DSA 的備援，就是為了這種情況。[[9]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) 它代表的是「換到某一套就結束」這個想法不成立。

## 為什麼不能等演算法被公開破解再開始？ {#mosca}

密碼學圈有一條常用的規劃式子，出自量子計算學者 Michele Mosca，他 2018 年在《IEEE Security & Privacy》發表過〈Cybersecurity in an Era with Quantum Computers: Will We Be Ready?〉。這篇文章我只核對了書目資料，全文在付費牆後面，下面的表述採用資通安全署月報與 NIST 的轉述。[[17]](https://doi.org/10.1109/MSP.2018.3761723)[[18]](https://moda.gov.tw/ACS/press/report/20430)[[19]](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)

- **X**：資料還需要保密幾年。
- **Y**：把系統換到新密碼要花幾年。
- **Z**：距離出現足以破解的量子電腦還有幾年。

只要 **X + Y > Z**，資料就會在還沒過保密期時暴露。NIST 的 `IR 8547` 把它叫做 Mosca's theorem。我在這篇寫成「Mosca 不等式」，因為它是一條規劃用的經驗法則，三個量裡有兩個是估計，沒有什麼需要被證明。

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/mosca.svg' | relative_url }}"><img width="1200" height="693" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/mosca.svg' | relative_url }}" alt="Mosca 不等式：保密年限 X 加遷移年限 Y 若大於破解能力出現的時間 Z，超出的那一段就是暴露期。後果分兩邊：先竊取後解密傷的是機密性，現在信任稍後偽造傷的是簽章的可信度。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/mosca-m.svg' | relative_url }}"><img width="400" height="678" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/mosca-m.svg' | relative_url }}" alt="Mosca 不等式：保密年限 X 加遷移年限 Y 若大於破解能力出現的時間 Z，超出的那一段就是暴露期。後果分兩邊：先竊取後解密傷的是機密性，現在信任稍後偽造傷的是簽章的可信度。"></a>
  <figcaption>圖 7：X、Y 你自己估得出來，Z 沒有人知道。圖上的年數是為了說明而設的假設值，不是預測。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

拿兩組**假設的**數字試算，這不是對量子電腦時程的預測：

- 那份合約要保密 10 年，公司估計全面遷移要 5 年，假設 Z 是 12 年。10 + 5 = 15，大於 12：遷移完成前寄出的合約，有一部分會在保密期還沒過時被解開。
- 同一家公司每天的訂餐通知，保密 1 年就夠，遷移同樣 5 年。1 + 5 = 6，小於 12，暫時不急。

同一家公司、同一個 Z，兩種資料的答案相反。所以這條式子真正逼你做的事，是先知道自己有哪些資料、各要保密多久、各用什麼演算法保護。這正是後面要講的盤點。

數位發展部資通安全署 115 年 7 月的資通安全網路月報，第一則就是「先竊取、後解密」，也用了同一條式子；月報頁面的建立日期是 2026 年 8 月 17 日。[[18]](https://moda.gov.tw/ACS/press/report/20430) 這個風險的名字各家譯法不同：資安署寫「先竊取、後解密」，金管會寫「先攔截、日後解密」，集保寫「先蒐集、後解密」，指的是同一件事。[[16]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606180001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0%2C2)[[5]](https://www.tdcc.com.tw/portal/zh/publication/special/285)

回到那份合約，它其實有兩個弱點。先竊取後解密傷的是**機密性**：十年內不該被看到的內容被看到了。現在信任稍後偽造傷的是**完整性與不可否認性**：合約上的電子簽章，日後可能有人仿得出來，於是「這真的是當年簽的那一份嗎」變成可以爭執的問題。憑證、軟體更新、鏈上交易，凡是靠簽章成立的東西都有第二個弱點。後者在公鏈上會變成什麼樣子，[比特幣那一篇]({{ '/technical/bitcoin-quantum-signatures/' | relative_url }})寫過，這裡不展開。

## 哪些演算法該放進觀察名單？ {#watchlist}

最常見的誤解是把所有「加密」當成同一種東西。下表按截點時的公開資料整理，「我會怎麼看」一欄是我的判斷。

<div class="ae-fig--wide" markdown="1">

| 演算法 | 用在哪 | 威脅從哪來 | 我會怎麼看 |
| --- | --- | --- | --- |
| RSA | 憑證、簽章、金鑰交換 | 量子電腦上的 Shor 演算法 | 遷移的主戰場，先盤點用在哪 |
| ECDSA、Ed25519 | 交易簽章、SSH、程式碼簽章 | 同上 | 同上；公鏈的部分要等鏈本身升級 |
| ECDH | TLS 連線的金鑰交換 | 同上；也是「先竊取、後解密」的主要入口 | 優先評估和 ML-KEM 混用 |
| AES-128 | 資料加密 | 2026 年 7 月的結果只到 7 輪版本 | 完整版沒有被破解，持續追蹤 |
| AES-256、SHA-256 | 資料加密、雜湊 | 量子搜尋（Grover）帶來的是搜尋步驟變少，和 Shor 是兩回事 | 不必恐慌性替換 |
| ML-KEM、ML-DSA | 後量子金鑰交換與簽章 | 2026 年 11 月的格密碼結果 | CIRG 評估離實際威脅還很遠；選應用撐得住的較高等級，保留替換能力 |
| SLH-DSA | 後量子簽章，以雜湊為基礎 | 數學基礎和上一列不同 | 它存在的理由就是當備援 |

</div>

NIST 在 2026 年 12 月 30 日提前了前三列的停用時程，各類演算法的期限不再相同。P-256、Ed25519 等小於 384 位元的橢圓曲線，現在已列為 deprecated（還能用，但要評估風險）；2027 年 12 月 31 日後，不得再用它們產生新簽章或建立新金鑰。模數至少 2048 位元的 RSA、safe-prime 群組的有限體 Diffie-Hellman（至少 2048 位元），以及 P-384、P-521、Ed448 這幾條 384 位元以上的常用曲線，2028 年 12 月 31 日後列為 deprecated，預計 2032 年 12 月 31 日後原則上列為 disallowed（K-409、B-409 等二元體曲線目前即為 deprecated）。使用 FIPS 186 類型參數的有限體 Diffie-Hellman 與 MQV，現在已不能用來建立新金鑰。盤點時，我會先找出用到較小橢圓曲線的系統。[[25]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)

SHA-256 為什麼不在這張急迫名單上，碰撞、找原像與挖礦三個問題差在哪，比特幣那一篇用了一整節說明。

AI 並沒有讓這張表上的傳統演算法一夕失效。破解雜湊、偽造簽章、解開對稱加密，是三個不同的問題，不能用同一則新聞回答。

## 該先建立的是替換能力，不是「換成某一套後量子演算法」 {#agility}

如果新的鎖也可能再壞，把目標訂成「在某年某月前全部換成某一套演算法」就少了一半。另一半叫密碼敏捷性（Cryptographic Agility，常寫成 Crypto Agility）：在不破壞安全、不中斷營運的前提下，把演算法連同金鑰、協定和周邊設施換掉的能力。

NIST 為這件事寫了一份白皮書《Considerations for Achieving Crypto Agility: Strategies and Practices》（CSWP 39），2025 年 12 月 19 日初版，2026 年 6 月 29 日的更新版取代了初版。它的定義涵蓋協定、應用程式、軟體、硬體、韌體與基礎設施，條件是替換的同時要保住安全與持續營運。[[20]](https://www.nist.gov/publications/considerations-achieving-crypto-agility-strategies-and-practices-0)[[21]](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final) 金管會的指引用的詞是「加密敏捷性」，講的是同一件事，並且直接寫明不宜只把目標放在一次性替換演算法。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/agility.svg' | relative_url }}"><img width="1200" height="786" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/agility.svg' | relative_url }}" alt="左邊是演算法寫死在業務程式裡，要換就得逐一改程式。右邊把業務邏輯、密碼服務介面與政策、金鑰管理、演算法實作分成四層，最底層可以抽換。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/agility-m.svg' | relative_url }}"><img width="400" height="949" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/agility-m.svg' | relative_url }}" alt="左邊是演算法寫死在業務程式裡，要換就得逐一改程式。右邊把業務邏輯、密碼服務介面與政策、金鑰管理、演算法實作分成四層，最底層可以抽換。"></a>
  <figcaption>圖 8：差別在「換演算法」要動幾個地方。概念示意，實際做得到多少，受鏈的協定、硬體安全模組、雲端服務與往來對象的支援程度限制。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

白話說，是把「用哪一種鎖」從業務程式裡搬出來，變成一個可以改的設定。業務程式只說「幫我簽這份資料」，由中間一層依政策決定用哪個演算法、哪一版金鑰，金鑰本身放在金鑰管理服務（KMS）或硬體安全模組（HSM）裡。簽出來的資料帶著「我是用哪個演算法、哪一版金鑰簽的」的標記，新舊才能並存一段時間。

這裡有一個容易講錯的例子。AWS 的文件有一頁〈Using hybrid post-quantum TLS with AWS KMS〉，講的是你**連到 AWS KMS 的那條 TLS 連線**，可以用橢圓曲線的 ECDH 加上 ML-KEM 的混合金鑰交換。[[22]](https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html) 這保護的是傳輸途中的資料不被先竊取、後解密。它沒有說放在 KMS 裡的金鑰都換成了後量子演算法，也沒有說其他雲端服務預設如此。把「連線支援混合模式」讀成「我的金鑰已經抗量子」，會讓人以為做完了。

Y2K 的目標比較接近把一個已知的缺陷修好。這一次我認為該訂的目標是：下一個演算法出問題的時候，還能在合理的時間內換掉。

## 如果是我，會先做的四件事 {#four-things}

以下是通用的工程判準。我沒有稽核過任何一家公司的系統，也沒有可以公開的演練數字；每一項我只寫「我會先問什麼」。

### 一、把清單從套件延伸到演算法

多數團隊已經聽過軟體物料清單（SBOM）：這套系統用了哪些套件、哪些版本。密碼學物料清單（Cryptography Bill of Materials，CBOM）多回答一個問題。

| 比什麼 | SBOM | CBOM |
| --- | --- | --- |
| 盤點對象 | 軟體套件與版本 | 演算法、金鑰、憑證、協定設定 |
| 回答的問題 | 哪裡用了有漏洞的套件？ | 哪裡用了有風險的演算法？ |
| 什麼時候拿出來查 | 漏洞公告發布時 | 演算法被找到弱點、標準宣布淘汰時 |

OWASP 的 CycloneDX 規格把 CBOM 列為支援的清單類型之一，這份規格同時是 Ecma International 的標準 ECMA-424。[[23]](https://owasp.github.io/www-project-cyclonedx/)[[24]](https://ecma-international.org/publications-and-standards/standards/ecma-424/) 金管會的指引也把建立密碼技術資產清單寫成七個策略方向之一，而且提醒不要一開始就要求全系統盤點，先從對外的 TLS 端點、跨機構介接、身分驗證、交易簽章、要長期保存的敏感資料做起，清單能追溯、能維護，比一次盤完重要。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)

拿那份合約來數，它從寄出到歸檔，至少經過五把鎖：

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/cbom-example.svg' | relative_url }}"><img width="1200" height="660" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/cbom-example.svg' | relative_url }}" alt="假設的合約經過五把鎖：連線的金鑰交換、伺服器憑證、電子簽章、檔案加密、備份加密。前三把是遷移重點，後兩把用對稱加密，急迫性不同。密碼資產清單就是把這張表寫下來。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/cbom-example-m.svg' | relative_url }}"><img width="400" height="720" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/cbom-example-m.svg' | relative_url }}" alt="假設的合約經過五把鎖：連線的金鑰交換、伺服器憑證、電子簽章、檔案加密、備份加密。前三把是遷移重點，後兩把用對稱加密，急迫性不同。密碼資產清單就是把這張表寫下來。"></a>
  <figcaption>圖 9：假設的例子，演算法是常見配置，不代表任何特定公司。一張密碼資產清單，就是把每一把鎖寫成一列。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

我會先問：如果明天某個演算法被宣布有重大弱點，我們是查這樣一張表，還是發信請每個團隊自己翻程式？

### 二、把演算法從業務程式裡拆出來

對照圖 8 的右半邊，我會檢查四樣東西：金鑰有沒有版本、資料上有沒有演算法標記、新舊演算法並存的規則有沒有寫下來、密碼服務的介面能不能單獨測試。金管會指引附錄列的幾個「密碼反模式」很適合當起點，例如手動管理 TLS 憑證、各環境的 TLS 設定不一致、把憑證或公鑰寫死在程式裡。指引把清掉這些稱為「無悔作為」，意思是不管量子電腦哪一年來，做了都不吃虧。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)

### 三、在自己控制得了的路徑上試混合模式

混合模式是同時用一個傳統演算法和一個後量子演算法，兩個都被破才算失守，這也是 CIRG 鼓勵的做法。[[12]](https://cirg.org/statements/1/) 我會挑一條兩端都歸自己管的內部連線先試，量三件事：連線建立多了多少延遲、交握的訊息變大多少、對方不支援時能不能退回原本的做法。這些數字要自己量。我手上沒有實測值，所以這裡一個數字都不寫。

### 四、演練一次「某個演算法今天被宣布不安全」

Y2K 留下最實用的東西是演練。我會辦一次桌上推演：假設某個正在用的演算法今天被宣布不安全，從查清單、判斷影響範圍、換憑證和金鑰，到對客戶與主管機關怎麼說，走一遍，記下每一步卡在哪。金管會的指引同樣要求把測試、切換與回退演練變成制度。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329) 重點是這套流程下次能照著再跑一次。

### 碰到區塊鏈，多四個問題

這是原則層的提醒，不針對任何一家交易所或錢包。

- **保管技術不等於簽章演算法。** 冷錢包、多方運算（MPC）、門檻簽章，降低的是私鑰被偷或被單一個人濫用的風險。底層的簽章演算法如果被破，這些設計不會自動補上那個洞。
- **長期保存的身分資料是先竊取、後解密的典型目標。** 實名驗證（KYC）資料、轉帳時要隨交易傳給對方業者的客戶資訊，保存年限都長。
- **程式碼簽章和自動部署流程也靠簽章。** 這是現在信任、稍後偽造最直接的落點。
- **公鏈要換簽章，得整條鏈一起換。** 那牽涉共識規則和整個生態，不是單一營運方改後端就能完成。已經公開過公鑰的地址怎麼辦，請看比特幣那一篇。

## 台灣已經在寫「怎麼遷」，但沒有美國那種截止日 {#taiwan}

金管會在民國 115 年 6 月 17 日以金管資字第 1150193128 號函訂定《金融業後量子密碼遷移參考指引》，新聞稿在隔天 6 月 18 日發布。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)[[16]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606180001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0%2C2) 指引採風險導向、分期分流，七個策略方向涵蓋治理、密碼技術盤點、加密敏捷性、生態系協作、風險排序、供應鏈管理、測試與切換。

它也附了一張建議時程：2026 到 2027 年準備與規劃，2027 到 2029 年試辦與基礎升級，2029 到 2032 年優先遷移高風險、高關鍵的系統，2032 到 2035 年全面遷移與收斂。指引寫明這是參考國際路線圖提出的建議，實際期程要滾動檢討。它的名稱是「參考指引」，不是規定金融機構必須在哪一年完成的法律期限。[[15]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)

集保結算所更早動筆。它 115 年 4 月出刊的電子雙月刊第 285 期，楊耀仁的〈集保因應金融業的量子挑戰及後量子密碼遷移策略〉說明，集保是金管會遷移先導小組的成員，已完成資通安全等級系統的加密技術盤點。文章開頭那個小節標題就出自這一篇。[[5]](https://www.tdcc.com.tw/portal/zh/publication/special/285)

美國的時程常被簡化成「2030 年到期」，實際上分成以下三層。前兩層的聯邦期限採自 2026 年 10 月的 NIST `IR 8547` 定稿版（12 月 30 日的新公告未說明這些聯邦日期是否變動）；第三層的 NIST 演算法停用時程，已在 2026 年 12 月 30 日提前：

- **2035 年**：國家安全備忘錄 NSM-10 訂的聯邦整體遷移目標，在 `IR 8547` 定稿時仍維持有效。
- **2030 年 12 月 31 日與 2031 年 12 月 31 日**：行政命令 EO 14412 與 OMB 備忘錄 M-26-15 要求，聯邦政府最敏感的系統（高價值資產與高衝擊系統），金鑰建立要在前一個日期前採用後量子密碼，數位簽章在後一個日期前。
- **NIST 演算法狀態**：P-256、Ed25519 等小於 384 位元的橢圓曲線，現在列為 deprecated，2027 年 12 月 31 日後列為 disallowed（在 NIST 的標準與指引下不再允許用於新簽章或建立新金鑰）。模數至少 2048 位元的 RSA、safe-prime 群組的有限體 DH 與 MQV（至少 2048 位元），以及 P-384、P-521、Ed448，2028 年 12 月 31 日後列為 deprecated，預計 2032 年 12 月 31 日後原則上列為 disallowed。原本保護資料時若仍獲允許，期限過後還可以驗證舊簽章，或為已受保護的資料重新計算金鑰。上述狀態與日期取代了 SP 800-131A 和 `IR 8547` 的遷移時程；`IR 8547` 原列的是 2030 年後 deprecated、2035 年後 disallowed。

[[25]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)[[19]](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)[[11]](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/schedules.svg' | relative_url }}"><img width="1200" height="1120" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/schedules.svg' | relative_url }}" alt="上排是金管會參考指引的四段建議時程，2026 到 2035 年，屬建議、沒有法定截止日。中排是 NIST 在 2026 年 12 月 30 日更新的演算法狀態：P-256、Ed25519 等小於 384 位元的橢圓曲線現已不建議使用，2028 年 1 月 1 日起不得產生新簽章或建立新金鑰；模數至少 2048 位元的 RSA 與 P-384、P-521、Ed448，2029 年 1 月 1 日起不建議使用，預計 2033 年 1 月 1 日起原則上不允許。下排是美國聯邦的 2030、2031 年期限與 2035 年整體遷移目標，約束對象是美國聯邦機關。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/schedules-m.svg' | relative_url }}"><img width="400" height="1550" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/schedules-m.svg' | relative_url }}" alt="上排是金管會參考指引的四段建議時程，2026 到 2035 年，屬建議、沒有法定截止日。中排是 NIST 在 2026 年 12 月 30 日更新的演算法狀態：P-256、Ed25519 等小於 384 位元的橢圓曲線現已不建議使用，2028 年 1 月 1 日起不得產生新簽章或建立新金鑰；模數至少 2048 位元的 RSA 與 P-384、P-521、Ed448，2029 年 1 月 1 日起不建議使用，預計 2033 年 1 月 1 日起原則上不允許。下排是美國聯邦的 2030、2031 年期限與 2035 年整體遷移目標，約束對象是美國聯邦機關。"></a>
  <figcaption>圖 10：NIST 已在 2026 年 12 月提前演算法停用時程。上排是金管會參考指引，中排是 NIST 演算法狀態，下排是美國聯邦的遷移期限。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

**這些日期約束的是美國聯邦機關，和它們往來的供應商會間接受影響。它們可以當規劃參考，不能直接當成台灣金融業或所有虛擬資產業者的法定期限。** 截至本文原始截點，我沒有查到台灣對金融業或虛擬資產業者訂出這樣的法定完成日。

## 2026-12-30 補充：NIST 提前時程的技術細節與最新部署 {#nist-2026-12-30-update}

2026 年 12 月 30 日，距離本文上線不到一個月，美國國家情報總監辦公室（ODNI）、國家網路總監辦公室（ONCD）、NSA、CISA 與 NIST 發布後續聯合聲明，點名應優先遷移的演算法；NIST 同一天推出新的演算法狀態頁，提供可下載的 JSON 與 CSV 資料表，正式取代 `SP 800-131A` 與 `IR 8547` 的舊轉換日期。本節補充這波改動背後的技術細節、狀態定義與最新業界部署（補充段查證截點為 2027-01-02，Asia/Taipei）。[[25]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)[[27]](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)

### 為什麼突然提前？

NIST 公告寫明兩項理由：朝向「密碼分析相關量子電腦」（cryptanalytically relevant quantum computer，CRQC）的進展持續，加上美國前沿超級智慧實驗室（NIST 原文寫 U.S. frontier SI labs）近期揭露、影響傳統公鑰演算法的密碼分析進展。NIST 評估近期研究後，仍對自家後量子標準有信心，因此加速切換。五機關聯合聲明說法相近，並註明這是接續 2026 年 12 月 2 日的聲明（12 月 2 日原文在 NSA 網站回應 403，本次未直接讀取）。[[25]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[27]](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)

兩份美國官方文件都沒有交代是哪個演算法、用什麼方法、削弱了多少。Mozilla 在 12 月 3 日的文章中表示，這些發現的性質未向 Mozilla 揭露，但它理解至少有一種廣泛部署的公鑰密碼系統在傳統密碼分析上有重大進展。[[43]](https://blog.mozilla.org/en/mozilla/post-quantum-transition/) 這是 Mozilla 的理解，NIST 本身沒有這樣寫。

### 四個狀態詞怎麼讀？停用後還有兩條例外

新狀態頁引用 `SP 800-131A Rev. 3` 第 1.1.2 節的定義（Rev. 3 公開頁面目前為 2024 年 10 月 21 日初稿，定稿頁回應 404，以下直接採狀態頁文字）：[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)[[30]](https://csrc.nist.gov/pubs/sp/800/131/a/r3/ipd)

| 狀態 | 狀態頁的意思 | 白話 |
| --- | --- | --- |
| acceptable | 在指定的用法下核准使用 | 可以用 |
| deprecated | 在指定的用法下仍可使用，但可能有某種程度的安全風險，依賴方必須審慎評估 | 還能用，但要自己評估風險 |
| disallowed | 不再允許用於所述用途 | 這個用途不能再用 |
| legacy use | 不能用來施加新的保護（加密、產生簽章、建立新金鑰）；若當初保護時演算法仍為 acceptable 或 deprecated，仍可處理已受保護資訊（解密、驗章、重算金鑰） | 不能再簽新的、加密新的，舊資料還能驗、還能解 |

讀這份表有兩個細節容易漏掉：

- **狀態看用途**：以 Ed25519 為例，CSV 資料表裡「產生簽章」在 2027 年底前是 deprecated、之後是 disallowed；「驗證簽章」在 2027 年底前同樣是 deprecated，之後轉為 legacy use。[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)
- **細表留了兩條組合例外**：總覽頁寫停用後的例外是 legacy use，而 CSV 細表另外明定，簽章產生被 disallowed 之後仍可作為雙重簽章（dual signature）的其中一個組成，金鑰建立被 disallowed 之後仍可作為核准複合式（混合）金鑰建立的其中一個輸入（例如與 ML-KEM 組合），前提是另一個組成仍獲准使用。[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)

### 演算法狀態矩陣、384 位元分界與 `secp256k1`

狀態頁把小於 384 位元的橢圓曲線列成最早退場的一組，涵蓋 `P-224`、`P-256`、`Ed25519`、`K-233`、`B-233`、`K-283`、`B-283` 上的 ECDSA、EdDSA、ECDH 與 ECMQV；五機關聯合聲明則點名 DSA、已不建議使用的 Diffie-Hellman 群組（例如 IKE 群組 22、23、24）與橢圓曲線配對密碼最脆弱、應立即處理，並將 `P-384`、`P-521` 以外的素數體橢圓曲線列入加速遷移名單。[[26]](https://csrc.nist.gov/projects/crypto-transitions/timelines)[[27]](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/status-matrix.svg' | relative_url }}"><img width="1200" height="940" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/status-matrix.svg' | relative_url }}" alt="演算法狀態矩陣：P-256、Ed25519 等較小曲線現在是 deprecated，2028 年起 disallowed；模數至少 2048 位元的 RSA 與 P-384、P-521、Ed448 在 2029 年起 deprecated，2033 年起預計 disallowed；AES、SHA-256 以上與 ML-KEM、ML-DSA、SLH-DSA 維持 acceptable。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/status-matrix-m.svg' | relative_url }}"><img width="400" height="1260" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/status-matrix-m.svg' | relative_url }}" alt="演算法狀態矩陣：P-256、Ed25519 等較小曲線現在是 deprecated，2028 年起 disallowed；模數至少 2048 位元的 RSA 與 P-384、P-521、Ed448 在 2029 年起 deprecated，2033 年起預計 disallowed；AES、SHA-256 以上與 ML-KEM、ML-DSA、SLH-DSA 維持 acceptable。"></a>
  <figcaption>圖 11：依 NIST 演算法狀態頁（2026-12-30 更新）整理的新用途狀態。secp256k1 沒有列名。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

NIST 並未在公告中解釋為何以 384 位元為界，可查到的客觀分界是安全強度：`P-256` 與 `Ed25519` 為 128 位元，`P-384` 為 192 位元，`Ed448` 為 224 位元，`P-521` 為 256 位元。[[28]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.json) 另有一個容易踩到的例外：`K-409`、`K-571`、`B-409`、`B-571` 雖在 384 位元以上，屬於二元體曲線，在 CSV 裡不論 ECDSA 簽章／驗章，還是 ECDH、ECMQV 金鑰建立，從 2027 年底前到 2032 年都已是 deprecated，2033 年起標為 disallowed 或 legacy use（整體 2032 年後停用在公告中仍寫作預計）。[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)

至於公鏈常用的 `secp256k1`（比特幣、以太坊）與 `X25519`，狀態頁、JSON 與 CSV 裡都**沒有出現這些名稱**（JSON 裡 `P-256` 的別名是 `secp256r1`，和 `secp256k1` 是不同曲線）。[[28]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.json) 不過 ECDSA 列的附註寫明，凡屬 `SP 800-186` 或符合 FIPS 140 IG Annex C.A 的其他曲線，依其安全強度套用對應狀態；而 `SP 800-186`（2023 年 2 月）寫明 `secp256k1` 提供 128 位元安全強度、允許用於區塊鏈應用。[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)[[31]](https://csrc.nist.gov/pubs/sp/800/186/final) 把兩者接起來看，`secp256k1` 似乎對應到較小曲線組，**但這是我的推論**——NIST 沒點名它，公鏈也不受 NIST 規範。錢包與託管系統盤點時應把 `secp256k1` 列進清單，同時不要對外誤稱它已被 NIST 停用；鏈上簽章升級機制可對照[比特幣那一篇]({{ '/technical/bitcoin-quantum-signatures/' | relative_url }})與 BIP 360 草案。[[48]](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)

把 `IR 8547`（2024 年 11 月初稿對 112 位元設 2030 deprecated／2035 disallowed，對 128 位元以上直接設 2035 disallowed；2026 年 10 月定稿統一成 2030／2035）和 12 月 30 日的新狀態頁放在同一條時間軸上，提前的幅度就很清楚。另須註記：JSON 來源清單中出現一筆「NIST IR 8547 Rev. 1」且沒有日期與網址，是否已發布尚未驗證；聯邦 2030、2031、2035 年期限（出自 NSM-10、EO 14412、OMB M-26-15）在新公告後是否另有調整也未驗證。[[19]](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)[[28]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.json)[[32]](https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf)[[38]](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/timelines-compare.svg' | relative_url }}"><img width="1200" height="790" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/timelines-compare.svg' | relative_url }}" alt="時間軸比較：IR 8547 定稿在 2030 年後 deprecated、2035 年後 disallowed；新狀態頁讓較小曲線現在就 deprecated、2028 年起 disallowed，RSA 與 P-384 等較大曲線 2029 年起 deprecated、2033 年起預計 disallowed。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/timelines-compare-m.svg' | relative_url }}"><img width="400" height="1060" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/timelines-compare-m.svg' | relative_url }}" alt="時間軸比較：IR 8547 定稿在 2030 年後 deprecated、2035 年後 disallowed；新狀態頁讓較小曲線現在就 deprecated、2028 年起 disallowed，RSA 與 P-384 等較大曲線 2029 年起 deprecated、2033 年起預計 disallowed。"></a>
  <figcaption>圖 12：IR 8547 定稿（2026 年 10 月）與 12 月 30 日新狀態頁的時程對照，下方為美國聯邦期限。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

### Shor vs Grover：為什麼 AES 與 SHA-256 沒有一起提前？

Shor 演算法直接解開 RSA、Diffie-Hellman 與橢圓曲線所依賴的整數分解與離散對數難題，一旦夠大的容錯量子電腦出現，這些公鑰系統便不再安全。[[48]](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki) Grover 演算法處理的則是無結構暴力搜尋，理論上只把步數降到平方根等級；NIST 後量子問答指出，量子硬體成本較高，加上要拿到完整平方根加速必須串行執行、難以像傳統攻擊大量平行，因此 Grover 對 AES 很可能幾乎沒有實際優勢，AES-128 未來數十年仍安全。[[37]](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/shor-grover.svg' | relative_url }}"><img width="1200" height="670" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/shor-grover.svg' | relative_url }}" alt="左欄 Shor 演算法針對 RSA、Diffie-Hellman 與橢圓曲線密碼；右欄 Grover 演算法對 AES 與雜湊只提供平方根等級加速，NIST 認為 AES-128 仍可用很久。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/shor-grover-m.svg' | relative_url }}"><img width="400" height="840" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/shor-grover-m.svg' | relative_url }}" alt="左欄 Shor 演算法針對 RSA、Diffie-Hellman 與橢圓曲線密碼；右欄 Grover 演算法對 AES 與雜湊只提供平方根等級加速，NIST 認為 AES-128 仍可用很久。"></a>
  <figcaption>圖 13：Shor 與 Grover 的差別。概念示意，不是破解時間或所需量子位元數的估計。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

新狀態表和這個區分一致：AES 演算法本身（個別加密模式仍須查原表，例如 ECB 已被禁用），以及 `SHA-256`／`384`／`512` 與 `SHA3-256`／`384`／`512` 在三個期間都維持 acceptable；只有較短的 `SHA-224`、`SHA-512/224`、`SHA3-224` 用於簽章與其他保護時為 deprecated、2030 年底後 disallowed。[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)

可立即遷移的後量子定稿標準仍是 2024 年 8 月 13 日發布的三份：金鑰封裝 `ML-KEM`（`FIPS 203`，含 512／768／1024 三組參數）、模組格簽章 `ML-DSA`（`FIPS 204`）與雜湊簽章 `SLH-DSA`（`FIPS 205`），連同有狀態雜湊簽章 LMS、XMSS 在三個期間皆為 acceptable。[[9]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)[[29]](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)[[33]](https://csrc.nist.gov/pubs/fips/203/final)[[34]](https://csrc.nist.gov/pubs/fips/204/final)[[35]](https://csrc.nist.gov/pubs/fips/205/final) 另外兩項常被問到的候選——Falcon（將定名 `FN-DSA`、預計編成 `FIPS 206`）與錯誤更正碼備援方案 `HQC`（2025 年 3 月入選，當時預估 2027 年定稿）——目前都在標準化進行中，`FIPS 206` 草稿與定稿頁均回應 404。[[9]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)[[10]](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)[[36]](https://csrc.nist.gov/projects/post-quantum-cryptography)

### 混合金鑰交換標準化，以及瀏覽器對 P-256 CA 的急迫期限

傳輸層的混合金鑰交換已從實驗走向標準。IETF 於 2026 年 7 月發布資訊性文件 `RFC 9954` 定義 TLS 1.3 混合金鑰交換框架，並於 2026 年 8 月以標準軌 `RFC 10024` 定義三組混合協商：`X25519MLKEM768`（代碼點 `4588`／`0x11EC`）、`SecP256r1MLKEM768` 與 `SecP384r1MLKEM1024`。[[39]](https://www.rfc-editor.org/rfc/rfc9954.html)[[40]](https://www.rfc-editor.org/rfc/rfc10024.html)

<figure class="ae-fig">
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="y2k-crypto-agility" href="{{ '/assets/img/technical/y2k-crypto-agility/hybrid-key-exchange.svg' | relative_url }}"><img width="1200" height="670" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/hybrid-key-exchange.svg' | relative_url }}" alt="用戶端與伺服器同時進行 X25519 與 ML-KEM-768 金鑰交換，兩個共享秘密組合後導出連線金鑰。"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="y2k-crypto-agility-m" href="{{ '/assets/img/technical/y2k-crypto-agility/hybrid-key-exchange-m.svg' | relative_url }}"><img width="400" height="770" loading="lazy" decoding="async" src="{{ '/assets/img/technical/y2k-crypto-agility/hybrid-key-exchange-m.svg' | relative_url }}" alt="用戶端與伺服器同時進行 X25519 與 ML-KEM-768 金鑰交換，兩個共享秘密組合後導出連線金鑰。"></a>
  <figcaption>圖 14：X25519MLKEM768 的概念。混合模式保護的是傳輸中的金鑰交換，不等於簽章、憑證或靜態資料都已後量子化。 <span class="ae-fig__zoom">點圖放大</span></figcaption>
</figure>

各家公開部署現況如下：

- **瀏覽器與傳輸庫**：Chrome 131 起將代碼點從舊版 Kyber 切換至最終版 ML-KEM 的 `0x11EC`。[[41]](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html) Cloudflare 報告 2025 年 10 月最後一週人類發起流量多數已受後量子保護，主流瀏覽器、OpenSSL、Go 與近期 Apple 作業系統皆預設啟用 `X25519MLKEM768`，但來源站（origins）支援比例僅 3.7%。[[42]](https://blog.cloudflare.com/pq-2025/) Mozilla 2026 年 12 月 3 日公布 52% 的 Firefox TLS 交握已受保護，並會在無混合後量子可用時優先以 `P-384` 排在 `X25519` 與 `P-256` 前面。[[43]](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)
- **通訊軟體**：Signal 的 PQXDH 與 Apple iMessage 的 PQ3 皆採傳統橢圓曲線結合後量子金鑰交換的混合設計。[[46]](https://signal.org/blog/pqxdh/)[[47]](https://security.apple.com/blog/imessage-pq3/)
- **憑證與 CA 急迫期限（比 NIST 2028 更早）**：Google 在 2026 年 12 月 11 日更新的公告中表示，Chrome 打算自 **2027 年 3 月 15 日**起不再信任憑證鏈導向 Chrome Root Store、使用 ECDSA P-256 的憑證機構（CA）金鑰（不影響本機信任的私人公開金鑰基礎建設 PKI）。[[44]](https://blog.google/security/keeping-https-connections-safe-in-chrome/) Cloudflare 同日宣布於 **2027 年 1 月 15 日**前重簽代管憑證，並轉述 Windows 將於 **2027 年 2 月 23 日**不再信任 P-256 CA 憑證，同時明言換到 P-384 只是過渡、並非後量子。[[45]](https://blog.cloudflare.com/pq-your-domain/)

至於台灣公部門進度，除了前述金管會參考指引外，數位發展部數位產業署已於 2025 年 4 月 16 日攜手後量子資安產業聯盟發布《後量子密碼遷移指引》；中央社 2026 年 12 月 4 日報導，資安署規劃在 2026 年底發布「政府機關後量子密碼遷移推動策略」，目標 2035 年完成整體政府機關遷移。[[49]](https://moda.gov.tw/ADI/news/latest-news/16090)[[50]](https://www.cna.com.tw/news/afe/202612040272.aspx) 該策略是否已正式公開發布，以及台灣主管機關在 2026 年 12 月 30 日後是否因應 NIST 新時程調整，截至 2027-01-02 尚未查得官方公開公告，列為未驗證。

## 不知道午夜何時到，就把換鎖練熟 {#closing}

那份假設的合約，結局我寫不出來。抄走它的人還在等，等多久沒有人知道。寄件的公司唯一能決定的，是下一份合約寄出去之前，自己準備到哪裡。

我不建議因為這半年的研究而恐慌。CIRG 的評估寫得很清楚，新攻擊離威脅現行標準還很遠。

我也不建議明天就把所有系統換成最新的後量子演算法。HAWK 撐了兩年審查，倒在六十個小時裡，新東西同樣需要時間被檢驗。

我建議現在開始做四件不後悔的事：知道自己用了什麼、把它做成換得掉、驗證換了之後還能動、練過一次怎麼換。

1999 年那間不過年的辦公室，等到的是一個平靜的早晨。平靜是修出來的：一群人靠盤點、修復、跨組織測試和值班，把一場全球性的技術債壓到只剩零星故障。他們能這樣排進度，是因為炸彈上印著時間。

這一次的炸彈上沒有印時間。我比較信任的系統，是原本的安全假設失效那一天，還能照常營運、把鎖換完的那一種。

## 參考資料

- **[1]** [中央社：開箱老照片》20世紀最後一天 各界嚴陣以待千禧蟲危機（2023-12-31）](https://www.cna.com.tw/news/ahel/202312295006.aspx)
- **[2]** [國立臺灣歷史博物館典藏：因應公元2000年資訊年序錯亂危機海報（登錄號 2004.028.2621）](https://collections.nmth.gov.tw/CollectionContent.aspx?RNO=2004.028.2621&a=132)
- **[3]** [Anthropic：Discovering cryptographic weaknesses with Claude（2026-07-28）](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
- **[4]** [NIST：Nine Candidates Advance to the Third Round of the Additional Digital Signatures for the PQC Standardization Process（2026-05-14，含 HAWK 撤回附註）](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)
- **[5]** [集保電子雙月刊第 285 期：集保因應金融業的量子挑戰及後量子密碼遷移策略（115 年 4 月）](https://www.tdcc.com.tw/portal/zh/publication/special/285)
- **[6]** Peter de Jager〈Doomsday 2000〉，《Computerworld》1993-09-06。[轉載全文](https://groups.google.com/g/comp.infosystems.gis/c/CrVJnlyGILQ)另見[倫敦大學學院保存的通訊第 6 篇（網頁存檔）](https://web.archive.org/web/20060521172459/http://www0.cs.ucl.ac.uk/research/renoir/newsletter/backissues/renl22)。
- **[7]** [美國參議院 Y2K 特別委員會最終報告：Y2K Aftermath – Crisis Averted（2000-02-29）](https://www.govinfo.gov/content/pkg/GOVPUB-Y1_3-PURL-LPS90964/pdf/GOVPUB-Y1_3-PURL-LPS90964.pdf)
- **[8]** [美國 GAO：Year 2000 Computing Challenge: Lessons Learned Can Be Applied to Other Management Challenges（GAO/AIMD-00-290，2000-09-12）](https://www.govinfo.gov/content/pkg/GAOREPORTS-AIMD-00-290/html/GAOREPORTS-AIMD-00-290.htm)
- **[9]** [NIST：NIST Releases First 3 Finalized Post-Quantum Encryption Standards（2024-08-13）](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- **[10]** [NIST：NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption（2025-03-11）](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)
- **[11]** [NIST：NIST Report Provides Guidelines for Transition to Post-Quantum Cryptography Standards（2026-10-27）](https://www.nist.gov/news-events/news/2026/10/nist-report-provides-guidelines-transition-post-quantum-cryptography)
- **[12]** [CIRG：Initial Assessment of Anthropic’s Findings on Lattice Cryptography（2026-11-30）](https://cirg.org/statements/1/)
- **[13]** [Nature 新聞：Anthropic releases quantum code-breaking algorithm — but the Internet is safe for now（2026-12-01）](https://www.nature.com/articles/d41586-026-03913-3)
- **[14]** [arXiv:2612.00760：Post-AI Cryptography: Is Cryptographic Security Ready for AI-Driven Cryptanalysis?（預印本，2026-12-01）](https://arxiv.org/abs/2612.00760)
- **[15]** [金管會主管法規查詢系統：金融業後量子密碼遷移參考指引（民國 115 年 6 月 17 日，指引全文為頁面附件）](https://law.fsc.gov.tw/LawContent.aspx?id=GL004329)
- **[16]** [金管會新聞稿：金管會發布「金融業後量子密碼遷移參考指引」 引導金融機構強化量子風險整備（2026-06-18）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606180001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0%2C2)
- **[17]** [Michele Mosca：Cybersecurity in an Era with Quantum Computers: Will We Be Ready?，《IEEE Security & Privacy》16(5)，2018](https://doi.org/10.1109/MSP.2018.3761723)
- **[18]** [數位發展部資通安全署：資通安全網路月報（115年7月）](https://moda.gov.tw/ACS/press/report/20430)
- **[19]** [NIST IR 8547：Transition to Post-Quantum Cryptography Standards（定稿，2026 年 10 月）](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)（2026-12-30 起，演算法狀態與日期以 [25]、[26] 為準）
- **[20]** [NIST CSWP 39-upd1：Considerations for Achieving Crypto Agility: Strategies and Practices（2026-06-29）](https://www.nist.gov/publications/considerations-achieving-crypto-agility-strategies-and-practices-0)
- **[21]** [NIST CSRC：CSWP 39upd1 出版紀錄（初版 2025-12-19，2026-06-29 更新）](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)
- **[22]** [AWS KMS 開發者指南：Using hybrid post-quantum TLS with AWS KMS](https://docs.aws.amazon.com/kms/latest/developerguide/pqtls.html)
- **[23]** [OWASP CycloneDX（ECMA-424）專案頁](https://owasp.github.io/www-project-cyclonedx/)
- **[24]** [Ecma International：ECMA-424 CycloneDX Bill of materials specification](https://ecma-international.org/publications-and-standards/standards/ecma-424/)
- **[25]** [NIST CSRC：Accelerating Cryptographic Algorithm Transition Timelines（2026-12-30）](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- **[26]** [NIST CSRC：Cryptographic Algorithm Transition Timelines（2026-12-30 更新）](https://csrc.nist.gov/projects/crypto-transitions/timelines)
- **[27]** [NIST：USG Follow-Up Joint Statement on Post Quantum Cryptography（ODNI、ONCD、NSA、CISA、NIST，2026-12-30）](https://www.nist.gov/news-events/news/2026/12/usg-follow-joint-statement-post-quantum-cryptography)
- **[28]** [NIST CSRC：crypto-status.json（dataset version 0.1.0）](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.json)
- **[29]** [NIST CSRC：crypto-status.csv](https://csrc.nist.gov/csrc/media/Projects/crypto-transitions/data/crypto-status.csv)
- **[30]** [NIST CSRC：SP 800-131A Rev. 3（Initial Public Draft，2024-10-21）](https://csrc.nist.gov/pubs/sp/800/131/a/r3/ipd)
- **[31]** [NIST CSRC：SP 800-186, Recommendations for Discrete Logarithm-based Cryptography: Elliptic Curve Domain Parameters（2023-02-03）](https://csrc.nist.gov/pubs/sp/800/186/final)
- **[32]** [NIST IR 8547 初稿 PDF（2024 年 11 月）](https://nvlpubs.nist.gov/nistpubs/ir/2024/NIST.IR.8547.ipd.pdf)
- **[33]** [NIST CSRC：FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard（2024-08-13）](https://csrc.nist.gov/pubs/fips/203/final)
- **[34]** [NIST CSRC：FIPS 204, Module-Lattice-Based Digital Signature Standard（2024-08-13）](https://csrc.nist.gov/pubs/fips/204/final)
- **[35]** [NIST CSRC：FIPS 205, Stateless Hash-Based Digital Signature Standard（2024-08-13）](https://csrc.nist.gov/pubs/fips/205/final)
- **[36]** [NIST CSRC：Post-Quantum Cryptography 專案頁](https://csrc.nist.gov/projects/post-quantum-cryptography)
- **[37]** [NIST CSRC：Post-Quantum Cryptography FAQs](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)
- **[38]** [The White House：National Security Memorandum on Promoting United States Leadership in Quantum Computing While Mitigating Risks to Vulnerable Cryptographic Systems（NSM-10，2022-05-04）](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/)
- **[39]** [RFC 9954：Hybrid Key Exchange in TLS 1.3（IETF，2026 年 7 月）](https://www.rfc-editor.org/rfc/rfc9954.html)
- **[40]** [RFC 10024：Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3（IETF，2026 年 8 月）](https://www.rfc-editor.org/rfc/rfc10024.html)
- **[41]** [Google Security Blog：A new path for Kyber on the web（2024-09-13）](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html)
- **[42]** [Cloudflare Blog：State of the post-quantum Internet in 2025（2025 年 10 月）](https://blog.cloudflare.com/pq-2025/)
- **[43]** [Mozilla Blog：Accelerating Mozilla's post-quantum cryptography transition（2026-12-03）](https://blog.mozilla.org/en/mozilla/post-quantum-transition/)
- **[44]** [Google：Keeping HTTPS Connections Safe in Chrome（2026-12-11 更新）](https://blog.google/security/keeping-https-connections-safe-in-chrome/)
- **[45]** [Cloudflare Blog：Ahead of the deadline: how Cloudflare is upgrading your domain's cryptography（2026-12-11）](https://blog.cloudflare.com/pq-your-domain/)
- **[46]** [Signal Blog：Quantum Resistance and the Signal Protocol（PQXDH）](https://signal.org/blog/pqxdh/)
- **[47]** [Apple Security Research：iMessage with PQ3: The new state of the art in quantum-secure messaging at scale](https://security.apple.com/blog/imessage-pq3/)
- **[48]** [BIP 360：Pay-to-Merkle-Root (P2MR)（Draft）](https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki)
- **[49]** [數位產業署：數產署攜手後量子資安產業聯盟發布「後量子密碼遷移指引」（2025-04-16）](https://moda.gov.tw/ADI/news/latest-news/16090)
- **[50]** [中央社：資安署：拚年底發布政府後量子密碼遷移策略 助盤點評估（2026-12-04）](https://www.cna.com.tw/news/afe/202612040272.aspx)
