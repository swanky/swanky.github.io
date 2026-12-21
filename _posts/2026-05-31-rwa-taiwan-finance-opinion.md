---
title: "當資產開始上鏈：RWA 對台灣金融業的真實意義"
date: 2026-05-31 00:08:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-taiwan-finance-opinion.svg
og_image: /assets/img/rwa/rwa-taiwan-finance-opinion-og.jpg
hero_image: true
seo_title: RWA 對台灣金融業的真實意義｜資產上鏈的機會、挑戰與時間窗口（觀點）
description: "從參與機構、金融監理與技術三個角度，看現實世界資產代幣化對台灣金融業的機會與限制。"
keywords: RWA,現實世界資產,資產代幣化,台灣金融,金融科技,區塊鏈,DvP,集保,CBDC,穩定幣,觀點,史旺基,Swanky Studio
cover_alt: "黑底封面寫著「當資產開始上鏈」，圓圈內的金色方塊向上排列成箭頭。"
cta_context: technical
tags: ["RWA", "現實世界資產"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

這是我 [RWA 系列]({{ '/technical/rwa/' | relative_url }})的觀點篇。前面幾篇，我分別談了[黃金]({{ '/technical/rwa-gold-tokenization/' | relative_url }})、[債券]({{ '/technical/rwa-bond-tokenization/' | relative_url }})、[標準]({{ '/technical/rwa-compliant-token-standards/' | relative_url }})、[基建]({{ '/technical/rwa-infrastructure-hsm-pqc/' | relative_url }})與[全球監管]({{ '/technical/rwa-global-regulation/' | relative_url }})。這篇，我想直接回答一個我常被問到的問題。

**「現實世界資產（Real World Assets，RWA）代幣化，對台灣金融業到底有沒有意義？」**

我認為有。試想央行規劃的跨行提領上路後，你在往來銀行買黃金，申請提領後就能拿著憑證，到指定的臺灣銀行分行領取實體黃金。如果真能讓你少等幾天，這比告訴我一秒鐘能轉多少筆代幣有意思多了。

但我也想知道，萬一銀行付不了款，或櫃檯交不了貨，誰負責把這筆交易收拾好？這就得分三個角度來看。

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>券款對付能避免交了券卻收不到錢。交割失敗後臨時調錢、另找買家的成本仍在。</li>
<li>我會請團隊示範斷線、重送和補帳，再看客戶等多久、銀行要多準備多少錢。</li>
<li>央行同意試辦把部分跨行清算資金轉成代幣。這條路不必等新臺幣穩定幣發行。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">三種人要查三件事</span>
      <ol class="article-toc-items">
        <li><a href="#firms">參加機構最怕哪一筆錢沒進來？</a></li>
        <li><a href="#oversight">監理機關能查到哪一段？</a></li>
        <li><a href="#technology">技術團隊能不能重現失敗的交易？</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">我會怎麼評估</span>
      <ol class="article-toc-items">
        <li><a href="#evidence">怎麼分辨有用的投資和炒作？</a></li>
        <li><a href="#taiwan">台灣現在值得做什麼？</a></li>
        <li><a href="#decision">回到那張提領憑證</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、參加機構最怕哪一筆錢沒進來？ {#firms}

銀行、券商和資產管理公司要做一筆跨機構交易，可能得各自記帳、交換明細、核對差異。如果大家能依同一份交易紀錄辦理交割，哪幾道手續可以省下來？要回答這個問題，得先分清楚兩種風險。

**第一種，券已經交出去，錢卻收不到。** 假設甲銀行賣給乙銀行一筆債券，成交價 1,000 萬元。要是甲先把券交出去，乙卻在付款前倒閉，甲就面臨整筆價款收不回來的風險。

券款對付（Delivery versus Payment，DvP）讓交券與付款互為條件。安排得當，就能消除這種單邊交付的本金風險。這個原則在區塊鏈出現以前就有了。[國際清算銀行收錄的 2001 年交割建議](https://www.bis.org/publications/recommendations-securities-settlement-systems.pdf#page=20)還特別說明，兩邊的最終移轉不必發生在同一瞬間。

**第二種，原本等著用的錢，今天沒進來。** 假設乙沒備足款項，交割不成立。好，券還在甲手上。可是甲下午本來要拿這 1,000 萬元去付款，現在得臨時從別處調錢來付，銀行把這叫作「調頭寸」。明天再賣，市場只剩 980 萬元的買價。光是重做同一筆交易，差了 20 萬元。

這就是我在意的流動性和重置成本。即使採用「原子交割」，讓同一筆交易裡的交券、付款一起完成或一起取消，**乙還是可能違約，甲還是得找錢。**

## 二、監理機關能查到哪一段？ {#oversight}

我喜歡共用帳本留下一份可供比對的紀錄。不過，要拿去稽核，我還想看三樣東西。

- **當時的資格。** 三年前接手這筆債券的人，當時符合持有資格嗎？今天打開系統看，他在名單上。這回答不了三年前的問題。
- **當時的授權。** 交易簽章驗得過，可以核對簽署用的金鑰。誰核准這筆交易、當天誰有權使用那把金鑰，還得回頭查授權和操作紀錄。
- **帳外的證據。** 如果保管銀行說金條交了，客戶卻說沒領到，我要能從交易編號查回提領憑證、核銷時間和臨櫃交付紀錄。

以 [ERC-3643 的規格](https://eips.ethereum.org/EIPS/eip-3643)為例，程式可以在轉帳時檢查接收人的身分登錄和轉讓條件。誰負責核發資格、資料多久更新一次、出錯時能否更正，仍需要制度和人力。

我會讓稽核人員依職權查核，把客戶身分資料的存取權限分開處理。[台銀的黃金存摺實證](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)採用只有核可機構能加入的聯盟鏈。共用紀錄的範圍，得看哪些人有權讀取哪些欄位。

## 三、技術團隊能不能重現失敗的交易？ {#technology}

做技術的人很容易把示範停在「交易成功」那一頁。我反而想請團隊在那之前拔掉網路，等一分鐘再接回去。

假設買方已經送出交易，還沒收到回覆就斷線。這時再按一次買進，會買到兩份，還是系統能認出前一筆？如果有兩家銀行，哪一家能回答？

我的做法是給每筆指示一個不重複的編號。重送時沿用原編號，先查交易是否成立，再決定要接續處理、退回或交給人工查核。接著對照三份紀錄，看看客戶扣款、銀行間清算和資產移轉是否相符。

[央行在演講詞第 10 至 11 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}還點出另一層麻煩。負責核對交易的節點故障，或把外部價格送進鏈上的服務出了錯，影響都可能擴大。程式照規則執行，拿到的報價卻是昨天的。要怎麼在成交前發現？

還有一件我在[隱形基建那篇]({{ '/technical/rwa-infrastructure-hsm-pqc/' | relative_url }})談過的事。將來更換簽章工具，舊資料怎麼驗？我會把憑證、當時的授權版本和驗證紀錄列入移轉清單，要求團隊在新系統裡抽查舊交易。

## 四、怎麼分辨有用的投資和炒作？ {#evidence}

我會先把代幣的價格和發行量從簡報上拿掉，請提案人挑一件客戶真的要辦的事，比較新舊做法。

拿領黃金來說，[央行演講詞第 9 頁註 16](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}預估，提領實體黃金的等候時間可從約兩週縮短到三天。試辦後要怎麼驗收？起算日是客戶提出申請、銀行確認，還是金條備妥？遇到連假怎麼算？中途取消的人有沒有算進去？

我還會要求銀行同時公布作業面的數字。每百筆有幾筆要人工補帳？最快交割的那一天，銀行事前得多準備多少資金？客戶少等幾天，銀行卻要長時間多備一筆錢，值不值得？這才是該拿到會議桌上討論的取捨。

## 五、台灣現在值得做什麼？ {#taiwan}

**我會先把跨機構清算與例外處理做紮實。** 2026 年 12 月 10 日央行公布的路線，讓這件事有了可以具體討論的對象。

1. **誰在做？** [集保結算所](https://www.tdcc.com.tw/portal/zh/news/content/4028c0b49b3616c3019c03803d26016b)參與金管會的債券和基金代幣化驗證。另一邊，央行和金管會促請財金公司與銀行共組金融聯盟鏈。[央行演講詞](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}把與四大證券周邊機構整合列為後續方向。
2. **銀行拿什麼付錢？** 2025 年，財金公司與集保試驗存款代幣和債券代幣的交割，由央行準備金代幣支援。2026 年央行又同意試辦，把跨行結算擔保專戶的部分餘額轉為跨行結算代幣。這讓銀行有機會沿用原有清算資金，無須把發行新臺幣穩定幣當成前提。[央行簡報檔第 15 至 18 頁](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}畫出了兩個階段。
3. **誰可以用？** [金融聯盟鏈規劃在 2027 年先試辦銀行間的黃金存摺交易](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}。客戶和銀行間的代幣交易，還要等金管會正式核准銀行開辦存款代幣後再規劃。

我把買黃金這一筆交易，從銀行收單到櫃檯提領，拆在[台灣的代幣化清算案例]({{ '/technical/rwa/taiwan-settlement/' | relative_url }})裡。讀的時候可以特別留意，哪些步驟能由程式一起完成，哪一步還是得有人當面把金條交出去。

## 回到那張提領憑證 {#decision}

如果兩家銀行共用一份紀錄，客戶少跑一趟，出了錯還能清楚交代誰來補救，我會支持投資。要是整個流程只多了一張能看見代幣餘額的畫面，帳還得各對一次，客戶還得回原分行，我會先把預算留著。

**2026 年 12 月 19 日查核。** 依[央行演講及簡報](https://www.cbc.gov.tw/tw/cp-303-195310-482ff-1.html){: target="_blank" rel="noopener noreferrer" title="開啟央行網站"}、[台銀實證進度](https://wwwap.bot.com.tw/fintech/poc-gold-token.html)和[國際交割建議](https://www.bis.org/publications/recommendations-securities-settlement-systems.pdf#page=20)核對清算機制。文中的價差與斷線情境是假設，驗收方式是我的建議。試辦日期、實際等候時間與資金成本仍待確認。

如果你的團隊正在評估 RWA 的可能性，歡迎了解我的 [技術顧問服務]({{ '/technical/' | relative_url }}) 與 [Web3 企業內訓]({{ '/education/crypto/' | relative_url }})。也歡迎從[系列總論]({{ '/technical/rwa-tokenization-overview/' | relative_url }})開始，把整個脈絡讀一遍。
