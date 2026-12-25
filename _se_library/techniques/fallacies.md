---
kind: "tech"
key: "tech-fallacies"
title: "分散式計算的八個錯誤假設"
kt: "分散式計算的｜八個錯誤假設"
seo_title: "分散式計算的八個錯誤假設：網路不可靠、不快、不安全，也不免費"
description: "網路不可靠、不快、不安全，也不免費。1994 年，Sun 的 Peter Deutsch 列出新手最常偷偷假設的事…"
year: "1990 年代"
group: "壞掉也撐得住"
en: "Fallacies of distributed computing"
line: "網路不可靠、不快、不安全，也不免費。"
like: ["傳訊息給朋友，遲遲沒有回音。他沒看到？看到了不想回？手機沒電？你從這一頭分不出來。"]
problem: ["程式在自己的電腦上出錯，通常會告訴你。隔著網路就多一種麻煩：對方可能已經做完了，回覆卻在半路不見。你只看到「等太久」，不知道該不該再送一次。"]
did: ["1994 年，Sun 的 Peter Deutsch 列出新手最常偷偷假設的事，其中幾條來自同事 Bill Joy 和 Dave Lyon；後來 James Gosling 補上第八條。", "八條是：網路可靠、傳送不花時間、頻寬用不完、網路很安全、連線方式不會變、只有一個管理員、傳資料不用錢、整個網路都用同一種設備。"]
deep: ["很多條都能對應到具體設計：逾時、重試、批次、加密。"]
when: ["任何一次跨網路的呼叫，包括呼叫模型。"]
today: ["模型 API 也是遠端服務：會慢、會斷、會變。沒設逾時的先補。"]
pro: ["核心是不確定性：在非同步網路裡，當機和很慢無法區分。Fischer、Lynch、Paterson 證明，就算每則訊息都正確送到，只要可能有一個節點當機，就沒有決定性的共識演算法能保證一定會結束。實務多半再假設網路遲早會恢復正常（部分同步），並配合逾時：不正常的期間可能做不出決定，但不會做出互相矛盾的決定。", "故障偵測器的理論把需要的能力講得更精準。◇S 有兩項保證：每個當機的節點，最後會被所有正常節點持續懷疑；從某一刻起，至少有一個正常節點不再被任何正常節點懷疑。送給正常節點的訊息最後都會到，又有過半數節點正常時，這就足以達成共識。◇S 本身在完全非同步的系統裡做不出來，它說清楚了時間假設到底換來什麼。"]
photo: {"l": "/assets/img/se-library/tech-fallacies.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來", "cap": "工人在修一條受損的海底電纜。訊息沒有回音，有時是半路的線斷了", "by": "The Castle Group", "lic": "CC BY 3.0", "lic_url": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Atlantic_City_Electric_Project.JPG"}
related: [{"k": "人物", "t": "James Gosling", "u": "/education/software-engineering/people/gosling/", "d": "同一份程式，要能在各種機器上跑。", "img": {"s": "/assets/img/se-library/person-gosling-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "James Gosling 穿黑色 T 恤，比著手勢說話"}}, {"k": "事故與故事", "t": "Facebook 從網路上消失", "u": "/education/software-engineering/events/fb21/", "d": "網路一斷，連平常用來修它的工具也連不上。", "img": {"s": "/assets/img/se-library/event-fb21-s.webp", "sw": 417, "sh": 278, "alt": "Facebook、Instagram、WhatsApp 的流量圖，中間有五個多小時掉到幾乎是零"}}, {"k": "做法", "t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/", "d": "平均很好看，客人還是覺得慢。", "img": {"s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "alt": "一輛藍色遊覽車停在路邊"}}, {"k": "人物", "t": "Bill Joy", "u": "/education/software-engineering/people/joy/", "d": "連線慢到畫面跟不上人，他就寫了一個指令很短的編輯器。", "img": {"s": "/assets/img/se-library/person-joy-s.webp", "sw": 321, "sh": 402, "pos": "50% 22%", "alt": "Bill Joy 坐在餐桌旁微笑，胸前掛著識別證"}}, {"k": "文章", "t": "The Tail at Scale", "u": "/education/software-engineering/articles/tail/", "d": "機器夠多時，罕見的慢會變成常態。", "m": "TS"}, {"k": "人物", "t": "Jeff Dean", "u": "/education/software-engineering/people/dean/", "d": "機器一多，壞掉就是日常；系統要替你處理。", "img": {"s": "/assets/img/se-library/person-dean-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Jeff Dean 坐著，雙手交握，深色背景"}}]
plays: [{"t": "一百個人都準時的機率有多高？", "u": "/education/software-engineering/play/tail/", "d": "每個人一百次只遲到一次。先猜，再算。", "w": "tail"}]
sources: [{"t": "The Eight Fallacies（James Gosling 網站收錄的原始清單）", "u": "https://nighthacks.com/jag/res/Fallacies.html"}, {"t": "維基", "u": "https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing"}, {"t": "Fischer、Lynch、Paterson：有一台會壞就無法保證達成共識（1985）", "u": "https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf"}, {"t": "Unreliable Failure Detectors（1996）", "u": "https://www.cs.utexas.edu/~lorenzo/corsi/cs380d/papers/p225-chandra.pdf"}]
aliases: ["Fallacies of distributed computing"]
gl: [{"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}, {"t": "加密", "d": "把內容打亂，只有拿到鑰匙的人才看得懂。"}, {"t": "API", "d": "程式和程式之間約定好的對話方式，像餐廳的菜單。"}]
glp: [{"t": "非同步網路", "d": "訊息會晚到多久，沒有任何上限。"}, {"t": "節點", "d": "網路上的一個點，可能是一台電腦，也可能是一支會跟別人傳訊息的程式。在樹狀圖裡，指一個分岔或末端。"}, {"t": "共識", "d": "幾台電腦選出同一個答案。答案得是有人提過的，選定就不反悔，而且遲早要選出來。"}, {"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}, {"t": "故障偵測器", "d": "負責猜「哪一台壞了」的零件。它可能先猜錯，之後再更正。"}]
updated: "2026-12-23"
prev_item: {"t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/"}
next_item: {"t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
