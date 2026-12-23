---
kind: "tech"
key: "tech-example-mapping"
title: "用例子談需求"
seo_title: "用例子談需求：規則聽起來都懂，一舉例就知道誰想的不一樣"
description: "規則聽起來都懂，一舉例就知道誰想的不一樣。Dan North 在 2006 年介紹 BDD（行為驅動開發），把驗收條件寫成「假設某個情況，當某件事發生…"
year: "2006 起"
group: "想清楚要做什麼"
cell: 1
en: "BDD、Example Mapping"
tag: "二十五分鐘把一張單講清楚"
line: "規則聽起來都懂，一舉例就知道誰想的不一樣。"
like: ["「早點回家」是幾點？爸媽想的是九點，你想的是十一點。舉一個時間出來，馬上知道想的一不一樣。"]
problem: ["需求單寫著「額滿就關閉報名」，三個人點頭，心裡想的是三種做法。做完才發現。"]
did: ["Dan North 在 2006 年介紹 BDD（行為驅動開發），把驗收條件寫成「假設某個情況，當某件事發生，那麼應該看到什麼」。", "後來 Cucumber 團隊推廣 Example Mapping：用四種顏色的卡片開一場短會。"]
deep: ["黃卡寫這張單，藍卡寫規則，綠卡寫例子，紅卡寫現場沒人答得出來的問題。大約二十五分鐘。看卡片的形狀就知道狀況：藍卡太多，單子太大，要拆；紅卡太多，還不能開工。"]
myth: ["BDD 不是一套測試工具。沒有那場對話，只把測試寫成「假設、當、那麼」的句型，得到的是比較囉唆的測試。"]
when: ["牽涉到規則、金額、名額、權限的單都值得。改錯字、換顏色就不用。"]
today: ["綠卡上的例子原封不動貼給 AI 當驗收條件。你省下的，是它猜錯之後重做的那幾輪。"]
pro: ["例子是規格的取樣。五個「是或否」的條件有 32 種輸入，每一種各自決定「可以」或「不可以」；談妥十種不同的輸入後，還有 2²² 條（約四百萬）規則和它們全部相符。輸入沒有上限時，相符的規則有無限多條；規則可以是任何樣子時，只有把輸入全部列完，例子才唯一決定規則。如果已經知道是「滿幾歲才行」這種門檻，問到交界的兩邊就夠了。", "所以例子要挑位置：等價類劃分把輸入切成「行為應該相同」的區塊，邊界值分析在區塊交界取點。只談過 18 歲可以報名，還不知道差一天滿 18 歲的人行不行。", "要涵蓋所有情況，得把例子提升成全稱性質，例如「任何報名序列之後，成功人數 ≤ 名額」，再交給性質測試或模型檢查。前者用隨機輸入找反例，沒找到不代表沒有；後者多半在選定的有限範圍內全部走過一遍，保證也只到那個範圍。"]
photo: {"l": "/assets/img/se-library/tech-example-mapping.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆", "cap": "說「早點」，每個人心裡的鐘都不一樣", "by": "Szűcs László szucslaszlo", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Alarm_clock_on_a_chair_(Unsplash).jpg"}
related: [{"k": "人物", "t": "Dan North", "u": "/education/software-engineering/people/north/", "d": "把「測試」換成「行為」，大家才知道要測什麼。", "img": {"s": "/assets/img/se-library/person-north-s.webp", "sw": 480, "sh": 320, "alt": "桌上放著一個名牌和它背後的磁鐵扣"}}, {"k": "做法", "t": "規格驅動開發", "u": "/education/software-engineering/techniques/sdd/", "d": "先寫規格再讓 AI 寫程式，但「規格」有三種意思。", "img": {"s": "/assets/img/se-library/tech-sdd-s.webp", "sw": 480, "sh": 320, "alt": "藍底白字的建築藍圖標題欄，左下角框著一段英文"}}, {"k": "做法", "t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/", "d": "不要逼全公司共用同一個「客戶」。", "img": {"s": "/assets/img/se-library/tech-bounded-context-s.webp", "sw": 480, "sh": 320, "alt": "三個籃子並排，裝著綠色小果、蘋果和酪梨"}}, {"k": "做法", "t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/", "d": "故意改壞程式，看測試抓不抓得到。", "img": {"s": "/assets/img/se-library/tech-mutation-property-s.webp", "sw": 480, "sh": 320, "alt": "樹下一座有大片玻璃的警衛亭"}}]
sources: [{"t": "Introducing BDD（2006）", "u": "https://dannorth.net/blog/introducing-bdd/"}, {"t": "Introducing Example Mapping", "u": "https://cucumber.io/blog/bdd/example-mapping-introduction/"}]
aliases: ["BDD、Example Mapping"]
glp: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "取樣", "d": "只挑一部分來看，用它推估整體。"}, {"t": "模型檢查", "d": "把系統可能的走法和要守住的規則交給電腦，找有沒有哪一條走法會犯規。有的方法保證全部看過，有的只看到某個範圍。"}]
updated: "2026-12-23"
prev_item: {"t": "迭代與風險優先", "u": "/education/software-engineering/techniques/iterative/"}
next_item: {"t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
