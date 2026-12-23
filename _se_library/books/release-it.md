---
kind: "book"
key: "book-release-it"
title: "Release It!"
seo_title: "《Release It!》：為正式環境設計，不是為通過測試設計"
description: "為正式環境設計，不是為通過測試設計。從一個讓航空公司停擺的程式錯誤講起，整理出讓系統倒下的常見模式，以及讓它撐住的做法。"
year: "2007；第二版 2018"
group: "把系統做穩、做大"
cell: 4
en: "Design and Deploy Production-Ready Software"
by: "Michael Nygard"
level: "進階"
line: "為正式環境設計，不是為通過測試設計。"
problem: ["測試全過的系統，為什麼上線第一個大流量就倒？"]
did: ["從一個讓航空公司停擺的程式錯誤講起，整理出讓系統倒下的常見模式，以及讓它撐住的做法。"]
deep: ["最有名的是「斷路器」：對方一直沒回應，就先停止呼叫，直接回錯誤，免得自己也被拖垮。它像家裡的保險絲，犧牲一條線路，保住整棟房子。"]
myth: ["不用全部的做法都裝上。先看你的系統對外呼叫了誰，從最慢的那個開始。"]
today: ["請 AI 列出系統裡每一個對外呼叫，標出有沒有設逾時。沒設的先補。"]
related: [{"k": "事故與故事", "t": "Knight Capital 的 45 分鐘", "u": "/education/software-engineering/events/knight/", "d": "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。", "img": {"s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗"}}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}, {"k": "做法", "t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/", "d": "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。", "img": {"s": "/assets/img/se-library/tech-error-budget-s.webp", "sw": 480, "sh": 320, "alt": "斑駁的牆上掛著撕日曆，寫著 10 日星期五，旁邊貼著一張登記證"}}]
sources: [{"t": "出版社介紹（第二版）", "u": "https://pragprog.com/titles/mnee2/release-it-second-edition/"}, {"t": "Martin Fowler：Circuit Breaker", "u": "https://martinfowler.com/bliki/CircuitBreaker.html"}]
aliases: ["Design and Deploy Production-Ready Software"]
gl: [{"t": "正式環境", "d": "真正的使用者正在用的那一套系統。"}, {"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}]
updated: "2026-12-23"
prev_item: {"t": "Working Effectively with Legacy Code", "u": "/education/software-engineering/books/legacy-code/"}
next_item: {"t": "Continuous Delivery", "u": "/education/software-engineering/books/continuous-delivery/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
