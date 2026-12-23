---
kind: "tech"
key: "tech-tail-latency"
title: "尾端延遲與 p99"
seo_title: "尾端延遲與 p99：平均很好看，客人還是覺得慢"
description: "平均很好看，客人還是覺得慢。Dean 和 Barroso 用這個例子說明，大約 63% 的請求會碰到至少一台慢的，並提出「等一下沒回就再問另一台」等補救。"
year: "2013"
group: "壞掉也撐得住"
en: "Tail latency"
line: "平均很好看，客人還是覺得慢。"
like: ["全班一起去畢旅，遊覽車要等最後一個人。九十九個人準時，也沒有用。"]
problem: ["一個頁面要問 100 台機器，等全部回來才能顯示。每台只有 1% 的機率慢。"]
did: ["Dean 和 Barroso 用這個例子說明，大約 63% 的請求會碰到至少一台慢的，並提出「等一下沒回就再問另一台」等補救。"]
deep: ["算式是 1 減去 0.99 的 100 次方，前提是各台會不會慢互不相干。如果大家共用同一個資料庫、會一起慢，就要重新估。"]
when: ["一個請求會分散到很多服務的系統。"]
today: ["agent 同時叫十個工具、要等全部回來才能往下走，也是這樣：最慢的那個決定等多久。"]
pro: ["n 個獨立同分布的延遲取最大值，分布函數是 F(x)ⁿ；同時問 100 台又想讓整體 p99 達標，單台要做到約 p99.99（0.99^(1/100) ≈ 0.9999）。", "對沖請求等過了 p95 還沒回才發第二份，只多送約 5% 的請求。等了 d 才發，第二份的時間就比較短，兩份都趕不上期限 t 的機率是 [1 − F(t)][1 − F(t − d)]，前提是兩份的慢互相獨立，多送的請求也沒讓機器更忙。負載高時反而可能雪上加霜，因為多出來的請求會讓佇列更長。", "量測也有陷阱：壓測工具等上一個回來才送下一個，會漏記系統卡住那段時間（coordinated omission）。"]
photo: {"l": "/assets/img/se-library/tech-tail-latency.webp", "lw": 960, "lh": 540, "s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "lp": "42% 50%", "alt": "一輛藍色遊覽車停在路邊", "cap": "全車都到齊了，只差一個人，車還是開不了", "by": "Solomon203", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Capital_Tour_081-VV_20161112a.jpg"}
related: [{"k": "人物", "t": "Jeff Dean", "u": "/education/software-engineering/people/dean/", "d": "機器一多，壞掉就是日常；系統要替你處理。", "img": {"s": "/assets/img/se-library/person-dean-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Jeff Dean 坐著，雙手交握，深色背景"}}, {"k": "文章", "t": "The Tail at Scale", "u": "/education/software-engineering/articles/tail/", "d": "機器夠多時，罕見的慢會變成常態。", "m": "TS"}, {"k": "書", "t": "Accelerate", "u": "/education/software-engineering/books/accelerate/", "d": "交得快的團隊，常常也比較少出錯。", "m": "A"}, {"k": "事故與故事", "t": "HealthCare.gov 上線", "u": "/education/software-engineering/events/hcgov/", "d": "那麼多單位一起做，卻沒有一個人說了算。", "img": {"s": "/assets/img/se-library/event-hcgov-s.webp", "sw": 480, "sh": 320, "alt": "HealthCare.gov 網站首頁的畫面"}}, {"k": "做法", "t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/", "d": "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。", "img": {"s": "/assets/img/se-library/tech-error-budget-s.webp", "sw": 480, "sh": 320, "alt": "斑駁的牆上掛著撕日曆，寫著 10 日星期五，旁邊貼著一張登記證"}}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}]
plays: [{"t": "一百個人都準時的機率有多高？", "u": "/education/software-engineering/play/tail/", "d": "每個人一百次只遲到一次。先猜，再算。", "w": "tail"}, {"t": "為什麼手搖飲多來兩個人，就突然要等很久？", "u": "/education/software-engineering/play/queue/", "d": "一小時做得完 60 杯，只來 54 位，為什麼還要排？", "w": "queue"}]
sources: [{"t": "The Tail at Scale", "u": "https://research.google/pubs/the-tail-at-scale/"}]
aliases: ["Tail latency"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "獨立同分布", "d": "每次抽籤用同一個籤筒，而且互不影響。"}, {"t": "延遲", "d": "從送出請求到收到回應要等多久。"}, {"t": "p99", "d": "把等待時間從短排到長，排在 99% 位置的那個數字。大約每一百次，只有一次比它更慢。"}, {"t": "對沖請求", "d": "同一件事再問另一台機器，誰先回就用誰的。"}, {"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "佇列", "d": "排隊等著被處理的一串工作。"}]
updated: "2026-12-23"
prev_item: {"t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/"}
next_item: {"t": "端到端原則", "u": "/education/software-engineering/techniques/end-to-end/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
