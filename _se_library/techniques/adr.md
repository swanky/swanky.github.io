---
kind: "tech"
key: "tech-adr"
title: "架構決策紀錄"
seo_title: "架構決策紀錄：不知道當初的理由，後人只能盲目照做，或盲目推翻"
description: "不知道當初的理由，後人只能盲目照做，或盲目推翻。Michael Nygard 在 2011 年的文章提議，每個重要決定寫一份短文，和程式碼放在一起：背景…"
year: "2011"
group: "想清楚要做什麼"
cell: 1
en: "ADR"
tag: "記下當初為什麼這樣選"
line: "不知道當初的理由，後人只能盲目照做，或盲目推翻。"
like: ["家裡為什麼規定洗澡不能超過二十分鐘？如果沒人記得是因為熱水器太小，換了新的還是照舊。"]
problem: ["接手的人看到一段奇怪的設計。不敢改，因為可能有理由；敢改，可能踩中當年的坑。知道答案的人已經離開。"]
did: ["Michael Nygard 在 2011 年的文章提議，每個重要決定寫一份短文，和程式碼放在一起：背景、決定、狀態、後果。"]
deep: ["有兩個細節決定它活不活得下去。一是短，一次只記一個決定。二是不改舊的，後來推翻了就寫一份新的，把舊的標成「已被取代」。這樣讀的人看得到想法怎麼變。"]
myth: ["把會議記錄全部貼進去不是 ADR。後果那一欄如果只寫好處，也等於沒寫。"]
when: ["日後改起來會痛的決定才寫，例如選資料庫、切服務、訂介面。每個小選擇都寫，沒有人會看。"]
today: ["AI 讀得到「為什麼」，才不會好心把你刻意的設計「改善」掉。", "也要定期清：過期又互相矛盾的文件會把 AI 帶偏，Thoughtworks 2026 年 11 月的雷達就把 AI 造成的文件氾濫列為警示。"]
pro: ["決策紀錄保存的是「在哪些前提下這個選擇較好」。前提可寫成可監測的條件，例如「每日寫入量小於 500 萬筆」；條件被打破，紀錄就該重新審。研究架構知識的人，把理由隨時間消失叫做知識蒸發（knowledge vaporization）。", "寫下理由有沒有用？有人做過小型對照實驗。2000 年一項 17 人的研究，拿兩套複雜的即時系統出修改題，請受試者判斷會動到哪些地方：手上有設計理由時，其中一套答得比較快、也比較對，另一套看不出差別。2013 年的兩個實驗共 75 名碩士生，發現哪一類理由有用，要看拿來做什麼；只寫常用到的那幾類，項目約可減半。這些實驗量的是一次作業，不是多年的維護成本，用的也不是 ADR 這個格式。"]
photo: {"l": "/assets/img/se-library/tech-adr.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-adr-s.webp", "sw": 480, "sh": 320, "alt": "浴室裡的蓮蓬頭正在灑水", "cap": "洗澡為什麼要限時？沒寫下理由，換了大熱水器，規定還是照舊", "by": "DO'Neil", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Showerhead.JPG"}
related: [{"k": "事故與故事", "t": "亞利安五號首航", "u": "/education/software-engineering/events/ariane/", "d": "舊火箭沿用的程式，讓新火箭升空約半分鐘就失去導航能力。", "img": {"s": "/assets/img/se-library/event-ariane-s.webp", "sw": 480, "sh": 320, "alt": "亞利安五號火箭的展示模型，仰角拍攝"}}, {"k": "文章", "t": "A Rational Design Process: How and Why to Fake It", "u": "/education/software-engineering/articles/fake-it/", "d": "沒有人真的照順序設計，但文件應該寫得像是。", "m": "RD"}, {"k": "做法", "t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/", "d": "給 AI 看對資料，比把問題問得漂亮重要。", "img": {"s": "/assets/img/se-library/tech-context-eng-s.webp", "sw": 480, "sh": 320, "alt": "從下往上拍的一疊書，快堆到天花板"}}]
sources: [{"t": "Documenting Architecture Decisions（2011）", "u": "https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions"}, {"t": "實驗：設計理由對評估變更影響有多重要（2003）", "u": "https://link.springer.com/chapter/10.1007/978-3-540-45051-1_14"}, {"t": "The value of design rationale information（2013）", "u": "https://doi.org/10.1145/2491509.2491515"}, {"t": "Thoughtworks：AI-driven documentation sprawl", "u": "https://www.thoughtworks.com/radar/techniques/ai-driven-documentation-sprawl"}]
aliases: ["ADR"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}]
updated: "2026-12-23"
prev_item: {"t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/"}
next_item: {"t": "資訊隱藏與模組化", "u": "/education/software-engineering/techniques/information-hiding/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
