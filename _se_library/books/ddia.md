---
kind: "book"
key: "book-ddia"
title: "資料密集型應用系統設計"
kt: "資料密集型｜應用系統設計"
seo_title: "《資料密集型應用系統設計》：每一種資料庫都在取捨，看懂它捨了什麼"
description: "每一種資料庫都在取捨，看懂它捨了什麼。不教某一套工具，而是比較各種做法背後的想法：怎麼存、怎麼複製、怎麼切開、多人同時改時怎麼保證正確。"
year: "2017；第二版 2026"
group: "把系統做穩、做大"
cell: 4
en: "Designing Data-Intensive Applications"
by: "Martin Kleppmann；第二版與 Chris Riccomini 合著"
level: "進階"
line: "每一種資料庫都在取捨，看懂它捨了什麼。"
problem: ["資料要放哪裡？備份、分散、同時寫入時，會出什麼事？"]
did: ["不教某一套工具，而是比較各種做法背後的想法：怎麼存、怎麼複製、怎麼切開、多人同時改時怎麼保證正確。"]
deep: ["以初版來說，交易和一致性那幾章最值得慢慢讀。「最後一席同時來了兩個人」在這裡會得到完整的答案：有哪幾種保證、各要付出什麼。管得鬆，通常比較快，也比較可能出怪事，例如最後一席賣給兩個人。"]
myth: ["不需要先懂分散式系統，但要寫過一點用到資料庫的程式，否則前幾章會很抽象。"]
today: ["讀完一章，就去查自己用的資料庫：兩筆交易同時改同一列時，預設保證到什麼程度。"]
related: [{"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}, {"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}, {"k": "人物", "t": "Jim Gray", "u": "/education/software-engineering/people/gray/", "d": "一筆交易，要嘛全部算數，要嘛當作沒發生過。", "img": {"s": "/assets/img/se-library/person-gray-s.webp", "sw": 238, "sh": 298, "pos": "50% 22%", "alt": "Jim Gray 在台上攤開雙手，身後的大螢幕也映著他"}}, {"k": "書", "t": "Java Concurrency in Practice", "u": "/education/software-engineering/books/jcip/", "d": "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。", "m": "JC"}, {"k": "事故與故事", "t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/", "d": "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。", "img": {"s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "alt": "Therac-25 放射治療機，病床旁立著巨大的機身"}}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}]
sources: [{"t": "官方網站", "u": "https://dataintensive.net/"}, {"t": "作者談第二版（2026）", "u": "https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html"}]
zh: {"t": "資料密集型應用系統設計｜可靠、可擴展與可維護系統的關鍵原理", "n": "第二版", "p": "歐萊禮", "y": 2026, "u": "https://www.tenlong.com.tw/products/9786264254571"}
orig: "Designing Data-Intensive Applications"
aliases: ["Designing Data-Intensive Applications", "資料密集型應用系統設計｜可靠、可擴展與可維護系統的關鍵原理"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "一致性", "d": "規定大家在不同地方、不同時間，可以讀到哪些結果。嚴格的一種是：一寫完，之後所有人都讀得到新的。"}, {"t": "分散式系統", "d": "很多台電腦靠互傳訊息一起完成工作。其中一台壞了，其他台可能還在動。"}]
updated: "2026-12-23"
prev_item: {"t": "Site Reliability Engineering", "u": "/education/software-engineering/books/sre/"}
next_item: {"t": "A Philosophy of Software Design", "u": "/education/software-engineering/books/aposd/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
