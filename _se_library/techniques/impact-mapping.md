---
kind: "tech"
key: "tech-impact-mapping"
title: "影響地圖"
seo_title: "影響地圖 Impact Mapping 是什麼：先問要改變誰的什麼行為"
description: "先講好要改變誰的什麼行為，再談做什麼功能。Gojko Adzic 在 2012 年的書裡，把這件事畫成一張四層的圖：目標、誰、他的行為要怎麼變、我們做什麼。"
year: "2012"
group: "想清楚要做什麼"
cell: 1
en: "Impact mapping"
tag: "先問誰要做什麼不一樣的事"
line: "先講好要改變誰的什麼行為，再談做什麼功能。"
like: ["想讓弟弟早點睡，你買了一盞很貴的夜燈。可是他不睡，是在等爸爸下班。燈再漂亮也沒用。"]
problem: ["開會列出二十個功能，每一個都有人要。全部做完上線，還是沒有人說得出有沒有用，因為一開始就沒講過：做完之後，誰會開始做什麼不一樣的事。"]
did: ["Gojko Adzic 在 2012 年的書裡，把這件事畫成一張四層的圖：目標、誰、他的行為要怎麼變、我們做什麼。一層一層往下問，最後一層才輪到功能。", "每個功能都要掛在某個人的某個改變底下，掛不上去的先不做。"]
deep: ["圖上每一條線都是猜的。第一種猜測是「做了這個，他就會改變」，第二種是「他改變了，目標就會動」，上線以後要回來看這兩件事。原作者說得很直接：做出來的東西沒有帶來該有的改變，功能再正常也算失敗。"]
myth: ["拿現成的功能清單倒著填，再替每一個補上理由，畫出來的圖長得一樣，卻什麼都沒問到。「行為」那一層寫的是人做的事，例如「不能來的人，提早說」，不是「使用取消功能」。"]
when: ["要開一個新案子，或手上有一長串功能、不知道先做哪個的時候。改一行字、修一個錯，不用畫。"]
today: ["請 AI 列做法之前，先把目標和想改變的行為寫給它，列出來的才不會只是更多功能。再請它當反方：「做了這個，目標還是沒動，最可能是哪一條線猜錯了？」"]
pro: ["兩種猜測要分開驗。「做法會不會改變行為」可以隨機分組來試：2013 年，倫敦的一個醫療體系把提醒簡訊分成四種，隨機寄出：多寫一句沒來的代價、並附上電話的那一種，沒來的比例是 8.4%；收到原本那種簡訊的，是 11.1%。「行為會不會帶動目標」比較難，目標常常同時受好幾件事影響，至少要先量好做之前的數字。", "整條線要成立，兩種猜測都得對。假設兩件事互不影響，各有七成把握，兩個都對的機會只剩四成九。先試哪一條？挑最沒把握、又最便宜試的那一條。", "第二層不只寫會幫忙的人。官方說明列的問題裡，有一題是「誰會擋住這件事」。這些人也要上圖，他們的行為一樣能讓目標達不到。"]
photo: {"l": "/assets/img/se-library/tech-impact-mapping.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-impact-mapping-s.webp", "sw": 480, "sh": 320, "lp": "58% 50%", "alt": "木桌上攤著一張白紙，貼了黃色和粉紅色的便利貼，幾隻手正在移動紙片，旁邊有筆和手搖飲", "cap": "2019 年一場影響地圖聚會的桌面。「同領域專家」寫的是誰，「經驗分享」「介紹新工作」寫的是希望他做的事", "by": "史旺基", "lic": "本站拍攝", "page": "https://www.flickr.com/photos/swanky-hsiao/48108964622/", "real": true}
related: [{"k": "做法", "t": "使用者故事地圖", "u": "/education/software-engineering/techniques/story-mapping/", "d": "每一步都先有最簡單的一張，才走得到最後。", "img": {"s": "/assets/img/se-library/tech-story-mapping-s.webp", "sw": 480, "sh": 320, "alt": "博物館大廳裡，一副很長的恐龍骨架側面，從頭到尾的脊椎連成一線"}}, {"k": "做法", "t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/", "d": "規則聽起來都懂，一舉例就知道誰想的不一樣。", "img": {"s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆"}}, {"k": "書", "t": "Inspired", "u": "/education/software-engineering/books/inspired/", "d": "做之前先確認值得做。", "m": "I"}]
sources: [{"t": "Impact Mapping：Drawing impact maps", "u": "https://www.impactmapping.org/drawing.html"}, {"t": "Impact Mapping：About（沒有帶來改變的成果，算失敗）", "u": "https://www.impactmapping.org/about.html"}, {"t": "Gojko Adzic《Impact Mapping》（2012）", "u": "https://www.impactmapping.org/book.html"}, {"t": "PLOS ONE：簡訊寫上沒來的代價，沒來看診的人比較少（2015）", "u": "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0137306"}]
aliases: ["Impact mapping"]
updated: "2026-12-24"
next_item: {"t": "事件風暴", "u": "/education/software-engineering/techniques/event-storming/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
