---
kind: "play"
key: "play-tests"
title: "測了一千次都沒事，就安全了嗎？"
kt: "測了一千次都沒事，｜就安全了嗎？"
widget: "tests"
seo_title: "測了一千次都沒事，就安全了嗎？"
description: "一千次全部通過，只能說出事的機會大概不超過千分之三。自己拉次數，看能說到什麼程度。"
dig: "千分之三是怎麼算出來的"
hook: ["一座吊橋，一千個人走過都沒事。能說它很安全嗎？能說到什麼程度，其實算得出來。"]
play: ["先猜：測一千次都沒事，出事的機會最多還可能有多少？把它拉到 1,000 次看看。想說「低於千分之一」，又得測幾次？"]
idea: ["一千次全部通過，只能說「出事的機會大概不超過千分之三」。想說到千分之一，要連過約三千次；想說到十億分之一，要約三十億次，一次都不能錯。", "這樣算有兩個條件：每一次互不影響，情況也要和真的使用時一樣。真的吊橋會越走越舊，就不能照這樣算。"]
use: ["看到「試了一百次都沒問題」，拿 3 除以次數：3 ÷ 100，出事的機會還可能高到約 3%。前提是每一次互不影響，次數也要先講好，不能等看到喜歡的結果才停。"]
yet: ["測試、證明、上路以後的紀錄，各自只能說明一部分的安全。要怎麼合起來，才能說一套 AI 夠安全？到今天還沒有答案。"]
say: ["反過來想：假如平均每一百次會出錯三次，連續一百次都沒事的機會就不到 5%。所以真的看到一百次都沒事，就很難相信它有那麼常出錯。"]
core: ["先講好要測 n 次，每次互相獨立，失敗率固定是 p。一次都沒失敗時，p 的單側 95% 信賴上界是 U = 1 − 0.05^(1/n) ≈ 3 ÷ n。"]
proof: ["若真正的失敗率是 p，n 次全過的機率是 (1 − p)ⁿ。", "找出讓這個機率剛好剩 5% 的 p，叫它 U。真正的失敗率如果比 U 還高，看到全過的機會就不到 5%。上面畫面顯示的 U 一律往上進位，只留兩位有效數字。", "取對數，n ln(1 − U) = ln 0.05 ≈ −2.996。U 很小時 ln(1 − U) ≈ −U，所以 U ≈ 3 ÷ n。", "95% 說的是這套算法反覆用的成績。拿最保守的規則來看：全部通過就報 U，只要錯一次就乾脆報 100%。真正的失敗率不超過 U 時，兩種報法都蓋得住它；超過 U 時，只有碰巧全部通過才會報得太低，機會不到 5%。所以至少有 95% 的時候蓋得住。實務上錯了幾次不必報到 100%，可以用二項分布算出更精細的上界。", "它不保證「每 334 次最多錯一次」。就算失敗率剛好等於一千次算出的 U，接下來 334 次裡，仍有約 26% 的機會錯兩次以上。"]
more: ["Butler 和 Finelli 算過：如果標準是「執行十小時的任務，失敗機會十億分之一」，拿一套剛好達標的系統連續測，平均要一百一十四萬年才會等到第一次故障。想靠「全部通過」把 95% 的上界壓到這麼低，要測的時間還是它的三倍。這種等級的可靠度，光靠測試證明不了。", "那寫很多個版本互相投票呢？Knight 和 Leveson 請兩所大學的學生照同一份規格各寫各的，一共交出二十七個版本，每個都跑一百萬筆測試。單獨看都很可靠，一起出錯的次數卻遠高於「各錯各的」時該有的數量。投票還是有用，後續分析裡三個版本一組，失敗機率大約降到十分之一，只是不能當成互相獨立去算。", "請三個 AI 模型互相檢查時，也要先問：它們會不會一起錯？"]
open: [{"s": "還沒有答案", "d": "形式證明、測試、執行期監控、過去的使用紀錄，各自只說明一部分。怎麼把它們接起來，講清楚哪些風險已經排除、哪些還在、靠什麼看著？這是安全論證研究的難題，AI 系統讓它更急迫。"}]
related: [{"k": "事故與故事", "t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/", "d": "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。", "img": {"s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "alt": "Therac-25 放射治療機，病床旁立著巨大的機身"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}, {"k": "做法", "t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/", "d": "故意改壞程式，看測試抓不抓得到。", "img": {"s": "/assets/img/se-library/tech-mutation-property-s.webp", "sw": 480, "sh": 320, "alt": "樹下一座有大片玻璃的警衛亭"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}]
sources: [{"t": "Butler、Finelli：Infeasibility of Quantifying the Reliability（預印本）", "u": "https://ntrs.nasa.gov/api/citations/20040139817/downloads/20040139817.pdf"}, {"t": "Knight、Leveson：多版本程式的獨立性實驗（1986，論文摘要與短評）", "u": "https://www.kth.se/social/files/564df871f2765419e306178d/KnightLeveson.pdf"}, {"t": "Knight：同一批程式投票後的效果，NASA 進度報告（1986）", "u": "https://ntrs.nasa.gov/api/citations/19870002808/downloads/19870002808.pdf"}]
glp: [{"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "信賴上界", "d": "從抽樣結果估出來的上限。說「95%」，是指這套算法反覆用，至少有 95% 的時候蓋得住真正的數字。"}, {"t": "對數", "d": "問一個底數要連乘幾次，才會到某個數。底數是 2 時，一千約十次，一百萬約二十次，所以長得很慢。寫成 ln，是用約 2.718 當底數。"}, {"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "監控", "d": "隨時記下系統的狀況，出問題時看得出來。"}]
updated: "2026-12-23"
prev_item: {"t": "一百個人都準時的機率有多高？", "u": "/education/software-engineering/play/tail/"}
next_item: {"t": "兩支手機時間不一樣，誰先留言？", "u": "/education/software-engineering/play/clock/"}
og_image: "/assets/img/se-library/og/play.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "十個動手玩的軟體問題"
---
