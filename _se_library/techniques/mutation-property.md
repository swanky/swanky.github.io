---
kind: "tech"
key: "tech-mutation-property"
title: "性質測試與變異測試"
seo_title: "性質測試與變異測試：故意改壞程式，看測試抓不抓得到"
description: "故意改壞程式，看測試抓不抓得到。兩種做法從兩邊補洞。2000 年的 QuickCheck 讓你寫「永遠該成立的性質」，工具自動產生大量隨機輸入去找反例。"
year: "1970 年代、2000"
group: "知道對不對"
cell: 3
en: "Property-based、Mutation testing"
tag: "測試自己也要被測試"
line: "故意改壞程式，看測試抓不抓得到。"
like: ["想知道警衛有沒有認真看門，就派朋友假扮小偷。抓不到，問題就在警衛。"]
problem: ["覆蓋率九成，上線還是出事。原來有些測試只是把程式跑過一遍，什麼都沒檢查。"]
did: ["兩種做法從兩邊補洞。2000 年的 QuickCheck 讓你寫「永遠該成立的性質」，工具自動產生大量隨機輸入去找反例。", "變異測試從 1970 年代就有人研究：在程式裡放進小錯誤，看測試會不會失敗。Google 2018 年的論文說明怎麼只對有改動的程式碼做，讓它在大公司也跑得動。"]
deep: ["「清單倒過來兩次，要和原本一樣」，就是一條永遠該成立的性質。變異測試則是偷偷把「大於」改成「大於等於」，看測試會不會叫。都沒叫，先確認這個改動真的有差；有差卻沒人叫，就知道少了哪一個測試。"]
myth: ["覆蓋率高不等於測得好。它只說這一行有跑到，沒說有人檢查結果。"]
when: ["計算、金額、名額、權限這類錯了很貴的邏輯。變異測試很花時間，挑重要的模組，或只跑剛改的部分。"]
today: ["AI 一口氣就能產生幾百個測試，看起來很安心。變異測試正好拿來驗這些測試有沒有用，Thoughtworks 在 2026 年 11 月把它列為「採用」，意思是已經證明夠成熟。"]
pro: ["變異測試的理論基礎有兩個假設：程式設計師寫的程式離正確很近（稱職程式設計師假設），以及能抓到簡單錯誤的測試多半也抓得到複合錯誤（耦合效應）。有些變異改了文字，行為卻和原程式一樣，任何測試都殺不掉。任給一支程式和一個變異體，要判斷兩者是否等價，一般情況下不可判定；所以變異分數 =（殺死數）÷（總數 − 等價數）的分母往往只能估，看分數前要先問工具怎麼處理等價變異。", "性質測試的關鍵則在「縮小」：找到失敗輸入後，自動化簡成人看得懂的反例。實務工具多半只做局部搜尋，得到的是照它的規則縮不下去的反例，未必是最小的一個。"]
photo: {"l": "/assets/img/se-library/tech-mutation-property.webp", "lw": 960, "lh": 719, "s": "/assets/img/se-library/tech-mutation-property-s.webp", "sw": 480, "sh": 320, "alt": "樹下一座有大片玻璃的警衛亭", "cap": "澳洲坎培拉一座警衛亭。有沒有人認真看門，要派人去試才知道", "by": "Nick-D", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Guard_booth_outside_the_South_African_High_Commission_in_Canberra_December_2013.jpg"}
related: [{"k": "做法", "t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/", "d": "先寫好怎樣算對，再動手寫程式。", "img": {"s": "/assets/img/se-library/tech-tdd-s.webp", "sw": 480, "sh": 320, "alt": "海邊一座水泥籃球架，籃框後面是海和藍天"}}, {"k": "做法", "t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/", "d": "規則聽起來都懂，一舉例就知道誰想的不一樣。", "img": {"s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆"}}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
plays: [{"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "QuickCheck（2000）", "u": "https://www.cs.tufts.edu/~nr/cs257/archive/john-hughes/quick.pdf"}, {"t": "State of Mutation Testing at Google", "u": "https://research.google/pubs/state-of-mutation-testing-at-google/"}]
aliases: ["Property-based、Mutation testing"]
gl: [{"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}]
glp: [{"t": "耦合", "d": "兩塊程式互相牽動的程度。改一邊，另一邊也得改，就是耦合高。"}, {"t": "不可判定", "d": "已經證明，沒有任何程式能對每個輸入都停下來，而且都答對「是」或「否」。"}]
updated: "2026-12-23"
prev_item: {"t": "程式碼審查", "u": "/education/software-engineering/techniques/code-review/"}
next_item: {"t": "形式化方法", "u": "/education/software-engineering/techniques/formal-methods/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
