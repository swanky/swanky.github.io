---
kind: "person"
key: "person-humble-farley"
title: "Jez Humble、David Farley"
seo_title: "Jez Humble、David Farley：上線應該是一件無聊的小事"
description: "兩人在 2010 年出版《Continuous Delivery》，把從合併到上線的最後一哩寫成一條自動化的部署管線，每個改動都走同一條路、過同一組關卡。"
year: "2010"
group: "想出做事方法的人"
cell: 4
tag: "隨時都能上線"
line: "上線應該是一件無聊的小事。"
problem: ["程式寫完了，還要等一個月一次的上線夜。改動累積越多，出事越難找，大家就更不敢常上線。"]
did: ["兩人在 2010 年出版《Continuous Delivery》，把從合併到上線的最後一哩寫成一條自動化的部署管線，每個改動都走同一條路、過同一組關卡。"]
deep: ["這套做法倒過來處理恐懼：越痛的事越常做，每次做小一點。一次只上一個小改動，壞了馬上知道是哪一個，退回去也快。", "書裡的做法要開發、測試、維運一起做，和同時期興起的 DevOps（開發與維運不再各管各的）方向一致。"]
myth: ["持續交付不等於每次改動都自動上線。它要的是「隨時可以上」，要不要上還是人決定。"]
today: ["AI 讓改動變多，管線就更重要。沒有自動關卡，多出來的產量只會堆在上線前的隊伍裡。"]
photo: {"l": "/assets/img/se-library/person-humble-farley.webp", "lw": 960, "lh": 658, "s": "/assets/img/se-library/person-humble-farley-s.webp", "sw": 480, "sh": 320, "alt": "啤酒廠裡的裝瓶線，一長串瓶子沿著輸送帶前進", "cap": "蘇利南一家啤酒廠的裝瓶線。每一瓶都走同一條路、過同樣的關", "by": "BrianAdler", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Inside_the_Surinaamse_Brouwerij.jpg", "obj": true}
ai_view: {"when": "2026 年 2 月與 6 月", "kind": "報導與本人", "say": "他參與了一場 151 人的實驗，95% 是專業工程師；他是列名作者，但說自己只在外圍。第一輪照個人意願分組，用 AI 的人完成時間的中位數少三成。因為不是抽籤分組，不能都算成 AI 的功勞。第二輪抽籤換人接手改，沒測出比較好改或難改。他說，喊快幾十倍、幾百倍的，和說 AI 不會寫程式的，都錯了。", "t": "Hangar DX Podcast 專訪 David Farley（文字整理）", "u": "https://www.aviator.co/podcast/engineering-discipline-dave-farley", "t2": "論文：Echoes of AI", "u2": "https://link.springer.com/article/10.1007/s10664-026-10889-1", "who": "David Farley"}
related: [{"k": "書", "t": "Continuous Delivery", "u": "/education/software-engineering/books/continuous-delivery/", "d": "讓上線變成平常事，不用再挑半夜。", "m": "CD"}, {"k": "做法", "t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/", "d": "一條固定的路，每個改動都走。", "img": {"s": "/assets/img/se-library/tech-continuous-delivery-s.webp", "sw": 480, "sh": 320, "alt": "住戶站在白色資源回收車旁，穿黃衣的清潔隊員正在收回收物"}}, {"k": "事故與故事", "t": "第一屆 DevOpsDays", "u": "/education/software-engineering/events/devopsdays/", "d": "寫程式的人和顧機器的人，坐下來談同一件事。", "img": {"s": "/assets/img/se-library/event-devopsdays-s.webp", "sw": 480, "sh": 320, "alt": "黃昏的根特老城，河邊一排山形屋頂的老房子，後面是鐘樓和教堂"}}, {"k": "書", "t": "Accelerate", "u": "/education/software-engineering/books/accelerate/", "d": "交得快的團隊，常常也比較少出錯。", "m": "A"}, {"k": "書", "t": "Modern Software Engineering", "u": "/education/software-engineering/books/modern-se/", "d": "軟體工程就是「很會學習」加上「很會管理複雜度」。", "m": "MS"}, {"k": "人物", "t": "Nicole Forsgren", "u": "/education/software-engineering/people/forsgren/", "d": "生產力不能只看一個數字。", "img": {"s": "/assets/img/se-library/person-forsgren-s.webp", "sw": 480, "sh": 320, "alt": "滿牆的圓形儀表，上面有 1955 的銘牌"}}]
sources: [{"t": "《Continuous Delivery》系列編輯 Fowler 的介紹", "u": "https://martinfowler.com/books/continuousDelivery.html"}, {"t": "Hangar DX Podcast 專訪 David Farley（文字整理）", "u": "https://www.aviator.co/podcast/engineering-discipline-dave-farley"}, {"t": "論文：Echoes of AI", "u": "https://link.springer.com/article/10.1007/s10664-026-10889-1"}]
gl: [{"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}, {"t": "部署", "d": "把程式裝到某個環境，讓它能在那裡跑。多半是指放到真的有人在用的地方。"}, {"t": "維運", "d": "系統上線之後，讓它一直正常運作的工作。"}, {"t": "DevOps", "d": "寫程式的（Dev）和顧機器的（Ops）一起對上線負責，用同一套自動流程把改動送出去，而不是寫完就丟給對方。"}, {"t": "持續交付", "d": "改完的東西隨時都能安全地送到使用者手上，讓上線變成一件平常的事。"}]
updated: "2026-12-23"
prev_item: {"t": "Dan North", "u": "/education/software-engineering/people/north/"}
next_item: {"t": "Melvin Conway", "u": "/education/software-engineering/people/conway/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
