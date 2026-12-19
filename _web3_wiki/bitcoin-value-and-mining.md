---
layout: wiki-entry
wiki: web3
wiki_id: bitcoin-value-and-mining
title: 比特幣的價格從哪來？挖礦在挖什麼？
summary: 比特幣有價格，是因為有人願意收、願意拿錢換；它的總數有上限，規則沒有人能單獨改。挖礦是電腦比賽算題，贏的記下一批帳並領到新幣與手續費。
description: 比特幣沒有中央機構發行或擔保，為什麼有人願意花錢買？從有人願意收、2100 萬枚上限與每 21 萬個區塊減半、沒有人能單獨改規則三件事講起，再拆開挖礦與工作量證明在做什麼。只講機制，不談價格會不會漲。
aliases: [比特幣價值, 比特幣為什麼有價值, 挖礦, 礦工, 工作量證明, Proof-of-Work, PoW, 減半, halving, 2100 萬枚, 區塊獎勵]
plain_title: 比特幣沒有哪個機構發行或撐腰，為什麼有人願意花錢買？挖礦又是在挖什麼？
needs: 知道比特幣是一種只存在網路上的幣就能讀
prereq: [cryptocurrency, blockchain]
takeaways:
  - 有人願意換才有價格，總數有上限
  - 挖礦是比賽算題，贏的人記帳並領獎勵
  - 價格由供給和需求決定，沒有人保證
category: basics
order: 22
verified: 2026-12-11
permalink: /education/crypto/wiki/bitcoin-value-and-mining/
nav_active: education
related: [cryptocurrency, blockchain, ledger-guarantees, who-refunds, age-limits-and-scams]
illus:
  src: /assets/img/web3-wiki/bitcoin-value-and-mining.webp
  alt: "AI 生成插畫：一排發光電腦機櫃中一台亮起金光，吐出的方塊接上方塊光鏈；戴白色笑臉大帽的老師指著新方塊，實習生史旺姬托著一枚金幣。"
sources:
  - name: "比特幣白皮書〈Bitcoin: A Peer-to-Peer Electronic Cash System〉"
    url: https://bitcoin.org/bitcoin.pdf
    note: 2026-12-11 下載全文重新核對。第 4 節 Proof-of-Work（尋找使雜湊開頭有規定數量零位元的值、檢查只要算一次雜湊、遞增 nonce、改舊區塊須重做其後所有區塊並追過誠實節點、one-CPU-one-vote 與最長鏈、多數 CPU 運算能力在誠實節點手上的前提、區塊產生太快則難度提高）；第 5 節節點只接受交易都有效且未被花用的區塊；第 6 節 Incentive（區塊第一筆交易產生新幣給區塊建立者、因為沒有中央機構發行、以淘金者耗費資源讓黃金進入流通為類比、耗費的是 CPU 時間與電力、交易輸出小於輸入的差額為手續費、預定數量發完後可全改由手續費支付）。全文搜尋 mining、miner，只有第 6 節 gold miners 一處。
  - name: bitcoin.org 常見問答（FAQ）
    url: https://bitcoin.org/en/faq
    note: 2026-12-11 重新讀取。核對原文：沒有人擁有比特幣網路；價值不依賴對中央機構的信任、只來自願意收它當付款的人；價格由供給與需求決定、仍非常不穩定；每年新發行量自動減半直到總數 2100 萬枚；沒有個人或組織能控制協定、修改協定需幾乎所有使用者配合；掌握一半運算能力者能阻擋或撤銷近期交易；工作量證明只能靠大量嘗試計算產生；挖礦一名借自採金礦的類比；交易確認後不可撤回、只能由收款人退還。
  - name: bitcoin.org〈About bitcoin.org〉
    url: https://bitcoin.org/en/about-us
    note: 2026-12-11 讀取。核對「Bitcoin.org is not Bitcoin's official website.」「nobody can speak with authority in the name of Bitcoin」，以及網域最初由比特幣最早的兩位開發者註冊。
  - name: Bitcoin Core 原始碼 validation.cpp（GetBlockSubsidy）
    url: https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/validation.cpp
    note: 2026-12-11 重新讀取。核對 nSubsidy = 50 * COIN、halvings = nHeight / nSubsidyHalvingInterval，註解「Subsidy is cut in half every 210,000 blocks which will occur approximately every 4 years.」
  - name: Bitcoin Core 原始碼 kernel/chainparams.cpp
    url: https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/kernel/chainparams.cpp
    note: 2026-12-11 重新讀取。核對主網（CMainParams）nSubsidyHalvingInterval = 210000。
  - name: Bitcoin Core 原始碼 consensus/amount.h
    url: https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/consensus/amount.h
    note: 2026-12-11 重新讀取。核對 MAX_MONEY 為 21,000,000 * COIN，註解寫它不是總供給、是一道檢查上限（sanity check），實際總量目前少於 2100 萬枚。
  - name: 金管會新聞稿：公告完成洗錢防制登記之提供虛擬資產服務之事業或人員名單
    url: https://www.fsc.gov.tw/ch/home.jsp?id=96&parentpath=0%2C2&mcustomize=news_view.jsp&dataserno=202509220001&dtable=News
    note: 2026-12-11 重新讀取（2025-09-22 發布）。核對「虛擬資產無漲跌幅限制容易暴漲暴跌，交易風險高」。
---
## 白話說

