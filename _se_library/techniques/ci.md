---
kind: "tech"
key: "tech-ci"
title: "持續整合"
seo_title: "持續整合：大家的修改每天合一次，衝突當天就看得到"
description: "大家的修改每天合一次，衝突當天就看得到。這是極限程式設計的做法之一，Fowler 的文章把它講得最清楚，2023 年又整篇改寫，2024 年 1 月刊出。"
year: "1990 年代末"
group: "知道對不對"
cell: 3
en: "Continuous Integration"
tag: "至少每天合一次"
line: "大家的修改每天合一次，衝突當天就看得到。"
like: ["五個人合寫一份報告，每天合一次，錯字當天改。最後一晚才合，五個人一起熬夜。"]
problem: ["每個人在自己的分支做三週，最後一週叫「整合週」，大家輪流修彼此弄壞的東西。"]
did: ["這是極限程式設計的做法之一，Fowler 的文章把它講得最清楚，2023 年又整篇改寫，2024 年 1 月刊出。", "定義很短：團隊每個人至少每天把改動合進共同的主線，每次合併都由自動建置和測試驗證。"]
deep: ["重點在頻率。每天合，衝突最多就是一天份；壞了，嫌疑犯只有今天那幾個改動。主線一壞，修好它就是全隊的第一件事，否則每個人都在壞掉的地基上做事。"]
myth: ["裝了一台會自動跑測試的伺服器，不等於做到持續整合。分支放了三週才合，跑得再自動也不算。"]
when: ["兩個人以上一起改就該做。前提是測試要快，跑一小時的測試沒有人會每天等。"]
today: ["好幾個 agent 同時改，就等於團隊突然變大。改動切小、當天合，比事後請 AI 解大衝突可靠。"]
pro: ["若主線每天有 n 次合併，每次弄壞的機率都是 p，而且互相獨立，當天保持全綠的機率是 (1 − p)ⁿ；n = 100、p = 1% 時只剩約 37%。所以大型團隊用合併佇列：先把候選改動和排在前面的一起測，通過才進主線。一次測一批可以省機器，整批失敗再對半拆開找兇手；Uber 則預測每個改動會不會過，先平行測最可能成功的組合。", "另一個敵人是不穩定測試：同一份程式，時過時不過。Google 在 2016 年報告，約 1.5% 的測試執行出現不穩定結果，接近 16% 的測試項目有某種程度的不穩定；前者的分母是執行次數，後者是測試項目。Google 估計，一千個測試跑一次，約有 15 個會莫名失敗。"]
photo: {"l": "/assets/img/se-library/tech-ci.webp", "lw": 960, "lh": 532, "s": "/assets/img/se-library/tech-ci-s.webp", "sw": 480, "sh": 320, "lp": "42% 50%", "alt": "拼圖拼好了外圍，中間還空著一大塊，旁邊散著三十多片", "cap": "每天合一點，缺哪一塊當天就看得到", "by": "Grace Hwu from Taiwan", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:2022.09.28_150pcs_%E8%8E%AB%E9%AB%98%E7%AA%9F%E7%AC%AC285%E7%AA%9F%E8%A5%BF%E9%AD%8F_%E4%BA%94%E7%99%BE%E5%BC%B7%E7%9B%9C%E6%88%90%E4%BD%9B%E5%9B%A0%E7%B7%A3%E5%9C%96_(3)_(52390990823).jpg"}
related: [{"k": "人物", "t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/", "d": "重構是不改變行為，只讓內部更好改。", "img": {"s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊"}}, {"k": "人物", "t": "Kent Beck", "u": "/education/software-engineering/people/beck/", "d": "先列出要測的情況，一次只做一項。", "img": {"s": "/assets/img/se-library/person-beck-s.webp", "sw": 264, "sh": 330, "pos": "50% 22%", "alt": "Kent Beck 站在白板前，雙手交握"}}, {"k": "做法", "t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/", "d": "比現在好，就可以過。", "img": {"s": "/assets/img/se-library/tech-code-review-s.webp", "sw": 480, "sh": 320, "alt": "美國獨立宣言的手寫草稿，好幾處字句被劃掉，上方補了新字"}}]
sources: [{"t": "Continuous Integration（2024 年刊出的改寫版）", "u": "https://martinfowler.com/articles/continuousIntegration.html"}, {"t": "Google：Flaky Tests at Google（2016）", "u": "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html"}, {"t": "Uber：Keeping Master Green at Scale（2019）", "u": "https://doi.org/10.1145/3302424.3303970"}]
aliases: ["Continuous Integration"]
gl: [{"t": "分支", "d": "岔出去的路。程式裡指「如果……就……」的岔路；版本控制裡指從主線分出去的一條修改路線。"}, {"t": "主線", "d": "大家共同維護的那一條版本。壞了，所有人都會被卡住。"}, {"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}, {"t": "建置", "d": "把原始碼變成可以執行的成品。中間可能要編譯、打包、跑檢查。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}, {"t": "持續整合", "d": "每天把大家的修改合進同一條主線，每次都自動建置、跑測試。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "佇列", "d": "排隊等著被處理的一串工作。"}]
updated: "2026-12-23"
prev_item: {"t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/"}
next_item: {"t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
