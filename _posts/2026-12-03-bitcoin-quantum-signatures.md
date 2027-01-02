---
title: "比特幣急跌，錢包被破解了嗎？為什麼只換 SHA-256 擋不住冒簽"
seo_title: "比特幣急跌與量子風險：開發者賣幣代表什麼？為什麼換 SHA-256 無法防止交易冒簽"
date: 2026-12-03
last_modified_at: 2027-01-02
published: true
categories: [technical]
tags: [bitcoin, quantum-computing, cryptography, taproot]
layout: article
cover_image: /assets/img/linkedin/bitcoin-quantum-signatures.jpg
cover_alt: "史旺姬用放大鏡核對比特幣交易單上的印記，另一手扶住滑落的透明區塊，後方懸著金色的量子電腦冷卻裝置。"
hero_image: true
use_glightbox: true
cta_context: web3
related_posts:
  - rwa-infrastructure-hsm-pqc
  - ai-agent-wallet-permission-boundaries
  - claude-code-hot-wallet
description: "追查比特幣急跌與開發者賣幣的來源，再讀中本聰的兩篇論壇原文，看懂量子電腦威脅哪個環節，以及舊錢包如何升級。"
keywords: 比特幣,量子電腦,SHA-256,數位簽章,Taproot,後量子密碼學,BIP 360,史旺基
---

