---
kind: "art"
key: "art-ml-debt"
title: "機器學習系統裡看不見的技術債"
seo_title: "〈機器學習系統裡看不見的技術債〉：模型程式碼只是其中一小塊"
description: "機器學習的程式碼，只是整個系統裡的一小塊。列出機器學習特有的債：外面的資料悄悄變了、改一個輸入其他輸入的效果也跟著變、到處是用來黏接的程式。"
year: "2015"
group: "AI 與工程"
by: "Sculley 等人"
line: "機器學習的程式碼，只是整個系統裡的一小塊。"
did: ["列出機器學習特有的債：外面的資料悄悄變了、改一個輸入其他輸入的效果也跟著變、到處是用來黏接的程式。"]
eg: ["兩家投資公司各有一個預測股價的模型。其中一家改了模型，買賣跟著變，另一家的模型讀到的市場也變了。兩套系統沒有相連，卻透過市場互相影響。"]
deep: ["論文把機器學習程式碼畫成一個小方塊，周圍還有資料收集、驗證、設定、服務、監控和分析工具。圖的重點是提醒讀者考慮整個系統，方塊面積沒有代表實際成本比例。"]
use: ["有人說「模型接好了，下週就能上」，先請他列出旁邊還要做的事：資料從哪來、誰檢查、壞了誰會知道。再給他看論文裡的這張圖。"]
related: [{"k": "人物", "t": "Ward Cunningham", "u": "/education/software-engineering/people/cunningham/", "d": "先交出去像借錢，借了要還。", "img": {"s": "/assets/img/se-library/person-cunningham-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Ward Cunningham 微笑，身後是一片綠意"}}, {"k": "文章", "t": "Model Cards for Model Reporting", "u": "/education/software-engineering/articles/model-cards/", "d": "藥有仿單，AI 模型也該有一張。", "m": "MC"}, {"k": "做法", "t": "可觀測性", "u": "/education/software-engineering/techniques/observability/", "d": "出事時能問新問題，不用先改程式。", "img": {"s": "/assets/img/se-library/tech-observability-s.webp", "sw": 480, "sh": 320, "alt": "汽車儀表板，時速表和轉速表中間亮著紅色里程數和一個車子圖示"}}]
sources: [{"t": "全文", "u": "https://proceedings.neurips.cc/paper_files/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf"}]
gl: [{"t": "監控", "d": "隨時記下系統的狀況，出問題時看得出來。"}]
updated: "2026-12-23"
prev_item: {"t": "為什麼 Google 把幾十億行放在同一個倉庫", "u": "/education/software-engineering/articles/monorepo/"}
next_item: {"t": "Attention Is All You Need", "u": "/education/software-engineering/articles/attention/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
