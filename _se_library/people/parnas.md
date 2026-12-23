---
kind: "person"
key: "person-parnas"
title: "David Parnas"
seo_title: "David Parnas：每個模組藏住一個可能會改的決定"
description: "Parnas 在 1972 年的論文拿同一個小程式，用兩種切法比給你看。他的結論是，從流程圖開始切模組幾乎總是錯的；應該先列出困難的、可能會改的設計決定…"
year: "1972"
group: "讓程式好改的人"
cell: 2
tag: "模組要照「會變的事」切"
line: "每個模組藏住一個可能會改的決定。"
problem: ["把程式切成幾塊，大家習慣照流程切：讀資料一塊、處理一塊、輸出一塊。結果資料格式一改，每一塊都要跟著改。"]
did: ["Parnas 在 1972 年的論文拿同一個小程式，用兩種切法比給你看。他的結論是，從流程圖開始切模組幾乎總是錯的；應該先列出困難的、可能會改的設計決定，再讓每個模組把其中一個藏起來。"]
deep: ["有沒有藏好，看的是有多少地方得知道這個決定。換簡訊廠商時，管簡訊的那一塊可能要改好幾個檔案，這沒關係。只要訂單、會員、通知都不用知道廠商的格式和錯誤代碼，就算藏得不錯。"]
myth: ["把變數設成 private 不等於資訊隱藏。欄位藏起來了，可是每個呼叫的人都得知道裡面怎麼運作，決定還是洩漏出去了。"]
today: ["切得好，AI 一次只要讀一個模組就能動手，審的人也只要看一塊。切得差，每個小改動都要把半個專案塞給它。"]
photo: {"l": "/assets/img/se-library/person-parnas.webp", "lw": 242, "lh": 307, "s": "/assets/img/se-library/person-parnas-s.webp", "sw": 242, "sh": 303, "pos": "50% 22%", "alt": "David Parnas 戴眼鏡微笑", "by": "Hubert Baumeister", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:David_Parnas.jpg"}
related: [{"k": "文章", "t": "A Rational Design Process: How and Why to Fake It", "u": "/education/software-engineering/articles/fake-it/", "d": "沒有人真的照順序設計，但文件應該寫得像是。", "m": "RD"}, {"k": "做法", "t": "資訊隱藏與模組化", "u": "/education/software-engineering/techniques/information-hiding/", "d": "會變的東西，一種裝一個盒子，要改只打開那一個。", "img": {"s": "/assets/img/se-library/tech-information-hiding-s.webp", "sw": 480, "sh": 320, "alt": "一支黑色電視遙控器斜放在桌面上"}}, {"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}]
sources: [{"t": "On the Criteria To Be Used in Decomposing Systems into Modules", "u": "https://www.win.tue.nl/~wstomv/edu/2ip30/references/criteria_for_modularization.pdf"}]
aliases: ["帕納斯"]
gl: [{"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}, {"t": "變數", "d": "替一個值取的名字，程式靠它記住和更新資料。"}]
updated: "2026-12-23"
prev_item: {"t": "Barbara Liskov", "u": "/education/software-engineering/people/liskov/"}
next_item: {"t": "Manny Lehman", "u": "/education/software-engineering/people/lehman/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
