---
kind: "book"
key: "book-swe-at-google"
title: "Software Engineering at Google"
seo_title: "《Software Engineering at Google》這本書在講什麼"
description: "軟體工程，是把時間算進去的寫程式。書中有句話說，軟體工程是「對時間積分的程式設計」。寫完只是開始，之後的升級、搬遷、換人都要算進成本。"
year: "2020"
group: "把系統做穩、做大"
cell: 5
en: "Lessons Learned from Programming Over Time"
by: "Winters、Manshreck、Wright 編"
level: "進階"
line: "軟體工程，是把時間算進去的寫程式。"
problem: ["寫得出來，和十年後還改得動，差在哪裡？"]
did: ["書中有句話說，軟體工程是「對時間積分的程式設計」。寫完只是開始，之後的升級、搬遷、換人都要算進成本。"]
eg: ["有一種容器從來沒答應過，東西會照什麼順序拿出來。可是順序只要看得到，就會有人的程式靠它，哪天順序一變，那些程式就壞了。書裡用這件事說明「海勒姆定律」。"]
deep: ["有兩條規則好記又好用。海勒姆定律：使用者夠多時，你沒承諾的行為也會有人依賴，所以改什麼都可能弄壞別人。碧昂絲規則：在意的行為，就該替它寫測試放進 CI，沒寫的被改壞了，不能怪別人。"]
myth: ["很多做法靠 Google 自己的大型工具撐著。看它為什麼這樣做，不要直接照搬。"]
today: ["看一份程式、一張表單或一套規定時問：十年後換人接手，還改得動嗎？全書免費線上讀，先讀第一章。"]
free: {"t": "全書線上版", "u": "https://abseil.io/resources/swe-book"}
related: [{"k": "文章", "t": "為什麼 Google 把幾十億行放在同一個倉庫", "u": "/education/software-engineering/articles/monorepo/", "d": "一個倉庫，全公司看得到同一份真相。", "m": "？"}, {"k": "做法", "t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/", "d": "比現在好，就可以過。", "img": {"s": "/assets/img/se-library/tech-code-review-s.webp", "sw": 480, "sh": 320, "alt": "美國獨立宣言的手寫草稿，好幾處字句被劃掉，上方補了新字"}}, {"k": "做法", "t": "持續整合", "u": "/education/software-engineering/techniques/ci/", "d": "大家的修改每天合一次，衝突當天就看得到。", "img": {"s": "/assets/img/se-library/tech-ci-s.webp", "sw": 480, "sh": 320, "alt": "拼圖拼好了外圍，中間還空著一大塊，旁邊散著三十多片"}}, {"k": "做法", "t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/", "d": "環境寫成檔案，別人才重做得出來。", "img": {"s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒"}}]
sources: [{"t": "全書線上版（免費）", "u": "https://abseil.io/resources/swe-book"}, {"t": "第一章：What Is Software Engineering?", "u": "https://abseil.io/resources/swe-book/html/ch01.html"}]
zh: {"t": "Google 的軟體工程之道｜從程式設計經驗中吸取教訓", "p": "歐萊禮", "y": 2022, "u": "https://www.tenlong.com.tw/products/9786263242630"}
aliases: ["Lessons Learned from Programming Over Time", "Google 的軟體工程之道｜從程式設計經驗中吸取教訓"]
gl: [{"t": "CI", "d": "持續整合的英文縮寫。每天把大家的修改合進同一條主線，每次都自動建置、跑測試。"}]
updated: "2026-12-23"
prev_item: {"t": "A Philosophy of Software Design", "u": "/education/software-engineering/books/aposd/"}
next_item: {"t": "Building Secure & Reliable Systems", "u": "/education/software-engineering/books/bsrs/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
