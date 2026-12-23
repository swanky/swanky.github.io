---
kind: "person"
key: "person-lamport"
title: "Leslie Lamport"
seo_title: "Leslie Lamport：先把問題寫清楚，再寫解法"
description: "他在 1978 年的論文說明，沒有共同時鐘時怎麼排出事件的先後。後來又做了 TLA+，一種描述系統行為的語言。"
year: "1978 起"
group: "把資料接起來的人"
cell: 3
tag: "很多台電腦，誰先誰後"
line: "先把問題寫清楚，再寫解法。"
problem: ["兩台電腦各有各的時鐘，誰先下單？訊息可能遲到，機器可能中途壞掉。這種錯很少出現，一出現就很難重現。"]
did: ["他在 1978 年的論文說明，沒有共同時鐘時怎麼排出事件的先後。後來又做了 TLA+，一種描述系統行為的語言。", "先選一個檢查得完的模型範圍，工具就會把裡面各種可能的順序走一遍，找出會出事的那一種。"]
deep: ["關鍵是分清「先後」和「時間」。同一台機器上的事，照發生的順序排；送出一則訊息，一定早於收到它。這兩種關係可以一路串下去。串不起來的兩件事，就分不出誰先誰後，系統得自己訂規則。最後一席同時來了兩個人，考的就是這一題。"]
myth: ["TLA+ 檢查的是設計，不是程式碼。設計對了，寫的時候還是可能寫錯。"]
today: ["他在 1978 年寫過一頁短文，題目就叫〈先說問題，再說解法〉，後來補了一句：把「說解法」換成「寫程式」，就是改善軟體的實用配方。給 AI 的第一段話也可以照這個順序寫。"]
pro: ["1978 年的論文不只有邏輯時鐘。它還指出：每台副本若從相同狀態開始，依同一個全序執行同一批命令，而且每一步的結果只由狀態和命令決定，最後狀態就會相同。這就是狀態機複寫，後來 Paxos、Raft、區塊鏈都在解「怎麼對這個順序取得共識」。", "難處在於何時能執行下一筆：要先確定不會再收到更早的命令。論文的做法得聽到每個節點的消息，所以一個節點當機，全部都得停；容忍當機要靠後來的共識演算法。", "系統外的先後，例如先打電話、對方才下單，邏輯時鐘看不到，論文改用實體時鐘：時鐘只往前走、彼此差距小於 ε、漂移率小於 κ、訊息最快也要 μ 才到，只要 ε/(1−κ) ≤ μ，就不會排錯。"]
photo: {"l": "/assets/img/se-library/person-lamport.webp", "lw": 377, "lh": 480, "s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤", "by": "Leslie Lamport", "lic": "作者允許自由使用", "page": "https://commons.wikimedia.org/wiki/File:Leslie_Lamport.jpg"}
ai_view: {"when": "2025 年 3 月", "kind": "報導", "say": "他主張寫程式碼之前，先別管細節，把問題的骨架想清楚。有人問，這種思考能不能乾脆外包給機器？他說自己沒有深入研究 AI，但看法是：AI 解的是大家不知道怎麼解的問題，做法是寫出大家看不懂的程式。", "t": "The New Stack：Lamport 談寫程式前先想清楚", "u": "https://thenewstack.io/tla-creator-leslie-lamport-programmers-need-abstractions/"}
related: [{"k": "做法", "t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/", "d": "有些錯，人想不到，測試也碰不到。", "img": {"s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子"}}, {"k": "文章", "t": "Paxos Made Simple", "u": "/education/software-engineering/articles/paxos/", "d": "摘要只有一句：用白話講，它很簡單。", "m": "PM"}, {"k": "文章", "t": "Raft：好懂的共識演算法", "u": "/education/software-engineering/articles/raft/", "d": "原本的方法太難懂，他們重新設計了一個好懂的。", "m": "Raft"}, {"k": "事故與故事", "t": "AT&T 長途電話大當機", "u": "/education/software-engineering/events/att/", "d": "程式裡一個字放錯位置，電話交換機就一台接一台倒。", "img": {"s": "/assets/img/se-library/event-att-s.webp", "sw": 480, "sh": 320, "alt": "一棟幾乎沒有窗戶的高樓，外牆是整片的石板"}}, {"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}]
plays: [{"t": "兩支手機時間不一樣，誰先留言？", "u": "/education/software-engineering/play/clock/", "d": "不看幾點，也能證明誰先誰後。", "w": "clock"}, {"t": "五個人投票，幾個人不見了還算數？", "u": "/education/software-engineering/play/vote/", "d": "有人當機、有人改口、有人說謊，票還算數嗎？", "w": "vote"}]
sources: [{"t": "Lamport 自己整理的著作清單與說明", "u": "https://lamport.azurewebsites.net/pubs/pubs.html"}, {"t": "The New Stack：Lamport 談寫程式前先想清楚", "u": "https://thenewstack.io/tla-creator-leslie-lamport-programmers-need-abstractions/"}]
aliases: ["蘭波特"]
glp: [{"t": "副本", "d": "同一份資料放在另一台機器上的拷貝。"}, {"t": "全序", "d": "任兩件事都排得出先後。"}, {"t": "狀態機複寫", "d": "每台電腦從同樣的起點、照同樣的順序做同樣的事，而且每一步都不靠運氣，結果就會一樣。"}, {"t": "共識", "d": "幾台電腦選出同一個答案。答案得是有人提過的，選定就不反悔，而且遲早要選出來。"}, {"t": "節點", "d": "網路上的一個點，可能是一台電腦，也可能是一支會跟別人傳訊息的程式。在樹狀圖裡，指一個分岔或末端。"}, {"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}]
updated: "2026-12-23"
prev_item: {"t": "Jim Gray", "u": "/education/software-engineering/people/gray/"}
next_item: {"t": "Tim Berners-Lee", "u": "/education/software-engineering/people/berners-lee/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
