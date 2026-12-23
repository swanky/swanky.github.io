---
kind: "tech"
key: "tech-threat-modeling"
title: "威脅建模"
seo_title: "威脅建模：東西還沒做完，就先用壞人的眼光看一遍"
description: "東西還沒做完，就先用壞人的眼光看一遍。畫出資料從哪來、經過誰、到哪去，再問四個問題：我們在做什麼？什麼可能出錯？要怎麼處理？做得夠好嗎？"
year: "1990 年代末起"
group: "壞掉也撐得住"
en: "Threat modeling"
line: "東西還沒做完，就先用壞人的眼光看一遍。"
like: ["演唱會前，工作人員先走一遍：觀眾從哪進？後台門有沒有鎖？假票會長什麼樣？"]
problem: ["功能做完才想到安全，發現大門的位置就錯了，要改等於重蓋。"]
did: ["畫出資料從哪來、經過誰、到哪去，再問四個問題：我們在做什麼？什麼可能出錯？要怎麼處理？做得夠好嗎？"]
deep: ["重點在信任邊界：資料走到哪裡，信任程度或權限會變，就在那裡畫一條線，過線要檢查。從外面進來要查，往外送、交給別人的系統也要查。"]
when: ["系統還畫在紙上的時候最便宜。新增外部連線或權限時再做一次。"]
today: ["讓 AI 助手接上信箱前，先畫出它讀信、查資料、寄信的路，標出哪一步可能被陌生人的信帶偏。"]
pro: ["STRIDE 把威脅分成冒充、竄改、否認、洩密、癱瘓、提權六類，分別對應身分驗證、完整性、不可否認、機密性、可用性、授權。", "攻擊樹則把目標拆成 AND／OR 節點，可算出最便宜的攻擊路徑：OR 取最小成本，AND 相加。這樣由下往上算，前提是同一個步驟不會出現在兩個分支；兩道關卡能用同一把鑰匙打開時，鑰匙的錢會被算兩次。允許共用步驟後，找最小的攻擊是 NP-hard。沒畫進樹裡的攻擊也不會出現在答案裡，所以要搭配 ATT&CK 這類依真實事件整理的清單。", "存取控制的理論極限更早就知道：1976 年的 HRU 模型證明，一般情況下，某個權限會不會外流是不可判定的。"]
photo: {"l": "/assets/img/se-library/tech-threat-modeling.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-threat-modeling-s.webp", "sw": 480, "sh": 320, "alt": "大型戶外舞台搭到一半，紅色吊車伸進舞台中央", "cap": "2016 年波蘭一場音樂節開始前。觀眾進來以前，先想好誰會從哪裡闖進來", "by": "Ralf Lotys (Sicherlich)", "lic": "CC BY 4.0", "lic_url": "https://creativecommons.org/licenses/by/4.0/", "page": "https://commons.wikimedia.org/wiki/File:2016_Woodstock_008_G%C5%82%C3%B3wna_Scena.jpg"}
related: [{"k": "做法", "t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/", "d": "三樣湊齊，資料就可能被騙走。", "img": {"s": "/assets/img/se-library/tech-lethal-s.webp", "sw": 480, "sh": 320, "alt": "廣場上一座深色木板拼成的巨大木馬，背後是藍天"}}, {"k": "文章", "t": "The Protection of Information in Computer Systems", "u": "/education/software-engineering/articles/protection/", "d": "五十年前的安全守則，今天拿來管 AI 還是準。", "m": "PI"}, {"k": "書", "t": "Building Secure & Reliable Systems", "u": "/education/software-engineering/books/bsrs/", "d": "安全和可靠，要在設計時一起想。", "m": "BS"}]
sources: [{"t": "OWASP 威脅建模指南", "u": "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html"}, {"t": "OWASP：信任邊界的定義", "u": "https://community.owasp.org/Threat_Modeling_Process"}]
aliases: ["Threat modeling"]
glp: [{"t": "可用性", "d": "需要的時候用得到，而且回應是對的。CAP 定理另有定義：每一台沒壞的機器，收到請求最後都要回答。"}, {"t": "節點", "d": "網路上的一個點，可能是一台電腦，也可能是一支會跟別人傳訊息的程式。在樹狀圖裡，指一個分岔或末端。"}, {"t": "分支", "d": "岔出去的路。程式裡指「如果……就……」的岔路；版本控制裡指從主線分出去的一條修改路線。"}, {"t": "NP-hard", "d": "有一大類問題叫 NP，特色是別人把解拿給你看，你很快就能驗算。NP-hard 至少和其中最難的一樣難。查到 2026 年 12 月，還沒有人找到又快又通用的解法，多數人相信不存在。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}]
updated: "2026-12-23"
prev_item: {"t": "系統化除錯", "u": "/education/software-engineering/techniques/delta-debugging/"}
next_item: {"t": "虛擬機與位元組碼", "u": "/education/software-engineering/techniques/jvm/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
