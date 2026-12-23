---
kind: "book"
key: "book-legacy-code"
title: "Working Effectively with Legacy Code"
seo_title: "《Working Effectively with Legacy Code》：先想辦法讓它測得到，再改"
description: "先想辦法讓它測得到，再改。不必整個重寫。書裡給的是一組能在現有程式上動手的方法，先替要改的那一塊補上測試，再安全地改。"
year: "2004"
group: "把系統做穩、做大"
cell: 3
by: "Michael Feathers"
level: "進階"
line: "先想辦法讓它測得到，再改。"
problem: ["沒有測試、沒有文件、寫的人離職了，明天就要加功能。"]
did: ["不必整個重寫。書裡給的是一組能在現有程式上動手的方法，先替要改的那一塊補上測試，再安全地改。"]
eg: ["有一支程式，失敗時會去通知另一個系統，測試時不想真的通知。作者不刪那一行，另外做一個測試專用的版本，把「通知」換成什麼都不做。"]
deep: ["目錄本身就像求救清單：「時間不夠但一定要改」「這個類別放不進測試」「我看不懂這段程式」。核心觀念是「接縫」：不用改到那一行，就能替換它行為的地方。找到接縫，才塞得進測試。"]
myth: ["遇到問題再查對應的那一章，效果比從頭讀好。"]
today: ["AI 接手舊程式時，先要求它寫出能抓住現在行為的測試，連看起來怪的行為也先抓住，之後再決定要不要改。"]
related: [{"k": "做法", "t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/", "d": "先寫好怎樣算對，再動手寫程式。", "img": {"s": "/assets/img/se-library/tech-tdd-s.webp", "sw": 480, "sh": 320, "alt": "海邊一座水泥籃球架，籃框後面是海和藍天"}}, {"k": "做法", "t": "絞殺榕：慢慢換掉舊系統", "u": "/education/software-engineering/techniques/strangler-fig/", "d": "新的長在舊的外面，一塊一塊接手。", "img": {"s": "/assets/img/se-library/tech-strangler-fig-s.webp", "sw": 480, "sh": 320, "alt": "粗大的樹根從上面垂下來，包住一座石造廟門"}}, {"k": "文章", "t": "Things You Should Never Do, Part I", "u": "/education/software-engineering/articles/rewrite/", "d": "舊程式裡醜醜的那幾行，是以前修過的 bug。", "m": "TY"}]
sources: [{"t": "出版社介紹與目錄", "u": "https://www.informit.com/store/working-effectively-with-legacy-code-9780131177055"}, {"t": "作者談接縫（書摘）", "u": "https://www.informit.com/articles/article.aspx?p=359417"}]
zh: {"t": "Working Effectively with Legacy Code：管理、修改、重構遺留程式碼的藝術（中文版）", "p": "博碩", "y": 2019, "u": "https://www.tenlong.com.tw/products/9789864344000"}
aliases: ["Working Effectively with Legacy Code：管理、修改、重構遺留程式碼的藝術（中文版）"]
updated: "2026-12-23"
prev_item: {"t": "Domain-Driven Design", "u": "/education/software-engineering/books/ddd/"}
next_item: {"t": "Release It!", "u": "/education/software-engineering/books/release-it/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
