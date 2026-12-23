---
kind: "person"
key: "person-codd"
title: "Edgar F. Codd"
seo_title: "Edgar F. Codd：你說要什麼資料，不必說怎麼去拿"
description: "1970 年他在 IBM 發表關聯模型：資料放在一張張表裡，用數學的「關係」來查。1981 年得圖靈獎。論文第一句就說，使用者不該需要知道資料在機器裡怎麼排。"
year: "1970"
group: "把資料接起來的人"
tag: "關聯式資料庫的理論來源"
line: "你說要什麼資料，不必說怎麼去拿。"
problem: ["1960 年代的資料庫把資料像樹或網一樣串起來。程式得知道每筆資料放在哪、沿哪條線走，存法一改，程式就可能跟著壞。"]
did: ["1970 年他在 IBM 發表關聯模型：資料放在一張張表裡，用數學的「關係」來查。1981 年得圖靈獎。"]
deep: ["論文第一句就說，使用者不該需要知道資料在機器裡怎麼排。這叫資料獨立性。後來的查詢最佳化器能自動挑走法，就是因為使用者只說了「要什麼」。"]
myth: ["「關聯」不是表和表之間的連線。它是數學名詞，一個關聯可以畫成一張表：同樣的一列不會出現兩次，先後順序也沒有意義。一般 SQL 的表沒有另外設定的話，還是可能有重複的列。"]
today: ["給 AI 下指令也一樣：說清楚你要的結果長什麼樣子，怎麼做讓它自己找。"]
pro: ["Codd 1970 年提出關聯模型，核心貢獻是資料獨立性：查詢只說要什麼，怎麼取由系統決定。1972 年再給出一套演算法，把關聯演算寫的查詢改寫成等價的關聯代數。後來整理成完整的定理：只看「答案不隨值域怎麼取而變」的查詢，兩者表達力相同，剛好是一階邏輯能表達的範圍。所以單靠它問不出任意深度的「所有祖先」（遞移閉包），SQL 到 1999 年的標準才加入遞迴查詢。", "查詢最佳化因此變成在等價算式之間挑便宜的；一般查詢圖的連接順序最佳化是 NP-hard。實際系統選錯計畫，主要錯在基數估計，也就是猜中間結果有幾列：Leis 等人 2015 年測了幾套系統，多表連接時估錯一千倍以上是常事。"]
photo: {"l": "/assets/img/se-library/person-codd.webp", "lw": 960, "lh": 461, "s": "/assets/img/se-library/person-codd-s.webp", "sw": 479, "sh": 320, "mod": "有裁切", "alt": "桌上一張印滿點心名稱的點菜單，格子裡可以劃記", "cap": "香港茶樓的點心單。勾你要的，不必交代廚房怎麼做", "by": "DaoUiDai HaKungMi 88", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:HK_SW_%E4%B8%8A%E7%92%B0_Sheung_Wan_%E6%98%9F%E6%9C%88%E6%A8%93_Sky_Cuisine_Restaurant_%E9%A3%B2%E6%97%A9%E8%8C%B6_morning_tea_meal_dim_sum_hot_food_order_form_May_2023_Px3.jpg", "obj": true}
related: [{"k": "人物", "t": "Jim Gray", "u": "/education/software-engineering/people/gray/", "d": "一筆交易，要嘛全部算數，要嘛當作沒發生過。", "img": {"s": "/assets/img/se-library/person-gray-s.webp", "sw": 238, "sh": 298, "pos": "50% 22%", "alt": "Jim Gray 在台上攤開雙手，身後的大螢幕也映著他"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}]
sources: [{"t": "1970 年論文全文", "u": "https://www.seas.upenn.edu/~zives/03f/cis550/codd.pdf"}, {"t": "維基：Edgar F. Codd", "u": "https://en.wikipedia.org/wiki/Edgar_F._Codd"}]
aliases: ["科德", "資料庫"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "圖靈獎", "d": "電腦科學最受重視的獎，常被稱為電腦界的諾貝爾獎。"}, {"t": "最佳化", "d": "讓程式跑得更快或更省資源的修改。"}, {"t": "SQL", "d": "向資料庫要資料的語言。寫清楚要哪些欄位、符合什麼條件，資料庫就把結果找出來。"}]
glp: [{"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}, {"t": "遞迴", "d": "一段程式做到一半又呼叫自己，通常是拿去處理更小的同一個問題。要留一個不必再往下的情況，否則停不下來。"}, {"t": "NP-hard", "d": "有一大類問題叫 NP，特色是別人把解拿給你看，你很快就能驗算。NP-hard 至少和其中最難的一樣難。查到 2026 年 12 月，還沒有人找到又快又通用的解法，多數人相信不存在。"}]
updated: "2026-12-23"
prev_item: {"t": "Nicole Forsgren", "u": "/education/software-engineering/people/forsgren/"}
next_item: {"t": "Jim Gray", "u": "/education/software-engineering/people/gray/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
