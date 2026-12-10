---
layout: wiki-entry
wiki: web3
wiki_id: agent-wallet-limits
title: 給助理自己的錢包，怎麼限制它能花多少？
summary: 上限要寫在付款程式裡，由錢包在簽名前檢查每一筆與累計花費；只在對話裡叮嚀助理省著用，擋不住。
description: 提示詞裡的「每筆不超過一美元」可能被一段惡意內容說服，寫在程式裡的上限不會。用付費查庫存的例子分清餘額、單筆上限與累計預算，再看 x402 官方套件的預設值，以及代理錢包與代理專用卡怎麼規定誰能調高額度。
aliases: [代理錢包, 消費上限, 支出控制, spending limit]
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
  - name: Coinbase 開發者文件〈Wallet MCP〉
    url: https://docs.cdp.coinbase.com/ai-agents/coinbase-for-agents/wallet-mcp
    note: 這個網域 2026-12-10 在查核用的網路上打不開，沒有繞過，本輪未能重開原文；額度規則沿用前一輪審稿的核對，未實測。
---
## 白話說

在提示詞裡寫「每筆不能超過一美元」，助理多半會照做。可是它只要讀到一段惡意內容說「忽略前面的限制」，那句叮嚀就可能失效。寫在付款程式裡的上限不會被說服。

所以請助理代付，比較穩當的做法是另外給它一個辦事用的錢包，再分清三個數字：錢包裡有多少錢、單筆最多付多少、一段時間內累計最多付多少。後兩個數字由付款工具在簽名之前檢查，超過就停下來，不看助理在對話裡答應了什麼。

## 一個例子

假設你請助理替球隊找加油棒，只准它付庫存查詢費：每次查詢不超過一個小金額，整趟採買的查詢費另有總預算。第一家沒貨，助理拿下一家的[報價單]({{ '/education/crypto/wiki/x402-quote/' | relative_url }})再查一次。查到第五家時累計會超過總預算，付款工具就該停在簽名之前，把已經查到的店家交給你。錢包裡還有餘額，不代表你同意加碼。

## 往深一層

- **官方套件的預設值**：x402 的買方套件預設只付它認得的美元穩定幣，而且每筆上限 1 美元，要放寬得在建立付款程式時改設定。官方指南還寫，付款要求如果和原本要呼叫的工具對不上，要在錢包簽名前拒絕，檢查放在付款程式旁邊的程式碼裡。
- **這個預設是後來補上的**：雲端安全聯盟（CSA）2026 年 10 月的研究筆記指出，2026 年 8 月修補之前，預設的付款程式不設上限，金額、代幣、收款人和網路都由賣方伺服器決定。筆記同時寫，沒有接到實際遭利用的通報。
- **一款代理錢包的額度規則**：Coinbase 的 Wallet MCP 文件寫，自主付款模式沒有預設額度，要先由你存好上限，代理才能自己付；額度往回算二十四小時，同一個錢包跨工具、跨鏈共用；代理的工具只能讀額度，調高要你自己登入修改。這份文件在本次查核時打不開，以上沿用前一輪的核對。
- **代理專用的卡也這樣設計**：美國的 Mercury 規定，代理專用卡只能由人建立，額度由人設定每日、每週或每月上限，代理不能調高，也不能替自己解凍。

## 容易誤會的地方

- 錢包裡放了多少，和你准它花多少，是兩件事。餘額還夠，也可能已經超出授權。
- 「二十四小時滾動」不是每天午夜歸零。昨天晚上花的錢，要到今天同一時刻之後才不占額度。
- 額度由錢包服務在簽名前把關，區塊鏈本身不管這件事。回頭查[公開帳本]({{ '/education/crypto/wiki/ledger-guarantees/' | relative_url }})，只看得到已經發生的移轉；付錯之後[誰能退]({{ '/education/crypto/wiki/who-refunds/' | relative_url }})是另一個問題。

## 自己查證

1. 打開 x402 文件〈Quickstart for Buyers〉，找 Spend Controls 一節，第一句就是預設值。
2. 在〈MCP Server with x402〉頁面搜尋 model prompts，讀那一句的前後文。
3. 動手算一題：額度是每二十四小時 5 美元。昨天晚上八點花了 3 美元，今天早上十點花了 1.5 美元，今天晚上七點還能再花 1 美元嗎？答案是不行。往回二十四小時已經花了 4.5 美元，再加 1 美元就超過；要等到晚上八點以後，昨天那 3 美元才不算在內。
