---
kind: "person"
key: "person-cockburn"
title: "Alistair Cockburn"
seo_title: "Alistair Cockburn：把核心規則放中間，資料庫和畫面都只是插頭"
description: "他提出六角架構，又叫「埠與轉接器」。埠是核心和外界約定的操作方式；使用者畫面、測試程式、資料庫各自做一個轉接器接上來，換掉轉接器，核心不用動。"
year: "2001、2005"
group: "讓程式好改的人"
tag: "六角架構、敏捷宣言起草者之一"
line: "把核心規則放中間，資料庫和畫面都只是插頭。"
problem: ["業務規則和資料庫、畫面混在一起，想測一條規則，得先把整套系統架起來。"]
did: ["他提出六角架構，又叫「埠與轉接器」。埠是核心和外界約定的操作方式；使用者畫面、測試程式、資料庫各自做一個轉接器接上來，換掉轉接器，核心不用動。"]
deep: ["原文寫的目的是：同一個應用程式，可以由使用者、程式、自動測試或批次腳本來驅動，並且在沒有真實資料庫和裝置的情況下開發和測試。畫成六角形沒有特別意義，只是留出地方畫接點。"]
myth: ["不是每個小程式都要這樣切。規則很少、主要是存取資料的系統，多一層轉接只會多一層要改的地方。"]
today: ["核心規則和外部服務分開後，AI 改完可以先測規則，幾秒就知道對錯，再另外測資料庫和連線。"]
photo: {"l": "/assets/img/se-library/person-cockburn.webp", "lw": 500, "lh": 698, "s": "/assets/img/se-library/person-cockburn-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alistair Cockburn 戴眼鏡微笑", "by": "Dennis Hamilton", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Alistair_Cockburn_(2007).jpg"}
ai_view: {"when": "2025 年 10 月", "kind": "報導", "say": "他說，AI 是打字很快的人：好用，也會出錯。它讓程式和文件變快，卻沒有解決最難的那件事：一群人怎麼一起工作。", "t": "LeSS 大會演講介紹", "u": "https://less.works/videos/keynote-it-s-still-about-the-people-even-with-ai", "t2": "LeSS 2025 阿姆斯特丹大會議程頁", "u2": "https://less.works/conferenza/sessions/2025-global-less-conference-amsterdam-keynote-it-s-still-about-the-people-even-with-ai-435"}
related: [{"k": "做法", "t": "六角架構", "u": "/education/software-engineering/techniques/hexagonal/", "d": "規則放中間，資料庫和畫面都像插頭，可以換。", "img": {"s": "/assets/img/se-library/tech-hexagonal-s.webp", "sw": 480, "sh": 320, "alt": "黃色牆上三個插座面板，插著形狀不同的黑色插頭"}}, {"k": "事故與故事", "t": "滑雪場裡的敏捷宣言", "u": "/education/software-engineering/events/snowbird/", "d": "十七個人去滑雪，寫下四句話。", "img": {"s": "/assets/img/se-library/event-snowbird-s.webp", "sw": 480, "sh": 320, "alt": "雪山和大霧裡，一台纜車正往上走"}}, {"k": "人物", "t": "Kent Beck", "u": "/education/software-engineering/people/beck/", "d": "先列出要測的情況，一次只做一項。", "img": {"s": "/assets/img/se-library/person-beck-s.webp", "sw": 264, "sh": 330, "pos": "50% 22%", "alt": "Kent Beck 站在白板前，雙手交握"}}, {"k": "做法", "t": "使用者故事地圖", "u": "/education/software-engineering/techniques/story-mapping/", "d": "每一步都先有最簡單的一張，才走得到最後。", "img": {"s": "/assets/img/se-library/tech-story-mapping-s.webp", "sw": 480, "sh": 320, "alt": "博物館大廳裡，一副很長的恐龍骨架側面，從頭到尾的脊椎連成一線"}}]
sources: [{"t": "Hexagonal Architecture 原文", "u": "https://alistair.cockburn.us/hexagonal-architecture/"}, {"t": "敏捷宣言的由來", "u": "https://agilemanifesto.org/history.html"}, {"t": "LeSS 大會演講介紹", "u": "https://less.works/videos/keynote-it-s-still-about-the-people-even-with-ai"}, {"t": "LeSS 2025 阿姆斯特丹大會議程頁", "u": "https://less.works/conferenza/sessions/2025-global-less-conference-amsterdam-keynote-it-s-still-about-the-people-even-with-ai-435"}]
gl: [{"t": "敏捷宣言", "d": "2001 年 2 月，17 個人在美國猶他州一座滑雪場寫下的四句話，例如「可以運作的軟體勝過詳盡的文件」。每一句都是左邊比較重要，不是右邊不要。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
updated: "2026-12-23"
prev_item: {"t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/"}
next_item: {"t": "Eric Evans", "u": "/education/software-engineering/people/evans/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
