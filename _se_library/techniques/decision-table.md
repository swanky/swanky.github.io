---
kind: "tech"
key: "tech-decision-table"
title: "決策表"
seo_title: "決策表怎麼畫：把每一種組合都寫一格，看誰漏了"
description: "空著的那一格不是沒有規則，是還沒有人決定。把會影響結果的條件列出來，每一種組合一格，格子裡寫那時候要做什麼。三個是非題就有八格，一格都不能空。"
year: "1950 年代末"
group: "想清楚要做什麼"
cell: 1
en: "Decision table"
tag: "每一種組合都寫一格"
line: "空著的那一格不是沒有規則，是還沒有人決定。"
like: ["剪刀石頭布，兩個人各有三種出法，一共九種組合，每一種都講好誰贏或平手，所以不會吵。只講好「石頭贏剪刀」就開始玩，一出布就吵起來。"]
problem: ["規則寫成句子，每一句讀起來都對。兩句碰在一起該聽誰的，句子裡沒有寫，要等到有人真的碰上才知道。"]
did: ["把會影響結果的條件列出來，每一種組合一格，格子裡寫那時候要做什麼。三個是非題就有八格，一格都不能空。", "1950 年代末，奇異公司（General Electric）的 Burton Grad 想把工程師設計馬達的規則交給電腦，可是沒把握每一種組合都顧到。", "有一晚凌晨三點，他在旅館醒來，想到可以寫成表格。隔天同事先問他前一晚喝了什麼，才答應拿馬達的軸來試。給工程師看過，補上幾個他沒想到的條件，就行得通了。"]
deep: ["空著的那一格，程式還是會做出某個動作，只是沒有人選過。寫的人會照自己的想法補上，AI 也會。差別在於：是你決定的，還是它猜的。"]
myth: ["條件越多，不代表越周到。每多一個是非題，格數就多一倍：五個是三十二格，十個是一千多格，沒有人看得完。超過四、五個，先找出不會互相影響的，拆成兩張。"]
when: ["兩到四個條件會互相影響的時候，例如金額、名額、資格、權限。只有一個條件，寫一句話就夠。"]
today: ["請 AI 把你講過的規則展開成整張表，沒講過的那幾格標出來，不准自己填。你要看的就是那幾格。"]
pro: ["一張表有沒有漏、有沒有打架，算得出來。RAND 的 Solomon Pollack 1963 年寫過一份報告，談的就是怎麼檢查：有沒有漏掉的組合、有沒有互相矛盾、有沒有重複。n 個是非題有 2ⁿ 種組合；一條規則如果有 k 題寫「不影響」，它就涵蓋 2ᵏ 種。任兩條規則都不重疊，而且每條涵蓋的數目加起來剛好是 2ⁿ，這張表才是不漏也不重複。只對總數不夠：一格蓋了兩次、另一格沒蓋到，加起來也會一樣。", "它和「用例子談需求」互補。例子從具體的人出發，容易談，也容易漏；表從條件出發，不會漏，讀起來卻很乾。本站建議先談例子，找出真正有影響的條件，再用表把剩下的格子問完。Thoughtworks 2026 年 2 月的座談紀錄也提到，有團隊因為使用者故事對 AI 來說太模糊，重新撿起決策表和狀態機。", "決策表看不出先後。「取消之後又反悔」「遞補到一半，活動改期」這類規則，要看之前發生過什麼，改畫狀態圖比較合適。格子多到測不完時，可以退一步，只保證任兩題的每種搭配都測過，代價是三題碰在一起才會出的錯可能漏掉。"]
photo: {"l": "/assets/img/se-library/tech-decision-table.webp", "lw": 960, "lh": 320, "s": "/assets/img/se-library/tech-decision-table-s.webp", "sw": 720, "sh": 480, "fit": true, "alt": "三隻手並排，分別比出石頭、布、剪刀", "cap": "三種出法，兩個人就有九種組合，每一種都要先講好", "by": "SharryX", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Rock-paper-scissors_Shapes.png", "noun": "圖"}
related: [{"k": "做法", "t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/", "d": "規則聽起來都懂，一舉例就知道誰想的不一樣。", "img": {"s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆"}}, {"k": "做法", "t": "規格驅動開發", "u": "/education/software-engineering/techniques/sdd/", "d": "先寫規格再讓 AI 寫程式，但「規格」有三種意思。", "img": {"s": "/assets/img/se-library/tech-sdd-s.webp", "sw": 480, "sh": 320, "alt": "藍底白字的建築藍圖標題欄，左下角框著一段英文"}}, {"k": "做法", "t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/", "d": "故意改壞程式，看測試抓不抓得到。", "img": {"s": "/assets/img/se-library/tech-mutation-property-s.webp", "sw": 480, "sh": 320, "alt": "樹下一座有大片玻璃的警衛亭"}}]
sources: [{"t": "Burton Grad：Decision Tables Make for Better Decisions（2016，PDF）", "u": "https://archive.computerhistory.org/resources/access/text/2016/06/500001028-05-01-acc.pdf"}, {"t": "Solomon Pollack：Analysis of the Decision Rules in Decision Tables（RAND，1963）", "u": "https://www.rand.org/pubs/research_memoranda/RM3669.html"}, {"t": "Solomon Pollack：What is DETAB-X?（RAND，1962）", "u": "https://www.rand.org/pubs/papers/P2608-1.html"}, {"t": "Thoughtworks：The future of software engineering 座談紀錄（2026 年 2 月，PDF）", "u": "https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future%20_of_software_development_retreat_%20key_takeaways.pdf"}]
aliases: ["Decision table"]
glp: [{"t": "使用者故事", "d": "用一兩句話寫下「誰想做什麼、為了什麼」，讓大家圍著它談清楚，不是一份完整的規格。"}, {"t": "狀態機", "d": "把一樣東西會有哪些狀態、什麼事會讓它換到下一個狀態，全部列出來的寫法。"}, {"t": "狀態圖", "d": "把狀態機畫成圖：圓圈是狀態，箭頭是讓它換狀態的事。"}]
updated: "2026-12-24"
prev_item: {"t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/"}
next_item: {"t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
