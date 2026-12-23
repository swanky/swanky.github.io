---
kind: "art"
key: "art-paxos"
title: "Paxos Made Simple"
seo_title: "〈Paxos Made Simple〉：摘要只有一句：用白話講，它很簡單"
description: "摘要只有一句：用白話講，它很簡單。原版用虛構的希臘小島議會來講，很多人看不懂。這篇改用白話重講一次。"
year: "2001"
group: "大系統怎麼做"
by: "Leslie Lamport"
line: "摘要只有一句：用白話講，它很簡單。"
did: ["原版用虛構的希臘小島議會來講，很多人看不懂。這篇改用白話重講一次。"]
eg: ["五台機器要選出同一個答案，中途可能有機器壞掉。每個提案都有編號，過半數接受才算定案。提案的人要先問過半數的機器：被問到的機器答應，不再收編號更小的提案，也回報自己接受過什麼。", "有人接受過，就得改提其中編號最大的那一個。任兩群「過半數」一定有重疊，所以不會定出兩個答案。"]
deep: ["讀完兩篇再讀 Raft，會知道「好懂」是可以設計的，也知道作者覺得簡單和讀者覺得簡單差很多。"]
use: ["遇到「大家要講好同一件事」的問題，先問三件事：誰說的算數？要幾票？有人不見了怎麼辦？"]
related: [{"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "文章", "t": "Raft：好懂的共識演算法", "u": "/education/software-engineering/articles/raft/", "d": "原本的方法太難懂，他們重新設計了一個好懂的。", "m": "Raft"}, {"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}, {"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}]
plays: [{"t": "五個人投票，幾個人不見了還算數？", "u": "/education/software-engineering/play/vote/", "d": "有人當機、有人改口、有人說謊，票還算數嗎？", "w": "vote"}]
sources: [{"t": "全文", "u": "https://lamport.azurewebsites.net/pubs/paxos-simple.pdf"}]
updated: "2026-12-23"
prev_item: {"t": "The Protection of Information in Computer Systems", "u": "/education/software-engineering/articles/protection/"}
next_item: {"t": "Dynamo：Amazon 的高可用鍵值儲存", "u": "/education/software-engineering/articles/dynamo/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