12 月 3 日下午，一位正在幫比特幣設計抗量子收款方式的開發者說，他也賣了幣。到了台灣時間晚上九點多，Bitstamp 上一枚比特幣約值 5.24 萬美元，早上八點還有 5.89 萬。Hunter 後來解釋，這筆錢準備付四天後的帳款，他手裡沒有內幕消息。若想知道錢包安不安全，還得往上游追：Cloudflare 收到的密碼學簡報，究竟公開了什麼？[[1]](https://x.com/cryptoquick/status/2128390215463293293)[[2]](https://x.com/cryptoquick/status/2128394022469468477)[[3]](https://x.com/cryptoquick/status/2128358312773357768)[[4]](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=3600&limit=14&start=1796256000&end=1796306399)

**截至 2026 年 12 月 3 日，這波消息裡沒有公開、可驗證的證據顯示，有人已用 AI 或量子電腦從比特幣公鑰算出私鑰。** 如果有一天真的做得到，只換掉 SHA-256 也保不住那筆錢。原因很具體：礦工按新規則記帳時，一筆用失守私鑰簽出的轉帳，照樣能通過舊簽章規則的檢查。要擋住冒簽，得讓網路接受能抵抗這類攻擊的新簽章，也讓原持有人趁舊鑰匙還能證明控制權時，把款項移過去。[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[6]](https://bips.dev/360/)[[7]](https://web.archive.org/web/20260612142616/https://research.google/pubs/securing-elliptic-curve-cryptocurrencies-against-quantum-vulnerabilities-resource-estimates-and-mitigations/)[[8]](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li>換掉 SHA-256，仍不能辨認冒用的簽名。中本聰六月談怎麼接續帳本，七月談持有人怎麼把款項搬到更強的簽章之下。</li>
    <li>收款方式會改變公鑰公開的時間。首次使用的 P2WPKH 收款時先寫入公鑰的雜湊，花錢的交易一廣播就會公開公鑰。Taproot 則在收款時已公開輸出公鑰。</li>
    <li>評估量子新聞，先看研究針對哪一套演算法、用了什麼設備。評估錢包升級，再問新規則何時生效、舊款項怎麼搬。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">從今天的賣壓讀回兩串舊問答</span><ol class="article-toc-items">
      <li><a href="#market">開發者賣了多少？那天幣價跌了多少？</a></li>
      <li><a href="#briefing">Cloudflare 聽過簡報，Cameron 為什麼仍然質疑？</a></li>
      <li><a href="#hash">六月：中本聰想保住哪一本帳？</a></li>
      <li><a href="#july">七月：誰還能證明這筆錢是他的？</a></li>
      <li><a href="#keys">跟著兩筆書款，看公鑰何時公開</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">十六年後，怎麼讀量子新聞</span><ol class="article-toc-items">
      <li><a href="#posts">馬斯克的三則貼文各自在回誰？</a></li>
      <li><a href="#evidence">論文裡的「幾分鐘」從哪裡來？</a></li>
      <li><a href="#upgrade">錢包更新後，舊款項怎麼辦？</a></li>
    </ol></li>
  </ol>
</nav>

## 開發者賣了多少？那天幣價跌了多少？ {#market}

台灣時間下午 1 點 11 分，Bit Paine 在 X 說，自己剛賣了約一半的比特幣。他說比特幣原本占個人淨資產的大部分，如果真出現嚴重漏洞，家人未來半年到一年的生活可能受影響。他也交代，自己的消息來源和讀者一樣，都是這幾天公開看到的資訊。[[9]](https://x.com/BitPaine/status/2128356400552374419)

約八分鐘後，**Hunter Beast** 引用這則貼文，說自己也剛賣了。他是 BIP 360 三位共同作者之一，寫的正是後面會談到的抗量子收款提案。他給的理由很生活化：「I live on bitcoin and can't risk the volatility.」他靠比特幣過日子，承受不起這種波動。他還說，也許根本沒事，自己照著新聞交易，睡醒反而會發現賠了錢。下午 2 點 16 分，他又形容賣出的量不大。**「約一半」出自 Bit Paine；Hunter 這兩則貼文都沒有交代賣了幾枚或占持倉多少。**[[3]](https://x.com/cryptoquick/status/2128358312773357768)[[10]](https://x.com/cryptoquick/status/2128372864051286426)[[6]](https://bips.dev/360/)

下午 3 點 25 分，Hunter 補上了一個報價圖上看不到的細節：這筆錢原本留著付業務開銷。四天後，如果帳單仍要求用比特幣付款，他可能就得把錢換回來。3 點 40 分，他又寫明自己沒有內幕消息。對一個四天後要付帳的人，「我能不能承受這四天的波動」和「我能不能證明簽章已遭破解」，本來就會有不同的答案。[[1]](https://x.com/cryptoquick/status/2128390215463293293)[[2]](https://x.com/cryptoquick/status/2128394022469468477)

當天的波動到底多大？我取 Bitstamp 比特幣兌美元現貨的 14 根小時線，從台灣時間 08:00 算到 21:59，再對照 Hunter 發文那一分鐘的成交紀錄。每個數字都來自同一個市場。[[11]](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=60&limit=1&start=1796275080&end=1796275139)[[4]](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=3600&limit=14&start=1796256000&end=1796306399)

| 台灣時間（12 月 3 日） | 每枚比特幣的美元價格 |
| --- | ---: |
| 08:00 起這一小時的開盤價 | 58,864.75 |
| 13:18 這一分鐘的收盤價（Hunter 發文時段） | 58,348.32 |
| 20:00 至 20:59 的最低價，也是這 14 小時內最低 | 50,713.05 |
| 21:00 至 21:59 的收盤價 | 52,398.77 |

從 08:00 到 Hunter 發文那一分鐘收盤，價格約跌 0.88%；從那一分鐘收盤到 21:59，才又跌約 10.20%。這裡對照的是**貼文時間**，Hunter 的成交時間和成交價都沒有公開。從早上第一筆到晚上九點這一小時收盤，跌幅約 **11.0%**；中途低點比早上的開盤價低約 **13.85%**。路透社當天的採訪記錄了交易人士對密碼安全的焦慮；受訪者對價格的解讀，不能代替對比特幣簽章的測試。從價格可以量出波動有多大，從 Hunter 的發言可以知道他為什麼受不了這種波動。要判斷錢包是否真的失守，還缺另一種證據：能否在比特幣實際採用的簽章規則下，做出原持有人沒有授權、節點卻會接受的轉帳？[[4]](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=3600&limit=14&start=1796256000&end=1796306399)[[12]](https://new.streetinsider.com/Reuters/Crypto%2Bprices%2Bsink%2Bas%2BUS%2Btech%2Bcompanies%2Bsound%2Bquantum-security%2Balarm/27430181.html)

## Cloudflare 聽過簡報，Cameron 為什麼仍然質疑？ {#briefing}

在 Hunter 賣幣前約兩小時，Cloudflare 執行長 Matthew Prince 已經把話說得很重。台灣時間上午 11 點 25 分，他證實公司聽過簡報，認為事態重要，現階段無法公開所有細節。他催促各界加快更換密碼技術，甚至提議用「後 AI」形容這次遷移。11 點 41 分，有讀者追問哪些系統要注意，他的回覆用了一個關鍵字：**Assume**。他要防守的人先把使用 RSA 或橢圓曲線密碼的系統都納入評估。貼文沒有列出哪條曲線、哪種參數已失守，也沒有給出破解私鑰所需的設備和時間。[[13]](https://x.com/eastdakota/status/2128329678633287903)[[14]](https://x.com/eastdakota/status/2128333858798186982)

到了晚上，催促升級已經變成一個能檢驗的公司承諾。**20:13，Cloudflare 發布正式計畫，把自家全面遷移到後量子密碼的目標從 2029 年提前至 2027 年。** 這是它調整產品、憑證及身分驗證系統的期限。網路服務商可以替自己排工程時程，它無法替比特幣節點決定哪一天改收新簽章。[[15]](https://blog.cloudflare.com/project-quantum-leap/)

20:37，Cameron Winklevoss 引用 Prince 那句關於 RSA 與橢圓曲線的回覆，揶揄他在講大家早就知道的事。他指的是 Shor 在 1994 年提出的演算法：如果有足夠大的容錯量子電腦，這些公鑰系統依賴的數學難題就會變得可解。Cameron 講清楚了哪一部分是三十多年前的知識；但這也無法告訴我們，今天閉門簡報裡究竟多了什麼。Prince 已另行說明，簡報與前一天公開的格密碼研究是兩件事。[[16]](https://x.com/cameron/status/2128468604580405294)[[17]](https://x.com/eastdakota/status/2128344665791598969)

**我的判斷是：升級的急迫性有根據，預言比特幣即將被破解，證據仍不足。** 美國三個政府機構確實證實有企業揭露新發現，當時的評估則是尚無立即且廣泛的威脅。對 Cloudflare，光是換完一整套系統需要時間，就足以解釋為什麼要現在動手。對持有比特幣的人，會讓我改變判斷的，是可獨立驗證的結果，說清楚發現是否適用於比特幣的 secp256k1 曲線，以及用現有設備能否在有意義的時間內冒簽。市場可以先為未知的風險重新定價，這幾則公開發言還沒有交出那份證據。[[8]](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)[[15]](https://blog.cloudflare.com/project-quantum-leap/)

**2026-12-30 後續補充**：ODNI、ONCD、NSA、CISA 與 NIST 在 2026 年 12 月 30 日發布接續 12 月 2 日的聯合聲明，NIST 同步把 P-256、Ed25519 等小於 384 位元的橢圓曲線提前列為 deprecated（2028-01-01 起不得用於新簽章或新金鑰建立）。不過截至 2027-01-02，NIST 演算法狀態頁與可下載資料表裡**沒有點名 `secp256k1` 或比特幣**，公開來源也仍未揭露可驗證的冒簽方法。`SP 800-186` 記載 `secp256k1` 為 128 位元安全強度、與 P-256 同級，但能否直接套用同一時程僅屬推論，且公鏈不在 NIST 規範對象內。完整的狀態矩陣、演算法分類與最新部署進度，詳見[《Y2K 與後量子遷移》的 2026-12-30 補充段]({{ '/technical/y2k-crypto-agility/#nist-2026-12-30-update' | relative_url }})。[[38]](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)[[39]](https://csrc.nist.gov/projects/crypto-transitions/timelines)[[40]](https://csrc.nist.gov/pubs/sp/800/186/final)

## 中本聰想保住哪一本帳？ {#hash}

2010 年 6 月 14 日，比特幣論壇的 lachesis 開了一串討論。他說，一位數學家朋友提醒他，很少有雜湊演算法能撐過十年。於是他問大家：假如 SHA-256 明天就被破解，比特幣怎麼辦？有人提議換算法，有人擔心舊交易會不會跟著失效。到了第六樓，署名 satoshi 的中本聰才進來回話。十六年後，Crypto Rover 又把他的回覆帶回 X 上。[[18]](https://x.com/cryptorover/status/2128393032466923759)[[19]](https://bitcointalk.org/index.php?topic=191.msg1585#msg1585)

我順著那篇舊文往下讀，找到另一串接續的問答。第一個人想保住大家共同記下的那本帳；第二個人追問，即使帳本保住了，怎麼知道來花錢的還是原來的主人？要讀懂今天的量子新聞，得從這兩位讀者各自擔心的事講起。[[20]](https://bitcointalk.org/index.php?topic=202.msg2133#msg2133)

要看懂第六樓，先想像你剛打開錢包，背後有一台電腦在核對大家傳來的帳本。它怎麼知道手上這一頁，接的是昨天大家認定的上一頁？比特幣把這份核對工作交給雜湊：把一段資料算成固定長度的摘要，資料哪怕只改一點，算出的摘要通常就完全不同。每個區塊都帶著前一個區塊標頭的摘要，節點可以沿著這串摘要往回核對。

中本聰先給了一個當時的判斷：除非出現重大的破解突破，他認為 SHA-256 可以撐上數十年。接著他才回答那個「萬一」：假如 SHA-256 突然全面失效，參與者可以先對出事前的帳本達成共識，固定那段歷史，再用新的雜湊繼續記帳。若弱點逐漸顯現，就有時間約定從某個區塊起換雜湊算法，並用新算法記下舊區塊的摘要。兩條路都有一個先決條件：人得同意從哪裡接下去。[[19]](https://bitcointalk.org/index.php?topic=191.msg1585#msg1585)[[21]](https://developer.bitcoin.org/devguide/block_chain.html)

<figure>
  <a class="portfolio-lightbox" data-type="image" data-gallery="satoshi-posts" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/satoshi-june.jpg' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/satoshi-june.jpg' | relative_url }}" alt="BitcoinTalk 第 6 樓的論壇截圖，左欄是 satoshi，貼文日期是 2010 年 6 月 14 日。節錄句說明雜湊若逐漸失效，可以有序地更換。"></a>
  <figcaption>圖中原句譯意：「如果雜湊是逐漸失效的，我們就可以有秩序地轉換到新的雜湊函數。」圖取自 <a href="https://x.com/cryptorover/status/2128393032466923759">Crypto Rover 分享的 BitcoinTalk 第 6 樓截圖</a>，節錄作者欄、日期與原句。<a href="https://bitcointalk.org/index.php?topic=191.msg1585#msg1585">閱讀完整討論串</a></figcaption>
</figure>

連「雜湊被破解」都得多問一句。找出**任意兩份**摘要相同的資料，叫碰撞；給定**某個摘要**，要求找出符合它的輸入，叫找原像。挖礦的題目又不同：礦工嘗試不同區塊標頭，只要算出的數值不高於當時的門檻就合格。假設你要偷換昨天那一頁，卻想保留後面所有頁指向它的摘要。原來的頁面已經固定，你得另外找一頁內容不同、摘要卻與它一模一樣。這叫找「第二原像」，比任選兩頁來湊成一對碰撞多了一個限制。[[22]](https://csrc.nist.gov/glossary/term/second_preimage_resistance)[[21]](https://developer.bitcoin.org/devguide/block_chain.html)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="bitcoin-quantum" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/hash-questions.svg' | relative_url }}"><img width="840" height="427" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/hash-questions.svg' | relative_url }}" alt="碰撞可以任選兩份資料，找原像須命中指定摘要，挖礦只須讓數值落在門檻以內。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="bitcoin-quantum-mobile" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/hash-questions-mobile.svg' | relative_url }}"><img width="400" height="646" loading="lazy" decoding="async" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/hash-questions-mobile.svg' | relative_url }}" alt="碰撞可以任選兩份資料，找原像須命中指定摘要，挖礦只須讓數值落在門檻以內。" class="img-fluid"></a>
  <figcaption>讀圖時先遮住答案，看每一題事先給了什麼。目標能不能自己挑，會改變題目的難度。</figcaption>
</figure>

### 論文寫「39 輪」，能換算成破解進度嗎？

SHA-256 在處理每一塊資料時，會重複混合資料 64 輪，這個數字寫在標準裡。2026 年 11 月的一篇預印本研究另一個版本：把輪數縮減到 39，再估算找到一對碰撞要花多少計算。兩個數字放在一起，先看它們各自回答什麼。[[23]](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf)[[24]](https://arxiv.org/abs/2611.38903)

| 比較的是 | 39 輪研究版本 | 64 輪標準版本 |
| --- | --- | --- |
| 誰決定輪數？ | 論文作者限定的研究條件 | SHA-256 規格 |
| 能讀出什麼？ | 在縮短版本中，作者估算碰撞的成本 | 正式運作時，每塊資料必須走完的輪數 |
| 能算出「破解幾成」嗎？ | 輪數只描述改了多少步驟 | 剩餘步驟的難度並不按比例增加 |

「39 除以 64」算得出一個百分比，卻回答不了破解要等多久。即使有一天有人展示完整版本的一對碰撞，讀者仍得回到上圖，問那對資料能不能用來替換**已經指定**的那個區塊。

再回到礦工手上那個區塊。要替它找到合格的數值，理論上可以用一種叫 Grover 的量子搜尋法。假設一般搜尋平均要試一萬次才命中，理想量子搜尋需要的次數大約是百次這個量級。這個平方根關係說的是搜尋步驟，換算成礦機跑幾秒，還得比較每一步的實際耗時及平行運算能力。即使某個礦工真的更快找到合格區塊，其他節點仍會檢查裡面的交易是否有權花那筆錢。[[21]](https://developer.bitcoin.org/devguide/block_chain.html)[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[25]](https://csrc.nist.gov/Projects/post-quantum-cryptography/faqs)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="bitcoin-quantum" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/signature-and-mining.svg' | relative_url }}"><img width="840" height="273" loading="lazy" decoding="async" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/signature-and-mining.svg' | relative_url }}" alt="交易簽章用來核對花錢授權，區塊標頭的雜湊用來核對挖礦門檻。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="bitcoin-quantum-mobile" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/signature-and-mining-mobile.svg' | relative_url }}"><img width="400" height="415" loading="lazy" decoding="async" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/signature-and-mining-mobile.svg' | relative_url }}" alt="交易簽章用來核對花錢授權，區塊標頭的雜湊用來核對挖礦門檻。" class="img-fluid"></a>
  <figcaption>同一筆付款要過兩種檢查。提高出塊速度，不會替一筆欠缺授權的交易補上有效簽名。</figcaption>
</figure>

## 七月，有人追問：誰還能證明這筆錢是他的？ {#july}

六月的答覆很快就碰上一個難題。6 月 27 日，在另一串名叫《Major Meltdown》的討論裡，中本聰貼回自己那篇答覆。7 月 1 日，開串的 llama 接著問：雜湊壞了，還能靠簽名認出有權花錢的人；如果連簽名都可能被冒用，即使大家同意最後一個有效區塊，接下來怎麼辦？量子電腦就是 llama 當時提出的一種可能。

7 月 10 日，中本聰在第十二樓承認，如果簽章突然失效，這個質疑成立。如果弱點逐步顯現，他設想了另一條路：持有人第一次執行升級版錢包時，軟體建立一筆**付給自己**的交易。舊規則還認得你的簽名，就能准許這筆錢搬家；新收款則約定，下次要用更強的簽章才能花。這是當年的構想。[[20]](https://bitcointalk.org/index.php?topic=202.msg2133#msg2133)

<figure>
  <a class="portfolio-lightbox" data-type="image" data-gallery="satoshi-posts" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/satoshi-july.jpg' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/satoshi-july.jpg' | relative_url }}" alt="BitcoinTalk 第 12 樓的論壇截圖，左欄是 satoshi，貼文日期是 2010 年 7 月 10 日。節錄句描述升級軟體後改用更強簽章的構想。"></a>
  <figcaption>圖中原句譯意：「第一次執行升級版軟體時，軟體會用更強的新簽章演算法，替你持有的所有款項重新簽名。」圖取自 <a href="https://web.archive.org/web/20260820080905/https://bitcointalk.org/index.php?topic=202.msg2133#msg2133">Internet Archive 保存的 BitcoinTalk 原頁</a>，節錄第 12 樓的作者欄、日期與原句。<a href="https://bitcointalk.org/index.php?topic=202.msg2133#msg2133">閱讀完整討論串</a></figcaption>
</figure>

## 收款時，別人看得到哪把公鑰？ {#keys}

假設你賣了兩本二手書，兩個買家各付一筆比特幣。錢包首頁會把兩筆加成一個餘額，可是帳本仍分別記著兩筆還沒花掉的收款。每一筆在帳本上都留有支出條件。常見條件用一對數學上相關的鑰匙：你保管的**私鑰**負責簽名，**公鑰**讓任何節點都能驗證。傳統交易用的 ECDSA 和 Taproot 用的 Schnorr，簽名規則不同，但都依賴同一條叫 secp256k1 的橢圓曲線。假如日後有足夠強的容錯量子電腦，Shor 演算法威脅的就是從公鑰回推出私鑰這道難題。[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[26]](https://bips.dev/341/)[[6]](https://bips.dev/360/)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="bitcoin-quantum" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/public-key-visibility.svg' | relative_url }}"><img width="840" height="350" loading="lazy" decoding="async" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/public-key-visibility.svg' | relative_url }}" alt="首次收款時，P2PK 和 Taproot 都公開公鑰，P2WPKH 在這筆輸出先公開公鑰的雜湊。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="bitcoin-quantum-mobile" href="{{ '/assets/img/technical/bitcoin-quantum-signatures/public-key-visibility-mobile.svg' | relative_url }}"><img width="400" height="530" loading="lazy" decoding="async" src="{{ '/assets/img/technical/bitcoin-quantum-signatures/public-key-visibility-mobile.svg' | relative_url }}" alt="首次收款時，P2PK 和 Taproot 都公開公鑰，P2WPKH 在這筆輸出先公開公鑰的雜湊。" class="img-fluid"></a>
  <figcaption>看的是這筆收款寫進鏈上的資料。同一把公鑰若早已在別處公開，就要把那段歷史一起算進去。</figcaption>
</figure>

先假設兩個買家付到不同的地址，各用一把從未公開的金鑰。第一筆用 P2WPKH（常見的隔離見證收款方式），帳本先記下公鑰的雜湊。等你花它，交易一廣播到網路上就會帶出公鑰和簽章，這時可能還在等礦工把交易收入區塊。第二筆用 Taproot（P2TR），收款時帳本便已記下可驗證簽章的**輸出公鑰**。Taproot 能隱藏部分備用的支出條件，輸出公鑰本身卻公開可見。早期直接付給公鑰的 P2PK，也從收款時起就公開公鑰。[[27]](https://bips.dev/141/)[[26]](https://bips.dev/341/)[[6]](https://bips.dev/360/)

換個情節：第二個買家來問帳號，你直接把第一個 P2WPKH 地址再貼一次。過幾天，你只花掉第一筆書款。第一筆用過的公鑰已隨交易公開，第二筆即使一直沒動，也沿用同一把鑰匙。已經花掉的那筆沒有餘額可再花；值得留意的是**仍由同一把鑰匙控制的其他款項**。[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[27]](https://bips.dev/141/)[[6]](https://bips.dev/360/)

## 馬斯克的三則貼文各自在回誰？ {#posts}

把時間撥回 2026 年 12 月 3 日。Alvaro Cintas 在 X 上把幾件事串在一起：早已知道的量子演算法、2024 年公布的後量子標準、近來 AI 輔助的數學研究，以及企業呼籲加快遷移的聲明。我認同他最後提出的要求：系統要留得下更換演算法的空間。至於今天要換哪一把鎖，就得回去看他引用的文件。[[28]](https://x.com/dr_cintas/status/2128360832358641836)[[29]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)

同一天下午，馬斯克發了三則很容易被剪在一起的貼文。把他各自回應的對象放回來，意思清楚得多（以下為台灣時間）。

- **13:18，他附上美國國家安全局（NSA）公告**，並寫下「Older protocols are no longer secure.」這是馬斯克對舊協定的評語。公告本身要求美國國家安全系統加快遷移，提到有人會先蒐集密文，等將來再解密。我的讀法是：前者要保住一封信的內容；回到比特幣，要保住的則是只有持有人能批准那筆付款。[[30]](https://x.com/elonmusk/status/2128358091607642482)[[31]](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- **14:17，他引用 Grok 對比特幣的比喻**，寫「Ur btc is safe (for now) 😂」。關於 BTC 的那句玩笑出自這裡。這則貼文沒有附設備、測試方法或結果。[[32]](https://x.com/elonmusk/status/2128373091260633307)
- **14:32，他回 Vitalik Buterin「💯🤣」**。Vitalik 在原串要求公開研究，至少說明受影響的演算法及程度，還拿科幻片裡政府隱瞞外星人的橋段開玩笑。兩個表情落在這段資訊公開的討論裡。[[33]](https://x.com/elonmusk/status/2128376918789566559)[[34]](https://x.com/VitalikButerin/status/2128284044098220408)

## 論文裡的「幾分鐘」從哪裡來？ {#evidence}

2026 年 Google Quantum AI 等研究者對 256 位元橢圓曲線做了一次資源估算。他們假設採用超導量子位元、平面連接、實體錯誤率為千分之一，再把錯誤更正的成本算進去。在這組條件下，論文估出少於 50 萬個實體量子位元、分鐘等級的運算時間。「幾分鐘」回答的是符合條件的機器要跑多久。比特幣平均約十分鐘出一個區塊，一筆交易實際多久被收錄卻沒有固定答案。回想那筆書款：交易已廣播、公鑰已亮出來，收款人仍在等確認。研究者關心分鐘級的運算，正因為這兩段時間可能重疊。這是比較兩個時間尺度的估算，研究團隊並沒有用這台機器從比特幣交易取回私鑰。[[21]](https://developer.bitcoin.org/devguide/block_chain.html)[[7]](https://web.archive.org/web/20260612142616/https://research.google/pubs/securing-elliptic-curve-cryptocurrencies-against-quantum-vulnerabilities-resource-estimates-and-mitigations/)

這次新聞裡還有另一種「快」：企業希望加快部署。Anthropic 在台灣時間 12 月 3 日上午發布八家公司（包括 Cloudflare、Google 和 OpenAI）的聯合聲明，呼籲組織盡速遷移到 NIST 的後量子標準。這就是 Cintas 引用的聲明。八家公司公開承諾協助遷移，與八家公司各自驗證過某種破解方法，是兩件分量完全不同的事。[[35]](https://x.com/AnthropicAI/status/2128328091781226844)[[28]](https://x.com/dr_cintas/status/2128360832358641836)

按文件刊載日期，11 月 30 日，密碼學事件審查小組（Cryptography Incident Review Group，CIRG）評估了 Anthropic 公開的格密碼研究。研究提出一種量子演算法，分析某些格上的數學問題。格可以想成許多格點按固定規則排列；這一類數學問題是 NIST 兩項後量子標準的基礎，一項用來建立共享金鑰（ML-KEM），另一項用來簽章（ML-DSA）。比特幣簽章依賴的是另一種數學結構：橢圓曲線。依小組評估，新方法在問題規模以特定方式放大時展現理論優勢，但套進現行 ML-KEM、ML-DSA 標準的實際參數，計算量比已知最佳方法還大。這裡的 AI 參與數學研究；執行研究中討論的量子運算，仍然需要硬體。[[36]](https://cirg.org/statements/1/)

## 錢包更新後，舊款項怎麼辦？ {#upgrade}

「後量子」指的是為抵抗量子攻擊設計的密碼方法，一般電腦就能用。美國國家標準暨技術研究院（NIST）在 2024 年定案的首批三項標準中，一項用來建立共享金鑰，另外兩項用來簽章。對錢包來說，即使選到合適的新簽章，還有兩關：網路要接受新的支出條件，錢包也得讓人順利把舊款項移過去。[[29]](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[6]](https://bips.dev/360/)

比特幣的 BIP 360 提案讓這個差別很具體。它建議新增一種收款方式 P2MR，沿用 Taproot 把支出條件整理成樹狀的設計，省去直接用輸出公鑰簽名的路徑。這種新格式在收款時只公布整棵樹的摘要，把允許的支出條件固定下來。這能減少公鑰長期暴露的風險。若實際花錢時仍需亮出舊式公鑰，交易廣播到確認之間的短暫空檔，又是另一個要處理的問題。截至 2026 年 12 月 3 日，BIP 360 仍列為草案，本身也沒有定義一套新的後量子簽章。[[6]](https://bips.dev/360/)

還有一份 BIP 361，討論新方式可用之後，舊簽章能否分階段退場。草案先提出限制款項再轉入易受量子攻擊的地址，之後再對舊簽章的支出加設救援條件。它牽涉一個比挑演算法更難回答的問題：多年後才回來的人，還能用什麼資料證明自己有權領回那些錢？把這幾份文件排在一起，就看得出「有標準」、「有提案」和「今天的錢包能用」之間隔了多遠。[[37]](https://bips.dev/361/)

| 文件 | 解決哪一層的問題？ | 截至 2026 年 12 月 3 日 |
| --- | --- | --- |
| NIST 後量子標準 | 規定演算法要怎麼做 | 已公布；比特幣要另訂採用規則 |
| 比特幣 BIP 360 | 新收款方式如何減少公鑰長期公開 | 草案；限於新增的 P2MR 輸出 |
| 比特幣 BIP 361 | 舊簽章怎麼分階段退場 | 資訊性草案；所依賴的後量子簽章提案仍待確定 |

如果我是持有者，看到錢包跳出「已支援新格式」，我會先找發行說明裡的三個答案：網路已經啟用這條規則了嗎？更新後是只有新收款使用它，還是原來的款項也已移動？誰有權簽出搬移舊款項的那筆交易？這三個問題，同樣適合拿去問替你保管資產的服務商。[[5]](https://developer.bitcoin.org/devguide/transactions.html)[[6]](https://bips.dev/360/)

回到那兩筆書款。如果出問題的是區塊的雜湊，六月那條路有用：大家認定舊帳，再換算法繼續記。但如果別人也能替賣家簽名，換了帳本，兩個簽名看起來還是一樣有效。這就是七月那筆「付給自己」的交易為什麼重要：趁舊簽名還分得出誰有權花錢，先替下一次付款換好規則。真正棘手的是多年沒打開的錢包；即使新規則已經上線，也沒有人能代替失聯的持有人簽出那筆交易。[[20]](https://bitcointalk.org/index.php?topic=202.msg2133#msg2133)[[19]](https://bitcointalk.org/index.php?topic=191.msg1585#msg1585)[[7]](https://web.archive.org/web/20260612142616/https://research.google/pubs/securing-elliptic-curve-cryptocurrencies-against-quantum-vulnerabilities-resource-estimates-and-mitigations/)

## 參考資料

- **[1]** [Hunter Beast 解釋四天後可能要付的業務帳款](https://x.com/cryptoquick/status/2128390215463293293)
- **[2]** [Hunter Beast 說明個人持倉與消息來源](https://x.com/cryptoquick/status/2128394022469468477)
- **[3]** [Hunter Beast 自述賣出比特幣的原貼](https://x.com/cryptoquick/status/2128358312773357768)
- **[4]** [Bitstamp 的 BTC／美元逐小時成交紀錄（12 月 3 日台灣時間 08:00 至 21:59）](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=3600&limit=14&start=1796256000&end=1796306399)
- **[5]** [比特幣開發指南：交易與未花費的輸出](https://developer.bitcoin.org/devguide/transactions.html)
- **[6]** [BIP 360 草案：以支出條件的雜湊收款（P2MR）](https://bips.dev/360/)
- **[7]** [Google Quantum AI 等作者的橢圓曲線量子運算資源估算](https://web.archive.org/web/20260612142616/https://research.google/pubs/securing-elliptic-curve-cryptocurrencies-against-quantum-vulnerabilities-resource-estimates-and-mitigations/)
- **[8]** [美國 ONCD、NSA 與 CISA 的聯合聲明](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662453/joint-statement-from-oncd-nsa-and-cisa-on-recent-advances-in-cryptographic-and/)
- **[9]** [Bit Paine 說明自己的減持比例與原因](https://x.com/BitPaine/status/2128356400552374419)
- **[10]** [Hunter Beast 同日下午回應賣出規模](https://x.com/cryptoquick/status/2128372864051286426)
- **[11]** [Bitstamp：Hunter 發文時段的 BTC／美元一分鐘成交紀錄](https://www.bitstamp.net/api/v2/ohlc/btcusd/?step=60&limit=1&start=1796275080&end=1796275139)
- **[12]** [路透社報導美國科技公司的密碼學呼籲與當日賣壓（StreetInsider 轉載）](https://new.streetinsider.com/Reuters/Crypto%2Bprices%2Bsink%2Bas%2BUS%2Btech%2Bcompanies%2Bsound%2Bquantum-security%2Balarm/27430181.html)
- **[13]** [Matthew Prince 說明 Cloudflare 收到閉門簡報](https://x.com/eastdakota/status/2128329678633287903)
- **[14]** [Prince 回覆應把哪些密碼系統納入評估](https://x.com/eastdakota/status/2128333858798186982)
- **[15]** [Cloudflare 公告 Project Quantum Leap 的遷移期限](https://blog.cloudflare.com/project-quantum-leap/)
- **[16]** [Cameron Winklevoss 引用 Prince，回應 Shor 演算法與長期風險](https://x.com/cameron/status/2128468604580405294)
- **[17]** [Prince 區分閉門簡報與前一天的公開研究](https://x.com/eastdakota/status/2128344665791598969)
- **[18]** [Crypto Rover 轉述中本聰舊文](https://x.com/cryptorover/status/2128393032466923759)
- **[19]** [中本聰在 Bitcoin Forum 的第六樓回覆（2010 年 6 月 14 日）](https://bitcointalk.org/index.php?topic=191.msg1585#msg1585)
- **[20]** [中本聰回覆簽章失效後的遷移問題（2010 年 7 月 10 日）](https://bitcointalk.org/index.php?topic=202.msg2133#msg2133)
- **[21]** [比特幣開發指南：區塊鏈與工作量證明](https://developer.bitcoin.org/devguide/block_chain.html)
- **[22]** [NIST 密碼學詞彙：第二原像抗性](https://csrc.nist.gov/glossary/term/second_preimage_resistance)
- **[23]** [NIST 安全雜湊標準 FIPS 180-4，第 6.2.2 節](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf)
- **[24]** [Porechna 等人對 39 輪縮減版 SHA-256 的碰撞成本估算（預印本）](https://arxiv.org/abs/2611.38903)
- **[25]** [NIST 後量子密碼學問答：Grover 搜尋的優勢與限制](https://csrc.nist.gov/Projects/post-quantum-cryptography/faqs)
- **[26]** [BIP 341：Taproot 的收款與支出規則](https://bips.dev/341/)
- **[27]** [BIP 141：隔離見證與 P2WPKH 的支出條件](https://bips.dev/141/)
- **[28]** [Alvaro Cintas 整理後量子密碼學進展](https://x.com/dr_cintas/status/2128360832358641836)
- **[29]** [美國國家標準暨技術研究院發布首批三項後量子密碼標準](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)
- **[30]** [Elon Musk 談升級密碼學](https://x.com/elonmusk/status/2128358091607642482)
- **[31]** [美國國家安全局對國家安全系統的遷移公告](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- **[32]** [Elon Musk 引用 Grok 談比特幣](https://x.com/elonmusk/status/2128373091260633307)
- **[33]** [Elon Musk 回覆 Vitalik Buterin](https://x.com/elonmusk/status/2128376918789566559)
- **[34]** [Vitalik Buterin 談研究公開與負責任揭露](https://x.com/VitalikButerin/status/2128284044098220408)
- **[35]** [Anthropic 發布八家公司的後量子遷移聯合聲明](https://x.com/AnthropicAI/status/2128328091781226844)
- **[36]** [密碼學事件審查小組對 Anthropic 格密碼研究的評估](https://cirg.org/statements/1/)
- **[37]** [BIP 361：後量子遷移與舊簽章退場草案](https://bips.dev/361/)
- **[38]** [NIST CSRC：Accelerating Cryptographic Algorithm Transition Timelines（2026-12-30）](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- **[39]** [NIST CSRC：Cryptographic Algorithm Transition Timelines（2026-12-30 更新）](https://csrc.nist.gov/projects/crypto-transitions/timelines)
- **[40]** [NIST CSRC：SP 800-186, Recommendations for Discrete Logarithm-based Cryptography: Elliptic Curve Domain Parameters（2023-02-03）](https://csrc.nist.gov/pubs/sp/800/186/final)
