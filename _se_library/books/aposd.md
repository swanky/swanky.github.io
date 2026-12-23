---
kind: "book"
key: "book-aposd"
title: "A Philosophy of Software Design"
seo_title: "《A Philosophy of Software Design》：好模組的介面很小，裡面做很多事"
description: "好模組的介面很小，裡面做很多事。作者在史丹佛教軟體設計，把降低複雜度當成設計的核心。他主張做「深」的模組：使用的人只要知道一點點，複雜的部分藏在裡面。"
year: "2018；第二版 2021"
group: "把系統做穩、做大"
cell: 2
by: "John Ousterhout"
level: "進階"
line: "好模組的介面很小，裡面做很多事。"
problem: ["程式為什麼會越來越難改？"]
did: ["作者在史丹佛教軟體設計，把降低複雜度當成設計的核心。他主張做「深」的模組：使用的人只要知道一點點，複雜的部分藏在裡面。"]
eg: ["作者上課舉的例子是 Unix 讀寫檔案：檔案也好、終端機也好，都用打開、讀、寫、移動位置、關掉這五個同樣的動作。資料存在硬碟的哪一格，用的人不必知道。"]
deep: ["他和《Clean Code》作者 Robert Martin 公開辯論過，題目包括函式要多短、註解要不要寫、TDD 好不好，全文放在網路上。看兩人在哪裡不同意，比較容易看出各自的前提。"]
myth: ["這是一派之言，作者自己也說得很明白。讀完去看那場辯論，再決定你站哪邊。"]
today: ["薄，一個週末讀得完。讀完挑專案裡最常用的一個函式，數數看呼叫它要先知道幾件事。"]
free: {"t": "兩位作者的辯論全文", "u": "https://github.com/johnousterhout/aposd-vs-clean-code"}
related: [{"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}, {"k": "做法", "t": "資訊隱藏與模組化", "u": "/education/software-engineering/techniques/information-hiding/", "d": "會變的東西，一種裝一個盒子，要改只打開那一個。", "img": {"s": "/assets/img/se-library/tech-information-hiding-s.webp", "sw": 480, "sh": 320, "alt": "一支黑色電視遙控器斜放在桌面上"}}, {"k": "做法", "t": "重構", "u": "/education/software-engineering/techniques/refactoring/", "d": "整理和加功能，分成兩次做。", "img": {"s": "/assets/img/se-library/tech-refactoring-s.webp", "sw": 480, "sh": 320, "alt": "衣服、鞋子、相機和手錶一件件攤開，排在木地板上"}}, {"k": "做法", "t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/", "d": "先寫好怎樣算對，再動手寫程式。", "img": {"s": "/assets/img/se-library/tech-tdd-s.webp", "sw": 480, "sh": 320, "alt": "海邊一座水泥籃球架，籃框後面是海和藍天"}}]
sources: [{"t": "兩位作者的辯論全文（免費）", "u": "https://github.com/johnousterhout/aposd-vs-clean-code"}, {"t": "作者頁", "u": "https://web.stanford.edu/~ouster/cgi-bin/aposd.php"}, {"t": "作者的課程講義", "u": "https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign"}]
gl: [{"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "TDD", "d": "測試驅動開發。先寫一個會失敗的測試，再寫剛好讓它通過的程式，然後整理。"}, {"t": "Unix", "d": "1969 年起在貝爾實驗室做出的作業系統。今天的 macOS 和 Linux 都受它影響。"}, {"t": "終端機", "d": "打字下指令、看文字結果的地方。早年是一台機器，現在多半是電腦裡的一個視窗。"}]
updated: "2026-12-23"
prev_item: {"t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/"}
next_item: {"t": "Software Engineering at Google", "u": "/education/software-engineering/books/swe-at-google/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
