---
kind: "tech"
key: "tech-continuous-delivery"
title: "持續交付"
seo_title: "持續交付：一條固定的路，每個改動都走"
description: "一條固定的路，每個改動都走。Humble 和 Farley 在 2010 年的書把上線寫成部署管線：編譯、快的測試、慢的測試、人工確認、上線…"
year: "2010"
group: "送上線"
cell: 4
en: "Continuous Delivery"
tag: "主線隨時可以上線"
line: "一條固定的路，每個改動都走。"
like: ["每天倒一次垃圾很輕鬆。積一個月再倒，又重又臭，還不想倒。"]
problem: ["上線靠一份三頁的操作文件，和記得第二頁有錯的那個人。"]
did: ["Humble 和 Farley 在 2010 年的書把上線寫成部署管線：編譯、快的測試、慢的測試、人工確認、上線，同一個成品一關一關往前。"]
deep: ["成品只做一次，之後每個環境用的都是同一份，只換設定。測過的和上線的若是兩份各自打包的東西，前面的測試就白做了。"]
myth: ["上線頻繁不等於品質差。每次改動小，出事好找也好退。"]
when: ["會持續更新的產品都適合。一次性的小工具，記下步驟就好。"]
today: ["先把從寫完到上線的每一步畫出來，看時間都花在哪裡等。AI 一下就交出程式碼，後面的檢查、測試、上線如果沒有跟著變快，就會塞在那裡。"]
pro: ["設每次改動有機率 p 帶進問題，而且互相獨立，一次發布 b 個，至少中一個的機率是 1−(1−p)ᵇ；p 是 1% 時，10 個約 10%，100 個約 63%。", "出事後要找兇手。若只有一個改動造成穩定重現的故障，二分搜尋約 log₂b 步就找到；若是兩個改動湊在一起才壞，照順序二分只會找到後進來的那一個，它跟前面哪一個合不來，還得再找。光是兩兩搭配就有 b(b−1)/2 種，把任意幾個湊在一起都算進去，有 2ᵇ − 1 種。小批量降低的是「出事時的不確定性」。", "金絲雀發布在統計上可以看成序列檢定：每隔幾分鐘偷看一次指標就決定，會抬高誤判率。Johari 等人指出，一路偷看到一萬個樣本，誤判率很容易變成原定的五倍；看得越久，誤判只會越多。該用序列機率比檢定或始終有效的 p 值，不能重複套用一般的 t 檢定。"]
photo: {"l": "/assets/img/se-library/tech-continuous-delivery.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-continuous-delivery-s.webp", "sw": 480, "sh": 320, "alt": "住戶站在白色資源回收車旁，穿黃衣的清潔隊員正在收回收物", "cap": "台北市北寧路，住戶把回收物交給資源回收車。每次一點點，就不會堆成山", "by": "ThomasYehYeh", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Disposing_sorted_waste_to_garbage_truck_on_Beining_Road_20220726.jpg"}
related: [{"k": "人物", "t": "Jez Humble、David Farley", "u": "/education/software-engineering/people/humble-farley/", "d": "上線應該是一件無聊的小事。", "img": {"s": "/assets/img/se-library/person-humble-farley-s.webp", "sw": 480, "sh": 320, "alt": "啤酒廠裡的裝瓶線，一長串瓶子沿著輸送帶前進"}}, {"k": "書", "t": "Continuous Delivery", "u": "/education/software-engineering/books/continuous-delivery/", "d": "讓上線變成平常事，不用再挑半夜。", "m": "CD"}, {"k": "事故與故事", "t": "Knight Capital 的 45 分鐘", "u": "/education/software-engineering/events/knight/", "d": "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。", "img": {"s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗"}}]
sources: [{"t": "《Continuous Delivery》介紹", "u": "https://martinfowler.com/books/continuousDelivery.html"}]
aliases: ["Continuous Delivery"]
gl: [{"t": "主線", "d": "大家共同維護的那一條版本。壞了，所有人都會被卡住。"}, {"t": "部署", "d": "把程式裝到某個環境，讓它能在那裡跑。多半是指放到真的有人在用的地方。"}]
glp: [{"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "二分搜尋", "d": "每次看正中間，丟掉不可能的那一半，很快就找到。"}, {"t": "金絲雀發布", "d": "新版先給一小群人用，看指標沒有變差，再慢慢放大。"}, {"t": "序列檢定", "d": "一邊收資料一邊判斷的統計方法，會把「一直偷看」的影響算進去。"}, {"t": "p 值", "d": "先假設其實沒有差別，再算這時候看到這麼大或更大差距的機率。越小，越不像巧合；但它不是「這次結果是巧合」的機率。"}]
updated: "2026-12-23"
prev_item: {"t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/"}
next_item: {"t": "功能開關", "u": "/education/software-engineering/techniques/feature-flags/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
