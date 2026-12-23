---
kind: "book"
key: "book-jcip"
title: "Java Concurrency in Practice"
seo_title: "《Java Concurrency in Practice》：好幾件事同時跑，怎麼才不會打架？"
description: "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。講清楚什麼叫執行緒安全、為什麼別人看不到你改的值、怎麼用標準工具避免自己寫鎖。"
year: "2006"
group: "從一種程式語言開始"
by: "Brian Goetz 等六人"
line: "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。"
did: ["講清楚什麼叫執行緒安全、為什麼別人看不到你改的值、怎麼用標準工具避免自己寫鎖。"]
eg: ["第一章的發號碼機只有一行：「號碼加一」。兩個人同時按，可能都先讀到同一個數字，各自加一，拿到一樣的號碼。"]
deep: ["並行的 bug 測試常常抓不到，要靠設計避開。先想「哪些資料會被共用」，再想怎麼保護。"]
use: ["Java 21 有了虛擬執行緒，用法變了，但「共用的可變資料很危險」沒有變。"]
related: [{"k": "人物", "t": "Doug Lea", "u": "/education/software-engineering/people/lea/", "d": "很多 Java 程式同時做好幾件事時，用的就是他主持設計的工具。", "img": {"s": "/assets/img/se-library/person-lea-s.webp", "sw": 480, "sh": 320, "alt": "紅磚與白色圓柱的校舍，前面有幾個人走過"}}, {"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "事故與故事", "t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/", "d": "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。", "img": {"s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "alt": "Therac-25 放射治療機，病床旁立著巨大的機身"}}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}]
sources: [{"t": "官方書頁", "u": "https://jcip.net/"}, {"t": "出版社書頁", "u": "https://www.informit.com/store/java-concurrency-in-practice-9780321349606"}, {"t": "官方範例程式清單", "u": "https://jcip.net/listings.html"}]
gl: [{"t": "執行緒", "d": "一支程式裡同時進行的一條工作線。"}, {"t": "並行", "d": "好幾件事在同一段時間內交錯進行。"}, {"t": "bug", "d": "程式裡的錯誤。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}]
updated: "2026-12-23"
prev_item: {"t": "Head First Java", "u": "/education/software-engineering/books/head-first-java/"}
next_item: {"t": "Crafting Interpreters", "u": "/education/software-engineering/books/crafting-interpreters/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的書"
---
