---
kind: "tech"
key: "tech-transactions"
title: "交易與隔離等級"
seo_title: "交易與隔離等級：全部成功，或當作沒發生"
description: "全部成功，或當作沒發生。把要一起成立的動作包成一筆「交易」：全部成功才算數，有一個失敗就全部退回。"
year: "1970 年代起"
group: "資料不能算錯"
en: "Transactions"
line: "全部成功，或當作沒發生。"
like: ["跟同學換卡片，你給他、他給你，要同時成立。只完成一半，就有人會哭。"]
problem: ["扣了點數卻沒給商品；兩個人同時搶到最後一個名額。"]
did: ["把要一起成立的動作包成一筆「交易」：全部成功才算數，有一個失敗就全部退回。好幾筆同時進行時，「隔離等級」決定它們看得到對方改的哪些東西，例如改到一半的看不看得到。"]
deep: ["包成一筆交易，還是可能出事：兩個人同時搶最後一個名額，各自先看「還有一個」，再各自寫下名字，就多了一個人。要把「看」和「寫」綁成一步，或請資料庫管得更嚴，撞到了就重來一次。"]
when: ["任何「一加一減」要同時成立的地方。跨兩個系統時，單一交易通常做不到或代價很高，可以接著看〈Saga：可以往回走的長交易〉。"]
today: ["請 AI 寫搶名額、扣款時，指定它寫一個「兩個人同時按」的測試。"]
pro: ["可序列化的意思是：每筆交易讀到的值和最後留下的資料，都等同於某個「一整筆做完，才做下一筆」的順序。只把一次次的讀和寫排成一列，還不算。資料只留一個版本時，可以畫圖判斷（衝突可序列化）：兩筆交易碰同一筆資料、至少一方寫入，就依先後畫一條有向邊，無環就成立。", "快照隔離擋得住 SQL 標準點名的三種異常（取嚴格的讀法），卻擋不住寫入偏斜：兩位醫生同時檢查「還有另一人值班」，各自請假，結果沒人值班。Berenson 等人 1995 年指出，ANSI 用「現象」定義隔離等級並不完備；Adya 後來用依賴圖重新定義。", "可序列化快照隔離（SSI）盯的是連續兩條讀寫反依賴：甲讀到乙改掉之前的舊版，乙又讀到丙改掉之前的舊版。在快照隔離下，每個環一定含有這種結構，擋下它就安全；但有這種結構不一定成環，所以會多取消一些其實沒事的交易。"]
photo: {"l": "/assets/img/se-library/tech-transactions.webp", "lw": 960, "lh": 772, "s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "lp": "50% 45%", "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片", "cap": "桌上在玩卡牌。要是交換到一半停住，就有人會哭", "by": "Klapi", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Warhammer_Invasion_table_gameplay.JPG"}
related: [{"k": "做法", "t": "Saga：可以往回走的長交易", "u": "/education/software-engineering/techniques/saga/", "d": "每一步都先想好怎麼退。", "img": {"s": "/assets/img/se-library/tech-saga-s.webp", "sw": 480, "sh": 320, "alt": "一張舊火車票，左半淡黃色印著回程，右半米白色印著去程"}}, {"k": "人物", "t": "Jim Gray", "u": "/education/software-engineering/people/gray/", "d": "一筆交易，要嘛全部算數，要嘛當作沒發生過。", "img": {"s": "/assets/img/se-library/person-gray-s.webp", "sw": 238, "sh": 298, "pos": "50% 22%", "alt": "Jim Gray 在台上攤開雙手，身後的大螢幕也映著他"}}, {"k": "做法", "t": "六角架構", "u": "/education/software-engineering/techniques/hexagonal/", "d": "規則放中間，資料庫和畫面都像插頭，可以換。", "img": {"s": "/assets/img/se-library/tech-hexagonal-s.webp", "sw": 480, "sh": 320, "alt": "黃色牆上三個插座面板，插著形狀不同的黑色插頭"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "書", "t": "Java Concurrency in Practice", "u": "/education/software-engineering/books/jcip/", "d": "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。", "m": "JC"}, {"k": "事故與故事", "t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/", "d": "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。", "img": {"s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "alt": "Therac-25 放射治療機，病床旁立著巨大的機身"}}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}]
sources: [{"t": "Gray：The Transaction Concept（1981）", "u": "https://jimgray.azurewebsites.net/papers/theTransactionConcept.pdf"}, {"t": "A Critique of ANSI SQL Isolation Levels（1995）", "u": "https://arxiv.org/abs/cs/0701157"}, {"t": "維基：Jim Gray", "u": "https://en.wikipedia.org/wiki/Jim_Gray_(computer_scientist)"}]
aliases: ["Transactions"]
gl: [{"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "隔離等級", "d": "資料庫讓同時進行的交易互相看到多少。管得鬆，通常比較快，也比較可能出怪事。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
glp: [{"t": "可序列化", "d": "很多人同時操作，結果卻跟大家排隊一個一個來一樣。"}, {"t": "快照隔離", "d": "每筆交易都看著開始那一刻的照片，加上自己改過的地方。兩筆同時改到同一格，只有一筆能過。"}, {"t": "SQL", "d": "向資料庫要資料的語言。寫清楚要哪些欄位、符合什麼條件，資料庫就把結果找出來。"}, {"t": "寫入偏斜", "d": "兩個人看著同一份舊資料，各改各的。單獨看都合理，加在一起卻違反規則。"}]
updated: "2026-12-23"
prev_item: {"t": "可觀測性", "u": "/education/software-engineering/techniques/observability/"}
next_item: {"t": "Saga：可以往回走的長交易", "u": "/education/software-engineering/techniques/saga/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
