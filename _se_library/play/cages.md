---
kind: "play"
key: "play-cages"
title: "一籠貓，算不算一籠動物？"
kt: "一籠貓，｜算不算一籠動物？"
widget: "cages"
seo_title: "一籠貓，算不算一籠動物？"
description: "貓是動物，裝貓的籠子卻不一定能當成裝動物的籠子。放一隻狗進去，看規矩在哪一步攔你。"
dig: "又拿又放，為什麼就不能互相替代"
hook: ["貓是動物。那「裝貓的籠子」算不算「裝動物的籠子」？你說算，就把它借給朋友，還貼上一張說明：「什麼動物都可以放。」朋友照著說明，放進一隻狗。每一步聽起來都對，是哪一步錯了？"]
play: ["籠子裡先有一隻貓。把這一籠貓當成一籠動物，再放一隻狗進去。先猜電腦什麼時候會攔你，猜好再按。結果下面的小字，是同一件事用 Java 寫的樣子，看不懂沒關係。"]
idea: ["錯在那張說明。只從籠子裡拿，拿到貓就是拿到動物，沒問題。可是一旦能往裡放，就可能放進一隻狗；籠子的主人下次伸手，還以為抓到的是貓。所以只能拿的可以當，能放的就不行。", "Java 有一種籠子（陣列）當年選了「可以當」，只好每次放東西都多檢查一次。"]
use: ["雲端文件的「檢視者」和「編輯者」，就是這兩種籠子。只能看的，不怕被改；能改的，就會有人放進你沒想到的東西。要分享檔案，先給「檢視者」，真的要一起改再換成「編輯者」。"]
yet: ["怎麼讓電腦在執行之前就抓到更多錯，跳出來的錯誤訊息又看得懂？到今天沒有標準答案，每一種程式語言的取捨都不一樣。"]
say: ["要一台賣飲料的機器，給你只賣紅茶的也行，因為紅茶就是飲料。要一個回收紙的桶子，給你什麼都收的也行。一個只出、一個只進，能頂替的方向剛好相反；又出又進的，就不能頂替。"]
core: ["設 S 是 T 的子型別（S <: T）。唯讀容器可以協變：Source⟨S⟩ <: Source⟨T⟩。唯寫容器逆變：Sink⟨T⟩ <: Sink⟨S⟩。", "可讀可寫的容器，想只靠編譯時的檢查就保證安全，必須不變。函數型別同時有兩種：輸入逆變、輸出協變。"]
proof: ["替代原則要求，拿 S 版本去用在 T 版本的地方，每個操作都還合法。", "往外拿：使用者期待得到 T，實際得到 S，而 S <: T，合法。", "往裡放：使用者可能放進任何 T，但 S 版容器只收 S，不合法，所以方向要反過來。", "兩種操作都有時，要同時滿足 S <: T 和 T <: S，只剩兩者能互相替代，可以當成同一種型別。"]
more: ["Java 泛型用萬用字元讓使用者在使用時選方向：? extends T 適合拿，? super T 適合放。這限制的是型別，不等於唯讀或唯寫：? extends 的清單，要清空、要放 null，編譯器都不會擋（清單自己肯不肯是另一回事，用 List.of 做的會在執行時拒絕）；? super 的清單也讀得出來，只是只知道是 Object。Kotlin、Scala、C# 讓設計者在宣告時就標好。", "看起來都補齊了，但 Amin 和 Tate 在 2016 年找到一個短短的例子：利用 null 當作「不可能存在的證據」，不用強制轉型，就能讓 Java 把整數當成字串。給 Java 8 的那支，後來的編譯器編不過。作者說那是編譯器誤擋了合規格的程式，洞並沒有補好：給 Java 9 的另一支，拿 Java 17 來試仍然編得過，執行時才丟出 ClassCastException。型別系統的證明，漏掉一個角落就不算數。"]
open: [{"s": "沒有標準答案", "d": "怎麼讓型別系統同時夠強、夠好推論、錯誤訊息又看得懂？這是語言設計很難的平衡。"}, {"s": "解開一部分", "d": "把大小、單位、權限也放進型別的研究，還在往主流語言走。"}]
related: [{"k": "人物", "t": "Barbara Liskov", "u": "/education/software-engineering/people/liskov/", "d": "說好是同一種東西，換上去就不能讓人出意外。", "img": {"s": "/assets/img/se-library/person-liskov-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Barbara Liskov 穿著花襯衫，看向遠方"}}, {"k": "做法", "t": "型別系統", "u": "/education/software-engineering/techniques/types/", "d": "把「這裡只能放數字」寫下來，讓機器替你盯著。", "img": {"s": "/assets/img/se-library/tech-types-s.webp", "sw": 480, "sh": 320, "alt": "黃色形狀積木散在桌上，旁邊是一顆有各種形狀孔洞的藍紅色球"}}, {"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}, {"k": "人物", "t": "Martin Odersky", "u": "/education/software-engineering/people/odersky/", "d": "他寫的編譯器，後來成了 Java 官方編譯器的基礎。", "img": {"s": "/assets/img/se-library/person-odersky-s.webp", "sw": 237, "sh": 296, "pos": "50% 22%", "alt": "Martin Odersky 坐在台上，雙手交握"}}]
sources: [{"t": "Amin、Tate：The Unsound Playground", "u": "https://io.livecode.ch/learn/namin/unsound"}, {"t": "同一篇論文的程式與編譯步驟", "u": "https://github.com/namin/unsound"}, {"t": "Oracle：萬用字元使用指南", "u": "https://docs.oracle.com/javase/tutorial/java/generics/wildcardGuidelines.html"}, {"t": "Liskov、Wing：A Behavioral Notion of Subtyping", "u": "https://www.cs.cmu.edu/Groups/venari/subtype-toplas.html"}]
gl: [{"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "陣列", "d": "一排有編號的格子。給編號，就能找到那一格。"}, {"t": "雲端", "d": "租別人機房裡的電腦來用。"}]
glp: [{"t": "子型別", "d": "可以拿來代替另一種型別的型別。例如貓可以當動物用。"}, {"t": "協變", "d": "貓是動物，所以「只拿得出貓的籠子」也能當「拿得出動物的籠子」。要是還能往裡放，就不行。"}, {"t": "逆變", "d": "方向和協變相反。「收得下任何動物的籠子」，也能當「收貓的籠子」。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "泛型", "d": "先不講死裝什麼，用的時候再填型別。例如「一串什麼」，填進去變成「一串訂單」。"}, {"t": "萬用字元", "d": "在 Java 泛型裡寫一個問號，意思是「某一種型別，但不說是哪一種」。"}, {"t": "null", "d": "表示「這裡沒有東西」的值。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "型別系統", "d": "語言替每個值和每段程式標上種類，再檢查能不能搭在一起的那套規則。"}]
updated: "2026-12-23"
prev_item: {"t": "這支程式，會不會永遠跑不完？", "u": "/education/software-engineering/play/halt/"}
og_image: "/assets/img/se-library/og/play.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "十個動手玩的軟體問題"
---
