---
kind: "tech"
key: "tech-gc"
title: "記憶體管理的三條路"
seo_title: "記憶體管理的三條路：用完的東西誰來收：自己收、請人收"
description: "用完的東西誰來收：自己收、請人收，還是規定好誰收。C 要你自己收。Java 和 Go 由系統找出沒人用的再清掉。Python 主要靠數「還有幾個人在用」。"
year: "1959"
group: "每天都在用的底層觀念"
en: "Manual, Garbage Collected, Owned"
line: "用完的東西誰來收：自己收、請人收，還是規定好誰收。"
like: ["宿舍打掃：各人自己丟垃圾、請人定期來收，或規定「最後離開的人負責」。"]
problem: ["程式借了記憶體，忘記還就越用越慢。還了卻繼續用，可能當掉、弄壞資料，或被人拿來入侵。"]
did: ["C 要你自己收。Java 和 Go 由系統找出沒人用的再清掉。Python 主要靠數「還有幾個人在用」。Rust 在編譯時就檢查每塊資料歸誰。"]
deep: ["三條路各有代價：自己收容易出安全漏洞，請人收偶爾要停一下，規定好則要多花時間說服編譯器。"]
when: ["選語言時，先問系統能不能忍受偶爾停頓、團隊能不能承擔記憶體錯誤。"]
today: ["請 AI 寫 C 或 C++ 時，記憶體這塊要特別檢查。"]
pro: ["Bacon 等人 2004 年指出，追蹤式回收和參考計數是同一個問題的對偶：一個從根往外找活的，一個從死的往外減，實際的高效回收器都是兩者的混合。分代回收押的是弱世代假說：多數物件很快就死。並行回收器要在程式同時改指標時維持三色不變量，靠讀屏障或寫屏障攔截指標的讀寫，平常就要多付一點成本。", "Rust 在編譯期檢查誰擁有、誰借用，並決定在哪裡釋放；釋放本身仍在執行時發生，可能已經移走的值還要靠執行期旗標判斷。它近似仿射型別：沒有實作 Copy 的值移交之後，原來的變數就不能再用；借用規則允許時，同一個值可以讀很多次。代價是循環結構難寫，常見做法是改用計數、索引，或在 unsafe 裡用裸指標。"]
photo: {"l": "/assets/img/se-library/tech-gc.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-gc-s.webp", "sw": 480, "sh": 320, "alt": "展覽館的走廊，兩名穿黃衣的清潔人員在收垃圾，旁邊是大型垃圾桶", "cap": "有人定期來收，你就不用記得自己丟", "by": "玄史生", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:TIBS_North_Hall_Workers_Cleaning_Trash_Bins_20140508.jpg"}
related: [{"k": "人物", "t": "John McCarthy", "u": "/education/software-engineering/people/mccarthy/", "d": "程式本身也是資料，所以程式可以寫程式。", "img": {"s": "/assets/img/se-library/person-mccarthy-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "John McCarthy 坐在戶外說話，白髮白鬍子，戴黑框眼鏡"}}, {"k": "人物", "t": "Graydon Hoare", "u": "/education/software-engineering/people/graydon/", "d": "電梯因為軟體當掉，他爬樓梯回家，打開電腦開始設計 Rust。", "img": {"s": "/assets/img/se-library/person-graydon-s.webp", "sw": 480, "sh": 320, "alt": "一部關著門的電梯，門口立著停用保養的告示牌"}}, {"k": "做法", "t": "虛擬機與位元組碼", "u": "/education/software-engineering/techniques/jvm/", "d": "在程式和機器之間，多放一個翻譯。", "img": {"s": "/assets/img/se-library/tech-jvm-s.webp", "sw": 480, "sh": 320, "alt": "低音大提琴側放在木地板上，前面立著一個空的譜架"}}, {"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}]
sources: [{"t": "McCarthy〈History of Lisp〉", "u": "http://jmc.stanford.edu/articles/lisp/lisp.pdf"}, {"t": "Rust Book：Ownership", "u": "https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html"}]
aliases: ["Manual, Garbage Collected, Owned"]
gl: [{"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "Go", "d": "Google 的工程師設計的程式語言，2009 年公開，刻意做得簡單。"}, {"t": "Python", "d": "讀起來很接近英文的程式語言，做資料分析和 AI 的人很常用。"}, {"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "C++", "d": "從 C 長出來的程式語言。遊戲引擎、瀏覽器這些講究速度的地方常用。"}]
glp: [{"t": "並行", "d": "好幾件事在同一段時間內交錯進行。"}, {"t": "不變量", "d": "不管程式怎麼跑，都必須一直成立的事。例如名額不會變負數。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "變數", "d": "替一個值取的名字，程式靠它記住和更新資料。"}]
updated: "2026-12-23"
prev_item: {"t": "虛擬機與位元組碼", "u": "/education/software-engineering/techniques/jvm/"}
next_item: {"t": "型別系統", "u": "/education/software-engineering/techniques/types/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
