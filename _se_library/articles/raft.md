---
kind: "art"
key: "art-raft"
title: "Raft：好懂的共識演算法"
seo_title: "〈Raft：好懂的共識演算法〉：幾台機器怎麼同意同一份順序"
description: "原本的方法太難懂，他們重新設計了一個好懂的。幾台機器要同意同一份順序，過去大家讀 Paxos，很難懂。Raft 把問題拆成選領導者、複製日誌、安全性三塊。"
year: "2014"
group: "大系統怎麼做"
by: "Diego Ongaro、John Ousterhout"
line: "原本的方法太難懂，他們重新設計了一個好懂的。"
did: ["幾台機器要同意同一份順序，過去大家讀 Paxos，很難懂。Raft 把問題拆成選領導者、複製日誌、安全性三塊。"]
deep: ["作者安排 43 位修讀作業系統或分散式系統課程的學生學習兩種演算法。33 人在 Raft 測驗的表現較好。這只能說，在那樣的課堂上 Raft 比較好懂。換一群人、換一種教法，還不知道。"]
use: ["有人說自己的講法比較好懂，就問：有沒有找人考過？考的是誰？官網有互動動畫。"]
pro: ["Raft 有一條容易看漏的規則：組長不能只因為「舊任期的紀錄已經複製到多數」就宣告它已提交，必須等自己任期內有一筆紀錄被多數接受，舊的才一起算提交。論文圖 8 給出反例：舊任期的紀錄就算已經在多數節點上，仍可能被後來的組長覆蓋，太早宣告提交就等於弄丟承諾。", "新組長為什麼一定握有全部已提交的紀錄？用反證。假設任期 T 的組長提交了一筆自己任期的紀錄，後來卻有組長手上沒有它；挑任期最早的那一位，任期叫 U。接受這筆紀錄的多數，和選出 U 的多數，至少重疊一台，叫甲。甲一定是先收下這筆、才投票給 U：投了票，它就進入任期 U，不會再收任期 T 的訊息。T 到 U 之間的組長都有這筆，沒有人會叫甲刪掉，所以甲投票時還留著。", "甲只投給紀錄至少和自己一樣新的人：先比最後一筆的任期，任期相同再比誰長。任期相同時，U 的紀錄至少和甲一樣長；日誌匹配保證，兩份紀錄在同一位置任期相同，前面就完全相同，所以 U 也有這一筆。U 的最後一筆任期更高時，寫下那一筆的組長在 T 和 U 之間，手上一定有這筆紀錄；再用一次日誌匹配，U 也有。兩種情形都矛盾。更舊的紀錄排在這一筆前面，靠日誌匹配一起保住。"]
related: [{"k": "人物", "t": "John Ousterhout", "u": "/education/software-engineering/people/ousterhout/", "d": "好的模組，門很小，裡面很大。", "img": {"s": "/assets/img/se-library/person-ousterhout-s.webp", "sw": 480, "sh": 320, "alt": "長滿綠葉的山壁上有一個洞口，洞口前面站著一群人"}}, {"k": "文章", "t": "Paxos Made Simple", "u": "/education/software-engineering/articles/paxos/", "d": "摘要只有一句：用白話講，它很簡單。", "m": "PM"}, {"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}]
plays: [{"t": "五個人投票，幾個人不見了還算數？", "u": "/education/software-engineering/play/vote/", "d": "有人當機、有人改口、有人說謊，票還算數嗎？", "w": "vote"}]
sources: [{"t": "全文", "u": "https://raft.github.io/raft.pdf"}]
gl: [{"t": "日誌", "d": "照時間順序記下發生過什麼事的紀錄。"}, {"t": "作業系統", "d": "管理整台電腦的程式，例如 Windows、macOS、Android。"}, {"t": "分散式系統", "d": "很多台電腦靠互傳訊息一起完成工作。其中一台壞了，其他台可能還在動。"}, {"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}]
glp: [{"t": "提交", "d": "把這次修改正式存下來，從此算數。版本控制和資料庫都用這個詞。"}, {"t": "節點", "d": "網路上的一個點，可能是一台電腦，也可能是一支會跟別人傳訊息的程式。在樹狀圖裡，指一個分岔或末端。"}]
updated: "2026-12-23"
prev_item: {"t": "The Tail at Scale", "u": "/education/software-engineering/articles/tail/"}
next_item: {"t": "Use of Formal Methods at Amazon Web Services", "u": "/education/software-engineering/articles/aws-tla/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
