---
layout: wiki-entry
wiki: web3
wiki_id: uma-optimistic-oracle
title: 誰來判定結果？UMA 樂觀預言機怎麼處理異議
summary: 先讓人押保證金提出答案，留一段時間給別人反對；第一次被反對就重提一次，第二次仍被反對才交給代幣持有人投票。
description: 程式能把「答對的每份換回一美元」執行得分毫不差，卻讀不到記分板。用一場因雨暫停的球賽說明樂觀預言機的提案、保證金、異議與投票，再往下看投票門檻與時程。
aliases: [樂觀預言機, UMA, Optimistic Oracle, DVM]
plain_title: 球賽還沒打完，有人說主隊贏了，誰能改答案？
needs: 先認識預言機和保證金
prereq: [oracle, staking-bond]
takeaways:
  - 沒人反對時，平台採用提出的答案
  - 第一次有人反對，就重新提一次答案
  - 再次有爭議，才由鎖住代幣的人投票
category: prediction
order: 14
verified: 2026-12-29
permalink: /education/crypto/wiki/uma-optimistic-oracle/
nav_active: education
related: [oracle-failures, tie-rules, ledger-guarantees, election-night-prices, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#resolve
    note: 分別介紹選務機關的認定與市場的提案、異議程序。
figure:
  src: /assets/img/diagrams/web3-wiki/uma-flow.svg
  width: 944
  height: 389
  src_m: /assets/img/diagrams/web3-wiki/uma-flow-m.svg
  width_m: 400
  height_m: 672
  alt: Polymarket 的 UMA 結案流程分三段。第一段，提案人先押保證金提出結果，通常 750 美元，等待期間無人異議就依原提案定案。第二段，有人押同額保證金提出異議，就重新提案，重提後無人異議就依新提案定案。第三段，再有異議才交付投票，由持有 UMA 代幣的人投票決定結果。
  caption: 第一次異議讓題目重新提案，第二次仍有異議才進入投票。
sources:
  - name: Polymarket 官方文件〈Resolution〉（Wayback Machine 2026-11-03 存檔）
    url: https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution
    note: 2026-12-10 讀取存檔（原網址在查核環境打不開，依存檔內容）。核對了保證金通常 750 美元、異議期 2 小時、異議者押同額、第二次仍被異議才投票、保證金分配、討論 24 到 48 小時、投票約 48 小時、有爭議時全程 4 到 6 天。
  - name: UMA 官方文件〈How does UMA work?〉
    url: https://docs.uma.xyz/protocol-overview/how-does-umas-oracle-work
    note: 2026-12-10 讀取。核對了請求帶的四項內容、24 小時提交與 24 小時揭示、65% 門檻、扣減質押與解除質押等待一週。
  - name: UMA 官方文件〈How does UMA resolve prediction markets?〉
    url: https://docs.uma.xyz/protocol-overview/how-does-uma-resolve-prediction-markets
    note: 2026-12-10 讀取。核對了第一次異議後以同一份規則發出第二次請求、提案人名單，以及異議期可以延長或縮短。
  - name: UMA 改進提案 UMIP-107（YES_OR_NO_QUERY）
    url: https://github.com/UMAprotocol/UMIPs/blob/master/UMIPs/umip-107.md
    note: 2026-12-10 讀取。核對了狀態為 Approved、建立日 2021-06-03，以及 p1 到 p4 四種回傳值的意思與預設值。
  - name: UMA 官方文章〈Improving Oracle Efficiency with Managed Proposers〉（2025-08-12）
    url: https://blog.uma.xyz/articles/managed-proposers
    note: 2026-12-10 讀取。核對了可按題指定提案人名單、異議仍然人人可提。
  - name: 全國法規資料庫，《公職人員選舉罷免法》第 69 條
    url: https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=D0020010&flno=69
    note: 2026-12-10 讀取。核對了重新計票的門檻與期限。
  - name: 中央選舉委員會：重行審定雲林縣與花蓮縣縣長選舉結果（2026-12-18）
    url: https://web.cec.gov.tw/central/article/66717
    note: 2026-12-29 讀取。核對了兩縣重新計票後的票數與當選人。
---
## 白話說

球場的記分板上，主隊領先。要是一個程式負責在賽後算出「猜對的人每份換回 1 美元」，它怎麼知道球賽打完了？許多電腦一起核對的公開帳本叫[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})。程式能照帳上的答案算錢，自己卻看不到場邊的比分。

