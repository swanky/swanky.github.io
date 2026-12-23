---
kind: "event"
key: "event-att"
title: "AT&T 長途電話大當機"
seo_title: "AT&T 長途電話大當機（1990）：程式裡一個字放錯位置"
description: "1990 年 1 月 15 日，AT&T 一台交換機（替電話接線的電腦）出了狀況，開始復原。跟它相連的交換機也一台接一台出錯、復原…"
year: "1990"
group: "大當機"
line: "程式裡一個字放錯位置，電話交換機就一台接一台倒。"
what: ["1990 年 1 月 15 日，AT&T 一台交換機（替電話接線的電腦）出了狀況，開始復原。跟它相連的交換機也一台接一台出錯、復原，故障就在整個長途電話網裡傳來傳去。"]
why: ["一台交換機停下來重新整理完，會把積著的電話送出去。鄰居收到第一通，就知道它好了，要記下來；還沒記完，不到百分之一秒，第二通又到了，程式就把資料寫壞，鄰居只好也停下來重新整理。", "等鄰居好了，又這樣害到下一個。每台跑的都是同一份程式，所以一台接一台倒。資料會寫壞，是因為一個放錯位置的字：break，意思是「跳出去」。", "照道理只該跳出裡面那一層，程式卻連外面那一層剩下的事也一起跳過了。"]
lesson: ["出錯的是「復原」用的程式，而且只有在復原途中又收到訊息才會發生。備用的機器準備再多，跑同一份程式，還是可能一起倒。"]
myth: ["「他們一定沒測試」不對。紀錄寫的是這版經過嚴格測試，只是沒測到那個時間差。"]
teach: ["考卷上寫「不會就跳過」，跳過的是這一小題，還是整個大題？要怎麼寫，才不會有兩種意思？"]
use: ["照片備份兩份，別都放在同一家。那一家出事，兩份會一起不見。"]
fact: {"n": "9 小時", "t": "經 AT&T 撥的長途電話，近一半沒接通"}
photo: {"l": "/assets/img/se-library/event-att.webp", "lw": 733, "lh": 1100, "s": "/assets/img/se-library/event-att-s.webp", "sw": 480, "sh": 320, "lp": "50% 32%", "alt": "一棟幾乎沒有窗戶的高樓，外牆是整片的石板", "cap": "紐約曼哈頓的 AT&T 長途交換大樓，2026 年拍", "by": "Ajay Suresh", "lic": "CC BY 4.0", "lic_url": "https://creativecommons.org/licenses/by/4.0/", "page": "https://commons.wikimedia.org/wiki/File:33_Thomas_Street_-_AT%26T_Long_Lines_Building_(55314000758).jpg"}
related: [{"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}, {"k": "事故與故事", "t": "Facebook 從網路上消失", "u": "/education/software-engineering/events/fb21/", "d": "網路一斷，連平常用來修它的工具也連不上。", "img": {"s": "/assets/img/se-library/event-fb21-s.webp", "sw": 417, "sh": 278, "alt": "Facebook、Instagram、WhatsApp 的流量圖，中間有五個多小時掉到幾乎是零"}}, {"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}]
plays: [{"t": "兩支手機時間不一樣，誰先留言？", "u": "/education/software-engineering/play/clock/", "d": "不看幾點，也能證明誰先誰後。", "w": "clock"}]
sources: [{"t": "事故分析", "u": "https://users.csc.calpoly.edu/~jdalbey/SWE/Papers/att_collapse"}, {"t": "RISKS Digest 1990 年同期報導", "u": "https://catless.ncl.ac.uk/Risks/9.62.html"}]
updated: "2026-12-23"
prev_item: {"t": "Morris 蠕蟲", "u": "/education/software-engineering/events/morris/"}
next_item: {"t": "愛國者飛彈的 0.34 秒", "u": "/education/software-engineering/events/patriot/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
