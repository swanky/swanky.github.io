---
kind: "tech"
key: "tech-event-storming"
title: "事件風暴"
seo_title: "事件風暴 EventStorming 怎麼做：把發生過的事排成一線"
description: "每個人只知道一段，貼上同一面牆才看得到全程。Alberto Brandolini 在 2013 年把做法寫出來：找一間大房間，牆上貼長長的捲筒紙…"
year: "2013"
group: "想清楚要做什麼"
cell: 1
en: "EventStorming"
tag: "一面牆，把發生過的事排成一線"
line: "每個人只知道一段，貼上同一面牆才看得到全程。"
like: ["校外教學回來，老師發便利貼，請大家寫「發生了什麼事」，照時間貼成一排。貼完才發現中間有二十分鐘，沒有人知道是誰在顧行李。"]
problem: ["一件事要經過三、四個人的手。問每一個人，他都只講得出自己那一段。問主管，聽到的是「應該」怎麼跑。"]
did: ["Alberto Brandolini 在 2013 年把做法寫出來：找一間大房間，牆上貼長長的捲筒紙，請「知道答案的人」和「知道該問什麼的人」一起來。", "先用橘色便利貼寫已經發生的事，照時間排成一線；再補上是誰做的、和哪個外面的系統有關。"]
deep: ["先寫「發生了什麼」，不寫「該做什麼」。「報名截止了」「候補名單印出來了」，這種句子不用懂技術就寫得出來。寫到吵起來的地方最值得：兩個人排的先後不同，或同一個詞意思不一樣。先貼一張顯眼的標記，不急著當場解決。"]
myth: ["它不是在畫系統架構圖，也不只給工程師用。原作者在自己公司辦過一場，來的人都不是工程師，花了兩小時左右，只貼到「發生了什麼事」就停。結束時，新來的人都弄懂了公司在做什麼。"]
when: ["一件事跨好幾個人、好幾個部門，沒有人說得出全程的時候。一個人就做得完的事不用。"]
today: ["可以請 AI 先讀程式，把看得到的流程列成初稿，再請每天在做的人來補。打電話、抄在紙上、私下傳訊息，這些程式裡都沒有，只有人講得出來。兩邊對不上的地方，就是要先問清楚的地方。"]
pro: ["事件排好以後，系統的邊界常會自己露出來：同一個詞開始有兩種解釋的地方，就是限界上下文的候選邊界。原作者把這件事列在加分項，也提醒主持的人別追求把模型補到完整，那張圖一定很大，補完沒有多少好處。", "牆上只有一條時間軸，真正的先後卻常常只有一部分。兩件事沒有因果關係時，誰貼左邊只是順手。可以這樣分：少了前一件，後一件還會不會發生？會的話，兩件事多半可以同時做，或換個順序。這正是偏序和全序的差別。", "業界已經有人讓 AI 先畫。Thoughtworks 2026 年 2 月的座談紀錄提到，有團隊用大型語言模型從程式碼找出事件和動作，自動產生一份初稿，再請熟業務的專家修正，把好幾週的工作坊壓成幾天。這是與會者的說法，沒有公開的數據。"]
photo: {"l": "/assets/img/se-library/tech-event-storming.webp", "lw": 960, "lh": 418, "s": "/assets/img/se-library/tech-event-storming-s.webp", "sw": 480, "sh": 320, "lp": "42% 62%", "mod": "有裁切", "alt": "白板上一長排橘色、藍色、黃色的便利貼，由左到右排成一線", "cap": "一場真的貼過的事件風暴，便利貼寫的是德文。橘色那幾張，寫的都是已經發生的事", "by": "Henning Schwentner", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Event_Storming_example_process.jpg", "real": true}
related: [{"k": "做法", "t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/", "d": "不要逼全公司共用同一個「客戶」。", "img": {"s": "/assets/img/se-library/tech-bounded-context-s.webp", "sw": 480, "sh": 320, "alt": "三個籃子並排，裝著綠色小果、蘋果和酪梨"}}, {"k": "做法", "t": "價值流圖", "u": "/education/software-engineering/techniques/value-stream/", "d": "先找出時間花在等什麼，再決定要把哪一段變快。", "img": {"s": "/assets/img/se-library/tech-value-stream-s.webp", "sw": 480, "sh": 320, "alt": "醫療中心大廳裡一排紅色、綠色、黃色的塑膠椅，幾乎沒有人坐"}}, {"k": "人物", "t": "Eric Evans", "u": "/education/software-engineering/people/evans/", "d": "同一個詞在兩個部門意思不同，就讓它們在程式裡也分開。", "img": {"s": "/assets/img/se-library/person-evans-s.webp", "sw": 480, "sh": 320, "alt": "人行道上一排白色十字畫出國界，左邊的地磚寫著 B，右邊寫著 NL"}}]
sources: [{"t": "Alberto Brandolini：Introducing Event Storming（2013）", "u": "http://ziobrando.blogspot.com/2013/11/introducing-event-storming.html"}, {"t": "EventStorming 官方網站：四種用途", "u": "https://www.eventstorming.com/"}, {"t": "Thoughtworks：The future of software engineering 座談紀錄（2026 年 2 月，PDF）", "u": "https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future%20_of_software_development_retreat_%20key_takeaways.pdf"}]
aliases: ["EventStorming"]
glp: [{"t": "限界上下文", "d": "一個詞只有一種意思的範圍。出了這個範圍，同一個詞可能指別的東西。"}, {"t": "偏序", "d": "一套先後關係。不會繞圈；甲先於乙、乙先於丙，甲就先於丙；但允許有些事排不出先後。"}, {"t": "全序", "d": "任兩件事都排得出先後。"}, {"t": "大型語言模型", "d": "讀過大量文字、一次預測下一小段文字的 AI。"}]
updated: "2026-12-24"
prev_item: {"t": "影響地圖", "u": "/education/software-engineering/techniques/impact-mapping/"}
next_item: {"t": "使用者故事地圖", "u": "/education/software-engineering/techniques/story-mapping/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
