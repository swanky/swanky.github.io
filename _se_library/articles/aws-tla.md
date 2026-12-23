---
kind: "art"
key: "art-aws-tla"
title: "Use of Formal Methods at Amazon Web Services"
seo_title: "〈Use of Formal Methods at Amazon Web Services〉：測試抓不到的 bug"
description: "測試抓不到的 bug，用寫規格的方式抓到了。AWS 工程師用 TLA+ 描述 DynamoDB、S3 等系統的設計，讓電腦走遍各種順序，找出設計上的錯。"
year: "2014"
group: "大系統怎麼做"
by: "Chris Newcombe 等人"
line: "測試抓不到的 bug，用寫規格的方式抓到了。"
did: ["AWS 工程師用 TLA+ 描述 DynamoDB、S3 等系統的設計，讓電腦走遍各種順序，找出設計上的錯。"]
eg: ["Amazon 放檔案的雲端倉庫 S3，有一套搬資料的流程，用這個方法找到一個錯。工程師想好怎麼修，再檢查一次，發現修法本身也有錯。", "要學多久？他們說，從新人到很資深的工程師，都有人從零學起，兩三週就用出成果。"]
deep: ["DynamoDB 其中一個錯，要連續 35 步才會出現。人想不到，測試也很難碰到。"]
use: ["想像手機和電腦都會跳同一則通知。寫下一條「絕對不能發生」的規則，再想想：通知晚到、重複、漏掉的時候，這條規則還守得住嗎？"]
related: [{"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}, {"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "事故與故事", "t": "AWS S3 打錯一個參數", "u": "/education/software-engineering/events/s3/", "d": "本來只想關幾台，結果關掉一大片。", "img": {"s": "/assets/img/se-library/event-s3-s.webp", "sw": 480, "sh": 320, "alt": "一棟灰白色、沒有窗戶的機房"}}]
sources: [{"t": "全文", "u": "https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf"}]
gl: [{"t": "bug", "d": "程式裡的錯誤。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "AWS", "d": "Amazon 的雲端服務。"}, {"t": "雲端", "d": "租別人機房裡的電腦來用。"}]
updated: "2026-12-23"
prev_item: {"t": "Raft：好懂的共識演算法", "u": "/education/software-engineering/articles/raft/"}
next_item: {"t": "為什麼 Google 把幾十億行放在同一個倉庫", "u": "/education/software-engineering/articles/monorepo/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
