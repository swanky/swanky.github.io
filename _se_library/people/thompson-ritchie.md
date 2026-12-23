---
kind: "person"
key: "person-thompson-ritchie"
title: "Ken Thompson、Dennis Ritchie"
seo_title: "Ken Thompson、Dennis Ritchie：每樣東西都當成檔案"
description: "他們在貝爾實驗室做出 Unix：鍵盤、磁帶、磁碟都照讀寫檔案的方法來用，一支程式的輸出，可以直接接到下一支。"
year: "1974、1983"
group: "開路的人"
cell: 2
tag: "小工具接起來，還有一堂信任課"
line: "每樣東西都當成檔案，小程式就能一支接一支。"
problem: ["很多系統裡，打開檔案是一套指令，用終端機、磁帶又各是一套。同一支程式想換個地方讀資料，往往得改寫。更早的 Multics 已經試過把它們統一，Unix 學了過來。"]
did: ["他們在貝爾實驗室做出 Unix：鍵盤、磁帶、磁碟都照讀寫檔案的方法來用，一支程式的輸出，可以直接接到下一支。", "1983 年領圖靈獎時，Thompson 示範了一個嚇人的把戲：偷偷改過編譯器（把人寫的程式翻譯給機器的工具），它翻譯登入程式時，就會多認一組只有他知道的密碼。"]
deep: ["像食譜和食材都檢查過，毒卻在鍋子上。把登入程式和編譯器的原始碼從頭看到尾，也找不到問題，因為動過的手腳藏在那個已經做好的編譯器裡。所以信任一個軟體，也等於信任做出它的工具。"]
myth: ["Unix 的「小工具」不是越小越好。能接起來，靠的是大家遵守同一種簡單的介面。"]
today: ["寫程式的 agent 能靠命令列工具做事，吃的就是這套設計的老本。它裝套件時，先問一句：這個來源我信得過嗎？"]
photo: {"l": "/assets/img/se-library/person-thompson-ritchie.webp", "lw": 329, "lh": 349, "s": "/assets/img/se-library/person-thompson-ritchie-s.webp", "sw": 235, "sh": 294, "pos": "50% 22%", "alt": "Ken Thompson 坐在椅子上，留著長長的白鬍子", "cap": "照片是 Ken Thompson，2019 年", "by": "A.C.Diller", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Ken_Thompson,_2019.jpg"}
related: [{"k": "書", "t": "The C Programming Language", "u": "/education/software-engineering/books/knr/", "d": "薄薄一本，教會了好幾代人寫程式。", "m": "CP"}, {"k": "事故與故事", "t": "SolarWinds 供應鏈攻擊", "u": "/education/software-engineering/events/solarwinds/", "d": "你裝的是官方簽章的更新，裡面卻有後門。", "img": {"s": "/assets/img/se-library/event-solarwinds-s.webp", "sw": 480, "sh": 320, "alt": "美國財政部大樓，前面立著銅像"}}, {"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}, {"k": "人物", "t": "Brian Kernighan", "u": "/education/software-engineering/people/kernighan/", "d": "打開教科書第一頁，先讓電腦跟你說聲 hello, world。", "img": {"s": "/assets/img/se-library/person-kernighan-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Brian Kernighan 坐在講台後面微笑，桌上放著筆電"}}, {"k": "人物", "t": "Rob Pike", "u": "/education/software-engineering/people/pike/", "d": "少一點功能，大團隊反而寫得更快。", "img": {"s": "/assets/img/se-library/person-pike-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Rob Pike 站在講台後面，T 恤上印著一隻熊"}}]
sources: [{"t": "Russ Cox：在 1983 年的演講之後", "u": "https://research.swtch.com/nih"}, {"t": "The UNIX Time-Sharing System（1974）", "u": "https://dsf.berkeley.edu/cs262/unix.pdf"}, {"t": "Reflections on Trusting Trust（1984）", "u": "https://www.cs.cmu.edu/~rdriley/487/papers/Thompson_1984_ReflectionsonTrustingTrust.pdf"}]
aliases: ["湯普遜", "里奇", "Unix", "C"]
gl: [{"t": "終端機", "d": "打字下指令、看文字結果的地方。早年是一台機器，現在多半是電腦裡的一個視窗。"}, {"t": "Unix", "d": "1969 年起在貝爾實驗室做出的作業系統。今天的 macOS 和 Linux 都受它影響。"}, {"t": "圖靈獎", "d": "電腦科學最受重視的獎，常被稱為電腦界的諾貝爾獎。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}, {"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}]
updated: "2026-12-23"
prev_item: {"t": "Niklaus Wirth", "u": "/education/software-engineering/people/wirth/"}
next_item: {"t": "Bill Joy", "u": "/education/software-engineering/people/joy/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
