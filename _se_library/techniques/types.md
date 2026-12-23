---
kind: "tech"
key: "tech-types"
title: "型別系統"
seo_title: "型別系統：把「這裡只能放數字」寫下來，讓機器替你盯著"
description: "把「這裡只能放數字」寫下來，讓機器替你盯著。靜態型別在執行前就檢查；動態型別執行到那一行才知道。"
year: "1960（ALGOL 60）"
group: "每天都在用的底層觀念"
en: "Type Systems"
line: "把「這裡只能放數字」寫下來，讓機器替你盯著。"
like: ["形狀積木：方的放不進圓洞。不用等到玩壞，放的時候就知道不對。"]
problem: ["把客戶姓名當成金額拿去加總，沒有人發現，直到報表出錯。"]
did: ["靜態型別在執行前就檢查；動態型別執行到那一行才知道。TypeScript 在 JavaScript 上面加一層執行前的檢查，但從外面收進來的資料，還是要另外驗。"]
deep: ["型別也是文件，編輯器能自動補字、放心改名，多半靠它。但型別宣告本身也可能寫錯。"]
when: ["程式會活很久、很多人改、或大量由 AI 產生時，型別特別值得。"]
today: ["agent 寫完程式，型別檢查是最便宜的第一道回饋。"]
pro: ["型別健全性常拆成兩個引理。前進說，型別正確的封閉項不是已經算完的值，就是還能再走一步；保持說，走一步後型別不變。兩個合起來，排除的是語言定義裡的「卡住」，不保證程式會停。", "Curry–Howard 對應把型別看成命題、程式看成證明；真要當證明用，就不能放任遞迴：一支永遠算不完的程式，可以冒充任何型別的值，等於什麼都能「證明」。推論能力也有界線：Hindley–Milner 的核心能自動推出最一般的型別，沒有標註的 System F 則連型別推論和型別檢查都不可判定（Wells）。", "實務語言會刻意留洞：TypeScript 在嚴格模式下對函式參數檢查逆變，用方法寫法宣告的仍可雙變；Java 陣列的協變要靠執行期檢查補上。Amin 與 Tate 2016 年指出的洞就不是故意的：照 Java 規格合法的泛型程式，靠萬用字元和 null，不必轉型就能讓編譯器把整數當成字串。"]
photo: {"l": "/assets/img/se-library/tech-types.webp", "lw": 960, "lh": 643, "s": "/assets/img/se-library/tech-types-s.webp", "sw": 480, "sh": 320, "alt": "黃色形狀積木散在桌上，旁邊是一顆有各種形狀孔洞的藍紅色球", "cap": "1970 年代的形狀球。形狀不對，放的時候就知道", "by": "Tupperware Ltd.／Museum Rotterdam", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Plastic_vormenstoof_of_puzzelbal_van_%E2%80%9CTupperware_Toy%E2%80%9D,_objectnr_83212.JPG"}
related: [{"k": "人物", "t": "Anders Hejlsberg", "u": "/education/software-engineering/people/hejlsberg/", "d": "寫錯的時候，能不能早一秒告訴你？他四十年來做的工具，都可以看成在回答這一題。", "img": {"s": "/assets/img/se-library/person-hejlsberg-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Anders Hejlsberg 穿淺色條紋襯衫微笑"}}, {"k": "人物", "t": "Barbara Liskov", "u": "/education/software-engineering/people/liskov/", "d": "說好是同一種東西，換上去就不能讓人出意外。", "img": {"s": "/assets/img/se-library/person-liskov-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Barbara Liskov 穿著花襯衫，看向遠方"}}, {"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}]
plays: [{"t": "一籠貓，算不算一籠動物？", "u": "/education/software-engineering/play/cages/", "d": "每一步聽起來都對，是哪一步錯了？", "w": "cages"}]
sources: [{"t": "TypeScript Design Goals", "u": "https://github.com/microsoft/TypeScript/wiki/TypeScript-Design-Goals"}, {"t": "維基：Type system", "u": "https://en.wikipedia.org/wiki/Type_system"}, {"t": "The Unsound Playground（可以自己跑）", "u": "https://io.livecode.ch/learn/namin/unsound"}]
aliases: ["Type Systems"]
gl: [{"t": "靜態型別", "d": "程式還沒跑，就先檢查資料種類對不對。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "TypeScript", "d": "替 JavaScript 加上型別檢查的語言。"}, {"t": "JavaScript", "d": "瀏覽器看得懂的程式語言，讓網頁會動。和 Java 是兩種不同的語言。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "健全性", "d": "檢查說沒問題，就真的不會出那一類問題。"}, {"t": "遞迴", "d": "一段程式做到一半又呼叫自己，通常是拿去處理更小的同一個問題。要留一個不必再往下的情況，否則停不下來。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "逆變", "d": "方向和協變相反。「收得下任何動物的籠子」，也能當「收貓的籠子」。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "陣列", "d": "一排有編號的格子。給編號，就能找到那一格。"}, {"t": "協變", "d": "貓是動物，所以「只拿得出貓的籠子」也能當「拿得出動物的籠子」。要是還能往裡放，就不行。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "泛型", "d": "先不講死裝什麼，用的時候再填型別。例如「一串什麼」，填進去變成「一串訂單」。"}, {"t": "萬用字元", "d": "在 Java 泛型裡寫一個問號，意思是「某一種型別，但不說是哪一種」。"}, {"t": "null", "d": "表示「這裡沒有東西」的值。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}]
updated: "2026-12-23"
prev_item: {"t": "記憶體管理的三條路", "u": "/education/software-engineering/techniques/gc/"}
next_item: {"t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
