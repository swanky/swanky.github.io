---
kind: "tech"
key: "tech-feature-flags"
title: "功能開關"
seo_title: "功能開關：程式先上去，要不要打開另外決定"
description: "程式先上去，要不要打開另外決定。在程式裡放一個開關，沒打開的功能大家看不到。Pete Hodgson 2017 年的長文把開關分成四類：還沒做完先藏著的…"
year: "2017 整理"
group: "送上線"
cell: 4
en: "Feature flags"
tag: "上線和開放是兩件事"
line: "程式先上去，要不要打開另外決定。"
like: ["新燈先裝好、不插電。等大家都準備好，再按開關。"]
problem: ["功能做到一半不能上線，於是分支越放越久。真的上了又出錯，只能整包退回，連沒問題的部分一起退。"]
did: ["在程式裡放一個開關，沒打開的功能大家看不到。Pete Hodgson 2017 年的長文把開關分成四類：還沒做完先藏著的、做實驗比較的、出事時關掉的、依身分開放的。"]
deep: ["四類的壽命差很多。藏半成品的開關，幾天到幾週就該拆掉；出事用的多半在功能穩定後就拆，只留少數緊急關閉鈕；依身分開放的會留很久。混在一起管，最後沒有人知道哪些還能刪。"]
myth: ["開關不是免費的。每多一個，可能的組合就多一倍；忘了拆，就是債。Knight Capital 出事，原因之一就是拿舊開關來開新功能，而有一台伺服器還留著舊程式。"]
when: ["功能要分批開放，或想保留立刻關掉的能力時用。能直接小步上線的改動，不需要。"]
today: ["AI 做的功能先開給自己和幾個人用，看紀錄再放大。加開關的時候，同時寫下哪一天要拆。"]
pro: ["n 個獨立的布林開關有 2ⁿ 種組合，二十個就有 1,048,576 種。能不能全測，要看測一次多久：每種一毫秒，約十七分鐘；每種一分鐘，要連跑將近兩年。", "組合測試的研究發現，多數失效只牽涉一兩個參數。NIST 整理過五類系統自然發生的失效，牽涉兩個以內參數的占 62% 至 97%，最多的牽涉到六個；這是觀察到的紀錄，不是保證。所以常用涵蓋陣列，保證「任兩個開關的所有搭配」都測到，要跑的組數只隨 n 的對數成長，但仍會漏掉三個以上湊在一起才出現的錯。", "開關也有生命週期：Knight Capital 出事，原因之一就是把舊開關重新用在新功能上，而一台沒更新的伺服器還留著舊程式。"]
photo: {"l": "/assets/img/se-library/tech-feature-flags.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-feature-flags-s.webp", "sw": 480, "sh": 320, "alt": "白牆上一個圓形的老式扳動開關", "cap": "1950 年代做的電燈開關。線先接好，什麼時候亮由你決定", "by": "4028mdk09", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Lichtschalter_mechanisch.JPG"}
related: [{"k": "事故與故事", "t": "Knight Capital 的 45 分鐘", "u": "/education/software-engineering/events/knight/", "d": "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。", "img": {"s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗"}}, {"k": "人物", "t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/", "d": "重構是不改變行為，只讓內部更好改。", "img": {"s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊"}}, {"k": "做法", "t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/", "d": "一條固定的路，每個改動都走。", "img": {"s": "/assets/img/se-library/tech-continuous-delivery-s.webp", "sw": 480, "sh": 320, "alt": "住戶站在白色資源回收車旁，穿黃衣的清潔隊員正在收回收物"}}]
sources: [{"t": "Feature Toggles（2017）", "u": "https://martinfowler.com/articles/feature-toggles.html"}, {"t": "美國證管會對 Knight Capital 的行政命令（2013）", "u": "https://web.archive.org/web/20221221050046/https://www.sec.gov/litigation/admin/2013/34-70694.pdf"}]
aliases: ["Feature flags"]
gl: [{"t": "分支", "d": "岔出去的路。程式裡指「如果……就……」的岔路；版本控制裡指從主線分出去的一條修改路線。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}]
glp: [{"t": "布林", "d": "只有「是」和「否」兩種值。"}, {"t": "涵蓋陣列", "d": "一張挑過的測試清單。組數不多，卻保證任兩個設定的每種搭配都至少出現一次；想更嚴，也可以要求任三個。"}, {"t": "對數", "d": "問一個底數要連乘幾次，才會到某個數。底數是 2 時，一千約十次，一百萬約二十次，所以長得很慢。寫成 ln，是用約 2.718 當底數。"}]
updated: "2026-12-23"
prev_item: {"t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/"}
next_item: {"t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
