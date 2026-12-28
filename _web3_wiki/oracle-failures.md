---
layout: wiki-entry
wiki: web3
wiki_id: oracle-failures
title: 裁判也會出錯：一支溫度計、一場投票和先知道答案的人
summary: 帳可以照規則記得一筆不差，但答案讀自哪支儀器、由誰解讀規則、誰比別人早知道消息，都發生在帳本以外。
description: 有人押 119 美元賭巴黎的最高溫，機場測站的讀數剛好跳高。從這支溫度計、一場結案投票的爭議和兩件被控用內幕消息下注的案子，分清資料來源、判定程序與消息先後三種出錯的地方。
aliases: [預言機風險, 結案爭議, 內幕消息]
needs: 先知道平台怎麼選定一道題的答案
prereq: [oracle]
takeaways:
  - 儀器讀到的溫度可以和附近測站比對
  - 記下採用哪個答案，仍可能判錯
  - 成交紀錄看不出誰事先知道消息
category: prediction
order: 15
verified: 2026-12-29
permalink: /education/crypto/wiki/oracle-failures/
nav_active: education
related: [uma-optimistic-oracle, ledger-guarantees, tie-rules, price-as-information, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#resolve
    note: 分別介紹選務機關的認定與市場的提案、異議程序。
  - title: 專欄：預言機：鏈外資料如何安全地進到區塊鏈？
    url: /technical/oracle-architecture-risks/
    note: 說明區塊鏈為什麼看不到外面的世界，以及把外部資料帶進來的幾種做法。
illus:
  src: /assets/img/web3-wiki/oracle-failures.webp
  alt: "AI 生成插畫：屋頂氣象站上立著一支巨大溫度計和感測器塔，實習生史旺姬拿著平板對照讀數、一臉疑惑，戴白色笑臉大帽的老師指著閃著警示燈的感測器。"
sources:
  - name: 美國全國公共廣播電臺（NPR）報導，KPBS 轉載：巴黎機場測站異常讀數（2026-04-23）
    url: https://www.kpbs.org/news/science-technology/2026/04/23/french-police-probe-suspected-weather-device-tampering-after-odd-polymarket-bet
    note: 媒體報導，2026-12-10 讀取。核對了 119 美元與 21,398 美元、區內其他測站沒有記到升溫（引分析公司 Bubblemaps）、法國氣象局已報案、報導時仍在調查、平台改用另一座機場測站。
  - name: The Block：美烏礦產協議題的結案爭議（2025-03-26）
    url: https://www.theblock.co/post/348171/polymarket-says-governance-attack-by-uma-whale-to-hijack-a-bets-resolution-is-unprecedented
    note: 媒體報導，2026-12-10 讀取。核對了 9% 到 100%、報導所稱約 700 萬美元、平台說明兩國尚未正式同意、平台稱情況前所未見但不退款。左右投票屬使用者指稱。
  - name: UMA 官方文章〈Improving Oracle Efficiency with Managed Proposers〉（2025-08-12）
    url: https://blog.uma.xyz/articles/managed-proposers
    note: 2026-12-10 讀取。核對了按題指定提案人名單、異議仍人人可提，以及 99.7% 與 85.8% 兩個準確率。
  - name: UMA 官方文件〈How does UMA work?〉
    url: https://docs.uma.xyz/protocol-overview/how-does-umas-oracle-work
    note: 2026-12-10 讀取。核對了爭議由質押 UMA 的人投票、單一答案需達已質押量的 65%。
  - name: ABC7 New York：Google 工程師遭控用內部資料下注（2026-05-28）
    url: https://abc7ny.com/post/google-employee-charged-using-inside-information-make-1million-polymarket/19182130/
    note: 媒體報導，2026-12-10 讀取。內容為美國聯邦檢方的指控，開審時間見下面 iGaming Business 一則。
  - name: NBC New York：美軍士兵遭控用行動機密下注（2026-04-23）
    url: https://www.nbcnewyork.com/news/national-international/us-special-forces-soldier-maduro-raid-charged-betting/6493817/
    note: 媒體報導，2026-12-10 讀取。內容為起訴當時的指控，判決見下面兩則。
  - name: Task & Purpose：士兵下注案，一項有罪、四項無罪（2026-12-20）
    url: https://taskandpurpose.com/news/soldier-van-dyke-convicted-polymarket/
    note: 媒體報導，2026-12-29 讀取。核對了 12 月 18 日的判決、五項罪名各自的結果、逾 40 萬美元的獲利，以及預定 2027 年 6 月 25 日量刑。
  - name: 美聯社報導，Scripps News 轉載：陪審員談四項無罪的原因（2026-12-18）
    url: https://www.scrippsnews.com/us-news/military/us-soldier-convicted-of-wire-fraud-in-case-involving-polymarket-bets-on-maduros-ouster-in-venezuela
    note: 媒體報導，2026-12-29 讀取。核對了陪審團在電匯詐欺這一項認定他用了政府的保密資訊，以及部分陪審員怎麼說明四項無罪。
  - name: iGaming Business：士兵案判決，兼談 Google 工程師案（2026-12-18）
    url: https://igamingbusiness.com/prediction-markets/mixed-verdict-for-us-soldier-in-polymarket-maduro-case/
    note: 媒體報導，2026-12-29 讀取。核對了 Google 工程師案預定 2027 年 6 月開審。
  - name: 美國國會官網：S. 4035 法案進度與全文
    url: https://www.congress.gov/bill/119th-congress/senate-bill/4035/all-actions
    note: 2026-12-29 讀取。核對了參議院 11 月 19 日、眾議院 12 月 21 日通過，12 月 22 日送交總統，以及全文第 2 節：禁止明文提到這幾類事情的題目，和結果主要取決於個人死亡的題目。
  - name: Decrypt：2025 年教宗選舉的市場價格（2025-05-09）
    url: https://decrypt.co/318672/american-cardinal-prevost-elected-pope-betting-markets-upset
    note: 媒體報導，2026-12-10 讀取。核對了當選人在 Kalshi 的價格為 1.2%。
  - name: SecurityWeek：預測市場網頁遭植入惡意程式（2026-06-26）
    url: https://www.securityweek.com/3-million-reportedly-stolen-in-polymarket-hack/
    note: 媒體報導，2026-12-10 讀取。核對了第三方供應商遭入侵、資安公司 PeckShield 估計約 300 萬美元、平台表示全額補償。
---
## 白話說

依媒體報導，2026 年 4 月，有人押了 119 美元，賭巴黎某天最高溫會超過指定溫度。差不多同一時間，機場溫度計的讀數突然跳高，他淨賺 21,398 美元。收付款的帳一筆都沒記錯，出問題的是那支溫度計的讀數。要查當天到底有沒有那麼熱，得去看附近其他溫度計。

國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }})讓人用錢表達對一件事會不會發生的判斷。事後平台要決定採用哪個答案。把外面的消息交給記帳程式的機制叫[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})。有一種做法是先讓人提答案，期限內沒人反對就採用，叫[樂觀預言機]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。

