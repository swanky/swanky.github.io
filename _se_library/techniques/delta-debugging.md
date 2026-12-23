---
kind: "tech"
key: "tech-delta-debugging"
title: "系統化除錯"
seo_title: "系統化除錯：電腦自己刪、自己試，896 行縮到只剩一行"
description: "電腦自己刪、自己試，896 行縮到只剩一行。先讓錯誤穩定重現，再一塊一塊拿掉，看它還在不在；拿不掉就改拿小塊。"
year: "2002"
group: "壞掉也撐得住"
en: "Delta debugging"
line: "電腦自己刪、自己試，896 行縮到只剩一行。"
like: ["聚餐後肚子痛，是哪道菜？下次只吃一半，還會痛就在這一半，不會痛就在另一半。"]
problem: ["有人回報：打開某個網頁再按列印，瀏覽器就當掉。那個網頁有 896 行，沒有人知道是哪裡害的。"]
did: ["先讓錯誤穩定重現，再一塊一塊拿掉，看它還在不在；拿不掉就改拿小塊。", "Zeller 和 Hildebrandt 讓電腦自動做：試 57 次，896 行縮到 1 行；95 個鍵盤滑鼠動作也縮到 3 個。"]
deep: ["除錯是做實驗：提出假設、只改一個條件、觀察結果。同時改三個地方，就算好了也不知道是誰的功勞。"]
when: ["錯誤可以重現、但原因不明的時候。時好時壞的錯誤，要先想辦法讓它穩定出現。"]
today: ["請 AI 修錯之前，先要求它重現問題、把輸入縮到最小，再動手改。"]
pro: ["ddmin 演算法把輸入切成 n 份，依序測每一份與它的補集（拿掉那一份剩下的）。哪一個還會出錯，就留下它繼續切；都不會，就把 n 加倍再試。", "只要完整的輸入會重現錯誤、空的輸入不會，它就保證結果是 1-minimal：再拿掉任何一個元素，就不再重現同一個錯誤，可能是通過了，也可能是檔案壞掉、無法判定。同時拿掉兩個以上會怎樣，它不保證，所以未必是全域最小。", "最壞情況的測試次數大約是輸入長度的平方；只有一個元素在作怪、含有它的輸入又一定出錯時，和二分搜尋一樣是對數。切開後的輸入常常不合語法，所以後來的階層式版本（HDD，2006）改沿語法樹一層一層縮減。這些保證都假設測試結果穩定；時好時壞的錯誤，得先讓它穩定重現。"]
photo: {"l": "/assets/img/se-library/tech-delta-debugging.webp", "lw": 960, "lh": 410, "s": "/assets/img/se-library/tech-delta-debugging-s.webp", "sw": 480, "sh": 320, "lp": "42% 50%", "mod": "有裁切", "alt": "台南街上的辦桌，六桌坐滿了人", "cap": "台南的辦桌。菜這麼多，先從一半開始懷疑", "by": "測鏡者", "lic": "CC BY-SA 2.0", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:2014-12-07_a_banquet_on_street_in_Tainan.jpg"}
related: [{"k": "事故與故事", "t": "繼電器裡的那隻飛蛾", "u": "/education/software-engineering/events/moth/", "d": "紀錄本上貼著一隻真的蟲。", "img": {"s": "/assets/img/se-library/event-moth-s.webp", "sw": 480, "sh": 320, "alt": "一頁手寫的工作日誌，膠帶貼著一隻飛蛾，旁邊寫著 First actual case of bug being found"}}, {"k": "做法", "t": "版本控制與分支", "u": "/education/software-engineering/techniques/version-control/", "d": "岔出去改，改好了再併回來，每一步都留紀錄。", "img": {"s": "/assets/img/se-library/tech-version-control-s.webp", "sw": 480, "sh": 320, "alt": "山谷裡的車站，兩列火車停在並排的軌道上，前方的鐵軌分岔又接回來"}}, {"k": "書", "t": "The Pragmatic Programmer", "u": "/education/software-engineering/books/pragmatic-programmer/", "d": "同一件事只寫在一個地方，改的時候才不會漏。", "m": "PP"}]
sources: [{"t": "Simplifying and Isolating Failure-Inducing Input（2002）", "u": "https://www.st.cs.uni-saarland.de/publications/files/zeller-tse-2002.pdf"}]
aliases: ["Delta debugging"]
glp: [{"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}, {"t": "二分搜尋", "d": "每次看正中間，丟掉不可能的那一半，很快就找到。"}, {"t": "對數", "d": "問一個底數要連乘幾次，才會到某個數。底數是 2 時，一千約十次，一百萬約二十次，所以長得很慢。寫成 ln，是用約 2.718 當底數。"}, {"t": "語法樹", "d": "把一段程式照文法拆開，畫成一層一層的樹。"}]
updated: "2026-12-23"
prev_item: {"t": "不究責的事故檢討", "u": "/education/software-engineering/techniques/blameless/"}
next_item: {"t": "威脅建模", "u": "/education/software-engineering/techniques/threat-modeling/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
