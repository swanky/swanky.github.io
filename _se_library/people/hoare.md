---
kind: "person"
key: "person-hoare"
title: "Tony Hoare"
seo_title: "Tony Hoare：把設計做到簡單得「明顯沒有錯」"
description: "他在 1959 年想出快速排序，後來提出霍爾邏輯，用「執行前成立什麼、執行後成立什麼」來推論程式對不對。"
year: "1959–1965"
group: "開路的人"
cell: 3
tag: "發明快速排序，也認了一個大錯"
line: "把設計做到簡單得「明顯沒有錯」。"
problem: ["程式要怎樣才算對？光靠多跑幾次，沒辦法回答。"]
did: ["他在 1959 年想出快速排序，後來提出霍爾邏輯，用「執行前成立什麼、執行後成立什麼」來推論程式對不對。", "1965 年他在 ALGOL W 語言裡加了空參考（null），理由是「實在太容易做了」，多年後公開說那是他的十億美元錯誤。"]
deep: ["空參考的麻煩在於，型別上寫著「這裡有一個客戶」，實際上可能什麼都沒有，而語言沒有提醒你。後來不少語言改成要明講「可能沒有」，沒處理就不給過。", "他還說過，設計有兩種做法：簡單到明顯沒有錯，或複雜到沒有明顯的錯。"]
myth: ["十億美元是他自己的說法，用來形容影響之大，不是哪份統計算出來的數字。"]
today: ["審 AI 的程式，先找「可能沒有」的地方：查不到資料、欄位空白、對方沒回應。這三種情況最常被漏掉。"]
pro: ["霍爾三元組 {P} C {Q} 的意思是：若開始時 P 成立，而且 C 會結束，結束時 Q 成立（部分正確性）。迴圈規則要求找出不變量 I：{I ∧ B} C {I} 可推出 {I} while B do C {I ∧ ¬B}。要連「會結束」一起證明，還得給一個每輪都嚴格變小、又不可能無限變小的量（良基），而且每一輪的本體自己也要會結束，否則可能卡在第一輪裡出不來。", "自動化的瓶頸在找不變量。而且不考慮中途丟出錯誤的話，{真} C {假} 成立，剛好就是 C 從任何起點都停不下來，所以一般情況下，三元組成不成立是不可判定的。遇到指標和共享記憶體時，分離邏輯加入 P ∗ Q（兩塊不重疊的記憶體），讓證明可以只看局部；Meta 的 Infer 工具就建立在這個想法上。"]
photo: {"l": "/assets/img/se-library/person-hoare.webp", "lw": 960, "lh": 960, "s": "/assets/img/se-library/person-hoare-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Tony Hoare 戴著細框眼鏡，留著白鬍子", "by": "Rama", "lic": "CC BY-SA 2.0 fr", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/fr/", "page": "https://commons.wikimedia.org/wiki/File:Sir_Tony_Hoare_IMG_5125.jpg"}
related: [{"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}, {"k": "人物", "t": "Edsger Dijkstra", "u": "/education/software-engineering/people/dijkstra/", "d": "測試能證明有錯，沒辦法證明沒有錯。", "img": {"s": "/assets/img/se-library/person-dijkstra-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Edsger Dijkstra 穿著紅褐色背心，看向一旁"}}, {"k": "做法", "t": "型別系統", "u": "/education/software-engineering/techniques/types/", "d": "把「這裡只能放數字」寫下來，讓機器替你盯著。", "img": {"s": "/assets/img/se-library/tech-types-s.webp", "sw": 480, "sh": 320, "alt": "黃色形狀積木散在桌上，旁邊是一顆有各種形狀孔洞的藍紅色球"}}]
sources: [{"t": "電腦歷史博物館：Sir Antony Hoare", "u": "https://computerhistory.org/profile/sir-antony-hoare/"}, {"t": "Null References: The Billion Dollar Mistake（演講）", "u": "https://www.infoq.com/presentations/Null-References-The-Billion-Dollar-Mistake-Tony-Hoare/"}, {"t": "Infer：分離邏輯怎麼用在工具裡（官方說明）", "u": "https://fbinfer.com/docs/separation-logic-and-bi-abduction"}]
aliases: ["霍爾"]
gl: [{"t": "null", "d": "表示「這裡沒有東西」的值。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}]
glp: [{"t": "霍爾三元組", "d": "一種寫法，表示「開始前成立什麼、執行什麼、結束後成立什麼」。"}, {"t": "不變量", "d": "不管程式怎麼跑，都必須一直成立的事。例如名額不會變負數。"}, {"t": "良基", "d": "一直變小，總有一天會到底，不會無限往下。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}, {"t": "分離邏輯", "d": "一套證明方法，可以只看一小塊記憶體，不必管其他地方。"}]
updated: "2026-12-23"
prev_item: {"t": "John Backus", "u": "/education/software-engineering/people/backus/"}
next_item: {"t": "Edsger Dijkstra", "u": "/education/software-engineering/people/dijkstra/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
