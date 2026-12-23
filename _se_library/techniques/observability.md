---
kind: "tech"
key: "tech-observability"
title: "可觀測性"
seo_title: "可觀測性：出事時能問新問題，不用先改程式"
description: "出事時能問新問題，不用先改程式。程式主動送出三種訊號：數字（每分鐘幾筆）、紀錄（發生了什麼）、追蹤（一個請求經過哪些服務、各花多久）。"
year: "近十年普及"
group: "知道有沒有變好"
cell: 5
en: "Observability"
tag: "沒想過的問題也查得到"
line: "出事時能問新問題，不用先改程式。"
like: ["汽車儀表板只告訴你「引擎燈亮了」。可觀測性是打開引擎蓋，能一路問到是哪一條管子。"]
problem: ["監控畫面全綠，客服說有人報不了名。沒有一張圖表是為這個情況準備的。"]
did: ["程式主動送出三種訊號：數字（每分鐘幾筆）、紀錄（發生了什麼）、追蹤（一個請求經過哪些服務、各花多久）。OpenTelemetry 把送訊號的方式訂成共同標準，換分析工具不用重寫。"]
deep: ["監控回答「我事先想到的問題有沒有發生」，可觀測性要能回答「沒想到的問題是怎麼發生的」。數字告訴你什麼時候、哪裡開始變慢；紀錄和追蹤用同一個請求編號串起來，才能一路追到是哪一步。"]
myth: ["紀錄存得多不等於看得見。沒有編號的幾億行文字，出事時很難找到要的那一行。"]
when: ["一個請求會經過兩個以上的服務時最有感。單一小網站，先有錯誤通知就好。"]
today: ["agent 也要能被觀測：它讀了什麼、呼叫哪個工具、為什麼停下來。看不到過程，就只能相信它的自述。"]
pro: ["這個詞借自控制理論。Kalman 對線性系統 ẋ = Ax、y = Cx 的定義是：若能由有限時間的輸出反推初始狀態，系統就是可觀測的，條件是矩陣 [C; CA; …; CAⁿ⁻¹] 的秩為 n，n 是狀態的維數。軟體沒有這麼乾淨的判準，但精神相同：不加新程式，能不能只靠輸出分辨兩種不同的內部狀態？", "代價在基數：把使用者代號放進指標標籤，時間序列數量會相乘暴增。追蹤取樣是另一種取捨。開頭就用固定機率抽，估計整體比例時沒有系統性偏差，問題是罕見事件的樣本太少：十筆慢請求、每筆留 1%，全部漏掉的機率約 90%。等請求結束再挑慢的留下，除錯好用；要估整體時，每筆得按被留下的機率倒數加權，所以快的也要抽一些留著，還要記得抽的機率。快的要是一筆都沒留，光看紀錄，就再也算不出慢的占幾成。"]
photo: {"l": "/assets/img/se-library/tech-observability.webp", "lw": 960, "lh": 722, "s": "/assets/img/se-library/tech-observability-s.webp", "sw": 480, "sh": 320, "alt": "汽車儀表板，時速表和轉速表中間亮著紅色里程數和一個車子圖示", "cap": "儀表板告訴你車子怎麼了，不會告訴你是哪一條管子", "by": "János Korom Dr.", "lic": "CC BY-SA 2.0", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:2007_03_03_Otthon_005_(51102712537).jpg"}
related: [{"k": "事故與故事", "t": "Knight Capital 的 45 分鐘", "u": "/education/software-engineering/events/knight/", "d": "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。", "img": {"s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗"}}, {"k": "文章", "t": "Dapper：Google 的分散式追蹤", "u": "/education/software-engineering/articles/dapper/", "d": "替每個請求貼一張跟到底的號碼牌。", "m": "Dapper"}, {"k": "做法", "t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/", "d": "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。", "img": {"s": "/assets/img/se-library/tech-error-budget-s.webp", "sw": 480, "sh": 320, "alt": "斑駁的牆上掛著撕日曆，寫著 10 日星期五，旁邊貼著一張登記證"}}]
sources: [{"t": "OpenTelemetry：Observability primer", "u": "https://opentelemetry.io/docs/concepts/observability-primer/"}]
aliases: ["Observability"]
gl: [{"t": "監控", "d": "隨時記下系統的狀況，出問題時看得出來。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "取樣", "d": "只挑一部分來看，用它推估整體。"}]
updated: "2026-12-23"
prev_item: {"t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/"}
next_item: {"t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
