---
title: "母法還沒施行，為什麼出金閘門已經要先改？"
seo_title: "台灣《虛擬資產服務法》給工程師：許可制、客戶分帳、冷熱錢包與 Travel Rule（2026）"
date: 2026-12-04
published: false
categories: [technical]
tags: [虛擬資產服務法, VASP, 許可制, 資產保管, Travel Rule, 冷熱錢包, 洗錢防制]
layout: article
learn_kit: true
use_glightbox: true
cover_image: /assets/img/linkedin/vasp-act-for-engineers.jpg
cover_alt: "高樓夕陽下的工作室裡，史旺姬一手在總帳上蓋對帳印章、一手拿著硬體錢包，身旁是打開的冷金庫、天平，以及只顯示波形的熱錢包手機。"
hero_image: true
cta_context: web3
extra_css: |
  .post-content .va-wrap { overflow-x: auto; margin: 20px 0; border: 1px solid #E6E1D6; border-radius: 12px; background: #fff; }
  .post-content .va-table { min-width: 640px; width: 100%; border-collapse: collapse; font-size: 0.92em; margin: 0; }
  .post-content .va-table caption { caption-side: top; text-align: left; color: #5F5B53; font-size: 0.92em; padding: 10px 14px 8px; }
  .post-content .va-table th { background: #FBF3DC; border-bottom: 3px solid #E5A300; text-align: left; padding: 9px 10px; line-height: 1.3; }
  .post-content .va-table td { border-bottom: 1px solid #EEE9DD; padding: 8px 10px; vertical-align: top; line-height: 1.5; overflow-wrap: anywhere; }
  .post-content .va-table tbody tr:nth-child(even) td { background: #FDFAF3; }
  .post-content .va-ok { color: #2E8B57; font-weight: 800; }
  .post-content .va-no { color: #D0573A; font-weight: 800; }
  .post-content .va-note { border-left: 4px solid #E5A300; background: #FDFAF3; padding: 12px 16px; margin: 18px 0; border-radius: 0 10px 10px 0; color: #4A463F; }
  @media (max-width: 600px) { .post-content .va-table caption::after { content: "（表格可以左右滑動）"; display: block; color: #8A5D00; font-weight: 700; margin-top: 4px; } }
related_posts:
  - vasp-act-trust-war
  - bank-crypto-release
  - you-cant-vibe-code-usdc
description: "《虛擬資產服務法》已公布、尚未施行。對照全國法規資料庫、行政院公報與金管會預告草案，整理許可範圍、客戶分帳、冷熱錢包兩種口徑，以及已上路的 Travel Rule 出金閘門。"
keywords: 虛擬資產服務法, VASP, 許可制, 客戶資產分離, 冷熱錢包, Travel Rule, 金管會, 洗錢防制, 史旺基, Swanky Studio
---

2026 年 6 月 30 日，立法院三讀通過《虛擬資產服務法》。我當時寫過一篇〈[交易所的競爭，正從流量戰走向信任戰]({{ '/2026/06/30/vasp-act-trust-war/' | relative_url }})〉，談的是牌照會變成信任門檻。五個月過去，這句話還成立，但工程師現在面對的，已經不是方向問題。

全國法規資料庫在我 2026 年 12 月 17 日讀到的頁面上，仍標著「部分或全部條文尚未生效，最後生效日期：未定」。母法依第 56 條，施行日期由行政院定之。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

可是 10 月 20 日，境內虛擬資產服務商（VASP, Virtual Asset Service Provider）之間的轉帳規則（Travel Rule）已經開始擋出金。金管會新聞稿寫得很清楚：民眾把虛擬資產轉到其他境內 VASP 時，要先提供辦法所定的必要資訊，業者取得並提供給接收方之後，才得執行移轉。[[13]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202610200001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0)

這就是我這次想拆的事。法律時程不是一條直線。有的控制點已經在現行洗錢防制登記體制下生效，有的寫在已公布、待施行的母法裡，有的還只是預告中的子法草案。混在一起講，系統會裝錯開關。

本文不是法律意見，也不能取代律師與主管機關的解釋。資料截點為 2026 年 12 月 17 日（台北時間）。子法草案的預告期 11 月 6 日到 12 月 16 日已經結束，但截至資料截點還沒定稿發布，條文號碼、數字與用語都可能在定稿時改變。[[5]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611060002&dtable=NoticeLaw&id=133&mcustomize=lawnotice_view.jsp&parentpath=0)

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li><strong>母法已公布，還沒施行。</strong>施行日仍由行政院另定，資料截點當天尚未公告。不要把「三讀通過」當成已經上路，也不要把草案數字寫成確定門檻。</li>
<li><strong>對工程師，這是要寫進系統的控制點。</strong>許可範圍、客戶分帳與對帳、冷熱錢包與金鑰、Travel Rule、資安與委外、上下架與市場監控，每一項最後都要拿得出證據。</li>
<li><strong>同一組部位，兩種口徑可以得出相反結論。</strong>現行令用總市值看，冷錢包不得低於 85%；用逐幣種數量看，不得低於 75%。價格波動也會讓比例漂移。</li>
<li><strong>出金閘門要放在簽署之前。</strong>境內 Travel Rule 已在 2026 年 10 月 20 日起實施；必要資訊缺漏時，辦法規定不得執行移轉。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先分清什麼已經生效</span>
      <ol class="article-toc-items">
        <li><a href="#status">母法公布了，為什麼還不能當成已經上路？</a></li>
        <li><a href="#license">從登記制到許可制，產品目錄要先綁什麼？</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">要寫進系統的控制點</span>
      <ol class="article-toc-items">
        <li><a href="#segregation">分帳不是寫在條款裡，是帳務、地址與對帳能互相證明</a></li>
        <li><a href="#wallets">同一組部位，兩種口徑可以得出相反結論</a></li>
        <li><a href="#travel-rule">Travel Rule 已經擋在簽署前面</a></li>
        <li><a href="#security">資安與委外：母法把責任留在你身上</a></li>
        <li><a href="#compare">硬比例，或政策加證據</a></li>
        <li><a href="#next">如果是我，我會先把這五件事寫進系統</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 母法公布了，為什麼還不能當成已經上路？ {#status}

先把時間軸上的顏色分開。綠的是已經發生、我對過一手來源的事實；紅的是已預告、尚未定稿的草案；黃的是尚未發生，或只是預測。

<figure>
  <a href="{{ '/assets/img/technical/vasp-act-for-engineers/timeline.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="vasp-act-for-engineers" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/vasp-act-for-engineers/timeline-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/vasp-act-for-engineers/timeline.svg' | relative_url }}" alt="時間軸：2026 年 1 月 1 日冷熱錢包令生效，6 月 30 日三讀，7 月 22 日公布，10 月 20 日 Travel Rule 實施，11 月 6 日子法草案預告，施行日尚未公告。" style="width:100%;height:auto"></picture>
  </a>
  <figcaption>自製圖解。綠為已發生且已對過一手來源；紅為草案、尚未定稿；黃為尚未發生或預測。資料截點 2026-12-17（台北時間）。</figcaption>
</figure>

6 月 30 日三讀，是金管會新聞稿當天確認的。[[2]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606300002&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) 7 月 22 日總統公布，全文 56 條；金管會主管法規系統記載公布字號為華總一經字第 11500067161 號，並註明條文尚未施行。[[3]](https://law.fsc.gov.tw/LawContent.aspx?id=GL004301) 這些都已發生。

還沒發生的，是施行日。第 55 條規定：施行前已依洗錢防制法完成登記的 VASP，或已依規定提供服務的金融機構，應於施行後 12 個月內申請許可，並於施行後 21 個月內取得許可及許可證照；必要時得延長 3 個月，以一次為限。屆期未申請或未取得許可證照者，不得繼續經營。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

這組月數是母法已寫死的，但起算日還沒來。我可以用假設把算術算給自己看：若施行日是 2027 年 3 月 31 日——這只是為了說明算法，不是預測——申請截止會落在 2028 年 3 月 31 日，取得許可截止在 2028 年 12 月 31 日，延長一次最晚到 2029 年 3 月 31 日。施行日未定，這些日期現在都不能寫進專案時程表當確定值。

經濟日報 2026 年 12 月 3 日的報導稱，市場預期最快落在明年第一季。這是新聞轉述的預期，不是公告。[[18]](https://money.udn.com/money/story/5613/9918845) 金管會 11 月 3 日新聞稿則說，母法與相關授權子法「將於同日公告施行」。[[4]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611030001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) 「同日施行」是政策方向；「哪一天」仍是未驗證。

再往後看子法。11 月 3 日是新聞稿，當時寫「將於近日內預告」。[[4]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611030001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) 正式預告日是 11 月 6 日，金管證券字第 1150385338 號，預告期間到 12 月 16 日；公告載明因已與業者溝通並達成共識而縮短預告期。[[5]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611060002&dtable=NoticeLaw&id=133&mcustomize=lawnotice_view.jsp&parentpath=0) [[6]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032205/ch04/type3/gov36/num9/Eg.htm) 這八項草案的官方 PDF，我是從金管會預告頁下載的，不是二手整理。

12 月 3 日，金管會另預告將依本法設立的 VASP 與取得許可的穩定幣發行人，公告為《金融消費者保護法》第三條第一項的金融服務業，預告期 30 日，說明欄寫明應自本法施行之日生效。[[17]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032224/ch04/type3/gov36/num4/Eg.pdf)

所以，今天這個時間點的正確說法是：母法已公布、待施行；八項子法預告期已過、尚未定稿；Travel Rule 與冷熱錢包令，則已經在現行體制下生效。

## 從登記制到許可制，產品目錄要先綁什麼？ {#license}

金管會在三讀新聞稿裡，把這次立法說成對 VASP 的管理由「洗錢防制」提升至「全面健全營運與市場秩序」。[[2]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606300002&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) 對系統來說，這句話的第一個後果是：你能賣什麼，要先看你拿到哪一類許可。

母法第 6 條把業務分成七類：交換商、交易平台商、移轉商、保管商、承銷商、借貸商，以及主管機關核定的其他服務。交易平台商的定義，是「經營虛擬資產集中交易市場業務之虛擬資產交換商」——平台商本身就含交換功能，不是在交換商之外另長出一個無關的角色。第 7 條要求依種類分別取得許可及許可證照，始得營業；設置分支機構或自動化服務設備，也須經許可或核准。第 8 條則把新增業務、遷移、停業、解散與業務範圍變更，都放進應經核准的清單。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

這不是法遵部門自己填的表格。產品目錄裡的每一項功能——現貨交換、平台撮合、提領、保管、承銷、借貸——都該綁一個「所需許可」欄位。沒有對應許可的功能，部署管線直接擋下。否則第 48 條等著：違反第 7 條第 1 項、第 3 項，處七年以下有期徒刑，得併科新臺幣一億元以下罰金；對法人亦得科罰金。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

資本額與營業保證金的數字，母法本身只授權主管機關定之，並規定應於開始營業前繳存，債權人對保證金有優先受清償之權。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163) 具體門檻在子法草案裡。下表數字來自金管會 11 月 3 日新聞稿，並已對過《虛擬資產服務商設置辦法》草案第 7、8 條與《虛擬資產服務商管理辦法》草案第 10 條，它們都還只是草案，可能變動。[[4]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611030001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) [[7]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755000.pdf) [[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf)

<div class="va-wrap">
<table class="va-table">
<caption>各類 VASP 最低實收資本額與營業保證金基本額（草案，單位：新臺幣）。「其他」類未見數字。</caption>
<thead>
<tr><th>類別</th><th>對應業務</th><th>最低實收資本額</th><th>營業保證金基本額</th></tr>
</thead>
<tbody>
<tr><td>交換商</td><td>虛擬資產與法幣或虛擬資產間的交換</td><td>5,000 萬</td><td>1,000 萬</td></tr>
<tr><td>交易平台商</td><td>經營集中交易市場的交換商</td><td>1 億</td><td>3,000 萬</td></tr>
<tr><td>移轉商</td><td>虛擬資產移轉</td><td>5,000 萬</td><td>1,000 萬</td></tr>
<tr><td>保管商</td><td>保管或管理虛擬資產或控制工具</td><td>1 億</td><td>3,000 萬，另按年中、年底保管餘額加繳</td></tr>
<tr><td>承銷商</td><td>發行或銷售</td><td>5,000 萬</td><td>1,000 萬</td></tr>
<tr><td>借貸商</td><td>受讓虛擬資產並約定返還相同或較高數量或價值</td><td>2 億</td><td>5,000 萬</td></tr>
</tbody>
</table>
</div>

設置辦法草案第 7 條第 3 項寫明：經營二種以上虛擬資產業務者，最低實收資本額應按業務種類，依第 1 項標準併計。第 8 條對預繳保證金用同一套併計邏輯。平台商的門檻寫在交換商那一款的但書裡——「但虛擬資產交易平台商為新臺幣一億元」——所以平台商是交換商的較高門檻，不是再加一筆交換商的 5,000 萬。[[7]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755000.pdf) 若一家業者同時做平台、移轉、保管、承銷與借貸，資本額加總是 5 億，保證金基本額加總是 1.3 億。這是依草案第 7、8 條算出來的，仍以定稿為準。

保管商還有一筆加繳。管理辦法草案第 10 條第 3 項：核發許可證照後，應依每年 6 月底及 12 月底的虛擬資產保管餘額，扣除已委託金融機構保管或其他經金管會核准的項目，折算為等值新臺幣後，增加繳存百分之二點五的營業保證金。金管會並得視資本額、業務規模與風險程度提高應繳數額。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf) [[4]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611030001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0)

金融機構兼營與境外分支，也有草案規定。設置辦法草案第 20 條：除經金管會許可者外，金融機構兼營以交換、移轉、保管、承銷為限，其中交換與移轉以法人客戶為限。第 26 條則把境外 VASP 在我國設分支機構的資格寫成：實收資本額逾新臺幣 20 億元且財務健全，且所稱國際虛擬資產業務經驗，指從事該業務三年以上。[[7]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755000.pdf) 這些同樣是草案。

母法裡還沒被填上數字的，是第 13 條：對外負債總額不得超過淨值的「一定倍數」，流動負債不得超過流動資產的「一定成數」，倍數與成數由主管機關定之。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163) 實際數字我沒查到，標為未驗證。系統上能先做的，是把倍數做成可配置參數，而不是把空白寫成零。

## 分帳不是寫在條款裡，是帳務、地址與對帳能互相證明 {#segregation}

如果只能記住母法的一條，我會記住第 18 條。客戶資產與自有財產應分別獨立；債權人不得對客戶資產請求；破產時客戶資產不屬於破產財團；除客戶指示、依法抵銷或主管機關許可之事由外，不得動用客戶資產。違反第 18 條第 4 項動用客戶資產，或未依第 19 條第 2 項將客戶法幣交付信託或取得銀行十足履約保證，行為負責人處五年以下有期徒刑，得併科五千萬元以下罰金。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

保管商還有更具體的義務。第 26 條：客戶資產財產權歸屬於客戶，不得約定移轉給保管商；不得與自有虛擬資產混合保管；應設置經常性及定期性之對帳措施，並委任會計師出具報告，向主管機關申報及公告。第 27 條：委託他人保管，僅限主管機關許可的保管商，須告知客戶；受託人故意或過失致客戶受損，保管商仍對客戶負同一責任。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

草案把「不得混合保管」寫得更靠近錢包實務。管理辦法草案第 44 條：除向客戶收取並暫存的費用、支付鏈上手續費，或符合櫃買中心規定得混合保管的條件外，不得與自有虛擬資產混合保管於同一錢包；須將自有與客戶資產獨立設帳、依客戶別分戶記錄，確實記錄個別客戶的姓名、錢包地址、資產金額、數量與轉入轉出處分情形；紀錄自保管關係終止起保存五年，有爭議保存至消除為止；每會計年度終了後三個月內，申報並公告會計師執行協議程序的年度報告。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf)

這裡要說精確一點。母法第 23 條第 3 項已經規定，為客戶辦理服務的相關紀錄，自服務關係終止時起應保存五年。草案第 44 條是保管紀錄的對應寫法，不是唯一的五年條款。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

「記錄錢包地址」也不等於「每個客戶一個獨立鏈上地址」。是否允許以合併地址保管、再以內部帳務分戶，我讀到的草案沒有明說；對帳頻率與資料格式，也授權依櫃買中心規定辦理。這兩點都未驗證。設計時請保留兩種做法的彈性。

<figure>
  <a href="{{ '/assets/img/technical/vasp-act-for-engineers/segregation.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="vasp-act-for-engineers" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/vasp-act-for-engineers/segregation-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/vasp-act-for-engineers/segregation.svg' | relative_url }}" alt="客戶資產分帳與對帳架構：帳務核心做客戶別分戶，錢包服務維護地址對應，對帳引擎比對帳本與鏈上餘額。" style="width:100%;height:auto"></picture>
  </a>
  <figcaption>自製參考架構，屬設計建議，不是法規逐字要求。母法要求分離保管與經常性、定期性對帳；分戶欄位與五年保存，見管理辦法草案第 44 條。</figcaption>
</figure>

我的判斷是：分帳要能被會計師與檢查人員追到三件事互相證明——帳務科目、地址歸屬、鏈上餘額。雙分錄帳本至少分開客戶資產、自有資產、手續費暫存與鏈上手續費緩衝；任何地址只屬於其中一類；對帳差異超過容忍值，就建立工單，必要時凍結出金。「經常性」的頻率法規未訂，先以日為單位並保留配置。

出事時，沒有人會接受「條款有寫分離保管」當答案。他們要看日誌。

## 同一組部位，兩種口徑可以得出相反結論 {#wallets}

冷熱錢包比例，現在不是草案，是已經生效的令。2025 年 12 月 30 日，金管會以金管證券字第 1140385640 號令，依《提供虛擬資產服務之事業或人員洗錢防制登記辦法》第 26 條第 3 項，訂定部位比例與核心系統資安標準，自 2026 年 1 月 1 日生效。[[12]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031246/ch04/type2/gov36/num18/Eg.pdf)

令的原文分兩種口徑。以客戶虛擬資產總市值計算者，存放於冷錢包的部位比例不得低於百分之八十五（熱錢包不得高於百分之十五）；以客戶個別虛擬資產數量計算者，存放於冷錢包的部位比例不得低於百分之七十五（熱錢包不得高於百分之二十五）。同一令也要求保管商核心系統應取得 ISO 27001、27701 或 SOC 2 Type 2；核心系統若涉委外雲端，廠商應取得 ISO 27017、27018、ECSA 或 CSA STAR。[[12]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031246/ch04/type2/gov36/num18/Eg.pdf)

管理辦法草案第 42 條要求保管商訂定並公告保管政策，內容須包含冷熱錢包部位比例，以及冷熱錢包存取與私鑰保管的規格與程序；比例與資安標準「本會另有規定者，應依本會規定」。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf) 85%／75% 會不會原封不動帶進新法，目前未驗證。教學或對內說明時，比較穩的講法是：現行是這組數字，新制要看金管會後續規定。

兩種口徑為什麼要同時算，看一組教學設定值就很清楚。單位是新臺幣百萬元，不是任何業者的實況。

<div class="va-wrap">
<table class="va-table">
<caption>教學設定值：同一組部位，兩種口徑得出不同結論（單位：新臺幣百萬元）。</caption>
<thead>
<tr><th>幣種</th><th>熱錢包</th><th>冷錢包</th><th>熱占該幣</th></tr>
</thead>
<tbody>
<tr><td>BTC</td><td>90</td><td>710</td><td>11.25%</td></tr>
<tr><td>ETH</td><td>45</td><td>105</td><td class="va-no">30%</td></tr>
<tr><td>SOL</td><td>10</td><td>40</td><td>20%</td></tr>
<tr><td>合計</td><td>145</td><td>855</td><td>熱占總市值 14.5%</td></tr>
</tbody>
</table>
</div>

以總市值計：熱錢包 14.5%，低於 15%，看起來合規，餘裕只有 0.5 個百分點，也就是 500 萬元。以逐幣種數量計：ETH 熱錢包 30%，超過 25%，不合規。這是我用上面設定值算的，不是量測。

再讓 BTC 各錢包部位同比下跌 10%，其餘不變，總市值口徑的熱比會升到約 14.78%，仍然過關，但餘裕更薄。價格波動本身就會推動比例，不必有人主動調撥。

<figure>
  <a href="{{ '/assets/img/technical/vasp-act-for-engineers/wallet-ratios.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="vasp-act-for-engineers" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/vasp-act-for-engineers/wallet-ratios-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/vasp-act-for-engineers/wallet-ratios.svg' | relative_url }}" alt="冷熱錢包兩種口徑：總市值熱比 14.5% 合規，但 ETH 熱比 30% 超過 25% 上限。" style="width:100%;height:auto"></picture>
  </a>
  <figcaption>自製圖解，數字為教學設定值。現行令要求兩種口徑都成立；新制是否沿用同一組比例，未驗證。</figcaption>
</figure>

我的判斷是：監控系統必須兩種口徑都算，每次從冷錢包補水到熱錢包之前，先算「執行後的比例」。內部警戒線設在法定上限的八成左右，是我的設計建議，非法規數字。補水與回收要雙人覆核，並留存前後比例、核准人與交易雜湊。簽署服務與業務系統分開，「誰能發起、誰能核准、誰能簽」三權分離，金鑰不出硬體安全模組或多方計算環境。

## Travel Rule 已經擋在簽署前面 {#travel-rule}

2026 年 10 月 20 日，金管會令修正《提供虛擬資產服務之事業或人員防制洗錢及打擊資恐辦法》第 7、14、18 條。第 18 條第二項寫：「本辦法修正條文，自發布日施行。」這也解釋了為什麼條文第一句仍留著「第七條由本會另定施行日期」，但境內階段能在當天上路：這次修正的條文，依第二項自發布日施行。[[14]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032194/ch04/type1/gov36/num7/Eg.pdf)

第 7 條的欄位邏輯，值得工程師直接做成出金閘門。擔任轉出方時，應取得必要且正確的轉出人資訊與必要的接收人資訊，立即且安全地提供給接收方。任何金額，都須包含轉出人與接收人的姓名或名稱、錢包資訊。移轉價值逾新臺幣三萬元時，另須：轉出人為自然人者，出生日期及住所地地址；轉出人為法人者，官方辨識編號及設立登記地地址；接收人為自然人者，住所地的國家及城市名稱；接收人為法人者，官方辨識編號、設立登記地的國家及城市名稱。未能依規定辦理時，不得執行虛擬資產之移轉。[[14]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032194/ch04/type1/gov36/num7/Eg.pdf)

擔任接收方時，應採取適當措施，辨識缺少必要資訊的移轉；逾三萬元時，應將轉出方提供的接收人姓名或名稱、錢包資訊，與自己持有的資訊核對。發現異常，應依風險基礎政策判斷何時執行、拒絕或暫停，並後續追蹤。執行移轉時，還須確認交易對手所受監理與防制洗錢金融行動工作組織（FATF）標準一致；取得的資訊依第 10 條保存，權責機關要求時應能迅速提供。[[14]](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032194/ch04/type1/gov36/num7/Eg.pdf)

適用範圍及期程，條文授權由中華民國虛擬通貨商業同業公會訂定，報金管會核定。金管會 8 月 4 日新聞稿已寫兩階段：第一階段境內 VASP 間，預計 115 年 10 月施行；第二階段境內與境外 VASP 間，預計 116 年年底施行。[[15]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202608040002&dtable=News&id=2&mcustomize=news_view.jsp&parentpath=0) 10 月 20 日新聞稿確認，本辦法發布後實施境內階段。[[13]](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202610200001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0) 中央社同日報導，引述金管會證期局科長黃仲豪：完成洗錢防制登記的業者共 11 家，其中 8 家有在做移轉業務；跨境預計明年底前上路。這組家數是新聞轉述，我沒有在金管會新聞稿本文對到同一組數字。[[16]](https://www.cna.com.tw/news/afe/202610200313.aspx)

公會訂定的細部適用範圍與期程文件，以及 Travel Rule 資料交換要用哪種協定與格式，我沒有查到官方規定，標為未驗證。台灣對提領到自託管錢包（unhosted wallet）的明文規則，同樣未驗證。第 7 條的接收方，寫的是接收方 VASP；自託管地址沒有對應的接收機構。

<figure>
  <a href="{{ '/assets/img/technical/vasp-act-for-engineers/travel-rule.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="vasp-act-for-engineers" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/vasp-act-for-engineers/travel-rule-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/vasp-act-for-engineers/travel-rule.svg' | relative_url }}" alt="Travel Rule 出金閘門：任何金額都要姓名與錢包資訊，逾新臺幣三萬元再加強蒐集，資料不齊或未送達接收方則不得簽署廣播。" style="width:100%;height:auto"></picture>
  </a>
  <figcaption>自製圖解，依 2026-10-20 公報修正第 7 條整理。閘門放在簽署之前，是設計建議。</figcaption>
</figure>

一個最小的欄位檢查，就能說明「不得執行」是什麼意思。價值 25,000 元、姓名與錢包資訊齊全，可以出金；價值 80,000 元、轉出人缺出生日期與住址，就應該被擋下。實務上還要自己定義匯率來源與時間點、資料送達確認、重試與逾時，這些法規沒有規定，但都要留存。

母法這邊，還有帳號處置與地址監控。第 20 條：原則上不得拒絕客戶提取或轉出，但依其他法律或主管機關規定的特殊情形除外；對疑似不法或顯屬異常交易客戶，得暫停轉入、提取、轉出或交易功能。第 43 條第 4 項：主管機關應協助司法警察機關調閱高風險地址，並督導業者建立聯防通報；接獲通報的地址應持續監控。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163) 更細的帳號分類與處置，在《虛擬資產帳號及其疑似不法或顯屬異常交易管理辦法》草案，仍可能變動。[[11]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755252.pdf)

## 資安與委外：母法把責任留在你身上 {#security}

這裡有一處我必須先更正常見的歸屬。母法第 14 條處理的是內部控制及稽核制度，以及資通系統安全管理制度、營運資訊的管理及保密政策、營運持續性政策。作業委託他人處理，是第 15 條：應就委託範圍、客戶權益保障、風險管理及內部控制原則，訂定內部作業制度及程序；因受委託機構或其受僱人的故意或過失致客戶權益受損，仍應對客戶依法負同一責任。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

未依第 14 條建立或確實執行相關制度，或未依第 15 條訂定或確實執行內部作業制度，都在第 52 條的罰鍰範圍：新臺幣三十萬元以上六百萬元以下，並得令限期改善，屆期未完成得按次處罰。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)

草案把治理架構寫得更像金融業的三道模型。《虛擬資產服務商建立內部控制及稽核制度處理準則》草案第 5 條，要求依自行評估、法令遵循／風險管理／資通安全、內部稽核等內部控制三道模型來設計與執行。第 29 條：資通安全管理政策須經董事會通過，且每年至少評估一次；營運持續政策的內容應包括資通安全事件的通報及應變機制。第 30 條：應設置隸屬於總經理的資通安全單位，並設資通安全主管；前一年度資安整體執行情形，由資安主管與董事長、總經理、內部稽核主管聯名出具內部控制制度聲明書，於會計年度終了後三個月內提報董事會通過。[[9]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755250.pdf)

我把八項草案裡的《虛擬資產服務商作業委託他人處理辦法》全文也讀過了。這份草案有委外範圍、內部作業制度與對客戶的同一責任，但以小時計的資安事件通報時限，我沒有在草案本文看到。這點仍標未驗證。設計時可先做事件分級與通報決策表，把時限做成可配置參數。

第 25 條則把交易平台的責任寫進母法：應訂上下架審查基準與程序；集中交易的虛擬資產應報主管機關核備；應建置防止市場交易不公正的機制及偵測價量異常警示。第 42 條禁止虛偽、詐欺、隱匿致人誤信，也禁止意圖影響價格或製造交易活絡假象的操縱行為，刑責見第 47 條：三年以上十年以下有期徒刑，得併科一千萬元以上二億元以下罰金。[[1]](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163) 上下架審查的細部基準，見管理辦法草案第 34 條，仍可能變動。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf)

## 硬比例，或政策加證據 {#compare}

台灣草案的說明欄，自己寫了參考對象，包括國際證券管理機構組織（IOSCO）建議、歐盟加密資產市場規則（MiCA）第 75 條，以及日本相關內閣府令。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf) 我只對自己讀過原文的兩處做比較。

日本《暗号資産交換業者に関する内閣府令》第 27 條：業者須將客戶暗号資產與自有資產明確區分，並以能立刻判別是哪位客戶之資產的狀態管理；原則上以常時不連網際網路的電子機器或其他記錄媒體管理。必須以其他方法管理的部分，換算日圓金額不得超過客戶資產的百分之五。也就是說，冷錢包原則至少 95%。同令第 26 條第 2 項，要求每營業日算定法幣信託相關金額。[[20]](https://laws.e-gov.go.jp/law/429M60000002007)

新加坡金融管理局（MAS）《PS-G03》指引第 3.4.4 段：與信託帳戶中客戶資產相關的數位支付代幣工具，至少 90% 須隨時存放於不連網際網路或任何無線通訊的系統（指引所稱 cold wallets）；並應定期檢討是否採用更高比例。第 3.4.2 段要求系統與控制使任何人都無法單獨授權並執行客戶資產移動；使用多方計算時，金鑰分片須由不同方持有。[[19]](https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/pso/ps-g03-guidelines-on-consumer-protection-measures-by-digital-payment-token-service-providers/ps-g03_guidelines-on-consumer-protection-safeguards-by-dpt-service-providers_vf.pdf)

台灣現行令是總市值口徑 85%、逐幣種數量口徑 75%。三地都給了硬比例，只是數字與口徑不同。我的判斷是：不管將來台灣新制沿不沿用 85／75，把比例做成可配置參數、每日自動計算、並留存快照，換法域或遇到修法都不必重寫核心。

日本後來是否改掛到金融商品取引法、責任準備金比例訂多少，以及新加坡 Travel Rule 門檻的細節，本篇沒有逐條核對，不寫成確定事實。

## 如果是我，我會先把這五件事寫進系統 {#next}

施行日未定，不是什麼都不必做。已經生效的令與辦法，以及母法裡只等施行日的條文，足夠排出一條不會白做的順序。以下是我的判斷，不是法規的優先序。

第一，把 Travel Rule 做成簽署前的閘門，而不是事後補單。欄位、三萬元門檻、送達確認與拒絕理由都要留在不可竄改的日誌裡。匯率換算的來源與時間點自己定義，並寫進政策。

第二，帳務、地址與對帳三件互相證明。先做客戶／自有／手續費分戶，以及地址只屬一類的對應表。對帳頻率先以日為單位，格式做成可匯出給會計師的資料包。合併地址能不能用，等櫃買中心規定，但資料模型不要寫死成只能走一種。

第三，冷熱錢包兩種口徑都算，補水前先算執行後比例。85／75 先當現行參數，不要寫死在程式常數裡。金鑰的發起、核准與簽署分開，並保留更換錢包系統廠商時的申報提醒——管理辦法草案第 42 條第 3 項，變更完成後五個營業日內申報，仍可能變動。[[8]](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf)

第四，產品目錄綁許可範圍。金融機構兼營的交換與移轉若依草案以法人客戶為限，開戶與下單端都要擋，而不是只寫在條款。自動化服務設備與機房遷移，也要出現在變更單的檢核項。

第五，把 ISO 27001 或 SOC 2 Type 2 的控制項，對到分帳、金鑰與 Travel Rule。每一項控制有負責人、頻率與證據位置。委外清冊要含雲端、錢包系統、身分確認與鏈上分析；母法第 15 條把受託人的過失留在你身上，這張清冊就是責任地圖。

12 月 16 日，子法預告期結束了。接下來金管會要整理意見、定稿發布；到 12 月 17 日為止，金管會網站與行政院公報都還沒有刊出定稿。定稿日期未公布。若今晚你只能做一件事，我會做第一件：讓一筆缺欄位的出金，在簽署之前就被擋下來。

母法施行日仍是空白。空白不可怕，可怕的是用預測填進去，再讓系統以為那是確定值。

## 參考資料

- **[1]** [來源：全國法規資料庫，虛擬資產服務法（全文 56 條，2026-07-22 公布；讀取 2026-12-17）](https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400163)
- **[2]** [來源：金融監督管理委員會新聞稿，立法院院會三讀通過「虛擬資產服務法」（2026-06-30）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202606300002&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0)
- **[3]** [來源：金管會主管法規共用系統，虛擬資產服務法（華總一經字第11500067161號）](https://law.fsc.gov.tw/LawContent.aspx?id=GL004301)
- **[4]** [來源：金融監督管理委員會新聞稿，預告「虛擬資產服務法」有關虛擬資產服務商管理之 8 項授權法規命令草案（2026-11-03）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611030001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0)
- **[5]** [來源：金融監督管理委員會法規草案預告，金管證券字第1150385338號（預告期間 2026-11-06～2026-12-16）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202611060002&dtable=NoticeLaw&id=133&mcustomize=lawnotice_view.jsp&parentpath=0)
- **[6]** [來源：行政院公報，金管證券字第1150385338號預告（2026-11-06）](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032205/ch04/type3/gov36/num9/Eg.htm)
- **[7]** [來源：金融監督管理委員會，虛擬資產服務商設置辦法草案 PDF（2026-11-06 預告）](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755000.pdf)
- **[8]** [來源：金融監督管理委員會，虛擬資產服務商管理辦法草案 PDF（2026-11-06 預告）](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755002.pdf)
- **[9]** [來源：金融監督管理委員會，虛擬資產服務商建立內部控制及稽核制度處理準則草案 PDF（2026-11-06 預告）](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755250.pdf)
- **[10]** [來源：金融監督管理委員會，虛擬資產服務商作業委託他人處理辦法草案 PDF（2026-11-06 預告）](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755251.pdf)
- **[11]** [來源：金融監督管理委員會，虛擬資產帳號及其疑似不法或顯屬異常交易管理辦法草案 PDF（2026-11-06 預告）](https://www.fsc.gov.tw/uploaddowndoc?file=noticeslaw/202611061755252.pdf)
- **[12]** [來源：行政院公報第031卷第246期，金管證券字第1140385640號令（2025-12-30，2026-01-01 生效）](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg031246/ch04/type2/gov36/num18/Eg.pdf)
- **[13]** [來源：金融監督管理委員會新聞稿，修正發布「提供虛擬資產服務之事業或人員防制洗錢及打擊資恐辦法」（2026-10-20）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202610200001&dtable=News&id=96&mcustomize=news_view.jsp&parentpath=0)
- **[14]** [來源：行政院公報第032卷第194期，金管證券字第1150384529號令（2026-10-20）](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032194/ch04/type1/gov36/num7/Eg.pdf)
- **[15]** [來源：金融監督管理委員會新聞稿，規劃推動轉帳規則（Travel Rule）並辦理法規預告（2026-08-04）](https://www.fsc.gov.tw/ch/home.jsp?dataserno=202608040002&dtable=News&id=2&mcustomize=news_view.jsp&parentpath=0)
- **[16]** [來源：中央社，國內虛擬資產轉帳新規上路（2026-10-20）](https://www.cna.com.tw/news/afe/202610200313.aspx)
- **[17]** [來源：行政院公報第032卷第224期，金管法字第11501975362號（2026-12-03）](https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032224/ch04/type3/gov36/num4/Eg.pdf)
- **[18]** [來源：經濟日報，金管會預告將 VASP 納入金融消費者保護法（2026-12-03）](https://money.udn.com/money/story/5613/9918845)
- **[19]** [來源：Monetary Authority of Singapore, Guidelines on Consumer Protection Measures by DPT Service Providers (PS-G03)](https://www.mas.gov.sg/-/media/mas-media-library/regulation/guidelines/pso/ps-g03-guidelines-on-consumer-protection-measures-by-digital-payment-token-service-providers/ps-g03_guidelines-on-consumer-protection-safeguards-by-dpt-service-providers_vf.pdf)
- **[20]** [來源：日本 e-Gov，《暗号資産交換業者に関する内閣府令》（平成29年内閣府令第7號）第 27 條](https://laws.e-gov.go.jp/law/429M60000002007)
