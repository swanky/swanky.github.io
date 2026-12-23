---
kind: "tech"
key: "tech-supply-chain"
title: "軟體供應鏈安全"
seo_title: "軟體供應鏈安全：先知道自己用了什麼，才知道自己有沒有中"
description: "先知道自己用了什麼，才知道自己有沒有中。替軟體列一張成分表，叫 SBOM：用了哪些套件、哪一版、誰又帶進誰。拿到別人給的表，先看它列了哪些範圍，還有哪些沒查到。"
year: "2018 起"
group: "送上線"
cell: 4
en: "SBOM、SLSA"
tag: "你的程式裡有多少別人的程式"
line: "先知道自己用了什麼，才知道自己有沒有中。"
like: ["你信任一家麵包店，但麵粉、奶油、雞蛋是誰做的？其中一家出事，麵包就出事。"]
problem: ["某個開源套件爆出漏洞，主管問：「我們有用嗎？」沒有人答得出來，因為它是別的套件帶進來的。"]
did: ["替軟體列一張成分表，叫 SBOM：用了哪些套件、哪一版、誰又帶進誰。拿到別人給的表，先看它列了哪些範圍，還有哪些沒查到。"]
deep: ["另一套規定叫 SLSA，管的是「這個檔案是怎麼做出來的」。它分成幾級，級數越高，紀錄越完整、越難動手腳。但能信到什麼程度，還要看是誰做的、怎麼驗的。"]
myth: ["產出 SBOM 不等於安全。要有人在漏洞公布時拿它去比對，它才有用。"]
when: ["對外提供的系統都該有成分表。至少先鎖定套件版本，並讓工具定期掃描。"]
today: ["AI 會順手加套件，也可能編出不存在的名字。新套件要有人看過來源，才准進來。"]
pro: ["Thompson 的攻擊把後門藏在編譯器的執行檔裡，原始碼看不出來。已知的對策是多樣化雙重編譯（Wheeler）：手上有一支待查的編譯器 C，就先用另一個可信的編譯器 T 編譯 C 上一代編譯器的原始碼，再用編出來的成品編譯 C 的原始碼，把結果和待查的 C 執行檔逐位元比對。相同，就支持「這支執行檔對應這份原始碼」；不同，就要查。", "前提是 T 對語言的解讀一致、沒有會影響這次比對的後門，建置也可重現。原始碼本身有沒有惡意，仍要另外審。可重現建置把「相信某台機器」換成「任何人都能獨立驗算」，但大家若共用同一個被動過手腳的編譯器，重建幾次都會一致，所以還得換一個編譯器來驗。"]
photo: {"l": "/assets/img/se-library/tech-supply-chain.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰", "cap": "麵包是這裡做的，麵粉不是", "by": "Martin Carpenter", "lic": "CC BY 3.0", "lic_url": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Snapshot_In_Time_(68538465).jpeg"}
related: [{"k": "人物", "t": "Ken Thompson、Dennis Ritchie", "u": "/education/software-engineering/people/thompson-ritchie/", "d": "每樣東西都當成檔案，小程式就能一支接一支。", "img": {"s": "/assets/img/se-library/person-thompson-ritchie-s.webp", "sw": 235, "sh": 294, "pos": "50% 22%", "alt": "Ken Thompson 坐在椅子上，留著長長的白鬍子"}}, {"k": "事故與故事", "t": "Log4Shell", "u": "/education/software-engineering/events/log4shell/", "d": "寫日記的工具，看到某種暗號，就照著去做。", "img": {"s": "/assets/img/se-library/event-log4shell-s.webp", "sw": 720, "sh": 480, "alt": "手寫字樣的 Log4Shell 標誌", "fit": true}}, {"k": "事故與故事", "t": "xz 後門", "u": "/education/software-engineering/events/xz/", "d": "登入時電腦忙得不對勁，他一路追，追到一個後門。", "img": {"s": "/assets/img/se-library/event-xz-s.webp", "sw": 480, "sh": 320, "alt": "xz 的標誌", "fit": true}}]
sources: [{"t": "CISA：Software Bill of Materials", "u": "https://www.cisa.gov/sbom"}, {"t": "About SLSA（v1.2）", "u": "https://slsa.dev/spec/v1.2/about"}]
aliases: ["SBOM、SLSA"]
gl: [{"t": "開源", "d": "原始碼公開，授權也允許任何人使用、修改、再散布。只能看、不能用的不算。"}, {"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}, {"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}, {"t": "SBOM", "d": "軟體的成分表，列出用了哪些元件。"}]
glp: [{"t": "後門", "d": "偷偷留下、可以繞過檢查的入口。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "位元", "d": "一個 0 或 1，電腦裡最小的資料。"}, {"t": "建置", "d": "把原始碼變成可以執行的成品。中間可能要編譯、打包、跑檢查。"}]
updated: "2026-12-23"
prev_item: {"t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/"}
next_item: {"t": "十二要素應用程式", "u": "/education/software-engineering/techniques/twelve-factor/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
