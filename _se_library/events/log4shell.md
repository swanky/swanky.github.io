---
kind: "event"
key: "event-log4shell"
title: "Log4Shell"
seo_title: "Log4Shell（2021）：寫日記的工具，看到某種暗號，就照著去做"
description: "很多 Java 程式用 Log4j 寫紀錄，像寫日記一樣。2021 年，有些版本被發現有嚴重漏洞：碰到特別的文字，它不只記下來，還可能照著去做。"
year: "2021"
group: "被入侵的那幾次"
line: "寫日記的工具，看到某種暗號，就照著去做。"
what: ["很多 Java 程式用 Log4j 寫紀錄，像寫日記一樣。2021 年，有些版本被發現有嚴重漏洞：碰到特別的文字，它不只記下來，還可能照著去做。", "攻擊者想辦法讓程式記下那段文字，就可能在別人的電腦上跑自己的程式。"]
why: ["Log4j 有個方便的功能：紀錄裡出現「這裡請填某某資料」的記號，它就自己去查來填。攻擊者把記號寫成「去我的電腦拿」，它也照樣去拿，拿回來的東西裡有程式，就跑起來了。"]
lesson: ["要修，得先找：到底哪些系統用了它、哪一版？「軟體成分表」（SBOM）就是為了這件事做的，它像食品包裝上的成分表，列出軟體裡用了哪些東西。", "不過美國政府 2022 年做檢討時，訪談了已經在用成分表的團體，沒有一個說自己是靠它找到 Log4j 的。"]
myth: ["「我們沒有直接用 Log4j」不代表沒有。它常藏在別的套件或買來的產品裡。"]
teach: ["新聞說某一款醬油有問題，你多久能列出家裡哪幾道菜用過它？各家公司找 Log4j，找的也是這件事。"]
use: ["列一張清單，寫下哪些網站登記了你的手機號碼。哪天要換號碼，才知道該改哪幾個。"]
note: "要判斷一套系統有沒有受影響，得確認實際使用的元件、版本、設定與執行環境。"
fact: {"n": "一段文字", "t": "本來只是要記進紀錄，卻變成了指令"}
photo: {"l": "/assets/img/se-library/event-log4shell.webp", "lw": 960, "lh": 431, "s": "/assets/img/se-library/event-log4shell-s.webp", "sw": 720, "sh": 480, "fit": true, "alt": "手寫字樣的 Log4Shell 標誌", "cap": "很多人用來代表這個漏洞的標誌，原稿是用小畫家畫的", "by": "LunaSec", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Log4Shell_logo.png", "noun": "圖"}
related: [{"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}, {"k": "事故與故事", "t": "left-pad 下架", "u": "/education/software-engineering/events/leftpad/", "d": "作者收回自己寫的小工具，好幾千個專案跟著倒。", "img": {"s": "/assets/img/se-library/event-leftpad-s.webp", "sw": 480, "sh": 320, "alt": "一座左右交錯、看起來快倒的疊疊樂"}}, {"k": "事故與故事", "t": "Heartbleed", "u": "/education/software-engineering/events/heartbleed/", "d": "「回我 64K」，它就真的回了，不管你只給了一個字。", "img": {"s": "/assets/img/se-library/event-heartbleed-s.webp", "sw": 720, "sh": 480, "alt": "Heartbleed 漏洞的標誌：一顆往下滴血的紅心", "fit": true}}]
sources: [{"t": "CISA 通告 AA21-356A", "u": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa21-356a"}, {"t": "維基：Log4Shell", "u": "https://en.wikipedia.org/wiki/Log4Shell"}, {"t": "Apache 官方安全公告", "u": "https://logging.apache.org/security.html"}, {"t": "美國網路安全審查委員會：Log4j 檢討報告（2022）", "u": "https://www.cisa.gov/sites/default/files/publications/CSRB-Report-on-Log4-July-11-2022_508.pdf"}]
gl: [{"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}, {"t": "Java", "d": "1995 年公開的程式語言，寫一次可以在不同機器上跑。很多公司處理訂單、帳務的系統都用它。"}, {"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}, {"t": "SBOM", "d": "軟體的成分表，列出用了哪些元件。"}]
updated: "2026-12-23"
prev_item: {"t": "Facebook 從網路上消失", "u": "/education/software-engineering/events/fb21/"}
next_item: {"t": "Google 對 Oracle：Java API 之爭", "u": "/education/software-engineering/events/oracle-google/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
