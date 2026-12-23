---
kind: "tech"
key: "tech-tdd"
title: "測試驅動開發"
seo_title: "測試驅動開發：先寫好怎樣算對，再動手寫程式"
description: "先寫好怎樣算對，再動手寫程式。Kent Beck 在 1990 年代末把它當成極限程式設計的一部分發展出來，2002 年寫成書。"
year: "1990 年代末"
group: "知道對不對"
cell: 3
en: "TDD"
tag: "先說怎樣算對，再動手"
line: "先寫好怎樣算對，再動手寫程式。"
like: ["先把籃框掛好再練投籃。框在那裡，每一球進不進，馬上知道。"]
problem: ["程式寫完才補測試，很容易照著現在的結果寫答案。程式本來就算錯，測試也跟著錯。"]
did: ["Kent Beck 在 1990 年代末把它當成極限程式設計的一部分發展出來，2002 年寫成書。"]
deep: ["挑一件它該做到的事，先寫成測試，跑一次，看到它真的失敗。再改程式，改到通過，最後把程式整理乾淨，換下一件。"]
myth: ["測試全過，只代表做到了你寫下的那幾件事。那幾件事是不是大家真的需要的，還是要拿給人用用看。"]
when: ["規則明確、會算錯的邏輯最划算。還在探索長相的畫面，先做出來看比較快。"]
today: ["先讓 AI 寫測試給你看，你確認這些例子就是你要的，再讓它寫程式，並規定它不准為了通過去改測試。"]
pro: ["證據要看它拿什麼跟什麼比。Nagappan 等人 2008 年研究微軟和 IBM 的四個團隊，採 TDD 的上線前缺陷密度比相近專案低 40% 至 90%，初期開發時間由主管估計多 15% 至 35%。這是個案比較，沒有隨機分派，IBM 那組比的還是單元測試做得零散的舊產品。", "Fucci 等人把 39 名專業人員的 82 筆過程紀錄放在一起分析，有先寫測試的，也有後寫的。步子小、節奏穩，和較好的品質與生產力有關；先寫或後寫，看不出明顯影響。這是觀察性研究，不是對照實驗，超過 85% 的差異還沒有解釋。所以 TDD 的好處可能多半來自節奏；順序的作用還沒看出來，也還沒被排除。"]
photo: {"l": "/assets/img/se-library/tech-tdd.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-tdd-s.webp", "sw": 480, "sh": 320, "lp": "45% 45%", "alt": "海邊一座水泥籃球架，籃框後面是海和藍天", "cap": "澎湖湖西一座廟旁的球場。籃框先在那裡，進沒進一看就知道", "by": "舟集 Toadboat", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Hsuchia_Zhenlin_Temple_(8)_Baseketball_court.jpg"}
related: [{"k": "人物", "t": "Kent Beck", "u": "/education/software-engineering/people/beck/", "d": "先列出要測的情況，一次只做一項。", "img": {"s": "/assets/img/se-library/person-beck-s.webp", "sw": 264, "sh": 330, "pos": "50% 22%", "alt": "Kent Beck 站在白板前，雙手交握"}}, {"k": "人物", "t": "Dan North", "u": "/education/software-engineering/people/north/", "d": "把「測試」換成「行為」，大家才知道要測什麼。", "img": {"s": "/assets/img/se-library/person-north-s.webp", "sw": 480, "sh": 320, "alt": "桌上放著一個名牌和它背後的磁鐵扣"}}, {"k": "書", "t": "Test-Driven Development", "u": "/education/software-engineering/books/tdd-by-example/", "d": "用測試把恐懼變成一次一小步。", "m": "TD"}, {"k": "文章", "t": "Augmented Coding: Beyond the Vibes", "u": "/education/software-engineering/articles/beck-aug/", "d": "用 AI 寫，但程式碼的品質還是要管。", "m": "AC"}, {"k": "書", "t": "A Philosophy of Software Design", "u": "/education/software-engineering/books/aposd/", "d": "好模組的介面很小，裡面做很多事。", "m": "PS"}, {"k": "書", "t": "Extreme Programming Explained", "u": "/education/software-engineering/books/xp-explained/", "d": "把有用的做法開到最大。", "m": "EP"}]
sources: [{"t": "Canon TDD", "u": "https://tidyfirst.substack.com/p/canon-tdd"}, {"t": "Martin Fowler：Test Driven Development", "u": "https://martinfowler.com/bliki/TestDrivenDevelopment.html"}]
aliases: ["TDD"]
glp: [{"t": "TDD", "d": "測試驅動開發。先寫一個會失敗的測試，再寫剛好讓它通過的程式，然後整理。"}, {"t": "缺陷密度", "d": "錯誤數除以程式的大小，例如每一千行有幾個錯。"}, {"t": "隨機分派", "d": "抽籤決定誰用哪一種做法，讓兩組原本的差別不會老是偏向同一邊。人少的時候，還是可能剛好不一樣。"}, {"t": "單元測試", "d": "自動檢查一小塊程式對不對的程式。"}, {"t": "觀察性研究", "d": "只記錄大家實際怎麼做、結果如何，沒有安排誰用哪一種做法。看得出有沒有關聯，很難斷定因果。"}]
updated: "2026-12-23"
prev_item: {"t": "依賴注入", "u": "/education/software-engineering/techniques/di/"}
next_item: {"t": "持續整合", "u": "/education/software-engineering/techniques/ci/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
