---
kind: "event"
key: "event-xz"
title: "xz 後門"
seo_title: "xz 後門（2024）：登入時電腦忙得不對勁，他一路追，追到一個後門"
description: "2024 年 3 月 29 日，工程師 Andres Freund 公布，Linux 常用的壓縮工具 xz 被放了後門，目標是讓人從遠端登入電腦的那個服務。"
year: "2024"
group: "被入侵的那幾次"
line: "登入時電腦忙得不對勁，他一路追，追到一個後門。"
what: ["2024 年 3 月 29 日，工程師 Andres Freund 公布，Linux 常用的壓縮工具 xz 被放了後門，目標是讓人從遠端登入電腦的那個服務。"]
why: ["一個帳號花了兩年左右參與專案、取得信任，成為維護者後才動手腳。後門藏在發布用的壓縮檔裡，只看公開的原始碼，看不完整。"]
lesson: ["一開始只是登入吃掉太多 CPU。他量過，裝了有後門的版本，登入從 0.3 秒變成 0.8 秒。公布那天，多數 Linux 還沒換到這個版本。"]
myth: ["「程式碼公開，大家都在看，所以很安全」不一定。要問的是：誰能發布新版？發布的檔案怎麼做出來的？有沒有別人能再查一次？維護的人太少，這些就很難做到。"]
teach: ["有個人幫你的專案幫了兩年，每次都做得很好。你累了，他說可以接手。你會把鑰匙交給他嗎？"]
use: ["社團帳號交給新幹部時，先給編輯權限，不要一次連擁有者也交出去。"]
fact: {"n": "0.3 → 0.8 秒", "t": "登入就慢這麼一點點，後面藏著一個後門"}
photo: {"l": "/assets/img/se-library/event-xz.webp", "lw": 266, "lh": 216, "s": "/assets/img/se-library/event-xz-s.webp", "sw": 480, "sh": 320, "fit": true, "alt": "xz 的標誌", "cap": "這個 xz 標誌，就是放後門的帳號 Jia Tan 畫了送給專案的", "by": "Jia Tan", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:XZ_logo_contributed_by_Jia_Tan.png", "noun": "圖"}
related: [{"k": "人物", "t": "Richard Stallman 與 Eric S. Raymond", "u": "/education/software-engineering/people/stallman-raymond/", "d": "同一份程式碼公開，一個人談的是權利，另一個談的是效率。", "img": {"s": "/assets/img/se-library/person-stallman-raymond-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Richard Stallman 穿著綠色毛衣微笑"}}, {"k": "書", "t": "The Cathedral and the Bazaar（大教堂與市集）", "u": "/education/software-engineering/books/cathedral/", "d": "公開協作為什麼行得通。", "m": "CB"}, {"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}]
sources: [{"t": "原始通報信", "u": "https://www.openwall.com/lists/oss-security/2024/03/29/4"}, {"t": "維基：XZ Utils backdoor", "u": "https://en.wikipedia.org/wiki/XZ_Utils_backdoor"}]
gl: [{"t": "後門", "d": "偷偷留下、可以繞過檢查的入口。"}, {"t": "Linux", "d": "開源的作業系統核心，很多伺服器和 Android 手機都用它。"}, {"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "CPU", "d": "電腦裡負責執行指令的晶片。"}]
updated: "2026-12-23"
prev_item: {"t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/"}
next_item: {"t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
