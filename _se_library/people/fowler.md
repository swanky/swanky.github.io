---
kind: "person"
key: "person-fowler"
title: "Martin Fowler"
seo_title: "Martin Fowler：重構是不改變行為，只讓內部更好改"
description: "他在 1999 年出版《Refactoring》，把整理程式的動作一個一個取名、寫成步驟，2018 年出第二版。"
year: "1999 起"
group: "讓程式好改的人"
cell: 2
tag: "把好做法取名字、寫清楚"
line: "重構是不改變行為，只讓內部更好改。"
problem: ["有經驗的人會邊做邊整理程式，但說不出自己在做什麼。說不出來，就教不了別人，也很難跟主管爭取時間。"]
did: ["他在 1999 年出版《Refactoring》，把整理程式的動作一個一個取名、寫成步驟，2018 年出第二版。", "他的網站長年收錄持續整合、功能開關、微服務這些做法的說明，許多名詞大家現在都引用他的版本。"]
deep: ["重構的定義有兩個條件：外面看得到的行為不變，裡面變得更好懂、更便宜修改。因此每一步都要小，做完馬上跑測試。步子一大，就分不清是整理還是改壞。"]
myth: ["「我花兩週重構」不一定是重寫，也可能是兩週裡做了很多個小步。看的是外面的行為有沒有變、每一步有沒有驗證，不是花了幾天。"]
today: ["對 AI 下指令時把兩件事分開：這次只整理，行為不准變；下次才加功能。混在同一份改動裡，審的人看不出哪一行是故意的。"]
photo: {"l": "/assets/img/se-library/person-fowler.webp", "lw": 825, "lh": 1100, "s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊", "by": "Webysther Nunes", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Webysther_20150414193208_-_Martin_Fowler.jpg"}
ai_view: {"when": "2025 年 6 月與 2026 年 10 月", "kind": "本人", "say": "以前換高階語言，是往上抽象一層。這次還多了一件事：同一句話問兩次，結果可能不同，大家得學會和不確定共處。他自己的線畫在寫作：文章不讓 AI 代筆，只拿它來搜尋，查到的還會回頭核對原始出處。", "t": "LLMs bring new nature of abstraction", "u": "https://martinfowler.com/articles/2025-nature-abstraction.html", "t2": "LLM Voice（2026 年 10 月）", "u2": "https://martinfowler.com/bliki/LLM-Voice.html"}
related: [{"k": "書", "t": "Refactoring", "u": "/education/software-engineering/books/refactoring/", "d": "一小步一小步整理，每一步都能跑。", "m": "R"}, {"k": "做法", "t": "重構", "u": "/education/software-engineering/techniques/refactoring/", "d": "整理和加功能，分成兩次做。", "img": {"s": "/assets/img/se-library/tech-refactoring-s.webp", "sw": 480, "sh": 320, "alt": "衣服、鞋子、相機和手錶一件件攤開，排在木地板上"}}, {"k": "做法", "t": "持續整合", "u": "/education/software-engineering/techniques/ci/", "d": "大家的修改每天合一次，衝突當天就看得到。", "img": {"s": "/assets/img/se-library/tech-ci-s.webp", "sw": 480, "sh": 320, "alt": "拼圖拼好了外圍，中間還空著一大塊，旁邊散著三十多片"}}, {"k": "做法", "t": "先單體，再談微服務", "u": "/education/software-engineering/techniques/microservices/", "d": "拆開是為了讓不同團隊能各自上線。", "img": {"s": "/assets/img/se-library/tech-microservices-s.webp", "sw": 480, "sh": 320, "alt": "晚上的夜市，攤位招牌寫著藥燉排骨，前面坐滿人"}}, {"k": "書", "t": "Domain-Driven Design", "u": "/education/software-engineering/books/ddd/", "d": "程式裡的詞，就是開會時的詞。", "m": "DD"}, {"k": "人物", "t": "Kent Beck", "u": "/education/software-engineering/people/beck/", "d": "先列出要測的情況，一次只做一項。", "img": {"s": "/assets/img/se-library/person-beck-s.webp", "sw": 264, "sh": 330, "pos": "50% 22%", "alt": "Kent Beck 站在白板前，雙手交握"}}]
sources: [{"t": "Definition Of Refactoring", "u": "https://martinfowler.com/bliki/DefinitionOfRefactoring.html"}, {"t": "《Refactoring》作者頁", "u": "https://martinfowler.com/books/refactoring.html"}, {"t": "LLMs bring new nature of abstraction", "u": "https://martinfowler.com/articles/2025-nature-abstraction.html"}, {"t": "LLM Voice（2026 年 10 月）", "u": "https://martinfowler.com/bliki/LLM-Voice.html"}]
aliases: ["福勒", "重構"]
gl: [{"t": "重構", "d": "不改變程式的行為，只把裡面整理得更好懂。"}, {"t": "持續整合", "d": "每天把大家的修改合進同一條主線，每次都自動建置、跑測試。"}, {"t": "微服務", "d": "把一套大系統拆成很多支小程式，各自修改、各自上線，靠網路互相呼叫。"}]
updated: "2026-12-23"
prev_item: {"t": "Ward Cunningham", "u": "/education/software-engineering/people/cunningham/"}
next_item: {"t": "Alistair Cockburn", "u": "/education/software-engineering/people/cockburn/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