帳上能查到平台最後判定「有超過」還是「沒超過」。要知道這個答案可不可信，還得看溫度是怎麼量的、誰判定讀數算不算，以及有沒有人比別人早知道消息。

## 一個例子

那道題問的是 2026 年 4 月 15 日巴黎的最高溫，規則指定看戴高樂機場的測站。依媒體報導，分析公司 Bubblemaps 比對後發現，附近其他測站都沒記到這波升溫。其他測站能幫人看出異常，決定這題答案的卻只有那一支儀器。一題的答案如果只靠一支儀器，那支儀器就是整道題最脆弱的地方。

法國氣象局向機場警方報案。報導刊出時仍在調查，有沒有人動過儀器尚無結論。網路上關於打火機或吹風機的說法都只是猜測。平台後來改看另一座機場的測站。

## 往深一層

**判定程序出過爭議。**依媒體報導，2025 年 3 月有一題問烏克蘭會不會在 4 月前同意美國提出的礦產協議。3 月 24 到 25 日，「會」的價格從 9% 走到 100% 並結案，平台自己的說明卻寫兩國當時尚未正式同意。使用者指稱有人拿大量能投票的[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})左右了結果，這個說法未經證實。平台回應情況「前所未見」，但不算市場失靈，不退款。機制上，投票是照鎖進系統（[質押]({{ '/education/crypto/wiki/staking-bond/' | relative_url }})）的代幣數量計算，持有量大的人影響力就大。同年 8 月，提供這套判定程序的 [UMA]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 修改規則：平台可以按題指定提案人名單，異議仍然人人可提。UMA 公布的數字是名單上的提案人準確率 99.7%，其他人 85.8%。

