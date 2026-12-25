---
kind: "event"
key: "event-shai"
title: "Shai-Hulud：會自己散播的套件"
seo_title: "Shai-Hulud：會自己散播的套件（2025）：偷到鑰匙，再毒下一個"
description: "2025 年 9 月，美國的資安機關 CISA 警告，一支會自己複製、自己散播的程式（蠕蟲）入侵了超過 500 個 npm 套件。它先在開發者的電腦裡找鑰匙。"
year: "2025"
group: "被入侵的那幾次"
line: "偷到一個人的鑰匙，就用他的名義再毒下一個套件。"
what: ["2025 年 9 月，美國的資安機關 CISA 警告，一支會自己複製、自己散播的程式（蠕蟲）入侵了超過 500 個 npm 套件。"]
why: ["它先在開發者的電腦裡找鑰匙。找到之後，就用那個人的名義，把自己塞進他發表的其他套件。別人一裝，它又到了新的電腦，再找下一把鑰匙。"]
lesson: ["一年都有效的鑰匙被偷，小偷就有一年可以用；一小時就過期的，偷了也用不了多久。"]
myth: ["「我只裝有名的套件」擋不住。被感染的正是大家信任的套件。"]
teach: ["朋友的帳號傳來一個檔案，語氣跟平常一樣。你要怎麼確定，真的是他本人傳的？"]
use: ["Google 和 Apple 帳號的設定裡，看得到你授權過的每一個 App。取消不用的，它們以後就算被入侵，也不能再用你的名義做事。"]
note: "這裡的鑰匙，是證明「我是誰」的金鑰和存取權杖。"
fact: {"n": "超過 500 個", "t": "npm 套件被它入侵，散播靠的是偷來的鑰匙"}
photo: {"l": "/assets/img/se-library/event-shai.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/event-shai-s.webp", "sw": 480, "sh": 320, "alt": "日出時的紅色沙丘，稜線把亮面和暗面切成兩半", "cap": "納米比亞的沙丘。Shai-Hulud 這個名字，取自小說《沙丘》裡的沙蟲", "by": "Giles Laurent", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:006_Dune_45_in_Sossusvlei_at_sunrise_Photo_by_Giles_Laurent.jpg"}
related: [{"k": "事故與故事", "t": "Morris 蠕蟲", "u": "/education/software-engineering/events/morris/", "d": "一個研究生的程式，讓當時約一成的連網電腦中招。", "img": {"s": "/assets/img/se-library/event-morris-s.webp", "sw": 330, "sh": 220, "alt": "展示櫃裡的一張磁片，旁邊的說明牌寫著它存有整支蠕蟲的程式碼"}}, {"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}, {"k": "事故與故事", "t": "left-pad 下架", "u": "/education/software-engineering/events/leftpad/", "d": "作者收回自己寫的小工具，好幾千個專案跟著倒。", "img": {"s": "/assets/img/se-library/event-leftpad-s.webp", "sw": 480, "sh": 320, "alt": "一座左右交錯、看起來快倒的疊疊樂"}}]
sources: [{"t": "CISA 通告", "u": "https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem"}, {"t": "Wiz 分析", "u": "https://www.wiz.io/blog/shai-hulud-npm-supply-chain-attack"}, {"t": "Krebs on Security：名字的由來（2025）", "u": "https://krebsonsecurity.com/2025/09/self-replicating-worm-hits-180-software-packages/"}]
gl: [{"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}, {"t": "npm", "d": "JavaScript 的套件倉庫，也是安裝套件的工具。"}, {"t": "金鑰", "d": "用來加密、解密、簽名或驗證的一串資料。有的必須保密，有的可以公開。"}]
updated: "2026-12-23"
prev_item: {"t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/"}
next_item: {"t": "AWS 維吉尼亞區大當機", "u": "/education/software-engineering/events/awsoct/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
