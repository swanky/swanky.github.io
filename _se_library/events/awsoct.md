---
kind: "event"
key: "event-awsoct"
title: "AWS 維吉尼亞區大當機"
kt: "AWS ｜維吉尼亞區大當機"
seo_title: "AWS 維吉尼亞區大當機（2025）：兩個程式搶更新，網址紀錄變空白"
description: "很多網站和 App 把資料放在亞馬遜的機房裡，這項服務叫 AWS。2025 年 10 月，維吉尼亞那一區有個叫 DynamoDB 的資料庫突然連不上…"
year: "2025"
group: "大當機"
line: "兩個自動化程式搶著更新，留下一筆空白的網址紀錄。"
what: ["很多網站和 App 把資料放在亞馬遜的機房裡，這項服務叫 AWS。2025 年 10 月，維吉尼亞那一區有個叫 DynamoDB 的資料庫突然連不上，靠它的服務跟著出事。"]
why: ["要連到 DynamoDB，得先查一本「它住在哪裡」的地址簿。負責更新地址簿的程式有好幾份，各自在跑；那天其中兩份撞在一起，把它的地址整個清空。地址查不到，要連的都連不上。程式自己也修不回來，最後靠人動手。"]
lesson: ["負責更新的程式多開了幾份，本來是怕其中一份壞掉。這一次出事，正是好幾份同時在跑，才撞在一起。"]
myth: ["「上了雲端就不會掛」不對。能做的是先弄清楚：這個區域停了，哪些功能會跟著停、哪些還能撐。"]
teach: ["小安要去貼新的值日表，出門前看過，牆上那張比較舊。路上耽擱了，小貝已經貼上更新的一張。小安到了，第一件事該做什麼？"]
ans: ["再看一次牆上那張。出事的程式就少了這一步：它一開始檢查過，自己的比較新；輪到它動手，已經隔了很久，結果拿舊的蓋掉新的。另一份程式打掃的時候，又把這張舊的丟掉，牆上就什麼都沒有了。"]
use: ["地址、訂位代號、緊急電話截圖存在手機裡，沒有網路也打得開。"]
note: "這本地址簿叫 DNS。"
fact: {"n": "2 份程式", "t": "搶著更新同一筆地址，最後變成空白"}
photo: {"l": "/assets/img/se-library/event-awsoct.webp", "lw": 960, "lh": 613, "s": "/assets/img/se-library/event-awsoct-s.webp", "sw": 480, "sh": 320, "lp": "50% 55%", "alt": "從飛機上往下看，一片白色屋頂的大型建築", "cap": "維吉尼亞州 Ashburn 一帶，機房和一般商用建築混在一起，2025 年 11 月從飛機上拍", "by": "Theodore Christopher", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Data_centers_in_Ashburn.jpg"}
related: [{"k": "做法", "t": "冪等", "u": "/education/software-engineering/techniques/idempotency/", "d": "同一件事送兩次，效果和送一次一樣。", "img": {"s": "/assets/img/se-library/tech-idempotency-s.webp", "sw": 480, "sh": 320, "alt": "電梯按鈕面板，0 樓亮著綠燈，負 2 樓亮著藍燈"}}, {"k": "事故與故事", "t": "Cloudflare 的設定檔變兩倍大", "u": "/education/software-engineering/events/cf25/", "d": "改了資料庫權限，一大批網站跟著打不開。", "img": {"s": "/assets/img/se-library/event-cf25-s.webp", "sw": 480, "sh": 320, "alt": "一整面牆擺滿五顏六色的熔岩燈"}}, {"k": "文章", "t": "Dynamo：Amazon 的高可用鍵值儲存", "u": "/education/software-engineering/articles/dynamo/", "d": "購物車隨時都要能加東西，對不上的之後再合。", "m": "Dynamo"}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}]
sources: [{"t": "AWS 官方說明", "u": "https://aws.amazon.com/message/101925/"}]
gl: [{"t": "雲端", "d": "租別人機房裡的電腦來用。"}, {"t": "AWS", "d": "Amazon 的雲端服務。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "DNS", "d": "把網站名稱換成機器地址的查詢系統，像網路的電話簿。"}]
updated: "2026-12-23"
prev_item: {"t": "Shai-Hulud：會自己散播的套件", "u": "/education/software-engineering/events/shai/"}
next_item: {"t": "Cloudflare 的設定檔變兩倍大", "u": "/education/software-engineering/events/cf25/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
