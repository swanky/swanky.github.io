---
kind: "tech"
key: "tech-version-control"
title: "版本控制與分支"
seo_title: "版本控制與分支：岔出去改，改好了再併回來，每一步都留紀錄"
description: "岔出去改，改好了再併回來，每一步都留紀錄。Git 在 2005 年由 Linus Torvalds 和 Linux 社群做出來。"
year: "2005"
group: "寫出來，還要改得動"
cell: 2
en: "Git"
tag: "敢改，是因為回得去"
line: "岔出去改，改好了再併回來，每一步都留紀錄。"
like: ["遊戲的存檔點。打魔王前先存一次，輸了就回來，還能開兩條路線各玩一次。"]
problem: ["資料夾裡有「最終版」「最終版2」「真的最終版」。兩個人各改一份，合起來時有人的修改不見了。"]
did: ["Git 在 2005 年由 Linus Torvalds 和 Linux 社群做出來。一般的完整複製會把整份歷史帶到自己電腦，開分支幾乎不花時間。"]
deep: ["一次提交最好只做一件事，訊息寫「為什麼改」。這樣半年後查一行怪程式，查得到當時的理由；要退回時，也不會把無關的修改一起退掉。"]
myth: ["分支開越久越安全？剛好相反。離主線越久，合回來越痛。"]
when: ["任何會改第二次的檔案都值得，文件也算。"]
today: ["一個 agent 一條分支，做完看差異再合併。叫它每做完一小步就提交，出問題時退一步就好。但刪掉分支，救不回它已經改掉的資料庫或送出去的請求。"]
pro: ["Git 的歷史是一張有向無環圖。每個提交用內容的雜湊值命名，內容裡又包含父提交的識別碼，所以也叫 Merkle DAG。物件建立後不會再變；要改一筆舊提交，得另外造一筆新的，接在它後面的提交也要跟著重造，全部換新的識別碼，舊的提交和沒重寫的分支不受影響。", "三方合併以最近共同祖先為基準；分支交錯時最近共同祖先可能不只一個，Git 會先把它們合併成一個虛擬祖先，當作參考版本。文字合併成功不代表語意正確：甲改了函式的意思，乙新增一個照舊意思的呼叫，兩邊都沒有衝突，合起來卻壞了。這種語意衝突還沒有可靠的自動偵測：2023 年有研究靠自動產生測試來找，已知的 28 個衝突裡找到 9 個。"]
photo: {"l": "/assets/img/se-library/tech-version-control.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-version-control-s.webp", "sw": 480, "sh": 320, "lp": "50% 60%", "alt": "山谷裡的車站，兩列火車停在並排的軌道上，前方的鐵軌分岔又接回來", "cap": "南迴線枋野站的會車。岔出去各走一段，再併回同一條路", "by": "蒼空 翔", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Train_transfor_at_Fangye.jpg"}
related: [{"k": "人物", "t": "Linus Torvalds", "u": "/education/software-engineering/people/torvalds/", "d": "每個人手上都有完整的歷史，誰都能放心先試一條路。", "img": {"s": "/assets/img/se-library/person-torvalds-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Linus Torvalds 笑著，臉旁戴著麥克風"}}, {"k": "做法", "t": "持續整合", "u": "/education/software-engineering/techniques/ci/", "d": "大家的修改每天合一次，衝突當天就看得到。", "img": {"s": "/assets/img/se-library/tech-ci-s.webp", "sw": 480, "sh": 320, "alt": "拼圖拼好了外圍，中間還空著一大塊，旁邊散著三十多片"}}, {"k": "做法", "t": "系統化除錯", "u": "/education/software-engineering/techniques/delta-debugging/", "d": "電腦自己刪、自己試，896 行縮到只剩一行。", "img": {"s": "/assets/img/se-library/tech-delta-debugging-s.webp", "sw": 480, "sh": 320, "alt": "台南街上的辦桌，六桌坐滿了人"}}]
sources: [{"t": "Pro Git：A Short History of Git", "u": "https://git-scm.com/book/en/v2/Getting-Started-A-Short-History-of-Git"}, {"t": "Detecting Semantic Conflicts with Unit Tests（2023）", "u": "https://arxiv.org/abs/2310.02395"}]
aliases: ["Git"]
gl: [{"t": "Git", "d": "很多人用的版本控制工具，2005 年為了管理 Linux 的程式碼而做。"}, {"t": "Linux", "d": "開源的作業系統核心，很多伺服器和 Android 手機都用它。"}, {"t": "分支", "d": "岔出去的路。程式裡指「如果……就……」的岔路；版本控制裡指從主線分出去的一條修改路線。"}, {"t": "提交", "d": "把這次修改正式存下來，從此算數。版本控制和資料庫都用這個詞。"}, {"t": "主線", "d": "大家共同維護的那一條版本。壞了，所有人都會被卡住。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}, {"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
glp: [{"t": "有向無環圖", "d": "用箭頭連成的圖，沿著箭頭走永遠繞不回原點。"}, {"t": "雜湊值", "d": "把任何長度的內容算成一串固定長度的代號。內容改一點，代號幾乎一定跟著變，適合拿來比對。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}]
updated: "2026-12-23"
prev_item: {"t": "資訊隱藏與模組化", "u": "/education/software-engineering/techniques/information-hiding/"}
next_item: {"t": "重構", "u": "/education/software-engineering/techniques/refactoring/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
