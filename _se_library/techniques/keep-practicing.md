---
kind: "tech"
key: "tech-keep-practicing"
title: "留一點自己做"
seo_title: "一直用 AI 會不會退步：認知負債，和留一點自己做"
description: "平常沒練，要接手的那天就接不住。固定留一小部分自己來。動手前先猜一次答案，再拿 AI 的來比。每個改動上線前，至少有一個人說得出它在做什麼、為什麼。"
year: "1983、2026"
group: "和 AI 一起工作"
en: "Cognitive debt"
tag: "手機沒電那天，還回得了家"
line: "平常沒練，要接手的那天就接不住。"
like: ["搬來三年，天天開導航上班。手機沒電那天，才發現自己不認得回家的路。"]
problem: ["AI 寫得又快又像樣，大家越看越少。等到它寫錯，或半夜系統壞了要人接手，才發現沒有人說得出這一段為什麼這樣寫。"]
did: ["固定留一小部分自己來。動手前先猜一次答案，再拿 AI 的來比。每個改動上線前，至少有一個人說得出它在做什麼、為什麼。每隔一陣子，挑一個小錯，不靠 AI 從頭查一次。"]
deep: ["2026 年有一項隨機試驗，請 52 位會寫 Python 的人學一套沒用過的工具，一半可以問 AI。", "用 AI 的那組沒有明顯比較快；做完馬上測驗，滿分 27 分，平均少了 4 分多，找錯誤的題目差最多。同樣可以問 AI，會追問「為什麼」的人考得比較好。"]
myth: ["這不是叫大家別用 AI。美國聯邦航空總署 2013 年提醒航空公司，一直用自動飛行，機師手動飛的能力得不到練習，還可能退步。", "它沒有叫大家關掉自動駕駛，而是要公司安排機會，讓機師在合適的時候自己飛。"]
when: ["帶新人的時候，還有任何一個「壞了就要人接手」的系統。用完就丟的小東西不用。"]
today: ["每週挑一個 AI 寫的小改動，請一位同事不看程式，講它為什麼這樣寫。講不出來就一起讀，把理由寫回去。"]
pro: ["Bainbridge 在 1983 年就寫過這個反諷：現在監看機器的人，靠的是當年自己動手練出來的本事，後來的人不能指望有。她還說，自動化拿走簡單的部分，剩下的可能更難；最成功、最少要人動手的自動化，反而可能最需要花錢訓練人。", "Margaret-Anne Storey 2026 年談的是認知負債：技術債在程式裡，認知負債在人的腦裡。她課堂上有一組學生，做到第七、八週，改一個小地方就壞別的；一開始怪程式亂，後來才發現沒有人說得出當初為什麼那樣設計。她建議團隊可以要求，每個 AI 產生的改動上線前，至少有一個人完全看懂，並寫下為什麼。", "那項試驗有它的限制：只用一套函式庫、全程一小時左右、做完馬上考，量的不是長期能力。「會追問的人考得好」是事後把用法分成六種看出來的，每種只有兩到七人，不能當成因果。論文在 2026 年 11 月更正過數字，這裡用的是更正後的版本。"]
photo: {"l": "/assets/img/se-library/tech-keep-practicing.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-keep-practicing-s.webp", "sw": 480, "sh": 320, "lp": "50% 50%", "alt": "擋風玻璃前架著一台車用導航，螢幕上是要走的路線", "cap": "導航一直開著，就不用記路；要自己找路的那天才知道差別", "by": "Gareth Simpson", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:It_Just_Works_(244671618)_(2).jpg"}
related: [{"k": "文章", "t": "Programming as Theory Building", "u": "/education/software-engineering/articles/naur/", "d": "程式真正的內容在團隊腦袋裡，不在檔案裡。", "m": "PT"}, {"k": "做法", "t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/", "d": "比現在好，就可以過。", "img": {"s": "/assets/img/se-library/tech-code-review-s.webp", "sw": 480, "sh": 320, "alt": "美國獨立宣言的手寫草稿，好幾處字句被劃掉，上方補了新字"}}, {"k": "文章", "t": "METR：AI 讓老手變快了嗎", "u": "/education/software-engineering/articles/metr/", "d": "開發者覺得省了兩成時間，量出來卻多花了一成九。", "m": "METR"}]
sources: [{"t": "Shen、Tamkin：How AI Impacts Skill Formation（2026，第 3 版）", "u": "https://arxiv.org/abs/2601.20245"}, {"t": "Lisanne Bainbridge：Ironies of Automation（1983，PDF）", "u": "https://ckrybus.com/static/papers/Bainbridge_1983_Automatica.pdf"}, {"t": "美國聯邦航空總署：手動飛行的安全提醒 SAFO 13002（2013，PDF）", "u": "https://www.faa.gov/sites/faa.gov/files/other_visit/aviation_industry/airline_operators/airline_safety/SAFO13002.pdf"}, {"t": "Margaret-Anne Storey：From Technical Debt to Cognitive Debt（2026）", "u": "https://margaretstorey.com/blog/2026/02/09/cognitive-debt/"}]
aliases: ["Cognitive debt"]
gl: [{"t": "Python", "d": "讀起來很接近英文的程式語言，做資料分析和 AI 的人很常用。"}]
glp: [{"t": "認知負債", "d": "東西越做越多，大家對它的了解卻沒跟上，改一個地方要重新弄懂一次。技術債留在程式裡，認知負債留在人的腦裡。"}, {"t": "技術債", "d": "現在圖方便欠下的整理工作，以後每次修改都要付利息。"}, {"t": "函式庫", "d": "別人寫好、可以直接拿來用的程式。"}]
updated: "2026-12-24"
prev_item: {"t": "負責的人要停得下來", "u": "/education/software-engineering/techniques/accountable/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
