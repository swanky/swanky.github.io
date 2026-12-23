---
kind: "person"
key: "person-liskov"
title: "Barbara Liskov"
seo_title: "Barbara Liskov：說好是同一種東西，換上去就不能讓人出意外"
description: "Liskov 主導設計 CLU 語言，推動資料抽象。她獲頒 2008 年 ACM 圖靈獎，得獎消息在 2009 年公布。"
year: "1970 年代、1994"
group: "讓程式好改的人"
cell: 2
tag: "換了零件，使用的人不必知道"
line: "說好是同一種東西，換上去就不能讓人出意外。"
problem: ["程式長大之後，到處都直接碰資料的內部結構。想換一種存法，得把用到的地方一個一個找出來。"]
did: ["Liskov 主導設計 CLU 語言，推動資料抽象。她獲頒 2008 年 ACM 圖靈獎，得獎消息在 2009 年公布。", "1994 年，她與 Jeannette Wing 發表論文，寫清楚一套條件：新的零件（論文叫子型別）要做到哪些事，才能放心頂替舊的。"]
deep: ["原本答應過的事，換了新的也要做得到。長方形答應「改寬度，高度不會動」；正方形的寬高永遠要一樣，改了寬，高也得跟著動，所以頂替不了這個長方形。"]
myth: ["兩個功能名字一樣、要給的東西也一樣，做出來的事還是可能不同。電腦的型別檢查能先擋掉一部分錯誤；答應過的其他事，要寫清楚、測過才知道。"]
today: ["請 AI 換掉一個元件，例如換一家簡訊服務，先把舊元件的承諾寫成測試：逾時會怎樣、重送會不會送兩次。新的那個跑得過同一組測試，才算換得上去。"]
pro: ["Liskov 和 Wing 的定義分三部分：子型別每個合法的值，都要對應到父型別合法的值；方法的前置條件只能放寬，後置條件只能加強；還要守住「歷史約束」，不能出現父型別規格禁止的狀態變化。最後一條常被忽略：不可變的點若被可變的點取代，每個方法單獨看都合法，但使用者依賴「它不會變」的程式就壞了。行為子型別一般不可判定，所以主流語言只檢查簽名，剩下的靠規格與測試。"]
photo: {"l": "/assets/img/se-library/person-liskov.webp", "lw": 786, "lh": 1100, "s": "/assets/img/se-library/person-liskov-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Barbara Liskov 穿著花襯衫，看向遠方", "by": "Kenneth C. Zirkel", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Barbara_Liskov_MIT_computer_scientist_2010.jpg"}
related: [{"k": "做法", "t": "型別系統", "u": "/education/software-engineering/techniques/types/", "d": "把「這裡只能放數字」寫下來，讓機器替你盯著。", "img": {"s": "/assets/img/se-library/tech-types-s.webp", "sw": 480, "sh": 320, "alt": "黃色形狀積木散在桌上，旁邊是一顆有各種形狀孔洞的藍紅色球"}}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}, {"k": "做法", "t": "資訊隱藏與模組化", "u": "/education/software-engineering/techniques/information-hiding/", "d": "會變的東西，一種裝一個盒子，要改只打開那一個。", "img": {"s": "/assets/img/se-library/tech-information-hiding-s.webp", "sw": 480, "sh": 320, "alt": "一支黑色電視遙控器斜放在桌面上"}}, {"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}, {"k": "人物", "t": "Martin Odersky", "u": "/education/software-engineering/people/odersky/", "d": "他寫的編譯器，後來成了 Java 官方編譯器的基礎。", "img": {"s": "/assets/img/se-library/person-odersky-s.webp", "sw": 237, "sh": 296, "pos": "50% 22%", "alt": "Martin Odersky 坐在台上，雙手交握"}}]
plays: [{"t": "一籠貓，算不算一籠動物？", "u": "/education/software-engineering/play/cages/", "d": "每一步聽起來都對，是哪一步錯了？", "w": "cages"}]
sources: [{"t": "MIT 新聞（2009）", "u": "https://news.mit.edu/2009/turing-liskov-0310"}, {"t": "A Behavioral Notion of Subtyping（1994）", "u": "https://www.cs.cmu.edu/~wing/publications/LiskovWing94.pdf"}]
aliases: ["利斯科夫", "李斯科夫"]
gl: [{"t": "圖靈獎", "d": "電腦科學最受重視的獎，常被稱為電腦界的諾貝爾獎。"}, {"t": "子型別", "d": "可以拿來代替另一種型別的型別。例如貓可以當動物用。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}]
glp: [{"t": "前置條件", "d": "做這件事之前，必須先成立的事。"}, {"t": "後置條件", "d": "做完之後，保證會成立的事。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}]
updated: "2026-12-23"
prev_item: {"t": "Rob Pike", "u": "/education/software-engineering/people/pike/"}
next_item: {"t": "David Parnas", "u": "/education/software-engineering/people/parnas/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
