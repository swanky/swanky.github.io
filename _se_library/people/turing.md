---
kind: "person"
key: "person-turing"
title: "Alan Turing"
seo_title: "Alan Turing：有些問題，再快的電腦也沒有通用的解法"
description: "他從小朋友的算術簿想起：人做計算，就是在格子裡寫符號。他把格子排成一長條，讓機器一次只看一格，可以改掉，再往旁邊移一格，用這個說清楚什麼叫「算得出來」。"
year: "1936、1950"
group: "開路的人"
tag: "先證明了電腦做不到什麼"
line: "有些問題，再快的電腦也沒有通用的解法。"
problem: ["那時的數學家想找一套固定的步驟：不管給它哪一個敘述，照著做，就知道證不證得出來。真的有這種步驟嗎？"]
did: ["他從小朋友的算術簿想起：人做計算，就是在格子裡寫符號。他把格子排成一長條，讓機器一次只看一格，可以改掉，再往旁邊移一格，用這個說清楚什麼叫「算得出來」。", "接著他證明，有些問題不管程式怎麼寫，都不可能每次答對；數學家要找的那套步驟也不存在。", "1950 年，他把「機器會不會思考」換成一個遊戲：問的人待在另一個房間，只能打字提問，分不分得出哪邊是人、哪邊是機器？"]
deep: ["你一定等過一個一直轉圈圈的畫面：它是快好了，還是永遠不會好？能不能寫一支程式，專門回答這個問題，而且每次都答對？這叫「停機問題」，答案是做不到。"]
myth: ["停機問題不是說「我們永遠無法判斷任何程式會不會停」。很多個別的程式判斷得出來，只是沒有一招通吃。"]
today: ["看到工具宣稱「什麼錯都抓得到」，先問兩件事：它查的是哪一類錯？碰到哪些程式，它會說「不知道」？"]
note: "這裡說的「敘述」，在論文裡指一階邏輯的公式，題目叫判定問題（Entscheidungsproblem）。停機問題要是只看比較單純的一類，例如能用的記憶體大小固定，原則上還是查得完。"
pro: ["圖靈在論文裡提了兩種證法，都走對角線。簡單的那種：把所有可計算的無限二進位數列排成一張表，若能判斷每台機器會不會一直印出新的數字，就能算出「第 n 台的第 n 位取反」這個數列；但它和表中每一列都不同，矛盾。", "他說這個證明完全正確，只是可能讓人覺得「一定有哪裡不對勁」，所以正式寫的是另一種，不取反：讓機器照表抄下第 n 台的第 n 位，輪到自己那一台時，指令變成「先算出這一位，才寫得下這一位」，永遠等不到。", "邱奇更早以 λ 演算得到等價結論。邱奇–圖靈論題說，這些模型抓住了「可計算」的直覺。它是論題，不是定理：「直覺上可計算」本來沒有數學定義，沒辦法照一般定理那樣證明兩邊相等。今天的量子電腦改變的是速度，沒有改變哪些問題可計算。"]
photo: {"l": "/assets/img/se-library/person-turing.webp", "lw": 500, "lh": 666, "s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝", "by": "Elliott & Fry", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Alan_turing_header.jpg"}
related: [{"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}, {"k": "事故與故事", "t": "SolarWinds 供應鏈攻擊", "u": "/education/software-engineering/events/solarwinds/", "d": "你裝的是官方簽章的更新，裡面卻有後門。", "img": {"s": "/assets/img/se-library/event-solarwinds-s.webp", "sw": 480, "sh": 320, "alt": "美國財政部大樓，前面立著銅像"}}, {"k": "人物", "t": "John Backus", "u": "/education/software-engineering/people/backus/", "d": "高階語言第一次要贏的，是「機器產生的碼一定比較慢」這個懷疑。", "img": {"s": "/assets/img/se-library/person-backus-s.webp", "sw": 238, "sh": 298, "pos": "50% 22%", "alt": "John Backus 戴著眼鏡、穿西裝打領帶，正面看向鏡頭"}}, {"k": "人物", "t": "Edgar F. Codd", "u": "/education/software-engineering/people/codd/", "d": "你說要什麼資料，不必說怎麼去拿。", "img": {"s": "/assets/img/se-library/person-codd-s.webp", "sw": 479, "sh": 320, "alt": "桌上一張印滿點心名稱的點菜單，格子裡可以劃記"}}, {"k": "人物", "t": "Edsger Dijkstra", "u": "/education/software-engineering/people/dijkstra/", "d": "測試能證明有錯，沒辦法證明沒有錯。", "img": {"s": "/assets/img/se-library/person-dijkstra-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Edsger Dijkstra 穿著紅褐色背心，看向一旁"}}]
plays: [{"t": "這支程式，會不會永遠跑不完？", "u": "/education/software-engineering/play/halt/", "d": "規則只有兩條，卻沒有人能證明它一定會停。", "w": "collatz"}]
sources: [{"t": "1936 年論文：On Computable Numbers", "u": "https://www.cs.virginia.edu/~robins/Turing_Paper_1936.pdf"}, {"t": "1950 年論文：Computing Machinery and Intelligence", "u": "https://courses.cs.umbc.edu/471/papers/turing.pdf"}, {"t": "維基：Alan Turing", "u": "https://en.wikipedia.org/wiki/Alan_Turing"}]
aliases: ["圖靈"]
gl: [{"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
glp: [{"t": "二進位", "d": "只用 0 和 1 寫數字，滿二就進一位。"}]
updated: "2026-12-23"
prev_item: {"t": "Ada Lovelace", "u": "/education/software-engineering/people/lovelace/"}
next_item: {"t": "Grace Hopper", "u": "/education/software-engineering/people/hopper/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
