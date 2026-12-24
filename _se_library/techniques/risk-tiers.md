---
kind: "tech"
key: "tech-risk-tiers"
title: "依風險決定放手多少"
seo_title: "哪些事可以放手給 AI：看做錯了收不收得回來"
description: "放手多少，看做錯了收不收得回來，不看它多厲害。替每一種動作問兩題：做錯了，收得回來嗎？會影響到誰？收得回來、只影響自己的，讓它直接做。"
year: "2016 起"
group: "和 AI 一起工作"
en: "One-way and two-way doors"
tag: "收得回來的，先放手"
line: "放手多少，看做錯了收不收得回來，不看它多厲害。"
like: ["教練車的副駕駛座前面，也有一組踏板。在空地繞圈，教練的腳可以離開；開上馬路，他的腳就放在煞車上。學生是同一個人，不一樣的是撞到的代價。"]
problem: ["每一步都要人按同意，按到後來就不看了。全部放手，又怕它哪天做出一件收不回來的事。"]
did: ["替每一種動作問兩題：做錯了，收得回來嗎？會影響到誰？收得回來、只影響自己的，讓它直接做。收得回來、但別人會看到的，做完說一聲。收不回來的，先問再做。"]
deep: ["Amazon 的 Jeff Bezos 在 2015 年度的致股東信（2016 年 4 月寄出）裡，把決定分成兩種：單向門走過去就回不來，要慢慢想；雙向門不對就退回來，該很快做完。", "他擔心的是，公司一大，就把雙向門也當成單向門來走。", "問得太多也會失效。Anthropic 說，它的寫程式工具跳出來問「可不可以」，使用者一百次裡有 93 次按同意；按久了，就不太注意自己同意了什麼。"]
myth: ["AI 變強了，不等於什麼都能放手。變強，出錯的次數會變少；那件事收不收得回來，並沒有變。"]
when: ["開始讓 AI 自己動手之前，也就是它可以改檔案、寄信、刪資料、花錢的時候。只請它出主意、寫草稿，不用分這麼細。"]
today: ["列出它這個月會做的事，每件標一個：直接做、做完說一聲、先問我。「先問我」太多，你會按到不看。挑幾件改成收得回來的做法，例如先寄給自己看一次，刪掉的先放進回收區。"]
pro: ["用期望值可以算出什麼時候該問。讓它直接做，代價是 p×L，p 是出錯的機率，L 是錯了的損失。先問人，代價是 c＋(1−d)×p×L，c 是打斷一次的成本，d 是人看得出錯的機率。所以 d×p×L 大於 c 時，先問比較划算。問得越多、d 越低，問就越不值得；把事情改成收得回來，L 變小，就可以不問。", "分級要由系統擋住，不能只寫在提示詞裡。「說好不會做」和「沒有權限做」差很多，後者就是 1975 年 Saltzer 和 Schroeder 談的最小權限。", "業界的講法是看「爆炸半徑」。Thoughtworks 2026 年 2 月的座談紀錄把系統分成公司內部的工具、給外面的人用的服務、出錯會傷到人的系統，越後面，越需要人來看。歐盟《人工智慧法》第 14 條也要求，高風險系統的人為監督要和風險、自主程度、使用情境相稱。這一條最早 2027 年 12 月 2 日起適用，也只管列為高風險的系統；但「相稱」這個想法，一般的小系統現在就用得上。"]
photo: {"l": "/assets/img/se-library/tech-risk-tiers.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-risk-tiers-s.webp", "sw": 480, "sh": 320, "lp": "52% 72%", "alt": "汽車副駕駛座的腳邊有三個踏板，上方裝著一塊畫有方向燈和車燈圖示的按鈕面板", "cap": "法國一輛教練車的副駕駛座：這一側也有離合器、煞車和油門", "by": "Sovxx", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Renault_Clio_IV_%C3%A0_double_commande.jpg"}
related: [{"k": "事故與故事", "t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/", "d": "說好先不要動，它還是動了。", "img": {"s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕"}}, {"k": "做法", "t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/", "d": "三樣湊齊，資料就可能被騙走。", "img": {"s": "/assets/img/se-library/tech-lethal-s.webp", "sw": 480, "sh": 320, "alt": "廣場上一座深色木板拼成的巨大木馬，背後是藍天"}}, {"k": "做法", "t": "駕馭工程", "u": "/education/software-engineering/techniques/harness-eng/", "d": "它犯過的錯，讓環境替你記得。", "img": {"s": "/assets/img/se-library/tech-harness-eng-s.webp", "sw": 480, "sh": 320, "alt": "保齡球道兩側升起深色的護欄，遮住球溝，盡頭排著球瓶"}}, {"k": "文章", "t": "The Protection of Information in Computer Systems", "u": "/education/software-engineering/articles/protection/", "d": "五十年前的安全守則，今天拿來管 AI 還是準。", "m": "PI"}]
sources: [{"t": "Jeff Bezos：2015 年度致股東信（2016）", "u": "https://www.sec.gov/Archives/edgar/data/1018724/000119312516530910/d168744dex991.htm"}, {"t": "Anthropic：Claude Code auto mode（2026）", "u": "https://www.anthropic.com/engineering/claude-code-auto-mode"}, {"t": "Saltzer、Schroeder：八條保護原則（1975）", "u": "https://www.mit.edu/~Saltzer/publications/protection/Basic.html"}, {"t": "歐盟《人工智慧法》第 14 條：人為監督", "u": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14"}, {"t": "歐盟執委會：《人工智慧法》各項規定何時適用", "u": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"}, {"t": "Thoughtworks：The future of software engineering 座談紀錄（2026 年 2 月，PDF）", "u": "https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future%20_of_software_development_retreat_%20key_takeaways.pdf"}]
aliases: ["One-way and two-way doors"]
glp: [{"t": "期望值", "d": "把每一種結果乘上它發生的機會，再加起來。拿來比較長期下來哪一種做法划算。"}, {"t": "提示詞", "d": "你寫給 AI 的話。"}, {"t": "最小權限", "d": "每個人、每支程式只拿到做這件事需要的權限，多的不給。"}]
updated: "2026-12-24"
prev_item: {"t": "檢索增強生成", "u": "/education/software-engineering/techniques/rag/"}
next_item: {"t": "負責的人要停得下來", "u": "/education/software-engineering/techniques/accountable/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
