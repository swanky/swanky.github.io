---
title: "全球 RWA 監管地圖：從新加坡、香港到美國 DTC 的資產上鏈競賽"
date: 2026-05-31 00:07:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-global-regulation.svg
og_image: /assets/img/rwa/rwa-global-regulation-og.jpg
hero_image: true
seo_title: 全球 RWA 監管地圖｜Project Guardian・Project Ensemble・美國 DTC・台灣 STO 全解
description: "從新加坡、香港、美國與歐盟的案例，看現實世界資產代幣化的監管差異，以及台灣 STO 的經驗。"
keywords: RWA 監管,Project Guardian,Project Ensemble,DTC,GENIUS Act,DORA,STO,金管會,跨行結算代幣,金融聯盟鏈,資產代幣化,MAS,HKMA,史旺基,Swanky Studio
cover_alt: "黑底封面寫著「全球 RWA 監管地圖」，各地區以圓點分布在環形圖上。"
cta_context: technical
tags: ["RWA 監管", "Project Guardian"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

同樣叫「債券上鏈」，有的新聞講投資人怎麼認購，有的講兩家銀行怎麼付清款項。還有一種，債券依然登記在原來的名義人名下，投資人卻能移轉代表權益的代幣。

在這個[現實世界資產（Real World Assets，RWA）系列]({{ '/technical/rwa/' | relative_url }})裡，我談過[黃金]({{ '/technical/rwa-gold-tokenization/' | relative_url }})、[債券]({{ '/technical/rwa-bond-tokenization/' | relative_url }})、[合規標準]({{ '/technical/rwa-compliant-token-standards/' | relative_url }})與[隱形基建]({{ '/technical/rwa-infrastructure-hsm-pqc/' | relative_url }})。這次把五個市場放在一起看。我最想弄清楚，**一枚代幣從甲轉到乙，到底是哪一筆帳跟著變了？**

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>新加坡同一項試驗裡，SBI 與摩根大通的交易實際成交，與星展銀行的債券交易則是模擬。香港則把試點裡的跨行清算從既有系統延伸到代幣化央行貨幣。</li>
<li>美國 DTC 的代幣化服務在 2026 年 10 月推出。要分清楚投資權益的移轉和原證券的登記。</li>
<li>台灣試過存款代幣與債券代幣交割。央行另同意試辦跨行結算代幣，規劃 2027 年從銀行間黃金交易開始。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">讀懂海外案例</span>
      <ol class="article-toc-items">
        <li><a href="#一為什麼監管是-rwa-的真正戰場">同樣說上鏈，哪一筆紀錄有用</a></li>
        <li><a href="#二亞太新加坡與香港的雙雄並進">新加坡與香港各試了什麼</a></li>
        <li><a href="#三西方美國-dtc-與歐盟-dora">美國的權益紀錄與歐盟的營運韌性</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">回看台灣</span>
      <ol class="article-toc-items">
        <li><a href="#四台灣從-sto-的教訓到-rwa-的機會">從證券型代幣到銀行間清算</a></li>
        <li><a href="#五一張總表2026-年全球-rwa-監理進度">五地比較表</a></li>
        <li><a href="#結語誰能最快把國際語言接上本地制度">讓團隊能回答的問題</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、為什麼監管是 RWA 的真正戰場 {#一為什麼監管是-rwa-的真正戰場}

假設一家公司週五要付息。週四晚上，有人在鏈上把債券代幣轉給你，週五早上，保管機構查到的名字還是對方。你拿得出交易紀錄，誰會付你利息？

這時我會請業者交出三份資料。先看**發行條件**，確認哪一天、按哪一份紀錄認定領息人。接著看**保管與登記安排**，找出誰替誰持有債券。最後查**交割規則**，確認交券和付款何時生效。少了前兩項，光看錢包裡多一枚代幣，很難判斷它能向誰主張什麼權利。

## 二、亞太：新加坡與香港的雙雄並進 {#二亞太新加坡與香港的雙雄並進}

**新加坡的 Project Guardian，先看一個容易誤讀的動詞。**

新加坡金融管理局（MAS）在 2022 年推動 Project Guardian。參與試驗的 SBI Digital Asset Holdings 在[GBBC 2022 年報第 100 頁](https://assets.ctfassets.net/so75yocayyva/ikhVAHKo0mZ1ozuff9KHW/c13cf8ea1958106aaa5823bf31d2d595/annual-report-2022.pdf#page=100)記下兩筆交易。SBI 與摩根大通在公開區塊鏈上完成一筆代幣化資產交易，與星展銀行的代幣化債券交易則是**模擬**。

到了 2023 年 11 月，[瑞銀宣布與 SBI、星展銀行實際完成一筆跨境附買回交易（Repo）](https://www.ubs.com/global/en/media/display-page-ndp/en-20231115-ubs-sbi-dbs-completed-worlds-first-cross-border.html)。這次用的債券直接在鏈上發行，交易和交割也都在鏈上完成。附買回的意思是今天先賣出債券取得資金，同時約好日後再買回來。我會把兩個日期分開驗收。今天券和款都交清了，到了買回日，資金不足怎麼辦？這是試點值得追問的地方，也說明為什麼一筆成功的交易，還不足以證明整套服務已經能讓客戶日常使用。

**香港的 Project Ensemble，則可以沿著付款路徑讀。**

香港金融管理局（HKMA）[2024 年 3 月啟動 Project Ensemble](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2024/03/20240307-5/)，探索批發型央行數位貨幣，也就是供金融機構間使用的央行貨幣。後來的試點 Ensemble<sup>TX</sup> 有兩個時間點，值得一起看。

| 時間 | 參與銀行如何清算代幣化存款交易 |
|---|---|
| 2025 年 11 月啟動試點 | 先用港元即時全額清算系統（RTGS）逐筆清算 |
| 2026 年 11 月 2 日宣布進展 | 試點增加以代幣化央行貨幣全天候辦理跨行清算的能力 |

[金管局的公告](https://www.hkma.gov.hk/eng/news-and-media/press-releases/2026/11/20261102-5)把前後兩階段寫在一起。第一階段就有代幣化存款，銀行之間仍用既有系統付清。讀到「代幣化」三個字時，記得問是哪一段。

## 三、西方：美國 DTC 與歐盟 DORA {#三西方美國-dtc-與歐盟-dora}

**美國 DTC 把什麼放上鏈？**

美國證券集中保管機構 DTC（The Depository Trust Company）向美國證券交易委員會（SEC）提出的初期方案，有兩個特別值得讀的細節。

- [回函第 3 頁（CCH 影本）](https://business.cch.com/srd/20251212-dtcnal121125.pdf#page=3)說明，參加者的證券權益可以用代幣表示。DTC 用 LedgerScan 追蹤移轉，相關紀錄是它的正式帳冊。底層證券仍登記在 DTC 的名義持有人 Cede &amp; Co. 名下。
- 同一頁也寫明，這套方案沒有指定唯一的區塊鏈或代幣協議。DTC 會為技術選項訂條件。看到某條鏈參與測試，先別推論其他鏈都不能用。

2025 年 12 月 11 日，SEC 交易與市場部門人員發出[不採取執法行動函（No-Action Letter，CCH 影本第 6 頁）](https://business.cch.com/srd/20251212-dtcnal121125.pdf#page=6)。依申請書描述的條件，工作人員對列出的特定規定不建議採取執法行動。函件第 7 頁還寫了期限，從初期版本啟動營運起算三年。若條件改變，答覆可能不同。

2026 年 10 月 28 日，[DTCC 宣布 DTC 正式推出代幣化服務](https://www.dtcc.com/press-releases/2026/dtcc-tokenization-service-goes-live)。符合資格的使用者可以把 DTC 保管的證券轉換成代幣形式，也可以轉回來。這才是服務推出的消息。至於[美國《GENIUS Act》](https://www.govinfo.gov/app/details/PLAW-119publ27)，規範的是支付型穩定幣，單看這部法律無法判斷哪一份證券帳冊有效。

**歐盟有兩個容易混在一起的問題。**

第一，這項商品受哪一套規則管？[歐盟加密資產市場規則（MiCA）第 2 條第 4 項](https://eur-lex.europa.eu/eli/reg/2023/1114/2024-01-09)排除了已屬金融工具的加密資產。先辨認代幣表彰的權利，才能判斷適用範圍。

第二，如果帳冊的服務商停機，金融機構怎麼繼續營運？[歐盟數位營運韌性法規（DORA）](https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng)第 8 條要求適用的金融機構辨認、分類並記錄業務和資訊系統之間的依賴關係。第 11 條再談營運持續、應變與復原。套回開頭的付息日，我會請團隊指出，哪套系統拿不到資料時，週五那一筆利息就可能付不出去？

## 四、台灣：從 STO 的教訓，到 RWA 的機會 {#四台灣從-sto-的教訓到-rwa-的機會}

**先看募資。** 2019 年 7 月 3 日，金管會[依《證券交易法》第 6 條第 1 項發布命令](https://law.fsc.gov.tw/EngLawContent.aspx?id=2229&lan=C&media=print)，把具證券性質的虛擬通貨核定為有價證券。判斷時要看出資人是否投入共同事業或計畫、是否期待獲利，以及利潤主要仰賴誰的努力等條件。

談證券型代幣發行（Security Token Offering，STO）常聽到「三千萬元」。[櫃買中心的制度介紹](https://www.tpex.org.tw/zh-tw/service/securities-firm/sto/introduction.html)說的是初步開放募資金額新臺幣三千萬元以下案件，豁免向主管機關申報生效的義務。發行人仍要編製公開說明書，交易平台也有資格要求。光看額度，還解釋不了一檔商品為什麼賣得好或不好。

**再看權利怎麼記。** 央行[演講詞第 2 頁註 4](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}說明，代幣可以對應已存在的資產，也可以直接在鏈上發行，讓代幣本身表彰相關權利。STO 談發行募資，資產代幣化談權利如何記載。兩者可能重疊。既有債券換了記錄方式，也要核實發行條件與相關法規是否容許這樣做。

**最後追到錢。** 金管會與集保結算所、金融機構在 [2024 年 6 月組成 RWA 代幣化小組](https://www.fsc.gov.tw/userfiles/file/115%E9%87%91%E8%9E%8D%E7%9B%A3%E7%9D%A3%E7%AE%A1%E7%90%86%E5%A7%94%E5%93%A1%E6%9C%83%E5%96%AE%E4%BD%8D%E9%A0%90%E7%AE%97%E6%A1%88.pdf#page=24)，以國內債券、外國債券及基金進行概念驗證。央行同年與財金公司及少數銀行試驗跨行存款代幣互轉。到了 2025 年，財金公司與集保結算所合作，試驗用存款代幣和債券代幣交割，跨機構的款券同步交割由央行準備金代幣支援。

[券款對付（DvP）](https://www.bis.org/committees/cpmi/glossary?selection=26)要求交券和付款互為條件。初稿把新台幣穩定幣看成不可或缺的一步，漏掉了銀行可以透過央行準備金清算這條路。

到了 2026 年，央行同意試辦，把跨行結算擔保專戶部分餘額轉成「跨行結算代幣」，支援金融聯盟鏈。依[央行 12 月 10 日說明](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}，2027 年規劃先試黃金存摺業務的**銀行間交易**。客戶仍透過往來銀行買賣黃金。客戶與銀行間的代幣交易，要等金管會正式核准銀行開辦存款代幣後再規劃。

## 五、一張總表：2026 年全球 RWA 監理進度 {#五一張總表2026-年全球-rwa-監理進度}

| 市場 | 這個案例能回答什麼 | 還要查哪件事 |
|---|---|---|
| 新加坡 | 同一試驗裡哪些交易動用真實資金 | 從試驗到客戶使用，有哪些限制 |
| 香港 | 代幣化存款如何跨行清算 | 哪些銀行、哪類交易能全天候辦理 |
| 美國 | DTC 怎麼記錄代幣代表的證券權益 | 原證券登記在誰名下 |
| 歐盟 | 如何辨別適用規則與系統依賴 | 中斷後誰能恢復服務 |
| 台灣 | 試驗裡誰負責資產、誰支援金流 | 客戶是透過銀行下單，還是直接持有代幣 |

## 結語：誰能最快把國際語言接上本地制度 {#結語誰能最快把國際語言接上本地制度}

如果只能追一筆交易，我會選[台灣規劃的黃金提領]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})。讀到「台銀發給提領憑證」時先停一下。手上多了憑證，黃金代幣該立刻銷毀嗎？銀行要等什麼事發生，才知道金條已經可以交出去？把這兩步說清楚，就能看出鏈上權利怎麼接回臨櫃作業。

延伸閱讀[當資產開始上鏈：RWA 對台灣金融業的真實意義]({{ '/technical/rwa-taiwan-finance-opinion/' | relative_url }})。團隊若在評估導入方式，也可以了解我的[技術顧問服務]({{ '/technical/' | relative_url }})與 [Web3 企業內訓]({{ '/education/crypto/' | relative_url }})。

> **2026 年 12 月 19 日核對。** 台灣案例依[央行演講詞第 7 至 11 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}和[簡報 PDF 第 15 至 23 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}更新。海外以各段所列官方文件及參與機構公告為準。台灣客戶端開辦日與平台共同治理細則仍待確認。