**有人先知道。**依媒體報導，2026 年 4 月，美國聯邦檢方起訴一名美軍士兵，指控他用軍事行動的機密下注，獲利逾 40 萬美元。12 月 18 日，陪審團判他電匯詐欺（用網路等電子通訊行騙）有罪，認定他用政府的保密資訊獲利。另外四項無罪，包括竊取未公開的政府資訊和用政府機密謀利。有陪審員告訴美聯社，無罪牽涉一個法律問題：他下注時人在委內瑞拉外海的軍艦上，這幾項罪名能不能在紐約起訴。

另據報導，檢方同年 5 月起訴一名 Google 工程師，指控他用公司內部的搜尋資料押注年度搜尋排行，獲利約 120 萬美元；預定 2027 年 6 月開審。價格裡如果有人早就知道答案，其他人等於在和他對賭，而[公開帳本]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})看得到成交，看不出誰知道什麼。

**有一類題目可能不能再開。**美國國會 2026 年 12 月 21 日通過一項法案（編號 S. 4035）。它如果生效，在美國商品期貨交易委員會（CFTC）登記的平台，不能再開明白提到恐怖主義、暗殺、戰爭或美軍軍事行動的題目，也不能開結果主要取決於某個人死亡的題目。法案隔天送交總統，到 12 月 29 日查核時還不是法律。

**資訊進不來。**依媒體報導，2025 年 5 月教宗選舉在密室投票，後來當選的人在另一個國外預測市場 Kalshi 的價格只有 1.2%。沒有資訊可以匯集，[價格]({{ '/education/crypto/wiki/price-as-information/' | relative_url }})就只是猜。

**畫面被動手腳。**依媒體報導，2026 年 6 月平台網頁被一家供應商的程式植入惡意內容，資安公司初估約 300 萬美元資產被取走，平台表示全額補償。出事的是使用者眼前的網頁。

## 容易誤會的地方

- 「[上鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})所以可信」只說對一半。帳本保證紀錄沒被改，不保證寫進去的答案是對的。
- 檢方的指控不等於定罪。士兵案起訴五項，判有罪的只有一項；引用時要寫清楚是指控還是判決。
- 程序會出錯，也會修。礦產協議那一題的五個月後，提案規則改過一次。

## 自己查證

- 先讀站上的[預言機專欄]({{ '/technical/oracle-architecture-risks/' | relative_url }})，看看哪一步要靠人或儀器提供資料。
- （進階）讀美國全國公共廣播電臺（NPR）的報導，找分析公司 Bubblemaps 比對其他測站的那一段，以及平台改用哪座測站。
- （進階）讀 UMA〈Managed Proposers〉一文，核對 99.7% 與 85.8% 是哪段期間、哪些提案人的數字。
- （進階）到美國國會官網查 S. 4035，看狀態停在 To President（送交總統）、已經 Became Law（成為法律），還是被總統否決。

## 在台灣

這些案例是用來理解「帳本以外」哪裡會出錯的教材。在台灣，預測市場是拿來看、拿來研究的，見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
