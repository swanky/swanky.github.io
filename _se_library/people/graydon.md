---
kind: "person"
key: "person-graydon"
title: "Graydon Hoare"
seo_title: "Graydon Hoare：電梯因為軟體當掉，他爬樓梯回家"
description: "2006 年以個人專案開始 Rust。Mozilla 在 2009 年贊助，2015 年發布 1.0。"
year: "2006"
group: "做語言、寫好書的人"
tag: "發明 Rust 語言的人"
line: "電梯因為軟體當掉，他爬樓梯回家，打開電腦開始設計 Rust。"
problem: ["電梯壞了，原因是軟體當機。報導沒說那次錯在哪裡，但電梯這類機器常用 C 或 C++ 寫，很多當機都出在記憶體沒管好。"]
did: ["2006 年以個人專案開始 Rust。Mozilla 在 2009 年贊助，2015 年發布 1.0。"]
deep: ["每一塊資料預設只有一個擁有者，要借用得照規則；真的要共享，也得明白寫出來。編譯時就檢查，不必等執行時才當掉，也不需要垃圾回收。"]
myth: ["Rust 不能防止所有錯誤，它主要擋的是記憶體和資料競爭這一大類。"]
today: ["你可以把它的概念帶進別的語言：這筆資料是誰的？誰可以改？"]
photo: {"l": "/assets/img/se-library/person-graydon.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/person-graydon-s.webp", "sw": 480, "sh": 320, "alt": "一部關著門的電梯，門口立著停用保養的告示牌", "cap": "菲律賓一部停用保養的電梯，不是他家那一部", "by": "yuichiro anazawa", "lic": "CC BY 3.0", "lic_url": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Balabag,_Malay,_Aklan,_Philippines_-_panoramio_(2).jpg", "obj": true, "lp": "45% 60%"}
related: [{"k": "做法", "t": "記憶體管理的三條路", "u": "/education/software-engineering/techniques/gc/", "d": "用完的東西誰來收：自己收、請人收，還是規定好誰收。", "img": {"s": "/assets/img/se-library/tech-gc-s.webp", "sw": 480, "sh": 320, "alt": "展覽館的走廊，兩名穿黃衣的清潔人員在收垃圾，旁邊是大型垃圾桶"}}, {"k": "做法", "t": "型別系統", "u": "/education/software-engineering/techniques/types/", "d": "把「這裡只能放數字」寫下來，讓機器替你盯著。", "img": {"s": "/assets/img/se-library/tech-types-s.webp", "sw": 480, "sh": 320, "alt": "黃色形狀積木散在桌上，旁邊是一顆有各種形狀孔洞的藍紅色球"}}, {"k": "事故與故事", "t": "Heartbleed", "u": "/education/software-engineering/events/heartbleed/", "d": "「回我 64K」，它就真的回了，不管你只給了一個字。", "img": {"s": "/assets/img/se-library/event-heartbleed-s.webp", "sw": 720, "sh": 480, "alt": "Heartbleed 漏洞的標誌：一顆往下滴血的紅心", "fit": true}}]
sources: [{"t": "MIT Technology Review：How Rust went from a side project", "u": "https://www.technologyreview.com/2023/02/14/1067869/rust-worlds-fastest-growing-programming-language/"}, {"t": "Rust Book：Ownership", "u": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"}]
aliases: ["Rust"]
gl: [{"t": "C++", "d": "從 C 長出來的程式語言。遊戲引擎、瀏覽器這些講究速度的地方常用。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}, {"t": "垃圾回收", "d": "自動找出程式再也碰不到的記憶體，收回來再利用。"}]
updated: "2026-12-23"
prev_item: {"t": "David Heinemeier Hansson（DHH）", "u": "/education/software-engineering/people/dhh/"}
next_item: {"t": "Rob Pike", "u": "/education/software-engineering/people/pike/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
