---
kind: "tech"
key: "tech-refactoring"
title: "重構"
seo_title: "重構：整理和加功能，分成兩次做"
description: "整理和加功能，分成兩次做。Fowler 在 1999 年的書把整理程式的動作取了名字，例如把一段抽成函式、換掉名稱、搬到別的地方，並寫下每個動作安全的步驟。"
year: "1999"
group: "寫出來，還要改得動"
cell: 2
en: "Refactoring"
tag: "行為不變，裡面變好改"
line: "整理和加功能，分成兩次做。"
like: ["整理房間，但不丟任何東西。整理完，每樣東西都還找得到，只是更好拿。"]
problem: ["加一個小功能要三天，其中兩天半在搞懂現在的程式，還有避開地雷。"]
did: ["Fowler 在 1999 年的書把整理程式的動作取了名字，例如把一段抽成函式、換掉名稱、搬到別的地方，並寫下每個動作安全的步驟。"]
deep: ["一次只動一小塊，動完馬上試。這樣一步一步累積，整個結構也換得掉，而且哪一步弄壞的，當下就知道。"]
myth: ["重構看的是行為有沒有維持，不是花多少時間，也不是有沒有測試。只是沒有測試就大改，很難知道自己改壞了沒有。先補幾個能抓住現在行為的測試，再動手。"]
when: ["要改這一塊之前，順手整理它。沒有人要碰的地方先放著。"]
today: ["AI 做機械式的整理又快又耐煩。要求它一份改動只整理、不改行為，並且前後跑同一組測試給你看。"]
pro: ["重構是保持行為的程式轉換：對所有輸入 x，⟦P⟧(x) = ⟦P′⟧(x)。關鍵在 ⟦·⟧ 算進哪些東西。Fowler 的定義是不改變「可觀察的行為」，算到哪裡要先講好：除了回傳值，寫出去的資料、拋出的例外、會不會停下來，都可能要算。", "一般情況下，兩支程式是否等價不可判定，所以自動重構工具靠的是每個動作的充分前置條件，例如改名不能造成變數遮蔽。條件太鬆會改壞，太嚴又拒絕本來安全的改動。2007 年一項研究用自動產生的程式測試重構工具，在 Eclipse 找到 21 個新錯誤，在 NetBeans 找到 24 個。反射、動態載入會讓靜態分析看不到所有使用處。"]
photo: {"l": "/assets/img/se-library/tech-refactoring.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-refactoring-s.webp", "sw": 480, "sh": 320, "alt": "衣服、鞋子、相機和手錶一件件攤開，排在木地板上", "cap": "東西一件都沒少，只是看得清楚、拿得到", "by": "Geneva Vanderzeil（apairandasparediy.com）", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Capsule_Travel_Wardrobe.png"}
related: [{"k": "人物", "t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/", "d": "重構是不改變行為，只讓內部更好改。", "img": {"s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊"}}, {"k": "書", "t": "Refactoring", "u": "/education/software-engineering/books/refactoring/", "d": "一小步一小步整理，每一步都能跑。", "m": "R"}, {"k": "人物", "t": "Ward Cunningham", "u": "/education/software-engineering/people/cunningham/", "d": "先交出去像借錢，借了要還。", "img": {"s": "/assets/img/se-library/person-cunningham-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Ward Cunningham 微笑，身後是一片綠意"}}, {"k": "書", "t": "Extreme Programming Explained", "u": "/education/software-engineering/books/xp-explained/", "d": "把有用的做法開到最大。", "m": "EP"}, {"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}]
sources: [{"t": "Definition Of Refactoring", "u": "https://martinfowler.com/bliki/DefinitionOfRefactoring.html"}, {"t": "重構動作目錄", "u": "https://refactoring.com/"}]
aliases: ["Refactoring"]
gl: [{"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "重構", "d": "不改變程式的行為，只把裡面整理得更好懂。"}]
glp: [{"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}, {"t": "前置條件", "d": "做這件事之前，必須先成立的事。"}, {"t": "變數", "d": "替一個值取的名字，程式靠它記住和更新資料。"}, {"t": "反射", "d": "程式在執行時查看並操作自己的結構。"}, {"t": "靜態分析", "d": "不執行程式，只讀程式碼找問題。"}]
updated: "2026-12-23"
prev_item: {"t": "版本控制與分支", "u": "/education/software-engineering/techniques/version-control/"}
next_item: {"t": "設計模式", "u": "/education/software-engineering/techniques/patterns/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
