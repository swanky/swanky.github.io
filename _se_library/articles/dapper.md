---
kind: "art"
key: "art-dapper"
title: "Dapper：Google 的分散式追蹤"
seo_title: "〈Dapper：Google 的分散式追蹤〉：替每個請求貼一張跟到底的號碼牌"
description: "替每個請求貼一張跟到底的號碼牌。一個請求經過上百個服務時，用同一個編號串起來，就能看到時間花在哪。只抽樣一小部分，成本才付得起。"
year: "2010"
group: "大系統怎麼做"
by: "Sigelman 等人"
line: "替每個請求貼一張跟到底的號碼牌。"
did: ["一個請求經過上百個服務時，用同一個編號串起來，就能看到時間花在哪。只抽樣一小部分，成本才付得起。"]
eg: ["Google 審查廣告的團隊重做一個服務時，用它找到好幾段其實可以同時做、卻排隊一個一個做的工作。團隊估計，等待時間最後降到大約原來的百分之一。"]
deep: ["做在共用的函式庫裡，應用程式的人幾乎不用改。沒有這一點，推不動。"]
use: ["一件事經過很多人才做完，卻不知道卡在哪裡，就給它一個編號，每一站記下花了多久。追蹤 AI agent 的每一步，也用同一個辦法。"]
related: [{"k": "做法", "t": "可觀測性", "u": "/education/software-engineering/techniques/observability/", "d": "出事時能問新問題，不用先改程式。", "img": {"s": "/assets/img/se-library/tech-observability-s.webp", "sw": 480, "sh": 320, "alt": "汽車儀表板，時速表和轉速表中間亮著紅色里程數和一個車子圖示"}}, {"k": "做法", "t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/", "d": "平均很好看，客人還是覺得慢。", "img": {"s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "alt": "一輛藍色遊覽車停在路邊"}}, {"k": "人物", "t": "Jeff Dean", "u": "/education/software-engineering/people/dean/", "d": "機器一多，壞掉就是日常；系統要替你處理。", "img": {"s": "/assets/img/se-library/person-dean-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Jeff Dean 坐著，雙手交握，深色背景"}}]
sources: [{"t": "論文頁", "u": "https://research.google/pubs/dapper-a-large-scale-distributed-systems-tracing-infrastructure/"}, {"t": "全文 PDF", "u": "https://static.googleusercontent.com/media/research.google.com/en//archive/papers/dapper-2010-1.pdf"}]
gl: [{"t": "函式庫", "d": "別人寫好、可以直接拿來用的程式。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
updated: "2026-12-23"
prev_item: {"t": "Dynamo：Amazon 的高可用鍵值儲存", "u": "/education/software-engineering/articles/dynamo/"}
next_item: {"t": "The Tail at Scale", "u": "/education/software-engineering/articles/tail/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
