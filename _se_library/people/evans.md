---
kind: "person"
key: "person-evans"
title: "Eric Evans"
seo_title: "Eric Evans：同一個詞在兩個部門意思不同，就讓它們在程式裡也分開"
description: "Evans 在 2003 年出版《Domain-Driven Design》，主張工程師和業務用同一套詞彙，程式裡的名稱就是開會時講的名稱…"
year: "2003"
group: "讓程式好改的人"
cell: 1
tag: "讓程式講業務的話"
line: "同一個詞在兩個部門意思不同，就讓它們在程式裡也分開。"
problem: ["業務說「客戶」，指的是簽約的公司；客服說「客戶」，指的是打電話來的人。工程師做了一個大大的「客戶」物件想同時滿足兩邊，欄位越加越多，誰都不敢改。"]
did: ["Evans 在 2003 年出版《Domain-Driven Design》，主張工程師和業務用同一套詞彙，程式裡的名稱就是開會時講的名稱，並把大系統切成幾塊，每一塊裡一個詞只有一個意思。"]
deep: ["這種切法叫「限界上下文」（bounded context）。重點在於承認整家公司共用一個模型通常行不通，所以把邊界畫出來，再寫清楚兩塊之間怎麼翻譯。邊界畫在哪裡，常常就是詞義改變的地方。"]
myth: ["很多團隊只學到書裡的程式寫法（例如 Entity、Repository 這些類別名稱），沒有找業務對詞彙。這樣做，程式多了很多層，業務的話還是對不上。"]
today: ["給 AI 的說明檔裡放一份詞彙表：每個業務名詞一句定義、對應程式裡哪個名稱。AI 最常猜錯的，就是你以為大家都懂的那幾個詞。"]
photo: {"l": "/assets/img/se-library/person-evans.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/person-evans-s.webp", "sw": 480, "sh": 320, "alt": "人行道上一排白色十字畫出國界，左邊的地磚寫著 B，右邊寫著 NL", "cap": "巴勒的街上，左邊是比利時，右邊是荷蘭。邊界畫清楚，兩邊各用各的規則", "by": "Gargarapalvin", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Baarle-Hertog_of_Baarle-Nassau_13.jpg", "obj": true}
ai_view: {"when": "2025 年 8 月與 2026 年 1 月", "kind": "本人", "say": "他拿同一個程式檔問語言模型：這在處理哪種業務？每次答案都不一樣。後來改用現成的產業分類表，讓模型從裡面挑，結果就比較一致；不在表上的答案，再用程式退掉。他說，把 AI 接進系統，中間一定要隔一層負責翻譯和檢查的程式。", "t": "Evans 原文：AI Components for a Deterministic System", "u": "https://www.domainlanguage.com/articles/ai-components-deterministic-system/", "t2": "Evans 原文：Context Mapping with an AI-based Component", "u2": "https://www.domainlanguage.com/articles/context-mapping-an-ai-based-component/"}
related: [{"k": "書", "t": "Domain-Driven Design", "u": "/education/software-engineering/books/ddd/", "d": "程式裡的詞，就是開會時的詞。", "m": "DD"}, {"k": "做法", "t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/", "d": "不要逼全公司共用同一個「客戶」。", "img": {"s": "/assets/img/se-library/tech-bounded-context-s.webp", "sw": 480, "sh": 320, "alt": "三個籃子並排，裝著綠色小果、蘋果和酪梨"}}, {"k": "做法", "t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/", "d": "規則聽起來都懂，一舉例就知道誰想的不一樣。", "img": {"s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆"}}]
sources: [{"t": "DDD Reference（作者免費釋出的定義摘要）", "u": "https://www.domainlanguage.com/ddd/reference/"}, {"t": "Martin Fowler：Bounded Context", "u": "https://martinfowler.com/bliki/BoundedContext.html"}, {"t": "Evans 原文：AI Components for a Deterministic System", "u": "https://www.domainlanguage.com/articles/ai-components-deterministic-system/"}, {"t": "Evans 原文：Context Mapping with an AI-based Component", "u": "https://www.domainlanguage.com/articles/context-mapping-an-ai-based-component/"}]
aliases: ["埃文斯", "領域驅動", "DDD"]
gl: [{"t": "限界上下文", "d": "一個詞只有一種意思的範圍。出了這個範圍，同一個詞可能指別的東西。"}]
updated: "2026-12-23"
prev_item: {"t": "Alistair Cockburn", "u": "/education/software-engineering/people/cockburn/"}
next_item: {"t": "Rich Hickey", "u": "/education/software-engineering/people/hickey/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
