---
layout: wiki-entry
wiki: web3
wiki_id: agent-wallet-limits
title: 給助理自己的錢包，怎麼限制它能花多少？
summary: 你可以把預算撥給助理，再用付款程式限制每次和累計能花多少。就算助理被網頁上的惡意文字騙了，超出上限也付不出去。
description: 提示詞裡的「每筆不超過一美元」可能被一段惡意內容說服，寫在程式裡的上限不會。用付費查庫存的例子分清餘額、單筆上限與累計預算，再看 x402 官方套件的預設值，以及代理錢包與代理專用卡怎麼規定誰能調高額度。
aliases: [代理錢包, 消費上限, 支出控制, spending limit]
plain_title: 錢包裡還有錢，怎麼讓助理花到我訂的上限就停？
needs: 知道零用錢要分次花就能讀
prereq: [wallet]
takeaways:
  - 餘額、單筆上限和總預算各算各的
  - 付款程式應在每次付錢前檢查
  - 到上限就停，加碼要由你決定
category: agent-pay
order: 9
verified: 2026-12-10
permalink: /education/crypto/wiki/agent-wallet-limits/
nav_active: education
related: [identity-and-authorization, x402-quote, eip-3009, who-refunds, ledger-guarantees]
deep:
  - title: 專欄：AI 代理付款實戰指南（買方：模型不拿私鑰）
    url: /technical/x402-agent-commerce-field-guide/#buyer
    note: 作者規劃的五項簽名前檢查：付到哪裡、付給誰、用什麼付、付多少、付幾次。
  - title: 專欄：AI 代理付款實戰指南（它會怎麼壞）
    url: /technical/x402-agent-commerce-field-guide/#risks
    note: 對照超支、被惡意內容騙去付、重複付款各自怎麼發生。
illus:
  src: /assets/img/web3-wiki/agent-wallet-limits.webp
  alt: "AI 生成插畫：實習生史旺姬捧著一個附有額度旋鈕和安全鎖的發光錢包交給小機器人，戴白色笑臉大帽的老師伸手轉動旋鈕設定上限。"
sources:
  - name: x402 官方文件〈Quickstart for Buyers〉
    url: https://docs.x402.org/getting-started/quickstart-for-buyers
    note: 2026-12-10 讀取，核對 Spend Controls 一節：預設只付認得的美元穩定幣、每筆上限 1 美元。
  - name: x402 官方指南〈MCP Server with x402〉
    url: https://docs.x402.org/guides/mcp-server-with-x402
    note: 2026-12-10 讀取，核對「付款要求與工具呼叫不符就在錢包簽名前拒絕」「支出控制不要只靠提示詞」。
  - name: 雲端安全聯盟（CSA）研究筆記〈x402 Agent Payment SDK Flaws〉
    url: https://labs.cloudsecurityalliance.org/research/csa-research-note-x402-agent-payment-sdk-flaws-20261025-csa/
    note: 研究單位的說法。2026-12-10 讀取，核對 2026 年 8 月修補前預設不設上限，以及沒有實際遭利用的通報。
  - name: Mercury 說明中心〈Agent cards〉
    url: https://support.mercury.com/hc/en-us/articles/51299754284948
    note: 2026-12-10 以瀏覽器讀取，核對代理專用卡只能由人建立、代理不能調高額度或自行解凍。
---
## 白話說

你在對話裡交代助理「每筆最多一美元」。這種寫給 AI 的指示，常叫作「提示詞」。助理多半會照做。可是它去網頁查資料時，只要讀到有人故意寫在上面的一句「忽略前面的限制」，又把這句話當成你給的新指示，那句叮嚀就可能失效。寫在付款程式（實際把錢付出去的程式）裡的上限不會被說服。

比較穩妥的做法是給助理專用的[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})，用它管理撥給助理的錢。付款程式每次都要看三個數字：還有多少錢、這一筆最多花多少、這段時間加起來最多花多少。超出規定，程式就不留下同意付款的[簽名]({{ '/education/crypto/wiki/private-key-signature/' | relative_url }})。就算助理在對話裡答應店家，也付不出去。

## 一個例子

你只准助理為球隊查加油棒的庫存。每查一家都要付費，你訂了每次查詢的上限，也訂了整趟採買能花的查詢費。

第一家沒貨，助理便讀下一家的[報價單]({{ '/education/crypto/wiki/x402-quote/' | relative_url }})。到了第五家，這一次的費用雖然很低，加上前面幾次卻會超過總預算。付款程式該在簽名前停下來，助理把已查到的店家交給你。錢包裡還有餘額，不代表你同意加碼。剩下的錢要不要繼續花，由你決定。

## 往深一層

- **官方套件的預設值**：x402 是一套讓程式按次付費的規則，它的買方套件預設只付它認得的美元[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})，而且每筆上限 1 美元，要放寬得在建立付款程式時改設定。官方指南還寫，付款要求如果和原本要呼叫的工具對不上，要在錢包簽名前拒絕，檢查放在付款程式旁邊的程式碼裡。
- **這個預設是後來補上的**：雲端安全聯盟（CSA）2026 年 10 月的研究筆記指出，2026 年 8 月修補之前，預設的付款程式不設上限，金額、[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})、收款人和網路都由賣方伺服器決定。筆記同時寫，沒有接到實際遭利用的通報。
- **一款代理錢包的額度規則**：提供錢包服務的 [Coinbase]({{ '/education/crypto/wiki/who-is-who/' | relative_url }}) 在 Wallet MCP（讓助理使用錢包的工具）的文件裡寫到，自主付款模式沒有預設額度，要先由你存好上限，代理才能自己付；額度往回算二十四小時，同一個錢包跨工具、跨鏈共用；代理的工具只能讀額度，調高要你自己登入修改。這份文件在本次查核時打不開，以上依作者備課時的整理，沒有重新對過原文，所以不列在出處裡。
- **代理專用的卡也這樣設計**：美國的 Mercury 規定，代理專用卡只能由人建立，額度由人設定每日、每週或每月上限，代理不能調高，也不能替自己解凍。

## 容易誤會的地方

- 錢包裡放了多少，和你准它花多少，是兩件事。餘額還夠，也可能已經超出授權。
- 「二十四小時滾動」不是每天午夜歸零。昨天晚上花的錢，要到今天同一時刻之後才不占額度。
- 額度由錢包服務在簽名前把關，[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})本身不管這件事。回頭查[公開帳本]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})，只看得到已經發生的移轉；付錯之後[誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})是另一個問題。

## 自己查證

1. 動手算一題：額度是每二十四小時 5 美元。昨天晚上八點花了 3 美元，今天早上十點花了 1.5 美元，今天晚上七點還能再花 1 美元嗎？答案是不行。往回二十四小時已經花了 4.5 美元，再加 1 美元就超過；要等到晚上八點以後，昨天那 3 美元才不算在內。
2. （進階）打開 x402 文件〈Quickstart for Buyers〉，找 Spend Controls 一節，第一句就是預設值。
3. （進階）在〈MCP Server with x402〉頁面搜尋 model prompts，讀那一句的前後文。
