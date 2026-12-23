---
kind: "tech"
key: "tech-strangler-fig"
title: "絞殺榕：慢慢換掉舊系統"
kt: "絞殺榕：｜慢慢換掉舊系統"
seo_title: "絞殺榕：慢慢換掉舊系統：新的長在舊的外面，一塊一塊接手"
description: "新的長在舊的外面，一塊一塊接手。Fowler 2001 年在澳洲雨林看到絞殺榕，種子在大樹上發芽，慢慢往下長，最後自己站得住。"
year: "2004 前後"
group: "寫出來，還要改得動"
cell: 2
en: "Strangler Fig"
tag: "不要一次重寫"
line: "新的長在舊的外面，一塊一塊接手。"
like: ["老房子邊住邊翻修。先蓋好新廚房，確定水電都通，才拆舊廚房。"]
problem: ["舊系統沒人敢動，於是提案重寫。兩年過去，新的還沒追上舊的功能，舊的又多了兩年的需求。"]
did: ["Fowler 2001 年在澳洲雨林看到絞殺榕，種子在大樹上發芽，慢慢往下長，最後自己站得住。幾年後他用這個畫面描述汰換舊系統的做法。"]
deep: ["在舊系統前面放一層轉接，所有請求先經過它。挑一個小功能做新的，把那條路轉過去，舊的先留著；沒問題，再換下一個。任何時候停下來，手上都是能用的系統。"]
myth: ["這不是把舊程式逐行翻成新語言。換的過程要順便問，這個功能還有沒有人用。"]
when: ["舊系統還在賺錢、又不能停機時最適合。很小的系統，直接重寫可能更快。"]
today: ["AI 很會讀舊程式碼，讓它先列出「這段現在實際做了什麼」，寫成測試，再換新的。跳過這步，沒寫在文件裡的規則會跟著舊系統一起消失。"]
pro: ["難的是過渡期的雙寫。先寫舊庫再寫新庫，中間當機就不一致，而且兩邊的寫入順序可能不同。常見做法是只留一個寫入點，再用變更資料擷取（CDC）讓新庫重播舊庫的變更。變更若經過 Kafka 這類訊息佇列，就只保證同一個分割區內照順序，跨表、跨分割區就不保證照提交順序；故障後還可能重送，所以套用變更要冪等；舊的變更要是晚到，還得比對版本或順序，免得把新資料蓋回去。切換前也要確認新庫已經追上。", "再用影子流量比對：對同一個請求比較 old(x) 與 new(x)。時間戳、亂數會造成假的差異，可以讓兩份舊版互比，先量出雜訊；會寫入資料的請求，要先隔離副作用。沒看到差異，只代表抽到的流量沒有差異，罕見路徑還是要另外測。"]
photo: {"l": "/assets/img/se-library/tech-strangler-fig.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-strangler-fig-s.webp", "sw": 480, "sh": 320, "alt": "粗大的樹根從上面垂下來，包住一座石造廟門", "cap": "吳哥的塔遜寺（Ta Som），樹根沿著石門往下長，一點一點把它包住", "by": "Tbachner", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Angkor_2005_4.JPG", "lp": "50% 40%"}
related: [{"k": "人物", "t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/", "d": "重構是不改變行為，只讓內部更好改。", "img": {"s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊"}}, {"k": "書", "t": "Working Effectively with Legacy Code", "u": "/education/software-engineering/books/legacy-code/", "d": "先想辦法讓它測得到，再改。", "m": "WE"}, {"k": "文章", "t": "Things You Should Never Do, Part I", "u": "/education/software-engineering/articles/rewrite/", "d": "舊程式裡醜醜的那幾行，是以前修過的 bug。", "m": "TY"}, {"k": "做法", "t": "冪等", "u": "/education/software-engineering/techniques/idempotency/", "d": "同一件事送兩次，效果和送一次一樣。", "img": {"s": "/assets/img/se-library/tech-idempotency-s.webp", "sw": 480, "sh": 320, "alt": "電梯按鈕面板，0 樓亮著綠燈，負 2 樓亮著藍燈"}}]
sources: [{"t": "Martin Fowler：Strangler Fig", "u": "https://martinfowler.com/bliki/StranglerFigApplication.html"}, {"t": "Apache Kafka：Introduction", "u": "https://kafka.apache.org/intro"}]
aliases: ["Strangler Fig"]
glp: [{"t": "佇列", "d": "排隊等著被處理的一串工作。"}, {"t": "分割區", "d": "把一長串訊息分成幾條，交給不同機器處理。同一條裡照順序，不同條之間不保證。"}, {"t": "提交", "d": "把這次修改正式存下來，從此算數。版本控制和資料庫都用這個詞。"}, {"t": "冪等", "d": "同一件事做很多次，效果和做一次一樣。"}, {"t": "副作用", "d": "程式除了算出結果，還動到外面的東西，例如寫檔案、改資料庫、寄信。"}]
updated: "2026-12-23"
prev_item: {"t": "先單體，再談微服務", "u": "/education/software-engineering/techniques/microservices/"}
next_item: {"t": "六角架構", "u": "/education/software-engineering/techniques/hexagonal/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
