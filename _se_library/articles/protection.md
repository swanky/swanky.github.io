---
kind: "art"
key: "art-protection"
title: "The Protection of Information in Computer Systems"
seo_title: "〈The Protection of Information in Computer Systems〉這篇在講什麼"
description: "五十年前的安全守則，今天拿來管 AI 還是準。整理出八條保護資訊的設計原則：設計越簡單越好、預設拒絕、每次存取都檢查、設計公開不靠保密、重要的鎖要兩把鑰匙…"
year: "1975"
group: "大系統怎麼做"
by: "Jerome Saltzer、Michael Schroeder"
line: "五十年前的安全守則，今天拿來管 AI 還是準。"
did: ["整理出八條保護資訊的設計原則：設計越簡單越好、預設拒絕、每次存取都檢查、設計公開不靠保密、重要的鎖要兩把鑰匙、只給剛好夠用的權限、少讓大家共用同一個機制、好用到每個人都會照著做。"]
eg: ["銀行的保管箱要兩把鑰匙一起才打得開。鑰匙分給不同的人保管，其中一個人出錯或被騙，箱子也不會打開。"]
deep: ["原則彼此支撐。只給最少權限，出事時波及的範圍就小；預設拒絕，漏寫規則時會變成「不能用」，不會變成「全開」。"]
use: ["列出你手機裡一個 App 的權限，逐項問：它做這件事，真的需要嗎？"]
related: [{"k": "做法", "t": "威脅建模", "u": "/education/software-engineering/techniques/threat-modeling/", "d": "東西還沒做完，就先用壞人的眼光看一遍。", "img": {"s": "/assets/img/se-library/tech-threat-modeling-s.webp", "sw": 480, "sh": 320, "alt": "大型戶外舞台搭到一半，紅色吊車伸進舞台中央"}}, {"k": "做法", "t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/", "d": "三樣湊齊，資料就可能被騙走。", "img": {"s": "/assets/img/se-library/tech-lethal-s.webp", "sw": 480, "sh": 320, "alt": "廣場上一座深色木板拼成的巨大木馬，背後是藍天"}}, {"k": "書", "t": "Building Secure & Reliable Systems", "u": "/education/software-engineering/books/bsrs/", "d": "安全和可靠，要在設計時一起想。", "m": "BS"}]
sources: [{"t": "全文", "u": "https://denali.cs.washington.edu/relwork/papers/saltzer.html"}]
updated: "2026-12-23"
prev_item: {"t": "Out of the Tar Pit", "u": "/education/software-engineering/articles/tarpit/"}
next_item: {"t": "Paxos Made Simple", "u": "/education/software-engineering/articles/paxos/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
