---
kind: "tech"
key: "tech-patterns"
title: "設計模式"
seo_title: "設計模式：講出一個名字，大家就知道你想怎麼做"
description: "講出一個名字，大家就知道你想怎麼做。Gamma、Helm、Johnson、Vlissides 四人在 1994 年的書整理出 23 種物件導向的常見解法…"
year: "1994"
group: "寫出來，還要改得動"
cell: 2
en: "Design patterns"
tag: "幫常見的解法取名字"
line: "講出一個名字，大家就知道你想怎麼做。"
like: ["籃球的「擋拆」。喊兩個字，隊友就知道怎麼跑，不用現場畫圖。"]
problem: ["兩個工程師花半小時描述同一種結構，才發現講的是同一件事。"]
did: ["Gamma、Helm、Johnson、Vlissides 四人在 1994 年的書整理出 23 種物件導向的常見解法，每一種寫清楚名字、適用情況、結構和代價。"]
deep: ["書裡更值得記的是兩個原則：對著介面寫，不要對著實作寫；多用組合，少用繼承。有些模式在新語言裡一行就做得到，名字還是有用，因為討論時省力。"]
myth: ["模式不是集點卡，用得多不代表設計得好。為了用模式而用，會多出一堆沒人需要的中間層。"]
when: ["同樣的麻煩出現第二、三次，再套用。第一次遇到先寫直白的版本。"]
today: ["跟 AI 說「這裡用策略模式，讓新的計價規則不用改到舊的」，比描述半天準。也要留意它反過來，把簡單的事包成好幾層。"]
pro: ["許多模式是在補語言的表達力。Norvig 1996 年逐一比對，二十三個模式裡有十六個，至少在部分用法上，用 Lisp 或 Dylan 寫會比 C++ 簡單，有些甚至看不見了；其中十個是因為型別或函式在那裡本身就是值，可以直接傳來傳去。", "Visitor 牽涉到「表達式問題」：想同時擴充資料種類和操作，又保有靜態型別檢查、不必重新編譯舊程式。物件寫法容易加種類，函數寫法容易加操作。Visitor 只是把難處換到另一邊：加操作變容易，加一個種類卻得改所有訪客。兩邊都要能擴充，得靠別的設計，用 type class 編碼、object algebra 都是後來提出的解法。"]
photo: {"l": "/assets/img/se-library/tech-patterns.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-patterns-s.webp", "sw": 480, "sh": 320, "lp": "50% 55%", "alt": "從看台往下看的籃球比賽，球員分散在場上", "cap": "喊一個名字，五個人就知道怎麼跑", "by": "NaBUru38", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:2023_FIBA_World_Cup_qualifier_-_Uruguay_vs_Puerto_Rico_60.jpg"}
related: [{"k": "書", "t": "Design Patterns", "u": "/education/software-engineering/books/design-patterns/", "d": "二十三個名字，讓討論變短。", "m": "DP"}, {"k": "人物", "t": "Alan Kay", "u": "/education/software-engineering/people/kay/", "d": "他想講的重點是物件之間傳訊息，不是類別和繼承。", "img": {"s": "/assets/img/se-library/person-kay-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Kay 雙手舉起一塊平板形狀的電腦模型"}}, {"k": "做法", "t": "重構", "u": "/education/software-engineering/techniques/refactoring/", "d": "整理和加功能，分成兩次做。", "img": {"s": "/assets/img/se-library/tech-refactoring-s.webp", "sw": 480, "sh": 320, "alt": "衣服、鞋子、相機和手錶一件件攤開，排在木地板上"}}]
sources: [{"t": "Erich Gamma 訪談：兩個設計原則", "u": "https://www.artima.com/articles/design-principles-from-design-patterns"}]
aliases: ["Design patterns"]
gl: [{"t": "物件導向", "d": "把資料和處理它的程式包成一個個「物件」，讓物件互相合作的寫法。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}, {"t": "繼承", "d": "讓一種物件直接沿用另一種的內容，再加上或改掉一部分。"}]
glp: [{"t": "C++", "d": "從 C 長出來的程式語言。遊戲引擎、瀏覽器這些講究速度的地方常用。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "靜態型別", "d": "程式還沒跑，就先檢查資料種類對不對。"}]
updated: "2026-12-23"
prev_item: {"t": "重構", "u": "/education/software-engineering/techniques/refactoring/"}
next_item: {"t": "先單體，再談微服務", "u": "/education/software-engineering/techniques/microservices/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
