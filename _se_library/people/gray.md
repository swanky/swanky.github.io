---
kind: "person"
key: "person-gray"
title: "Jim Gray"
seo_title: "Jim Gray：一筆交易，要嘛全部算數，要嘛當作沒發生過"
description: "他把「交易」這件事想清楚，也真的做出來：一組動作綁在一起，中途出事就全部退回去。1998 年，他因為資料庫和交易處理的研究得到圖靈獎。"
year: "1970 年代起"
group: "把資料接起來的人"
tag: "讓轉帳不會只扣一半"
line: "一筆交易，要嘛全部算數，要嘛當作沒發生過。"
problem: ["轉帳要扣一邊、加另一邊。如果扣完那一刻當機，錢就不見了；兩個人同時改同一筆，也會互相蓋掉。"]
did: ["他把「交易」這件事想清楚，也真的做出來：一組動作綁在一起，中途出事就全部退回去。1998 年，他因為資料庫和交易處理的研究得到圖靈獎。"]
deep: ["Gray 1981 年的論文拿婚禮打比方：主持人分別問兩個人願不願意，都說願意才宣布成立，有一個說不，就當作沒這回事。", "今天寫 BEGIN、COMMIT 兩行字，背後是先寫日誌、鎖定、失敗回復這一整套。你不用自己處理當機那一瞬間，是因為有人把它收進資料庫裡。"]
myth: ["用了交易不等於不會互相干擾。各家資料庫的預設隔離等級不同，有些異常預設是允許的。"]
today: ["付款、點數、庫存、名額，任何「一加一減要同時成立」的地方，先問交易的邊界畫在哪。"]
photo: {"l": "/assets/img/se-library/person-gray.webp", "lw": 500, "lh": 714, "s": "/assets/img/se-library/person-gray-s.webp", "sw": 238, "sh": 298, "pos": "50% 22%", "alt": "Jim Gray 在台上攤開雙手，身後的大螢幕也映著他", "by": "Microsoft Research", "lic": "CC BY-SA 3.0 us", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/us/", "page": "https://commons.wikimedia.org/wiki/File:Jim_Gray_Computing_in_the_21st_Century_2006.jpg"}
related: [{"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}, {"k": "人物", "t": "Edgar F. Codd", "u": "/education/software-engineering/people/codd/", "d": "你說要什麼資料，不必說怎麼去拿。", "img": {"s": "/assets/img/se-library/person-codd-s.webp", "sw": 479, "sh": 320, "alt": "桌上一張印滿點心名稱的點菜單，格子裡可以劃記"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}]
sources: [{"t": "Gray：The Transaction Concept（1981）", "u": "https://jimgray.azurewebsites.net/papers/theTransactionConcept.pdf"}, {"t": "圖靈獎頁面", "u": "https://amturing.acm.org/award_winners/gray_3649936.cfm"}, {"t": "維基：Jim Gray", "u": "https://en.wikipedia.org/wiki/Jim_Gray_(computer_scientist)"}]
aliases: ["葛雷", "資料庫"]
gl: [{"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "圖靈獎", "d": "電腦科學最受重視的獎，常被稱為電腦界的諾貝爾獎。"}, {"t": "日誌", "d": "照時間順序記下發生過什麼事的紀錄。"}, {"t": "隔離等級", "d": "資料庫讓同時進行的交易互相看到多少。管得鬆，通常比較快，也比較可能出怪事。"}]
updated: "2026-12-23"
prev_item: {"t": "Edgar F. Codd", "u": "/education/software-engineering/people/codd/"}
next_item: {"t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
