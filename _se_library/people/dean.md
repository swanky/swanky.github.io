---
kind: "person"
key: "person-dean"
title: "Jeff Dean"
seo_title: "Jeff Dean：機器一多，壞掉就是日常；系統要替你處理"
description: "他和 Google 的同事發表 MapReduce（2004），讓工程師只寫兩個函式，分工、搬資料、重跑失敗的部分都交給系統。"
year: "2003 至 2013"
group: "把資料接起來的人"
tag: "讓幾千台便宜機器像一台"
line: "機器一多，壞掉就是日常；系統要替你處理。"
problem: ["要處理整個網際網路的資料，一台再大的機器都不夠；用幾千台便宜的，每天都會有幾台壞掉。"]
did: ["他和 Google 的同事發表 MapReduce（2004），讓工程師只寫兩個函式，分工、搬資料、重跑失敗的部分都交給系統。", "2013 年和 Barroso 寫〈The Tail at Scale〉談最慢的那一小群請求。"]
deep: ["〈The Tail at Scale〉有個算式值得自己算一次：一台機器有 1% 的機率慢，一個請求要問 100 台、等全部回覆，而且各台會不會慢互不相干，就有大約 63% 的請求會被拖慢。"]
myth: ["平均回應時間漂亮，不代表使用者覺得快。使用者碰到的常常是最慢的那一台。"]
today: ["看到「平均只要等兩秒」，多問一句：一百個人裡最慢的那一個，等了多久？"]
photo: {"l": "/assets/img/se-library/person-dean.webp", "lw": 786, "lh": 1100, "s": "/assets/img/se-library/person-dean-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Jeff Dean 坐著，雙手交握，深色背景", "by": "Cmichel67", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Jeff_Dean_in_2025_x.jpg"}
ai_view: {"when": "2026 年 2 月與 7 月", "kind": "報導", "say": "學寫軟體的人都被教過，規格要寫清楚，但他說沒有人真的相信。現在換 agent 動手，這件事更重要了：以前接手的是人，可能懂狀況，也能追問。把 Python 翻成 Go，agent 看來很拿手：舊程式就是一份極詳細的規格，原本的測試還能拿來對答案。", "t": "YC Startup School 專訪 Jeff Dean（逐字稿）", "u": "https://www.ycrootaccess.com/p/jeff-dean-the-1-rule-for-building", "t2": "Latent Space 專訪 Jeff Dean（逐字稿）", "u2": "https://latent.space/p/jeffdean/"}
related: [{"k": "做法", "t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/", "d": "平均很好看，客人還是覺得慢。", "img": {"s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "alt": "一輛藍色遊覽車停在路邊"}}, {"k": "文章", "t": "The Tail at Scale", "u": "/education/software-engineering/articles/tail/", "d": "機器夠多時，罕見的慢會變成常態。", "m": "TS"}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}]
plays: [{"t": "一百個人都準時的機率有多高？", "u": "/education/software-engineering/play/tail/", "d": "每個人一百次只遲到一次。先猜，再算。", "w": "tail"}]
sources: [{"t": "MapReduce（2004）", "u": "https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/"}, {"t": "The Tail at Scale（2013）", "u": "https://research.google/pubs/the-tail-at-scale/"}, {"t": "YC Startup School 專訪 Jeff Dean（逐字稿）", "u": "https://www.ycrootaccess.com/p/jeff-dean-the-1-rule-for-building"}, {"t": "Latent Space 專訪 Jeff Dean（逐字稿）", "u": "https://latent.space/p/jeffdean/"}]
aliases: ["狄恩", "Google"]
gl: [{"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}]
updated: "2026-12-23"
prev_item: {"t": "Eric Brewer", "u": "/education/software-engineering/people/brewer/"}
next_item: {"t": "Werner Vogels", "u": "/education/software-engineering/people/vogels/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
