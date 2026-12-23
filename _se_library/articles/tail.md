---
kind: "art"
key: "art-tail"
title: "The Tail at Scale"
seo_title: "〈The Tail at Scale〉：機器夠多時，罕見的慢會變成常態"
description: "機器夠多時，罕見的慢會變成常態。說明為什麼大系統的速度由最慢的那一小群決定，並提出補救：同一個請求過一會兒再送一份給別台，誰先回用誰的。"
year: "2013"
group: "大系統怎麼做"
by: "Jeff Dean、Luiz André Barroso"
line: "機器夠多時，罕見的慢會變成常態。"
did: ["說明為什麼大系統的速度由最慢的那一小群決定，並提出補救：同一個請求過一會兒再送一份給別台，誰先回用誰的。"]
eg: ["Google 拿自家的資料庫試：讀一千個值，10 毫秒還沒回來的，就再問另一台。全部讀完要花的時間，每千次裡最慢的那一次，從 1,800 毫秒降到 74 毫秒，多送的請求只有 2%。"]
deep: ["不求消滅每一次變慢，而是讓整體容忍變慢。"]
use: ["下次覺得一個頁面很慢，先問：它同時在等幾個地方回來？等的越多，越容易被其中一個拖慢。"]
related: [{"k": "人物", "t": "Jeff Dean", "u": "/education/software-engineering/people/dean/", "d": "機器一多，壞掉就是日常；系統要替你處理。", "img": {"s": "/assets/img/se-library/person-dean-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Jeff Dean 坐著，雙手交握，深色背景"}}, {"k": "做法", "t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/", "d": "平均很好看，客人還是覺得慢。", "img": {"s": "/assets/img/se-library/tech-tail-latency-s.webp", "sw": 480, "sh": 320, "alt": "一輛藍色遊覽車停在路邊"}}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}]
plays: [{"t": "一百個人都準時的機率有多高？", "u": "/education/software-engineering/play/tail/", "d": "每個人一百次只遲到一次。先猜，再算。", "w": "tail"}]
sources: [{"t": "論文頁", "u": "https://research.google/pubs/the-tail-at-scale/"}, {"t": "全文 PDF", "u": "https://barroso.org/publications/TheTailAtScale.pdf"}]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
updated: "2026-12-23"
prev_item: {"t": "Dapper：Google 的分散式追蹤", "u": "/education/software-engineering/articles/dapper/"}
next_item: {"t": "Raft：好懂的共識演算法", "u": "/education/software-engineering/articles/raft/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
