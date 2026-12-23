---
kind: "tech"
key: "tech-formal-methods"
title: "形式化方法"
seo_title: "形式化方法：有些錯，人想不到，測試也碰不到"
description: "有些錯，人想不到，測試也碰不到。AWS 的工程師從 2011 年起用 TLA+ 描述關鍵系統的設計，再選一個檢查得完的範圍，例如三台伺服器、有限的請求數…"
year: "2011 起在 AWS"
group: "知道對不對"
cell: 3
en: "TLA+、模型檢查"
tag: "寫程式前先把設計跑過"
line: "有些錯，人想不到，測試也碰不到。"
like: ["棋類程式可以把每一種走法都看過一遍。形式化方法就是對你的系統做同樣的事。"]
problem: ["三台機器同時工作、互相備份，其中一台在最糟的時刻斷線又回來。這種順序一年遇到一次，遇到就掉資料。"]
did: ["AWS 的工程師從 2011 年起用 TLA+ 描述關鍵系統的設計，再選一個檢查得完的範圍，例如三台伺服器、有限的請求數，讓工具把這個範圍裡的各種順序走一遍。", "2014 年的文章寫到，DynamoDB 有個可能掉資料的錯，在模型裡最短也要 35 個高階步驟才會出現，先前的設計審查、程式審查和測試都沒抓到。"]
deep: ["你寫的是規則：系統有哪些狀態、可以怎麼變、什麼事絕對不能發生。工具負責在你選的範圍裡窮舉。範圍以外的情況、程式和模型寫得不一樣的地方，它看不到。", "AWS 內部介紹它時不說「證明」，改說「可以徹底測試的虛擬碼」，工程師比較願意試。"]
myth: ["它不是學術玩具，也不是萬靈丹。模型裡沒寫到的情況，它不會替你想到。"]
when: ["並行、分散式、錢和權限的核心流程。一般的表單和報表，用例子和測試就夠。"]
today: ["AI 可以幫忙起草這類模型，門檻低了不少。「什麼事絕對不能發生」還是得由你寫。"]
pro: ["安全性說壞事永遠不發生；一旦違反，拿一段有限的執行紀錄就能指出來。活性說好事終究發生；任何有限的過程都還有機會補上，所以反例必須是無限的過程。很多規格兩者都不是，而是兩者的組合。Alpern 和 Schneider 證明，凡是能用一組無限執行序列描述的性質（程式停了，就當它一直重複最後的狀態），都是一個安全性和一個活性的交集。", "模型檢查的敵人是狀態爆炸：n 個各有 k 個狀態的元件，最多有 kⁿ 種組合，常用對稱化簡、偏序化簡和抽象來對付。要涵蓋任意大小的系統，常見做法是找歸納不變量，再交給 TLAPS、Rocq（原名 Coq）、Lean、Isabelle 這類證明工具。", "seL4 核心用 Isabelle/HOL 證明 C 程式符合抽象規格；2009 年的證明假設編譯器、組合語言、開機程式、快取管理與硬體都正確，後來部分設定已延伸到機器碼。", "檢查證明的工具自己也要信得過。2026 年 7 月，有人發現 Lean 的核心對巢狀歸納型別少做一項檢查，能讓它接受「假」的證明，也就能證明任何事。有一份考拉茲猜想的「反證」就是這樣通過的；另一套獨立寫的檢查器 nanoda，舊版也因為不相干的漏洞放行了。這是實作的錯，不是 Lean 的理論有洞，回報後一小時就送出修正。Lean 作者的結論是：用另一套再驗一次仍然有用，這次要兩邊各有一個漏洞才騙得過；只是兩邊都要用最新版。"]
photo: {"l": "/assets/img/se-library/tech-formal-methods.webp", "lw": 960, "lh": 677, "s": "/assets/img/se-library/tech-formal-methods-s.webp", "sw": 480, "sh": 320, "alt": "棋盤上只剩四顆西洋棋子", "cap": "棋子越少，越有機會把每一種走法都看過一遍", "by": "che (production: Nolanus, lighting assistance: Danny B.)", "lic": "CC BY-SA 2.5", "lic_url": "https://creativecommons.org/licenses/by-sa/2.5/", "page": "https://commons.wikimedia.org/wiki/File:Chess_board_0957.jpg"}
related: [{"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "文章", "t": "Use of Formal Methods at Amazon Web Services", "u": "/education/software-engineering/articles/aws-tla/", "d": "測試抓不到的 bug，用寫規格的方式抓到了。", "m": "UF"}, {"k": "文章", "t": "Paxos Made Simple", "u": "/education/software-engineering/articles/paxos/", "d": "摘要只有一句：用白話講，它很簡單。", "m": "PM"}, {"k": "文章", "t": "Raft：好懂的共識演算法", "u": "/education/software-engineering/articles/raft/", "d": "原本的方法太難懂，他們重新設計了一個好懂的。", "m": "Raft"}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}]
plays: [{"t": "五個人投票，幾個人不見了還算數？", "u": "/education/software-engineering/play/vote/", "d": "有人當機、有人改口、有人說謊，票還算數嗎？", "w": "vote"}, {"t": "這支程式，會不會永遠跑不完？", "u": "/education/software-engineering/play/halt/", "d": "規則只有兩條，卻沒有人能證明它一定會停。", "w": "collatz"}]
sources: [{"t": "Use of Formal Methods at Amazon Web Services（2014）", "u": "https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf"}, {"t": "seL4: Formal Verification of an OS Kernel（2009）", "u": "https://www.sigops.org/s/conferences/sosp/2009/papers/klein-sosp09.pdf"}, {"t": "Lean 作者的事後檢討：Kernel Soundness Bug #14576（2026）", "u": "https://leodemoura.github.io/blog/2026-8-1-postmortem-for-kernel-soundness-bug-14576/"}]
aliases: ["TLA+、模型檢查"]
gl: [{"t": "形式化", "d": "用數學寫清楚，清楚到機器可以檢查。"}, {"t": "AWS", "d": "Amazon 的雲端服務。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}, {"t": "並行", "d": "好幾件事在同一段時間內交錯進行。"}]
glp: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "交集", "d": "兩群裡都有的成員。甲、乙、丙和丙、丁、戊的交集，就是丙。"}, {"t": "模型檢查", "d": "把系統可能的走法和要守住的規則交給電腦，找有沒有哪一條走法會犯規。有的方法保證全部看過，有的只看到某個範圍。"}, {"t": "狀態爆炸", "d": "零件一多，可能的組合多到看不完。"}, {"t": "偏序", "d": "一套先後關係。不會繞圈；甲先於乙、乙先於丙，甲就先於丙；但允許有些事排不出先後。"}, {"t": "不變量", "d": "不管程式怎麼跑，都必須一直成立的事。例如名額不會變負數。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "快取", "d": "把常用的東西放在手邊，省得每次都跑去遠處拿。"}, {"t": "機器碼", "d": "處理器直接看得懂的數字指令。"}, {"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}]
updated: "2026-12-23"
prev_item: {"t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/"}
next_item: {"t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
