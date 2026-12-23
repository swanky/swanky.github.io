---
kind: "tech"
key: "tech-information-hiding"
title: "資訊隱藏與模組化"
seo_title: "資訊隱藏與模組化：會變的東西，一種裝一個盒子，要改只打開那一個"
description: "會變的東西，一種裝一個盒子，要改只打開那一個。Parnas 在 1972 年提出：把可能會改的決定一個一個列出來，每個決定交給一個模組藏好。"
year: "1972"
group: "寫出來，還要改得動"
cell: 2
en: "Information hiding"
tag: "改一個決定，只動一個地方"
line: "會變的東西，一種裝一個盒子，要改只打開那一個。"
like: ["開電視只要按遙控器。裡面換了零件，你的手指不用重新學。"]
problem: ["換一家簡訊廠商，要改十七個檔案。每個檔案都知道那家廠商的網址、格式和錯誤代碼。"]
did: ["Parnas 在 1972 年提出：把可能會改的決定一個一個列出來，每個決定交給一個模組藏好。", "同一個年代，Liskov 在 CLU 語言裡用資料抽象做到類似的事；後來的書再把它講成「深模組」。"]
deep: ["深模組的意思是介面很小、裡面做很多事。反過來，介面跟內部一樣複雜的模組，只是多了一層要讀的東西。切檔案切得很碎，常常就會掉進這個坑。"]
myth: ["檔案多、每個都很短，不代表切得好。要看的是：改一個決定，會不會連本來沒關係的地方也得一起改。"]
when: ["永遠都用，但只替真的可能會變的事留餘地。替不會發生的變化預先做抽象，也是成本。"]
today: ["模組切得清楚，AI 一次要讀的東西就少，猜錯的機會也少。"]
pro: ["形式上，模組的實作 A 可以換成 B，條件是在所有使用情境 C 下，C[A] 和 C[B] 的可觀察行為相同（觀察等價）。型別論用存在型別 ∃X.T 描述抽象資料型別。要證明兩種實作可以互換，常用的辦法是找出一個關係，對應兩邊的內部表示：一開始就對得上；從對得上的狀態做任何公開操作，給外界的結果都一樣，做完也還對得上。照 Reynolds 的參數性，使用者就分不出差別。", "前提是語言沒有後門：執行時若能查出型別的真面目（例如反射），抽象就守不住。實務會漏，還因為「可觀察」比模型裡算的廣：執行時間、錯誤訊息、回傳的順序都看得到。Hyrum 定律說的就是這件事：使用者夠多，每個可觀察的行為都會有人依賴。"]
photo: {"l": "/assets/img/se-library/tech-information-hiding.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-information-hiding-s.webp", "sw": 480, "sh": 320, "alt": "一支黑色電視遙控器斜放在桌面上", "cap": "你只要記得按哪一顆，不用知道電視裡面換了什麼", "by": "Wendaoz Saimu", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:HK_residential_building_TV_set_Television_remote_control_August_2021_SS2_02.jpg"}
related: [{"k": "人物", "t": "David Parnas", "u": "/education/software-engineering/people/parnas/", "d": "每個模組藏住一個可能會改的決定。", "img": {"s": "/assets/img/se-library/person-parnas-s.webp", "sw": 242, "sh": 303, "pos": "50% 22%", "alt": "David Parnas 戴眼鏡微笑"}}, {"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}, {"k": "書", "t": "A Philosophy of Software Design", "u": "/education/software-engineering/books/aposd/", "d": "好模組的介面很小，裡面做很多事。", "m": "PS"}, {"k": "人物", "t": "Barbara Liskov", "u": "/education/software-engineering/people/liskov/", "d": "說好是同一種東西，換上去就不能讓人出意外。", "img": {"s": "/assets/img/se-library/person-liskov-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Barbara Liskov 穿著花襯衫，看向遠方"}}]
sources: [{"t": "Parnas（1972）", "u": "https://www.win.tue.nl/~wstomv/edu/2ip30/references/criteria_for_modularization.pdf"}, {"t": "MIT News：Barbara Liskov wins Turing Award", "u": "https://news.mit.edu/2009/turing-liskov-0310"}, {"t": "Ousterhout 談 A Philosophy of Software Design", "u": "https://web.stanford.edu/~ouster/cgi-bin/aposd.php"}]
aliases: ["Information hiding"]
gl: [{"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}]
glp: [{"t": "觀察等價", "d": "從外面怎麼試，都分不出差別。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "存在型別", "d": "只告訴你「有這麼一種資料」，不告訴你它是哪一種。"}, {"t": "後門", "d": "偷偷留下、可以繞過檢查的入口。"}, {"t": "反射", "d": "程式在執行時查看並操作自己的結構。"}]
updated: "2026-12-23"
prev_item: {"t": "架構決策紀錄", "u": "/education/software-engineering/techniques/adr/"}
next_item: {"t": "版本控制與分支", "u": "/education/software-engineering/techniques/version-control/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
