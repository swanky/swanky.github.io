---
kind: "tech"
key: "tech-value-stream"
title: "價值流圖"
seo_title: "價值流圖 Value Stream Mapping：看出時間都在等什麼"
description: "先找出時間花在等什麼，再決定要把哪一段變快。把一件事從「有人說需要」到「有人用得到」的每一步排成一列，每一步寫兩個數字：動手做多久、在旁邊等多久。"
year: "源自製造業"
group: "知道有沒有變好"
cell: 5
en: "Value stream mapping"
tag: "一步一步量：做了多久、等了多久"
line: "先找出時間花在等什麼，再決定要把哪一段變快。"
like: ["去看醫生：等叫號五十分鐘，看診三分鐘，等領藥十五分鐘。醫生講話快一倍，你只早一分半鐘回家。"]
problem: ["每個人都很忙，東西卻要好幾個星期才出得去。買了更快的工具，日子還是一樣長。"]
did: ["把一件事從「有人說需要」到「有人用得到」的每一步排成一列，每一步寫兩個數字：動手做多久、在旁邊等多久。全部加起來，先看最長的那一段。"]
deep: ["算一個本站編的例子。一個小功能從提出到上線花了二十天，其中寫程式三天。寫程式快十倍，整件事還要十七點三天；就算完全不花時間，也要十七天。把「等下次開會」從五天縮成一天，就直接少四天。"]
myth: ["它不必量得很準。DORA 的指南說，這件事需要的精確度很低：一個要跑好幾天的流程，省幾分鐘看不出差別。它也不是拿來抓誰慢的，指南提醒要多看交接的地方，誤會和延誤常出在那裡。"]
when: ["大家都很趕、東西還是出不去的時候；還有準備花錢買更快的工具之前。"]
today: ["讓 AI 幫忙寫程式之前先畫一張，用了一個月再畫一張。寫變快以後，下一個塞住的可能是看程式的人，也可能是每週只開一次的會。"]
pro: ["只加快一段，整體最多快多少，算得出來。那一段占全程的比例是 p、變快 s 倍，總時間就剩下原來的 (1−p)＋p/s。上面的例子 p＝3/20，s 再大也只能降到 85%，也就是最多快 1/0.85≈1.18 倍。這和 Amdahl 1967 年談平行計算的道理相同。", "塞住的地方會搬家，排隊理論說得出為什麼。假設只有一個人在審，送來的時間和審的時間都很隨機（M/M/1），平均排隊時間就是「審一件的平均時間」乘上 ρ/(1−ρ)，ρ 是他有多忙。從八成忙變成九成五忙，等待會從 4 倍變成 19 倍。寫的速度加快、審的人沒有增加，先爆開的是等待。", "Thoughtworks 2026 年 6 月的歐洲場座談紀錄把它說成兩個時鐘：一個量寫程式花多久，一個量等人決定花多久。與會的團隊發現第一個快了很多，整體時程卻沒有變短，因為卡在做決定和把規格講清楚。這是與會者的觀察，不是統計。"]
photo: {"l": "/assets/img/se-library/tech-value-stream.webp", "lw": 960, "lh": 641, "s": "/assets/img/se-library/tech-value-stream-s.webp", "sw": 480, "sh": 320, "lp": "50% 60%", "mod": "有裁切", "alt": "醫療中心大廳裡一排紅色、綠色、黃色的塑膠椅，幾乎沒有人坐", "cap": "智利一間家庭健康中心的大廳。看診幾分鐘，坐在這裡等的時間常常更長", "by": "Jorge Barrios Riquelme", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:CESFAM_Michelle_Bachelet_4.JPG"}
related: [{"k": "書", "t": "Accelerate", "u": "/education/software-engineering/books/accelerate/", "d": "交得快的團隊，常常也比較少出錯。", "m": "A"}, {"k": "人物", "t": "Nicole Forsgren", "u": "/education/software-engineering/people/forsgren/", "d": "生產力不能只看一個數字。", "img": {"s": "/assets/img/se-library/person-forsgren-s.webp", "sw": 480, "sh": 320, "alt": "滿牆的圓形儀表，上面有 1955 的銘牌"}}, {"k": "做法", "t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/", "d": "比現在好，就可以過。", "img": {"s": "/assets/img/se-library/tech-code-review-s.webp", "sw": 480, "sh": 320, "alt": "美國獨立宣言的手寫草稿，好幾處字句被劃掉，上方補了新字"}}]
plays: [{"t": "為什麼手搖飲多來兩個人，就突然要等很久？", "u": "/education/software-engineering/play/queue/", "d": "一小時做得完 60 杯，只來 54 位，為什麼還要排？", "w": "queue"}]
sources: [{"t": "DORA：How to use value stream mapping", "u": "https://dora.dev/guides/value-stream-management/"}, {"t": "Amdahl：Validity of the single processor approach（1967，PDF）", "u": "https://www3.cs.stonybrook.edu/~rezaul/Spring-2012/CSE613/reading/Amdahl-1967.pdf"}, {"t": "M/G/1 佇列講義（Virtamo）", "u": "https://ecs.syr.edu/faculty/fawcett/handouts/CSE681summer/Lecture10/queueNotes/E_lect11.pdf"}, {"t": "Thoughtworks：The future of software engineering 歐洲場座談紀錄（2026 年 6 月，PDF）", "u": "https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future_of_software_engineering_europe_2026.pdf"}]
aliases: ["Value stream mapping"]
gl: [{"t": "DORA", "d": "長年研究「軟體怎樣才能送得又快又穩」的計畫，現在由 Google Cloud 主持。常被引用的是它的幾個指標：改動多久上得了線、多久上線一次、多常出事、多久恢復。"}]
glp: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}]
updated: "2026-12-24"
prev_item: {"t": "十二要素應用程式", "u": "/education/software-engineering/techniques/twelve-factor/"}
next_item: {"t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
