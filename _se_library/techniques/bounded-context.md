---
kind: "tech"
key: "tech-bounded-context"
title: "限界上下文"
seo_title: "限界上下文：不要逼全公司共用同一個「客戶」"
description: "不要逼全公司共用同一個「客戶」。出自 Evans 的 Domain-Driven Design。把大模型分成幾塊，每一塊裡詞義統一，塊與塊之間的關係明白寫出來。"
year: "2003"
group: "想清楚要做什麼"
cell: 1
en: "Bounded Context"
tag: "同一個詞，畫出它有效的範圍"
line: "不要逼全公司共用同一個「客戶」。"
like: ["「蘋果」在水果行和手機店是兩個東西。硬要兩家店共用一份商品表，誰都會買錯。"]
problem: ["一個大模型想服務所有部門，每加一個需求，就多一個只有某部門看得懂的欄位。"]
did: ["出自 Evans 的 Domain-Driven Design。把大模型分成幾塊，每一塊裡詞義統一，塊與塊之間的關係明白寫出來。"]
deep: ["找邊界的線索是語言。開會時有人說「你們說的訂單跟我們說的不一樣」，邊界多半就在那裡。兩塊之間要有翻譯層，別讓對方的欄位直接流進來。"]
myth: ["一個限界上下文不等於一個微服務。先在同一個程式裡把界線畫清楚，要不要拆出去是另一個決定。"]
when: ["不同團隊用同一個詞，要的資料和規則卻不一樣的時候。只有一種使用者的小工具，用不到。"]
today: ["說明檔依照這些邊界分開放，AI 改報名功能時只讀報名那一份詞彙，不會把帳務的規則拿來套。"]
pro: ["可以把每個上下文看成一套獨立的型別與不變量。上下文之間的翻譯層若寫成函數，通常是部分函數：對方有些值在這邊沒有對應，必須明確拒絕，不能默默塞預設值。", "資料整合研究處理更一般的情況，叫 schema mapping（綱要對應）：它是來源與目的之間要滿足的一組條件，同一份來源可能有許多份目的資料都合格；在每一份合格結果裡都成立的答案，叫確定答案。", "另一個問題是，只看得到對方開放的視圖時，某個查詢還答不答得出來。講精確一點：任何兩份有限的資料，只要透過視圖看起來一模一樣，查詢的答案是不是也一定相同？這沒有通用的判斷法：就算視圖和查詢都只用合取查詢（等值選取、投影、連接），也不可判定（Gogacz、Marcinkowski，2016）。想用一份資料模型統一全公司，也會遇到這兩個難題：對應不唯一，原本的問題也不一定答得回來。"]
photo: {"l": "/assets/img/se-library/tech-bounded-context.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-bounded-context-s.webp", "sw": 480, "sh": 320, "lp": "50% 62%", "alt": "三個籃子並排，裝著綠色小果、蘋果和酪梨", "cap": "在這裡，「蘋果」是水果；換一家店，「蘋果」是手機", "by": "Tianmu peter", "lic": "CC BY 3.0", "lic_url": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:%E6%B0%B4%E6%9E%9C_-_panoramio.jpg"}
related: [{"k": "人物", "t": "Eric Evans", "u": "/education/software-engineering/people/evans/", "d": "同一個詞在兩個部門意思不同，就讓它們在程式裡也分開。", "img": {"s": "/assets/img/se-library/person-evans-s.webp", "sw": 480, "sh": 320, "alt": "人行道上一排白色十字畫出國界，左邊的地磚寫著 B，右邊寫著 NL"}}, {"k": "書", "t": "Domain-Driven Design", "u": "/education/software-engineering/books/ddd/", "d": "程式裡的詞，就是開會時的詞。", "m": "DD"}, {"k": "做法", "t": "先單體，再談微服務", "u": "/education/software-engineering/techniques/microservices/", "d": "拆開是為了讓不同團隊能各自上線。", "img": {"s": "/assets/img/se-library/tech-microservices-s.webp", "sw": 480, "sh": 320, "alt": "晚上的夜市，攤位招牌寫著藥燉排骨，前面坐滿人"}}, {"k": "做法", "t": "事件風暴", "u": "/education/software-engineering/techniques/event-storming/", "d": "每個人只知道一段，貼上同一面牆才看得到全程。", "img": {"s": "/assets/img/se-library/tech-event-storming-s.webp", "sw": 480, "sh": 320, "alt": "白板上一長排橘色、藍色、黃色的便利貼，由左到右排成一線"}}]
sources: [{"t": "Martin Fowler：Bounded Context", "u": "https://martinfowler.com/bliki/BoundedContext.html"}, {"t": "DDD Reference", "u": "https://www.domainlanguage.com/ddd/reference/"}]
aliases: ["Bounded Context"]
gl: [{"t": "限界上下文", "d": "一個詞只有一種意思的範圍。出了這個範圍，同一個詞可能指別的東西。"}, {"t": "微服務", "d": "把一套大系統拆成很多支小程式，各自修改、各自上線，靠網路互相呼叫。"}]
glp: [{"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "不變量", "d": "不管程式怎麼跑，都必須一直成立的事。例如名額不會變負數。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}]
updated: "2026-12-23"
prev_item: {"t": "決策表", "u": "/education/software-engineering/techniques/decision-table/"}
next_item: {"t": "架構決策紀錄", "u": "/education/software-engineering/techniques/adr/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
