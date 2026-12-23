---
kind: "event"
key: "event-heartbleed"
title: "Heartbleed"
seo_title: "Heartbleed（2014）：「回我 64K」，它就真的回了，不管你只給了一個字"
description: "很多網站用同一套工具 OpenSSL，把你和網站之間的對話鎖起來。這套工具有個洞：任何人都能一次次偷看網站電腦裡正在用的一小段資料，裡面可能有別人的密碼…"
year: "2014"
group: "被入侵的那幾次"
line: "「回我 64K」，它就真的回了，不管你只給了一個字。"
what: ["很多網站用同一套工具 OpenSSL，把你和網站之間的對話鎖起來。這套工具有個洞：任何人都能一次次偷看網站電腦裡正在用的一小段資料，裡面可能有別人的密碼，甚至有網站自己的鑰匙。"]
why: ["電腦之間會互相確認「你還在嗎」：我傳幾個字給你，你照樣傳回來。對方說傳了幾個字，程式就信了，沒有真的數一數。"]
lesson: ["外面來的數字一律先檢查。全世界都在用的元件，維護它的人力卻少得可憐，這件事之後才被看見。"]
myth: ["不是加密演算法被破解。壞的是一個確認連線還活著的小功能。"]
teach: ["你只傳「小鳥」兩個字，卻騙它說「我傳了五百個字，照樣傳回來」。多出來的四百九十八個字，它要從哪裡拿？"]
ans: ["只能拿手邊接在後面的東西來湊，不管那是誰的。伺服器也是這樣：記憶體裡接著放了什麼，就送出什麼，裡面可能剛好有別人的密碼。"]
use: ["別人說「附件共 10 份」，打開數一次，再回「收到」。"]
pro: ["根因是少了一個長度檢查：伺服器相信對方宣稱的酬載長度，用 memcpy 把記憶體多抄出去，一次最多 64 KB。規格（RFC 6520）本來就規定，長度過大的訊息必須直接丟棄。", "當時的靜態分析工具多半沒抓到：資料從網路讀進來後，經過好幾層間接存取才到 memcpy，工具追不出它來自外部。Coverity 後來把「位元組序轉換」當成資料來自網路的線索，才抓出這個錯。一般的模糊測試也會漏，因為多讀記憶體通常不會當機，要搭配記憶體檢查器；2015 年有人用這個組合，約六小時就重新找到它。", "記憶體安全語言能擋下越界讀取，擋不住合法範圍內的舊資料：2015 年，Java 寫的 Jetty 就因為重複使用緩衝區，可能把前一個請求的內容漏出去（JetLeak）。"]
fact: {"n": "「回我 64K」", "t": "對方說多少，程式就信多少，沒有真的數一數"}
photo: {"l": "/assets/img/se-library/event-heartbleed.webp", "lw": 500, "lh": 598, "s": "/assets/img/se-library/event-heartbleed-s.webp", "sw": 720, "sh": 480, "fit": true, "alt": "Heartbleed 漏洞的標誌：一顆往下滴血的紅心", "cap": "發現者替這個漏洞畫了標誌", "by": "Leena Kurjenniska / Codenomicon 2014", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:Heartbleed.svg", "noun": "圖"}
related: [{"k": "人物", "t": "Richard Stallman 與 Eric S. Raymond", "u": "/education/software-engineering/people/stallman-raymond/", "d": "同一份程式碼公開，一個人談的是權利，另一個談的是效率。", "img": {"s": "/assets/img/se-library/person-stallman-raymond-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Richard Stallman 穿著綠色毛衣微笑"}}, {"k": "事故與故事", "t": "xz 後門", "u": "/education/software-engineering/events/xz/", "d": "登入時電腦忙得不對勁，他一路追，追到一個後門。", "img": {"s": "/assets/img/se-library/event-xz-s.webp", "sw": 480, "sh": 320, "alt": "xz 的標誌", "fit": true}}, {"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}]
sources: [{"t": "heartbleed.com", "u": "https://heartbleed.com/"}, {"t": "OpenSSL 基金會的 Steve Marquess 談人力與經費（2014）", "u": "http://veridicalsystems.com/blog/of-money-responsibility-and-pride/"}, {"t": "RFC 6520：這項功能的規格", "u": "https://www.rfc-editor.org/rfc/rfc6520.txt"}, {"t": "John Regehr：Coverity 怎麼抓出這個錯（2014）", "u": "https://blog.regehr.org/archives/1128"}, {"t": "Hanno Böck：六小時重新找到它（2015）", "u": "https://blog.hboeck.de/archives/868-How-Heartbleed-couldve-been-found.html"}, {"t": "Jetty 官方公告：JetLeak（2015）", "u": "https://eclipse.googlesource.com/jetty/org.eclipse.jetty.project/+show/master/advisories/2015-02-24-httpparser-error-buffer-bleed.md"}]
gl: [{"t": "加密", "d": "把內容打亂，只有拿到鑰匙的人才看得懂。"}, {"t": "演算法", "d": "解決一類問題的明確步驟，清楚到可以交給機器照做。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
glp: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}, {"t": "RFC", "d": "網際網路的公開技術文件，每份都有編號。有些是正式標準，有些只是說明或實驗。"}, {"t": "靜態分析", "d": "不執行程式，只讀程式碼找問題。"}, {"t": "位元組", "d": "八個位元。一個英文字母通常占一個位元組。"}, {"t": "模糊測試", "d": "自動丟大量亂七八糟的輸入，看程式會不會壞。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "緩衝區", "d": "暫時放資料的一塊記憶體。讀寫超出範圍時，有的語言馬上報錯，有的會讀到或改到不該碰的資料。"}]
updated: "2026-12-23"
prev_item: {"t": "HealthCare.gov 上線", "u": "/education/software-engineering/events/hcgov/"}
next_item: {"t": "left-pad 下架", "u": "/education/software-engineering/events/leftpad/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