把球場這類外界消息交給帳上程式的機制，叫[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})。國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 讓人用錢表達對賽果等事件的判斷。它用 [UMA]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 這套系統認定答案，做法叫「樂觀預言機」（Optimistic Oracle）。「樂觀」指的是先讓人依題目規則報答案，留時間讓大家檢查，沒人反對才採用。

報答案的人要先押一筆錢，提錯可能拿不回來。這筆錢叫[保證金]({{ '/education/crypto/wiki/staking-bond/' | relative_url }})，依文件通常是 750 美元。讓別人提出異議的時間預設是 2 小時。

## 一個例子

假設題目問「主隊有沒有贏」，約定以聯盟公布的正式賽果為準。比賽因雨暫停，有人看主隊領先就報「贏了」。另一個人拿出聯盟的停賽公告，押上同額保證金，指出領先還不能算贏球。

第一次有人反對，就重新提一次答案。第二次的答案如果沒人反對，平台就照它算。第二次還有人反對，才進入投票。這時由把 UMA [代幣]({{ '/education/crypto/wiki/token/' | relative_url }})鎖在系統裡的人看證據決定。代幣是帳上的數位單位，鎖住的數量會影響一票有多重。

## 往深一層

**題目一建立，請求就送出。**請求帶著四樣東西：規則文字、給提案人的獎勵、提案要押的保證金、最短異議期。UMA 替是非題核准過一種提問格式 YES_OR_NO_QUERY，寫在改進提案 UMIP-107（狀態為 Approved，已核准）：預設值是答案為「否」回傳 0，「是」回傳 1，無法判定回傳 0.5，另有一個值專門表示「問得太早」。個別題目是否採用這個格式，本條目沒有核對。

**保證金怎麼分。**依 Polymarket 文件，投票後贏的一方拿回自己的保證金，再加對方的一半。提得太早或提錯，保證金整筆賠掉。

**投票怎麼投。**爭議送進 UMA 的資料驗證機制（Data Verification Mechanism，簡稱 DVM）。有投票權的是把 UMA 代幣質押（stake，鎖進系統）的人。先用 24 小時祕密提交（commit），再用 24 小時公開揭示（reveal），這樣沒辦法抄別人的票。單一答案要拿到已質押代幣的 65% 才算數。沒投票或投在少數那一邊，質押會被扣一部分（slashing），分給多數方。解除質押要等一週。

**時程。**沒人反對，約 2 小時結案。走到投票，先有 24 到 48 小時的討論期，投票約 48 小時，前後 4 到 6 天。

**後來的修改。**2025 年 8 月起，平台可以按題指定哪些[地址]({{ '/education/crypto/wiki/address/' | relative_url }})能提案，異議仍然人人可提。異議期也能調整：UMA 文件舉例，單純的體育賽事可以短到約 15 分鐘，被標記為需要複查的提案則會延長。

## 容易誤會的地方

- 這場投票只決定市場怎麼記下這道題，球隊的戰績仍由聯盟認定。
- 標題只是描述問題，真正決定怎麼結案的是規則那段文字，例如[平手條款]({{ '/education/crypto/wiki/tie-rules/' | relative_url }})。
- 投票照質押（鎖在系統裡）的代幣數量計算，不是一人一票。這套程序自己也出過爭議，見[裁判也會出錯]({{ '/education/crypto/wiki/oracle-failures/' | relative_url }})。

## 自己查證

- 回到球賽因雨暫停的例子。第一次有人反對，第二次沒人反對，一共投了幾次票？答案是零次，平台會採用第二次提出的答案。
- （進階）讀 Polymarket 文件〈Resolution〉的存檔，找最後的「Resolution Timeline」表，核對 2 小時、24 到 48 小時、約 48 小時三列。
- （進階）讀 UMA 文件〈How does UMA work?〉的「Dispute Resolution via DVM」一節，找 65% 與兩段 24 小時。
- （進階）打開 UMIP-107 全文，找 p1、p2、p3、p4 四個值各代表什麼。

## 在台灣

選舉誰當選，由中央選舉委員會審定公告。依《公職人員選舉罷免法》第 69 條，前兩名差距在有效票數千分之三以內，次高票的人可以在投票日後七日內聲請重新計票，法院在二十日內完成。2026 年雲林（原差 173 票）與花蓮（原差 357 票）都重新計票過，中選會 12 月 18 日公布的結果是差 150 票和 238 票，兩縣當選人都沒變。市場那一題怎麼結案是另一套程序，兩者通常一致，但它們是兩件事。在台灣，這套機制是拿來了解的，不能拿選舉下注，見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
