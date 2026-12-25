---
kind: "event"
key: "event-ariane"
title: "亞利安五號首航"
seo_title: "亞利安五號首航（1996）：沿用舊程式，約半分鐘就失去導航"
description: "1996 年 6 月 4 日，亞利安五號第一次飛行。離地約 30 秒後，兩套導航系統先後失靈，火箭隨後偏離航道、解體。這段程式是從舊火箭亞利安四號搬來的。"
year: "1996"
group: "太空與國防"
line: "舊火箭沿用的程式，讓新火箭升空約半分鐘就失去導航能力。"
what: ["1996 年 6 月 4 日，亞利安五號第一次飛行。離地約 30 秒後，兩套導航系統先後失靈，火箭隨後偏離航道、解體。"]
why: ["這段程式是從舊火箭亞利安四號搬來的。電腦存數字的格子有大有小，其中一步用了小格子，最大只能存到 32,767。", "照舊火箭的飛法，數字不會那麼大；新火箭往水平方向加速快得多，數字大到存不進去，導航就停機了。備用的那套先停，約 0.05 秒後，主要的那套也因為同一個錯誤停機。"]
lesson: ["重複使用的不只是程式碼，還有它背後的假設。那段程式升空後其實已經用不到。"]
myth: ["不是「沒人想到會裝不下」。專案各方一起討論過，刻意不保護其中三個數字。但理由沒寫在程式旁，埋在大量文件裡；換了新火箭，其中一個就不成立了。"]
teach: ["有七個數字可能裝不下，工程師只保護了四個；另外三個，大家認為不可能那麼大。換了新火箭，要怎麼確認「不可能」還成立？"]
ans: ["拿新火箭的飛行路線重算一次，就會發現其中一個數字裝不下。調查報告說，找不到有人這樣算過的證據。"]
use: ["沿用去年的企劃前，先把照抄過來的條件圈出來：人數、場地、預算，哪一個今年不一樣了？"]
note: "那一步是把 64 位元浮點數轉成 16 位元有號整數。離地約 30 秒，是主引擎點火後約 37 秒。"
pro: ["調查報告裡最值得細讀的是「合理的假設怎麼變成事故」。工程師分析出七個變數有溢位風險，替四個加了保護，另外三個因為判斷物理上有限或安全餘裕夠大而不保護，為的是把處理器負載壓在 80% 以下。委員會在原始碼裡找不到這項決定的理由，假設淹沒在大量文件裡，也找不到證據顯示當時拿飛行軌跡資料驗過這三個變數。亞利安五號的水平速度，增加的速率是四號的五倍，各方卻同意不把新的飛行軌跡寫進慣性系統的需求。", "Jézéquel 和 Meyer 主張這正是契約式設計該防的事：重用元件時，前置條件必須跟著走。Garlington 反駁：測試若沿用四號的飛行資料，寫好的契約不會被觸發，一樣抓不到。"]
fact: {"n": "32,767", "t": "那一步最大只能存到這個數，新火箭的數字存不進去"}
photo: {"l": "/assets/img/se-library/event-ariane.webp", "lw": 500, "lh": 667, "s": "/assets/img/se-library/event-ariane-s.webp", "sw": 480, "sh": 320, "lp": "50% 40%", "alt": "亞利安五號火箭的展示模型，仰角拍攝", "by": "Philippe Semanaz", "lic": "CC BY-SA 2.0", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Ariane_5_(maquette).jpg", "cap": "照片是展示用模型"}
related: [{"k": "做法", "t": "架構決策紀錄", "u": "/education/software-engineering/techniques/adr/", "d": "不知道當初的理由，後人只能盲目照做，或盲目推翻。", "img": {"s": "/assets/img/se-library/tech-adr-s.webp", "sw": 480, "sh": 320, "alt": "浴室裡的蓮蓬頭正在灑水"}}, {"k": "事故與故事", "t": "火星氣候探測者號", "u": "/education/software-engineering/events/mco/", "d": "一邊用英制，一邊用公制。", "img": {"s": "/assets/img/se-library/event-mco-s.webp", "sw": 480, "sh": 320, "alt": "火星氣候探測者號飛在火星上空的示意圖"}}, {"k": "事故與故事", "t": "愛國者飛彈的 0.34 秒", "u": "/education/software-engineering/events/patriot/", "d": "時鐘每跳一下就少算一點點，開機一百小時後，差了三分之一秒。", "img": {"s": "/assets/img/se-library/event-patriot-s.webp", "sw": 480, "sh": 320, "alt": "沙地上架起的愛國者飛彈發射車，旁邊站著幾名士兵"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "人物", "t": "Grace Hopper", "u": "/education/software-engineering/people/hopper/", "d": "電腦應該來配合人的語言。", "img": {"s": "/assets/img/se-library/person-hopper-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Grace Hopper 穿著海軍制服，身後是美國國旗"}}]
plays: [{"t": "0.1 公升加 0.2 公升，電腦為什麼說不是 0.3？", "u": "/education/software-engineering/play/float/", "d": "量杯算得對，電腦卻多冒出一個 4。", "w": "float"}]
sources: [{"t": "事故調查委員會報告", "u": "https://www-users.cse.umn.edu/~arnold/disasters/ariane5rep.html"}, {"t": "Jézéquel、Meyer：把它寫進契約（1997，存檔）", "u": "https://web.archive.org/web/2010/http://www.irisa.fr/pampa/EPEE/Ariane5.html"}, {"t": "Garlington 的反駁（1998，存檔）", "u": "https://web.archive.org/web/2023/https://ansymore.uantwerpen.be/system/files/uploads/courses/SE3BAC/p06_2_ariane.html"}]
gl: [{"t": "位元", "d": "一個 0 或 1，電腦裡最小的資料。"}, {"t": "浮點數", "d": "電腦用固定位數記小數的方式。放不下的尾巴，會換成附近放得下的數。"}]
glp: [{"t": "變數", "d": "替一個值取的名字，程式靠它記住和更新資料。"}, {"t": "溢位", "d": "數字大到格子裝不下。結果可能是報錯、變成無限大，或繞回一個奇怪的值。"}, {"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "前置條件", "d": "做這件事之前，必須先成立的事。"}]
updated: "2026-12-23"
prev_item: {"t": "Java 公開", "u": "/education/software-engineering/events/java95/"}
next_item: {"t": "火星氣候探測者號", "u": "/education/software-engineering/events/mco/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
