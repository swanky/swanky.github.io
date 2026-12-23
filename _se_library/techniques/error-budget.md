---
kind: "tech"
key: "tech-error-budget"
title: "SLO、錯誤預算與不究責檢討"
kt: "SLO、｜錯誤預算｜與不究責檢討"
seo_title: "SLO、錯誤預算與不究責檢討：先講好一個月可以壞幾次，再決定要衝新功能"
description: "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。先講好目標，例如 30 天裡，一千次要有 999 次成功。"
year: "2016"
group: "知道有沒有變好"
cell: 5
en: "SRE"
tag: "可以壞多少，先講好"
line: "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。"
like: ["一學期可以請三天假。前兩個月就用完，後面就得小心過；一天都沒用，也許你可以多冒點險。"]
problem: ["開發想快點上新功能，維運怕出事想慢一點。每次都靠誰的嗓門大。"]
did: ["先講好目標，例如 30 天裡，一千次要有 999 次成功。如果一共有一百萬次，就有一千次可以失敗，這一千次就叫「錯誤預算」。Google 2016 年的 SRE 一書把這個做法講清楚。"]
deep: ["也可以改算時間：30 天的 99.9%，大約可以停 43 分鐘。兩種算出來不一樣：半夜停十分鐘，受影響的人少；中午停十分鐘，受影響的人多。"]
myth: ["不究責不是沒人負責。它假設每個人當時都根據手上的資訊做了合理的事，所以要改的是讓人犯錯的環境，不是換一個人來犯。"]
when: ["有人在用、會持續上線的服務。先挑一個使用者最在意的動作量就好。"]
today: ["這個月的額度還剩很多，就可以多上幾個新功能，或讓 AI 多改一點；快用完了，先停下來修穩。碰到錢、個資、刪了回不來的東西，不管額度剩多少，都要有人看過。"]
pro: ["告警該看燃燒率：錯誤率 ÷ 允許錯誤率。目標 99.9%、30 天視窗時，燃燒率 14.4 持續一小時，會吃掉 2% 的預算（14.4 × 1 ÷ 720）。這個算式假設流量平均；目標若按請求數計算，那一小時的流量是平均的三倍，吃掉的就是 6%。14.4 是 Google 建議的起點，不是定律：目標只有 90% 時，全部失敗的燃燒率也只有 10，這條告警永遠不會響。", "Google 也建議同時看長短兩個視窗：長的確認事情夠大，短的確認現在還在燒，問題停止後告警才會快點消失。低流量服務要小心：假設整個月平均每小時十個請求，一個月是 7,200 個，只准失敗 7.2 個。某一小時失敗一次，錯誤率就是 10%，用掉整月預算的 13.9%，而這時錯誤率的估計誤差比允許值還大。可以拉長視窗、合併相關的服務，或加合成流量。"]
photo: {"l": "/assets/img/se-library/tech-error-budget.webp", "lw": 896, "lh": 826, "s": "/assets/img/se-library/tech-error-budget-s.webp", "sw": 480, "sh": 320, "mod": "有裁切", "alt": "斑駁的牆上掛著撕日曆，寫著 10 日星期五，旁邊貼著一張登記證", "cap": "新竹南壇大眾廟的日曆。撕一張少一張，像一學期的假", "by": "Outlookxp", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:%E5%8D%97%E5%A3%87%E5%A4%A7%E7%9C%BE%E5%BB%9F%E6%96%B0%E7%AB%B9%E5%B8%82%E5%AF%BA%E5%BB%9F%E7%99%BB%E8%A8%98%E8%AD%89%E8%88%87%E6%97%A5%E6%9B%86.jpg", "lp": "72% 55%"}
related: [{"k": "做法", "t": "不究責的事故檢討", "u": "/education/software-engineering/techniques/blameless/", "d": "問「當時為什麼合理」，不問「誰做的」。", "img": {"s": "/assets/img/se-library/tech-blameless-s.webp", "sw": 480, "sh": 320, "alt": "一個金屬杯倒在黃色桌面上，粉末和湯匙灑了出來"}}, {"k": "書", "t": "Site Reliability Engineering", "u": "/education/software-engineering/books/sre/", "d": "讓寫程式的人來顧機器，做法會怎麼變？", "m": "SR"}, {"k": "做法", "t": "功能開關", "u": "/education/software-engineering/techniques/feature-flags/", "d": "程式先上去，要不要打開另外決定。", "img": {"s": "/assets/img/se-library/tech-feature-flags-s.webp", "sw": 480, "sh": 320, "alt": "白牆上一個圓形的老式扳動開關"}}, {"k": "書", "t": "Accelerate", "u": "/education/software-engineering/books/accelerate/", "d": "交得快的團隊，常常也比較少出錯。", "m": "A"}, {"k": "事故與故事", "t": "HealthCare.gov 上線", "u": "/education/software-engineering/events/hcgov/", "d": "那麼多單位一起做，卻沒有一個人說了算。", "img": {"s": "/assets/img/se-library/event-hcgov-s.webp", "sw": 480, "sh": 320, "alt": "HealthCare.gov 網站首頁的畫面"}}, {"k": "做法", "t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/", "d": "平均很好看，客人還是覺得慢。", "img": {"s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "alt": "一輛藍色遊覽車停在路邊"}}]
plays: [{"t": "為什麼手搖飲多來兩個人，就突然要等很久？", "u": "/education/software-engineering/play/queue/", "d": "一小時做得完 60 杯，只來 54 位，為什麼還要排？", "w": "queue"}]
sources: [{"t": "SRE 第 3 章：Embracing Risk", "u": "https://sre.google/sre-book/embracing-risk/"}, {"t": "SRE 第 15 章：Postmortem Culture", "u": "https://sre.google/sre-book/postmortem-culture/"}, {"t": "Google SRE：Alerting on SLOs", "u": "https://sre.google/workbook/alerting-on-slos/"}]
aliases: ["SRE"]
gl: [{"t": "維運", "d": "系統上線之後，讓它一直正常運作的工作。"}, {"t": "SRE", "d": "用寫程式的方法做維運，讓服務又穩又快。也是一種職稱。"}]
glp: [{"t": "告警", "d": "系統發現不對勁時，自動通知人的訊息。"}, {"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}]
updated: "2026-12-23"
prev_item: {"t": "十二要素應用程式", "u": "/education/software-engineering/techniques/twelve-factor/"}
next_item: {"t": "可觀測性", "u": "/education/software-engineering/techniques/observability/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
