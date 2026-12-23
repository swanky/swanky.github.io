---
kind: "tech"
key: "tech-code-review"
title: "程式碼審查"
seo_title: "程式碼審查：比現在好，就可以過"
description: "比現在好，就可以過。這件事不新。1976 年，IBM 的 Michael Fagan 就把「一群人坐下來逐段找錯」寫成固定的步驟。"
year: "1970 年代起"
group: "知道對不對"
cell: 3
en: "Code review"
tag: "讓整體越來越好，不求完美"
line: "比現在好，就可以過。"
like: ["作文交出去前請同學看一眼。你自己看十遍都沒發現的錯字，他三秒就看到。"]
problem: ["有的團隊審查只是按個同意；有的為了命名來回十次，一個小改動卡一週。"]
did: ["這件事不新。1976 年，IBM 的 Michael Fagan 就把「一群人坐下來逐段找錯」寫成固定的步驟。今天多半改成在工具上看改動、直接留言，不用約時間開會。", "Google 把自己的審查標準公開。首要目的寫得很白：讓整份程式碼的健康度隨時間變好。2018 年的論文則分析了 900 萬筆審查過的改動，加上訪談和問卷，看審查實際在做什麼。"]
deep: ["這套標準同時顧兩頭。作者要能往前走，太難過關，大家就不想改善；審查者要守住底線，不讓品質一次少一點地流失。所以判斷句是「整體有沒有變好」，不是「有沒有更好的寫法」。"]
myth: ["審查不能取代測試，測試也不能取代審查。人除了找錯，還要看：這個改動該不該做、放在這裡對不對、下一個人看不看得懂。"]
when: ["進主線之前都要。依風險分深淺：改文案看一眼，改金額計算找兩個人看。"]
today: ["寫的人換成 AI，下一個塞住的可能就是審的人。規則類的交給機器先擋，人只看需要判斷的。", "沒有真的在看、只是按同意的那種審查，Thoughtworks 稱為 human-in-the-loop theater（做樣子的人工審核），列在警示。"]
pro: ["Bacchelli 和 Bird 2013 年研究微軟的審查：最多開發者把抓錯列為首要目的，但抽出 570 則留言來看，最多的是改善程式碼（29%），其次是想弄懂這次改動，談到缺陷的只有 14%，多半還是小的邏輯錯誤。知識傳遞、讓團隊知道彼此在做什麼，主要是從訪談和問卷看出來的好處。", "Google 2018 年分析九百萬筆經過審查的改動，修改行數的中位數是 24 行，整段審查時間的中位數不到四小時；論文引用先前的研究說，改動越大，有用的留言越少、等得越久。微軟的受訪者認為，最難的是看懂改動；Google 的論文也把看懂程式碼列為一大障礙。AI 讓產出的程式碼變多以後，這一步會不會成為瓶頸，要量審查時間和漏掉的缺陷才知道。"]
photo: {"l": "/assets/img/se-library/tech-code-review.webp", "lw": 960, "lh": 635, "s": "/assets/img/se-library/tech-code-review-s.webp", "sw": 480, "sh": 320, "alt": "美國獨立宣言的手寫草稿，好幾處字句被劃掉，上方補了新字", "cap": "美國獨立宣言的草稿：傑佛遜執筆，上面有富蘭克林改過的地方", "by": "Thomas Jefferson；局部擷取：Frank Schulenburg", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Declaration_of_Independence_draft_(detail_with_changes_by_Franklin).jpg", "noun": "圖"}
related: [{"k": "人物", "t": "Michael Fagan", "u": "/education/software-engineering/people/fagan/", "d": "程式還沒跑，就能先找出錯。", "img": {"s": "/assets/img/se-library/person-fagan-s.webp", "sw": 480, "sh": 320, "alt": "一台老式行印機正在印出整排文字"}}, {"k": "人物", "t": "Gerald Weinberg", "u": "/education/software-engineering/people/weinberg/", "d": "程式被挑毛病，不是人被挑毛病。", "img": {"s": "/assets/img/se-library/person-weinberg-s.webp", "sw": 480, "sh": 320, "alt": "從背後看，兩個人湊在一起看同一台筆電上的程式"}}, {"k": "書", "t": "Software Engineering at Google", "u": "/education/software-engineering/books/swe-at-google/", "d": "軟體工程，是把時間算進去的寫程式。", "m": "SE"}]
sources: [{"t": "Google：The Standard of Code Review", "u": "https://google.github.io/eng-practices/review/reviewer/standard.html"}, {"t": "Modern Code Review: A Case Study at Google（2018）", "u": "https://research.google/pubs/modern-code-review-a-case-study-at-google/"}, {"t": "Thoughtworks：Human-in-the-loop theater", "u": "https://www.thoughtworks.com/radar/techniques/human-in-the-loop-theater"}, {"t": "Fagan：Design and code inspections（1976）", "u": "https://www.ida.liu.se/~TDDC90/literature/lab-papers/fagan76.pdf"}]
aliases: ["Code review"]
gl: [{"t": "主線", "d": "大家共同維護的那一條版本。壞了，所有人都會被卡住。"}]
glp: [{"t": "中位數", "d": "一群數字從小排到大，站在正中間的那一個。個數是偶數時，通常取中間兩個的平均。"}]
updated: "2026-12-23"
prev_item: {"t": "持續整合", "u": "/education/software-engineering/techniques/ci/"}
next_item: {"t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
