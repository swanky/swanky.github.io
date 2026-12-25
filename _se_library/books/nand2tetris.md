---
kind: "book"
key: "book-nand2tetris"
title: "The Elements of Computing Systems"
seo_title: "《The Elements of Computing Systems》：從邏輯閘做到一台電腦"
description: "從一個小小的邏輯閘，一路做到能玩遊戲的電腦。一章做一塊，共十二個專案：邏輯閘、處理器、組合語言、虛擬機器、編譯器、作業系統。"
year: "2005；第二版 2021"
group: "基本功"
by: "Noam Nisan、Shimon Schocken"
line: "從一個小小的邏輯閘，一路做到能玩遊戲的電腦。"
did: ["一章做一塊，共十二個專案：邏輯閘、處理器、組合語言、虛擬機器、編譯器、作業系統。做完，你就有一台自己從零蓋起來、在模擬器裡會動的電腦。"]
eg: ["第一個專案只給你一種零件，叫 Nand：兩個輸入都是 1，才輸出 0，其他時候都輸出 1。把同一條線接到兩個輸入，它就變成「反過來」：1 進 0 出，0 進 1 出。其他零件都從這裡一個一個拼出來。"]
deep: ["每一層只需要知道下一層承諾什麼，不必知道它怎麼做到。這是抽象最好的親身體驗。"]
use: ["看一層東西切得好不好，先問：用它的人，需要知道裡面怎麼做的嗎？不需要電子零件，模擬器就能做。"]
related: [{"k": "做法", "t": "虛擬機與位元組碼", "u": "/education/software-engineering/techniques/jvm/", "d": "在程式和機器之間，多放一個翻譯。", "img": {"s": "/assets/img/se-library/tech-jvm-s.webp", "sw": 480, "sh": 320, "alt": "低音大提琴側放在木地板上，前面立著一個空的譜架"}}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}, {"k": "書", "t": "Crafting Interpreters", "u": "/education/software-engineering/books/crafting-interpreters/", "d": "親手做一個程式語言，之後看所有語言都不一樣。", "m": "CI"}]
sources: [{"t": "課程網站（免費教材）", "u": "https://www.nand2tetris.org/"}, {"t": "第一個專案：從 Nand 拼出所有邏輯閘", "u": "https://www.nand2tetris.org/project01"}]
gl: [{"t": "虛擬機", "d": "用軟體模擬出來的一台電腦。有的假裝成一整台主機，有的只負責跑某種語言的程式，例如 Java。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "作業系統", "d": "管理整台電腦的程式，例如 Windows、macOS、Android。"}]
updated: "2026-12-23"
prev_item: {"t": "Code Complete", "u": "/education/software-engineering/books/code-complete/"}
next_item: {"t": "Modern Software Engineering", "u": "/education/software-engineering/books/modern-se/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
