---
kind: "event"
key: "event-pentium"
title: "Pentium 除法錯誤"
seo_title: "Pentium 除法錯誤（1994）：少了幾格查表資料，數學教授發現電腦算錯"
description: "1994 年 10 月，數學教授 Thomas Nicely 算質數時，發現 Pentium 處理器有些除法會算錯。"
year: "1994"
group: "上個世紀的電腦"
line: "少了幾格查表資料，數學教授發現電腦算錯。"
what: ["1994 年 10 月，數學教授 Thomas Nicely 算質數時，發現 Pentium 處理器有些除法會算錯。其實 Intel 五月就測到了，認為九十億組數字才錯一次，只悄悄改了新版。", "消息傳開後，客戶要先說服工程師自己真的需要，才換得到；直到 IBM 停止出貨，Intel 才答應全面更換，花了 4.75 億美元。"]
why: ["晶片做除法要查一張表，表裡漏了幾格。只有特定的數字組合會踩到。"]
lesson: ["Intel 說，一般人 27,000 年才會碰到一次；IBM 說，每天用試算表算 15 分鐘，最快 24 天就會碰到。兩邊假設的用法不同，算出來就差這麼多。"]
myth: ["「是電腦上跑的軟體寫錯」不對，錯在晶片裡那張表。這件事之後，晶片業更認真地用數學證明來檢查設計，叫作形式驗證。"]
teach: ["你花錢買的晶片會算錯。公司說九十億次才錯一次，想換，要先證明你真的用得到。你會怎麼回？"]
use: ["看到「機率只有幾萬分之一」，先問是照誰的用法算的。"]
pro: ["Pentium 的除法器用基數 4 的 SRT 演算法，每一步從查找表挑一個 −2 到 2 的商數位。Intel 說，有五格應該是 2，卻因為腳本出錯變成 0，只在特定的餘數與除數組合才會踩到。2024 年 Ken Shirriff 從晶片照片還原整張表，認為漏的其實是 16 格，起因是邊界算錯，只是另外 11 格永遠查不到。", "Intel 估計隨機輸入約九十億分之一會出錯，但真實工作的數字不是隨機的，所以爭議在「多久會遇到一次」：Intel 說一般人 27,000 年一次；IBM 說，每天只用試算表重算 15 分鐘，最快 24 天就會碰上一次。", "兩個 64 位元的數有 2¹²⁸ 種位元搭配，測不完，晶片業因此更認真用形式驗證：AMD 在 1996 年用定理證明器檢查自家處理器的除法演算法，Intel 後來在 Core i7 的執行單元上，用形式驗證取代了覆蓋率導向的測試。"]
fact: {"n": "4.75 億美元", "t": "Intel 全面更換晶片花掉的錢"}
photo: {"l": "/assets/img/se-library/event-pentium.webp", "lw": 960, "lh": 960, "s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium", "cap": "當年的 Pentium 處理器。照片這一型，就有那個除法錯誤", "by": "Konstantin Lanzet", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:KL_Intel_Pentium_A80501.jpg"}
related: [{"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}, {"k": "事故與故事", "t": "亞利安五號首航", "u": "/education/software-engineering/events/ariane/", "d": "舊火箭沿用的程式，讓新火箭升空約半分鐘就失去導航能力。", "img": {"s": "/assets/img/se-library/event-ariane-s.webp", "sw": 480, "sh": 320, "alt": "亞利安五號火箭的展示模型，仰角拍攝"}}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}, {"k": "人物", "t": "Grace Hopper", "u": "/education/software-engineering/people/hopper/", "d": "電腦應該來配合人的語言。", "img": {"s": "/assets/img/se-library/person-hopper-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Grace Hopper 穿著海軍制服，身後是美國國旗"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
plays: [{"t": "0.1 公升加 0.2 公升，電腦為什麼說不是 0.3？", "u": "/education/software-engineering/play/float/", "d": "量杯算得對，電腦卻多冒出一個 4。", "w": "float"}, {"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "從晶片照片看 FDIV 錯誤（Shirriff，2024）", "u": "http://www.righto.com/2024/12/this-die-photo-of-pentium-shows.html"}, {"t": "維基：Pentium FDIV bug", "u": "https://en.wikipedia.org/wiki/Pentium_FDIV_bug"}, {"t": "Intel 白皮書（1994）", "u": "https://www.ardent-tool.com/CPU/Intel/fdiv/white11.pdf"}, {"t": "TidBITS：IBM 停止出貨（1994）", "u": "https://tidbits.com/1994/12/12/ibm-halts-pentium-shipments/"}, {"t": "AMD K5 除法演算法的機器證明（1996）", "u": "https://www.cs.utexas.edu/~moore/publications/divide_paper.pdf"}, {"t": "Intel：Core i7 用形式驗證取代測試（2009，摘要）", "u": "https://rd.springer.com/chapter/10.1007/978-3-642-02658-4_32"}]
glp: [{"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}, {"t": "位元", "d": "一個 0 或 1，電腦裡最小的資料。"}]
updated: "2026-12-23"
prev_item: {"t": "把全球資訊網送給全世界", "u": "/education/software-engineering/events/web-free/"}
next_item: {"t": "Java 公開", "u": "/education/software-engineering/events/java95/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
