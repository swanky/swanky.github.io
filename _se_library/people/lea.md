---
kind: "person"
key: "person-lea"
title: "Doug Lea"
seo_title: "Doug Lea：很多 Java 程式同時做好幾件事時，用的就是他主持設計的工具"
description: "他是紐約州立大學 Oswego 分校的教授，主持 JSR 166，把並行工具放進 Java 標準。他也把「工作竊取」搬進 Java。"
year: "2004"
group: "做語言、寫好書的人"
tag: "主持 Java 並行工具的教授"
line: "很多 Java 程式同時做好幾件事時，用的就是他主持設計的工具。"
problem: ["好幾件事同時搶一份資料時，要用「鎖」排隊。自己寫鎖，很容易卡死或算錯，而且很難測出來。"]
did: ["他是紐約州立大學 Oswego 分校的教授，主持 JSR 166，把並行工具放進 Java 標準。", "他也把「工作竊取」搬進 Java。每條執行緒各有一排待辦，自己的做完了，就去別人那排拿一件來做。做自己的，從最新的那頭拿；幫別人的，從最舊的那頭拿，兩個人比較不會搶到同一件。", "像打掃教室：自己那排掃完了，就去幫還沒掃完的同學，從另一頭掃過來。Java 7 起，標準函式庫就有照這個做法排工作的工具。"]
deep: ["執行緒池、並行用的 Map、各種鎖，一般人只要會用。最難的部分由少數專家寫好、大家一起檢查。"]
myth: ["並行不是「多開幾條執行緒就會快」。"]
today: ["自己動手之前，先找有沒有別人做好、很多人檢查過的。看到 AI 自己手寫鎖，也先問它：標準函式庫有沒有現成的？"]
photo: {"l": "/assets/img/se-library/person-lea.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/person-lea-s.webp", "sw": 480, "sh": 320, "alt": "紅磚與白色圓柱的校舍，前面有幾個人走過", "cap": "紐約州立大學 Oswego 分校的 Sheldon Hall，他在這所學校教書", "by": "Lordvaluemart", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Sheldon_Hall_-_State_University_of_New_York_at_Oswego.jpg", "obj": true}
related: [{"k": "書", "t": "Java Concurrency in Practice", "u": "/education/software-engineering/books/jcip/", "d": "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。", "m": "JC"}, {"k": "人物", "t": "Joshua Bloch", "u": "/education/software-engineering/people/bloch/", "d": "你每天用的 List 和 Map，背後有他的設計。", "img": {"s": "/assets/img/se-library/person-bloch-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Joshua Bloch 穿藍綠色襯衫，領口別著麥克風"}}, {"k": "人物", "t": "John McCarthy", "u": "/education/software-engineering/people/mccarthy/", "d": "程式本身也是資料，所以程式可以寫程式。", "img": {"s": "/assets/img/se-library/person-mccarthy-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "John McCarthy 坐在戶外說話，白髮白鬍子，戴黑框眼鏡"}}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}]
sources: [{"t": "JSR 166 官方紀錄", "u": "https://www.jcp.org/en/jsr/detail?id=166"}, {"t": "維基：Doug Lea", "u": "https://en.wikipedia.org/wiki/Doug_Lea"}, {"t": "《Java Concurrency in Practice》書頁", "u": "https://jcip.net/"}, {"t": "A Java Fork/Join Framework（Doug Lea 的論文）", "u": "https://gee.cs.oswego.edu/dl/papers/fj.pdf"}, {"t": "Java 官方文件：ForkJoinPool", "u": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ForkJoinPool.html"}]
aliases: ["Java", "併發"]
gl: [{"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "並行", "d": "好幾件事在同一段時間內交錯進行。"}, {"t": "執行緒", "d": "一支程式裡同時進行的一條工作線。"}, {"t": "函式庫", "d": "別人寫好、可以直接拿來用的程式。"}]
updated: "2026-12-23"
prev_item: {"t": "Martin Odersky", "u": "/education/software-engineering/people/odersky/"}
next_item: {"t": "David Heinemeier Hansson（DHH）", "u": "/education/software-engineering/people/dhh/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
