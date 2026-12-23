---
kind: "event"
key: "event-morris"
title: "Morris 蠕蟲"
seo_title: "Morris 蠕蟲（1988）：一個研究生的程式，讓當時約一成的連網電腦中招"
description: "1988 年 11 月，康乃爾大學研究生放出一支會自己複製的程式。24 小時內，當時約六萬台連網電腦估計有六千台中招。"
year: "1988"
group: "被入侵的那幾次"
line: "一個研究生的程式，讓當時約一成的連網電腦中招。"
what: ["1988 年 11 月，康乃爾大學研究生放出一支會自己複製的程式。24 小時內，當時約六萬台連網電腦估計有六千台中招。"]
why: ["它利用幾個常見服務的漏洞和弱密碼散播，又因為重複感染同一台機器，把電腦拖垮。"]
lesson: ["那時的網路建立在互相信任上。這件事之後，美國成立了第一個電腦緊急應變小組。"]
myth: ["作者說原意不是破壞。造成的損害不看意圖，「只是做個實驗」在正式網路上不成立。"]
teach: ["2025 年又來一次：一支叫 Shai-Hulud 的程式偷到維護者的鑰匙，就用那個人的名義，把自己塞進大家信任的套件。和 1988 年比，兩次能擴散開來，原因哪裡一樣？"]
ans: ["兩次都用到了本來就有的信任。1988 年，連網的電腦互相信任，密碼又常常很弱；2025 年，大家信任有名的套件，也信任維護它的人。還有一點也一樣：中招的那一個，會變成下一個散播點。"]
use: ["常用的帳號打開兩步驟驗證。密碼被偷走時，還有一道門。"]
fact: {"n": "6,000 台", "t": "24 小時內估計中招的電腦，約占當時連網電腦的一成"}
photo: {"l": "/assets/img/se-library/event-morris.webp", "lw": 330, "lh": 440, "s": "/assets/img/se-library/event-morris-s.webp", "sw": 330, "sh": 220, "lp": "50% 74%", "alt": "展示櫃裡的一張磁片，旁邊的說明牌寫著它存有整支蠕蟲的程式碼", "cap": "存著 Morris 蠕蟲完整程式碼的磁片，2006 年在波士頓科學博物館展出", "by": "Go Card USA from Boston, USA", "lic": "CC BY-SA 2.0", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Morris_Worm.jpg"}
related: [{"k": "事故與故事", "t": "Shai-Hulud：會自己散播的套件", "u": "/education/software-engineering/events/shai/", "d": "偷到一個人的鑰匙，就用他的名義再毒下一個套件。", "img": {"s": "/assets/img/se-library/event-shai-s.webp", "sw": 480, "sh": 320, "alt": "日出時的紅色沙丘，稜線把亮面和暗面切成兩半"}}, {"k": "做法", "t": "威脅建模", "u": "/education/software-engineering/techniques/threat-modeling/", "d": "東西還沒做完，就先用壞人的眼光看一遍。", "img": {"s": "/assets/img/se-library/tech-threat-modeling-s.webp", "sw": 480, "sh": 320, "alt": "大型戶外舞台搭到一半，紅色吊車伸進舞台中央"}}, {"k": "事故與故事", "t": "Heartbleed", "u": "/education/software-engineering/events/heartbleed/", "d": "「回我 64K」，它就真的回了，不管你只給了一個字。", "img": {"s": "/assets/img/se-library/event-heartbleed-s.webp", "sw": 720, "sh": 480, "alt": "Heartbleed 漏洞的標誌：一顆往下滴血的紅心", "fit": true}}]
sources: [{"t": "FBI：The Morris Worm", "u": "https://www.fbi.gov/history/famous-cases/morris-worm"}, {"t": "RFC 1135：網際網路的蠕蟲（1989）", "u": "https://www.rfc-editor.org/rfc/rfc1135.txt"}]
gl: [{"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}, {"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}]
updated: "2026-12-23"
prev_item: {"t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/"}
next_item: {"t": "AT&T 長途電話大當機", "u": "/education/software-engineering/events/att/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
