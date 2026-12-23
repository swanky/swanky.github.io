---
kind: "event"
key: "event-knight"
title: "Knight Capital 的 45 分鐘"
seo_title: "Knight Capital 的 45 分鐘（2012）：舊程式沒刪、更新漏了一台"
description: "2012 年 8 月 1 日早上，股市一開盤，美國券商 Knight Capital 的下單系統就開始不停買賣。"
year: "2012"
group: "大當機"
line: "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。"
what: ["2012 年 8 月 1 日早上，股市一開盤，美國券商 Knight Capital 的下單系統就開始不停買賣。約 45 分鐘裡成交了將近四億股，公司賠掉四億多美元。"]
why: ["程式裡常有「開關」：改一個設定，就能打開或關掉某個功能。團隊加新功能時，拿了一個舊開關來用。八台伺服器有一台漏裝新版，那台身上還留著很久以前停用、卻沒刪掉的下單程式。", "開關一打開，舊程式就醒了。它本來會數「已經買賣了多少」，數夠就停；可是負責數的那一段 2005 年被搬走，搬完沒有人再測過，所以它只會一直下單。", "開盤前，系統其實已經寄出 97 封郵件說有地方不對，但沒有人及時處理。"]
lesson: ["那 97 封信沒有被設計成正式的警報。警告要送到當下能處理的人手上，還要寫清楚現在該做什麼。"]
myth: ["「都怪漏裝的那一台」只對了一部分。舊程式還叫得動、裝完沒有別人再核對一次、出現異常沒有人及時處理，都讓事故有機會擴大。"]
teach: ["假設那天早上輪到你值班，還不知道哪裡有問題，開盤前只來得及多檢查一件事。你會檢查什麼？"]
ans: ["逐台核對版本，抓得到那一台。只看「測試有沒有通過」抓不到：測的是新版程式，問題卻在沒裝新版的那台。也可以換個方向，先訂好上限，買賣超過就自動停。這樣找不出是哪一台，但能早點停下來。"]
use: ["幾個人分頭改同一份檔案時，問「大家都更新了嗎」沒什麼用，忘了更新的人也會說有。看每一份的最後修改時間，才抓得到。"]
note: "成交超過 3.97 億股。賠掉的錢，公司一開始說約 4.4 億美元，美國管股市的機關（證管會）2013 年的命令寫的是超過 4.6 億美元。被叫醒的舊程式叫 Power Peg。"
fact: {"n": "45 分鐘", "t": "成交將近四億股，賠掉四億多美元"}
photo: {"l": "/assets/img/se-library/event-knight.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗", "cap": "紐約證券交易所的交易大廳，2008 年拍，比出事早四年", "by": "Ryan Lawler", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:NYSE127.jpg", "lp": "50% 50%"}
related: [{"k": "做法", "t": "功能開關", "u": "/education/software-engineering/techniques/feature-flags/", "d": "程式先上去，要不要打開另外決定。", "img": {"s": "/assets/img/se-library/tech-feature-flags-s.webp", "sw": 480, "sh": 320, "alt": "白牆上一個圓形的老式扳動開關"}}, {"k": "做法", "t": "可觀測性", "u": "/education/software-engineering/techniques/observability/", "d": "出事時能問新問題，不用先改程式。", "img": {"s": "/assets/img/se-library/tech-observability-s.webp", "sw": 480, "sh": 320, "alt": "汽車儀表板，時速表和轉速表中間亮著紅色里程數和一個車子圖示"}}, {"k": "書", "t": "Release It!", "u": "/education/software-engineering/books/release-it/", "d": "為正式環境設計，不是為通過測試設計。", "m": "RI"}]
sources: [{"t": "美國證管會（管股市的政府機關）公布的調查結果（2013）", "u": "https://www.sec.gov/newsroom/press-releases/2013-222"}, {"t": "維基：Knight Capital Group", "u": "https://en.wikipedia.org/wiki/Knight_Capital_Group"}, {"t": "Knight 2012 年第三季財報（4.611 億美元）", "u": "https://www.sec.gov/Archives/edgar/data/1060749/000119312512425350/d425406dex991.htm"}]
gl: [{"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}]
updated: "2026-12-23"
prev_item: {"t": "第一屆 DevOpsDays", "u": "/education/software-engineering/events/devopsdays/"}
next_item: {"t": "HealthCare.gov 上線", "u": "/education/software-engineering/events/hcgov/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