園遊券能換到東西，是因為主辦單位答應收。[比特幣]({{ '/education/crypto/wiki/cryptocurrency/' | relative_url }})沒有主辦單位。bitcoin.org 這個網站的常見問答寫，沒有人擁有比特幣網路，它的價值也不靠對哪個中央機構的信任。有人願意花錢買，可以從三件事看：

- **有人願意收**：常見問答寫，比特幣的價值只來自願意收它當付款的人，一枚的價格由供給和需求決定。
- **數量有上限**：新的比特幣照寫死的規則慢慢發出來，發的速度每隔一段時間砍一半，總數不會超過 2100 萬枚。
- **沒有人能單獨改規則**：帳本由許多台電腦各存一份、各自核對。常見問答寫，沒有哪個人或組織能控制這套規則，要改得幾乎所有使用者都配合。

這三件事說明它為什麼能有價格，沒有說它該值多少，也沒有人保證。常見問答寫價格仍然很不穩定；金管會提醒，虛擬資產沒有漲跌幅限制，容易暴漲暴跌。

比特幣的帳是一批一批記的。一批交易打包在一起，叫一個區塊，新的區塊接在舊的後面，串成[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})。

挖礦，就是一群電腦比賽算一道題。這道題沒有捷徑，只能一直換數字去試，很耗電。先算出答案的電腦，取得把下一批交易記進帳本的權利；其他電腦檢查答案和每筆交易都沒問題，就接受這一批。這種「用算題花掉的工夫來決定誰記帳」的設計，叫工作量證明（Proof-of-Work）。

常見問答也寫了它的限度：誰掌握全網一半的運算能力，就能擋下或撤銷最近的交易。

贏的電腦有兩筆收入：系統發給它的一筆新幣，加上這批交易付的手續費（發交易的人付的小額費用）。白皮書把發幣比作淘金的人花資源讓金子進入流通，比特幣花的是運算時間和電力。常見問答說，「挖礦」一名就借自採金礦。

## 一個例子

社團有一本公共記帳本，每次聚會結束，要有人把這次的收支寫進新的一頁。規則是：誰先解出一題很難、只能一格一格試的謎題，誰就能寫這一頁。寫完其他社員檢查，答案和帳目都對，這頁就算數，寫的人拿到一張新發的點數券，再加上大家附的小費。每寫滿一定頁數，新發的點數券就少一半。

有人想偷改前面某一頁，得把那一頁和後面每一頁的謎題全部重解，還要追過其他人繼續往下寫的進度。只要大部分解題的力氣在守規矩的人手上，這就很難做到。

和真的比特幣不一樣的地方：真實的題目由電腦算，參加比賽的是世界各地大量的電腦，而且這本帳誰都能查。

## 往深一層

- **題目是什麼**：白皮書第 4 節寫，電腦在區塊裡不斷更換一個數字（nonce），讓整個區塊經過雜湊（SHA-256，一種把任何資料變成固定長度亂碼的算法）算出來的結果，開頭有規定數量的零。要找到很費工，要檢查只要算一次。區塊出得太快，題目就變難，讓每小時產出的區塊數維持在目標附近。
- **以誰的帳為準**：白皮書說工作量證明本質上是「一顆 CPU 一票」（CPU 是電腦裡負責運算的晶片），大家以累積最多工作量的最長鏈為準。要改過去的區塊，得重做那個區塊和之後所有區塊的工作量，再追過誠實的電腦。這個保證的前提，是多數運算能力（常簡稱算力）在誠實的電腦手上。
- **獎勵怎麼減半**：Bitcoin Core（公開原始碼的比特幣軟體）的程式碼寫，一開始每個區塊獎勵 50 枚，每 21 萬個區塊減半一次，註解寫大約每 4 年一次。程式用 2100 萬枚當檢查金額的上限，註解寫實際總量少於這個數，所以前面說「不會超過」。
- **手續費怎麼來**：白皮書第 6 節寫，一筆交易付出去的金額如果少於帶進來的金額，差額就是手續費，併入這個區塊的獎勵。預定數量的幣發完以後，獎勵可以完全改由手續費支付。

## 容易誤會的地方

- 總數有上限，價格還是可能大跌。還要有人願意買。
- 「挖礦」沒有挖實體的東西，是電腦反覆試算，搶下一批帳的記帳權與獎勵。
- 交易確認後撤不回來，常見問答寫只能由收到的人退還，見[出錯誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})。
- 帳本防偷改，不代表帳上寫的事都符合現實，見[公開帳本能證明什麼]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})。
- bitcoin.org 不是比特幣的官方網站，它的自我介紹寫明這一點。

維護比特幣軟體的人能要求大家換一套規則嗎？翻開《比特幣，誰說了算？》，讀讀 [Wladimir van der Laan 怎麼談維護者的分工]({{ '/education/crypto/bitcoin-atlas/' | relative_url }}#wladimir-van-der-laan)。

## 自己查證

- 動手算：一開始每個區塊 50 枚，前 21 萬個區塊一共發出幾枚？下一輪每個區塊 25 枚，又發出幾枚？把每一輪加起來，會越來越接近哪個數字？
- 打開 bitcoin.org 的常見問答，找「21 million」和「volatile」兩個詞。
- （進階）讀白皮書第 4 節與第 6 節。
- （進階）在 Bitcoin Core 原始碼 validation.cpp 搜尋 GetBlockSubsidy，看獎勵怎麼減半。
