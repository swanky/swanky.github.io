---
kind: "tech"
key: "tech-jvm"
title: "虛擬機與位元組碼"
seo_title: "虛擬機與位元組碼：在程式和機器之間，多放一個翻譯"
description: "在程式和機器之間，多放一個翻譯。先把程式編譯成中間格式，也就是位元組碼。每種電腦只要有一台懂它的虛擬機，就能執行。"
year: "1995（隨 Java 普及）"
group: "每天都在用的底層觀念"
en: "Virtual Machine and Bytecode"
line: "在程式和機器之間，多放一個翻譯。"
like: ["同一份樂譜，鋼琴、吉他都能彈。樂譜不變，換一位樂手就好。"]
problem: ["每種電腦聽的指令都不同，軟體要替每一種各做一份。"]
did: ["先把程式編譯成中間格式，也就是位元組碼。每種電腦只要有一台懂它的虛擬機，就能執行。"]
deep: ["常見的 HotSpot 虛擬機會觀察哪一段最常跑，邊跑邊把那段翻成機器碼。所以有些 Java 服務剛啟動時較慢，跑一陣子會變快。", "這個點子比 Java 早，1970 年代的 Pascal 就有。"]
when: ["需要跨平台、長時間執行的服務。要求瞬間啟動的小工具，不一定划算。"]
today: ["同一份內容要給好幾種裝置看，先做一份共同的版本，再各自轉換，不要每種各寫一份。Kotlin、Scala 也編譯成同一種位元組碼，瀏覽器裡的 WebAssembly 是同樣的想法。"]
pro: ["即時編譯器做的是推測式最佳化：觀察到某個虛擬呼叫至今只遇過一種型別，就直接內嵌那個實作，前面放一個檢查；或者記下「目前沒有子類別」這類假設，載入新類別時再作廢。假設被打破就「去最佳化」，把機器碼跑到一半的狀態，換回直譯器堆疊上該有的樣子。這讓 Java 有時能做到靜態編譯器不敢做的最佳化。", "位元組碼驗證是另一件事，在連結階段進行，確認運算堆疊與區域變數的型別處處相容；版本 51.0（Java 7）起的類別檔，一律用型別檢查的規則，照附帶的堆疊映射表（StackMapTable）核對，驗證器不必自己推論；沒附表的方法，規格就當它附了一張空表。", "量效能要小心暖機：Barrett 等人用小型基準程式測了多種虛擬機，在三台機器上，最多只有 43.5% 的組合能穩定到達最高速度。"]
photo: {"l": "/assets/img/se-library/tech-jvm.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-jvm-s.webp", "sw": 480, "sh": 320, "alt": "低音大提琴側放在木地板上，前面立著一個空的譜架", "cap": "譜架還空著。放上同一份譜，換誰來演奏都行", "by": "Ewan Topping", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:CueBox%26Doublebass@SAE.jpg"}
related: [{"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}, {"k": "事故與故事", "t": "Java 公開", "u": "/education/software-engineering/events/java95/", "d": "為家電設計的語言，趕上了網路。", "img": {"s": "/assets/img/se-library/event-java95-s.webp", "sw": 480, "sh": 320, "alt": "一頂印著咖啡杯標誌和 Java 字樣的棒球帽"}}, {"k": "書", "t": "The Elements of Computing Systems", "u": "/education/software-engineering/books/nand2tetris/", "d": "從一個小小的邏輯閘，一路做到能玩遊戲的電腦。", "m": "EC"}, {"k": "做法", "t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/", "d": "環境寫成檔案，別人才重做得出來。", "img": {"s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒"}}]
sources: [{"t": "JVM 規格第一章", "u": "https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-1.html"}, {"t": "維基：Java", "u": "https://en.wikipedia.org/wiki/Java_(programming_language)"}]
aliases: ["Virtual Machine and Bytecode"]
gl: [{"t": "位元組碼", "d": "介於人寫的程式和機器指令之間的中間語言，由虛擬機器執行。"}, {"t": "虛擬機", "d": "用軟體模擬出來的一台電腦。有的假裝成一整台主機，有的只負責跑某種語言的程式，例如 Java。"}, {"t": "機器碼", "d": "處理器直接看得懂的數字指令。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}]
glp: [{"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "最佳化", "d": "讓程式跑得更快或更省資源的修改。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "直譯器", "d": "直接把程式跑起來的工具，不用先翻成機器指令。有些會先整理成中間語言再跑。"}, {"t": "堆疊", "d": "後放的先拿走的一疊資料。程式呼叫函式時，靠它記住做完要回到哪裡。"}, {"t": "變數", "d": "替一個值取的名字，程式靠它記住和更新資料。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}]
updated: "2026-12-23"
prev_item: {"t": "威脅建模", "u": "/education/software-engineering/techniques/threat-modeling/"}
next_item: {"t": "記憶體管理的三條路", "u": "/education/software-engineering/techniques/gc/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
