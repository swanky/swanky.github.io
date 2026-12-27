---
title: "RWA 是什麼？從黃金存摺到資產上鏈，一文看懂現實世界資產代幣化"
date: 2026-05-31 00:05:00 +0800
last_modified_at: 2026-12-27
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-tokenization-overview.jpg
hero_image: true
seo_title: RWA 是什麼？現實世界資產代幣化完整入門｜2026 趨勢與台灣機會
description: "從資產上鏈的理由、全球規模與五類資產，看懂現實世界資產代幣化，以及台灣面對的機會與挑戰。"
keywords: RWA,現實世界資產,資產代幣化,代幣化,tokenization,區塊鏈,穩定幣,DeFi,STO,Web3,史旺基,Swanky Studio
cover_alt: "夜裡的銀行大廳，打開的金庫裡堆滿金條。一條發光的藍色方塊鏈從金庫流出來，連到一本攤開的大帳本；戴綠色和紅色遮簷帽的兩個小機器人各拿一支筆，在同一本帳上寫字，穿水手服的史旺姬趴在桌邊，用放大鏡看一小塊黃金。"
cta_context: technical
tags: ["RWA", "現實世界資產"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
extra_head: |
  <link rel="stylesheet" href="/assets/css/article-fx.css?v=20261224">
  <link rel="stylesheet" href="/assets/css/article-kit.css?v=20261226">
  <link rel="stylesheet" href="/assets/css/rwa-overview.css?v=20261227">
  <script defer src="/assets/js/article-fx.js?v=20261224"></script>
  <script defer src="/assets/js/rwa-overview.js?v=20261227"></script>
---

過去兩年，我花了大量時間研究 RWA（Real World Assets，現實世界資產）。要跟人解釋「資產代幣化」，我喜歡從一本黃金存摺講起。

假設你在銀行買了 10 公克黃金。銀行替你記上一筆，金條留在金庫。既然電腦早就會記帳，現在又要在區塊鏈上記一筆，**究竟省了誰的工？**

這篇是我整個 [RWA 系列]({{ '/technical/rwa/' | relative_url }})的入口。從這筆黃金出發，看看上鏈能改變哪些事、市場有多大，以及台灣走到了哪裡。

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>黃金、債券、基金和股票，都可以是 RWA。代幣化，是用數位代幣記錄一項資產上的權利，並依規則移轉這項權利。</li>
<li>先查代幣代表什麼權利、誰能接手，以及拿回現金或實物的條件。</li>
<li>券款對付讓交券和付款互為條件。買方仍可能違約，賣方也可能得降價另找買家。</li>
<li>台灣試驗過用央行準備金代幣支援跨機構交割。穩定幣只是可能的付款工具之一。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">把一筆交易拆開看</span>
      <ol class="article-toc-items">
        <li data-plain><a href="#map">先看全貌：10 公克黃金的旅程</a></li>
        <li><a href="#rwa-meaning">RWA 到底是什麼？</a></li>
        <li><a href="#rwa-benefits">為什麼資產要上鏈？</a></li>
        <li><a href="#rwa-rules">誰有資格接手這筆資產？</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">從市場規模看到台灣試驗</span>
      <ol class="article-toc-items">
        <li><a href="#rwa-market">全球市場有多大？</a></li>
        <li><a href="#rwa-assets">五類資產，分別該看什麼？</a></li>
        <li><a href="#rwa-taiwan">台灣站在哪裡？</a></li>
        <li><a href="#rwa-decision">怎麼判斷這筆交易值得上鏈？</a></li>
        <li data-plain><a href="#refs">參考資料</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 先看全貌：10 公克黃金的旅程 {#map}

同一筆買賣，兩家銀行可以各記各的，也可以共用一本帳。按圖上的兩個按鈕，比比看差在哪。

{::nomarkdown}
{% include rwa/fig-way.html %}
{:/nomarkdown}

接下來可以照你的需要讀：

- **第一次聽到 RWA**：從[〈RWA 到底是什麼？〉](#rwa-meaning)往下讀。
- **正在評估要不要做**：先看[〈誰有資格接手這筆資產？〉](#rwa-rules)，再做[最後的三題](#rwa-decision)。
- **想掌握市場和台灣進度**：直接跳到[〈全球市場有多大？〉](#rwa-market)和[〈台灣站在哪裡？〉](#rwa-taiwan)。
{: .rw-go}

## 一、RWA 到底是什麼？ {#rwa-meaning}

黃金、債券、基金，都是這裡說的現實世界資產。**代幣化（tokenization），是用數位代幣記錄一項資產上的權利，並依規則移轉這項權利。**

「權利」兩個字尤其重要。你買的是黃金，還是有權向某家公司請求付款？將來一家公司倒閉，這兩種安排的差別就值得你細讀契約了。

[央行在簡報檔第 6 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}畫出兩種做法。金庫裡已有黃金，鏈上的代幣對應這批黃金，叫「數位孿生」。債券也可以從發行時就把權利記在鏈上，這叫「數位原生」。兩者都能上鏈，發行人該給你什麼，還是得回去看發行條件。

{::nomarkdown}
{% include rwa/fig-two.html %}
{:/nomarkdown}

## 二、為什麼資產要上鏈？ {#rwa-benefits}

回到那 10 公克黃金。假設你找甲銀行買，乙銀行替它保管。甲記了一筆申購，乙有另一套庫存紀錄。兩家銀行得先談妥用哪個時間的報價，還要確認貨和錢都交了。這才有讓雙方共用一本帳的理由。

- **少核對幾次。** 讓銀行讀取同一份報價，把交易條件寫成能自動執行的程式，也就是智能合約。[台銀的黃金存摺實證](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)就把跨行報價和交割放在一起測。
- **把交貨和付款綁在一起。** 拿債券來說，交券和付款互為條件，叫券款對付（Delivery versus Payment，DvP）。如果所有步驟一起完成，少一步就全不生效，這種做法叫「原子交割」。
- **把單位切小。** 假設一筆面額 100 萬元的債券分成 1,000 個等額單位，每單位面額就是 1,000 元。至於你能否只買一個單位，要看銷售資格和最低交易量。
- **讓機器按約定辦事。** 付息日到了，程式能按照指定時點的持有人名單計算利息。發行人得先備妥錢，程式才有錢可付。
{: .rw-why}

DvP 處理的是「券交出去了，錢卻沒收到」這類本金風險。買方沒備足錢，交割仍可能失敗，賣方另找人接手也可能得降價。[國際清算銀行收錄的交割建議第 3.32 至 3.34 段](https://www.bis.org/publications/recommendations-securities-settlement-systems.pdf#page=20)還特別說明，達成 DvP 不必限定兩邊同一秒完成。

{::nomarkdown}
{% include rwa/fig-dvp.html %}
{:/nomarkdown}

## 三、誰有資格接手這筆資產？ {#rwa-rules}

換成受轉讓限制的債券，甲要轉給乙，即使甲的餘額足夠，系統還得回答幾個問題。

- 乙的身分查過了嗎？他有資格持有這一檔債券嗎？
- 這筆餘額有沒有被凍結？誰依哪份文件凍結的？
- 如果乙遺失操作帳戶的金鑰，要怎麼核對身分、恢復權利？
{: .rw-chk}

以太坊的 [ERC-20 代幣標準](https://eips.ethereum.org/EIPS/eip-20)定義查餘額、轉帳和授權等基本功能，沒有規定上面這一整套審查流程。[ERC-3643](https://eips.ethereum.org/EIPS/eip-3643)則把身分登錄、轉帳限制與帳戶復原納入規格。要看這些設計怎麼一路演變，可以讀[〈RWA 代幣化標準演進史〉]({{ '/technical/rwa-standards-evolution/' | relative_url }})。

{::nomarkdown}
{% include rwa/fig-gate.html %}
{:/nomarkdown}

## 四、全球市場有多大？ {#rwa-market}

[央行 2026 年 12 月 10 日簡報檔第 8 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}引述 RWA.xyz 的統計。按圖中口徑，2023 年底的資產代幣化市值為 **17.2 億美元**，2026 年 10 月底為 **390.7 億美元**。把後者除以前者，約為原來的 22.7 倍。這是兩個時點的市值比較，不能當成投資報酬率。

同一頁右邊畫的是**預測**。兩家機構都估了三種情況，從市場低迷到熱絡，中間那一種叫「基礎情境」。同樣看 2030 年的基礎情境，麥肯錫估 1.9 兆美元，花旗估 5.5 兆美元，後者是前者的近三倍。

{::nomarkdown}
{% include rwa/fig-size.html %}
{:/nomarkdown}

讀這類數字，我會先翻註腳。央行演講詞第 3 頁註 8 列出兩份報告。麥肯錫 2024 年 6 月 20 日的〈From Ripples to Waves〉在圖 1 前把基礎情境概括為約 2 兆美元，明列排除加密貨幣與穩定幣。統計範圍沒有對齊，就先別拿某個平台的累計發行量去除以市場某一天的總市值，當成它的市占率。

## 五、五類資產，分別該看什麼？ {#rwa-assets}

我會把付款用的工具和投資標的一起看。這樣比較容易看懂交易雙方在交換什麼，做市場統計時則要分清楚各自的範圍。

<ol class="rw-five">
<li><i class="bi bi-cash-stack" aria-hidden="true"></i><strong>貨幣與支付工具。</strong><p>假如用銀行存款代幣，銀行彼此如何清算？若用穩定幣，又能向誰要求贖回？</p></li>
<li><i class="bi bi-file-earmark-text" aria-hidden="true"></i><strong>債券。</strong><p>誰還本付息？轉手後利息歸誰？可接著看<a href="{{ '/technical/rwa-bond-tokenization/' | relative_url }}">〈債券代幣化〉</a>。</p></li>
<li><i class="bi bi-pie-chart" aria-hidden="true"></i><strong>基金。</strong><p>申購贖回用哪一天的淨值？如果鏈上週末也能轉帳，基金何時能換回現金？</p></li>
<li><i class="bi bi-gem" aria-hidden="true"></i><strong>黃金與大宗商品。</strong><p>保管人是誰？持有人能不能提貨？詳見<a href="{{ '/technical/rwa-gold-tokenization/' | relative_url }}">〈黃金代幣化〉</a>。</p></li>
<li><i class="bi bi-building" aria-hidden="true"></i><strong>股票與不動產。</strong><p>代幣對應股票、房地產本身，還是持有房產的公司股權？哪一本名冊或登記有法律效力？</p></li>
</ol>

## 六、台灣站在哪裡？ {#rwa-taiwan}

台灣有兩組試驗，放在一起看比較清楚。

{::nomarkdown}
{% include rwa/fig-tw.html %}
{:/nomarkdown}

**先看資產。** [金管會在 2024 年 6 月](https://www.fsc.gov.tw/websitedowndoc?file=chfsc%2F202511261010190.pdf&filedisplay=%E6%B0%B8%E7%BA%8C%E7%99%BC%E5%B1%95%E7%9B%AE%E6%A8%99%E8%87%AA%E9%A1%98%E6%AA%A2%E8%A6%96%E5%A0%B1%E5%91%8A_%E9%87%91%E7%AE%A1%E6%9C%83.pdf#page=69)協同集保結算所與金融機構成立 RWA 代幣化小組，分別測試國內債券、外國債券及基金。[集保的說明](https://www.tdcc.com.tw/portal/zh/news/content/4028c0b49b3616c3019c03803d26016b)記載，小組在 2025 年 9 月完成期末報告。

**再看付款。** 依[央行演講詞第 7 至 9 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}，央行、財金公司和銀行在 2024 年測試跨行存款代幣互轉。2025 年，財金公司和集保合作試驗存款代幣與債券代幣交割，銀行間的清算由央行準備金代幣支援。

2026 年央行同意試辦，把銀行存在央行的跨行結算擔保專戶餘額拿出一部分，轉成「跨行結算代幣」。這筆錢有了來處，就看得出來，**跨行清算還有新臺幣穩定幣以外的選擇。**

金融聯盟鏈規劃 2027 年先試辦銀行間的黃金存摺交易。從客戶按下買進，到銀行之間完成付款，詳見[台灣的代幣化清算案例]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})。

## 怎麼判斷這筆交易值得上鏈？ {#rwa-decision}

開頭問，誰省了工？我會請兩家銀行各拿出一張原本要核對的單據。共用帳本之後，哪一張可以省掉？出了差錯，還能不能還原當時的報價、付款與交貨紀錄？如果兩邊照舊各記各的，月底還多對一本鏈上的帳，我會先把上鏈計畫放慢一點。

{::nomarkdown}
{% include rwa/fig-ask.html %}
{:/nomarkdown}

**2026 年 12 月 19 日查核。** 依[央行演講與簡報](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}、[集保紀錄](https://www.tdcc.com.tw/portal/zh/news/content/4028c0b49b3616c3019c03803d26016b)及[交割原則](https://www.bis.org/publications/recommendations-securities-settlement-systems.pdf#page=20)更新試驗進度和風險說明。市值採央行圖表的歷史截點。試辦的實際規模、開放日期及節省成本仍待確認。

如果你的團隊正在評估 RWA，歡迎了解我的 [技術顧問服務]({{ '/technical/' | relative_url }}) 與 [Web3 企業內訓]({{ '/education/crypto/' | relative_url }})。

## 參考資料 {#refs}

以下連結在 2026 年 12 月 27 日逐一打開過。

1. [代幣化金融與央行貨幣的角色](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html)，中央銀行，2026 年 12 月 10 日演講詞與簡報
2. [黃金存摺代幣化](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)，臺灣銀行金融創新專區
3. [Recommendations for Securities Settlement Systems](https://www.bis.org/publications/recommendations-securities-settlement-systems.pdf#page=20)，國際清算銀行收錄的證券交割建議，第 3.32 至 3.34 段
4. [ERC-20: Token Standard](https://eips.ethereum.org/EIPS/eip-20)
5. [ERC-3643: T-REX - Token for Regulated EXchanges](https://eips.ethereum.org/EIPS/eip-3643)
6. [From Ripples to Waves: The Transformational Power of Tokenizing Assets](https://www.mckinsey.com/industries/financial-services/our-insights/from-ripples-to-waves-the-transformational-power-of-tokenizing-assets)，麥肯錫，2024 年 6 月 20 日
7. [Tokenization 2030: Wall Street On-Chain](https://www.citigroup.com/global/insights/tokenization-2030)，Citi Institute，2026 年 6 月 1 日
8. [RWA.xyz 市場統計](https://app.rwa.xyz/)
9. [永續發展目標自願檢視報告](https://www.fsc.gov.tw/websitedowndoc?file=chfsc%2F202511261010190.pdf&filedisplay=%E6%B0%B8%E7%BA%8C%E7%99%BC%E5%B1%95%E7%9B%AE%E6%A8%99%E8%87%AA%E9%A1%98%E6%AA%A2%E8%A6%96%E5%A0%B1%E5%91%8A_%E9%87%91%E7%AE%A1%E6%9C%83.pdf#page=69)，金融監督管理委員會，檔案第 69 頁
10. [集保結算所 2025 年業務回顧](https://www.tdcc.com.tw/portal/zh/news/content/4028c0b49b3616c3019c03803d26016b)，臺灣集中保管結算所
