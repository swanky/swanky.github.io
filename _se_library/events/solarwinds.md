---
kind: "event"
key: "event-solarwinds"
title: "SolarWinds 供應鏈攻擊"
seo_title: "SolarWinds 供應鏈攻擊（2020）：你裝的是官方簽章的更新，裡面卻有後門"
description: "SolarWinds 做的是管理公司網路的軟體。攻擊者把後門放進它的正式更新，政府機關和企業照常更新，就中招了。"
year: "2020"
group: "被入侵的那幾次"
line: "你裝的是官方簽章的更新，裡面卻有後門。"
what: ["SolarWinds 做的是管理公司網路的軟體。攻擊者把後門放進它的正式更新，政府機關和企業照常更新，就中招了。"]
why: ["工程師寫好的程式，要先由專門的機器做成可以安裝的檔案。攻擊者就在這一步動手腳：工程師寫的東西看起來都正常，做出來的檔案卻多了東西，上面照樣蓋著原廠的章。"]
lesson: ["章只能證明是誰蓋的，不能證明蓋章之前沒被動過手腳。所以做檔案的那些機器也要保護好，還要留下紀錄，查得出每個檔案是怎麼做出來的。"]
myth: ["「那就不要更新」也不對。不更新的風險通常更大，要做的是限制它能連去哪裡。"]
teach: ["更新通知寫著「來自原廠」，你就會放心按下去嗎？這一次，被動手腳的正是原廠的更新。Ken Thompson 1983 年領圖靈獎時，講的就是這種事。"]
use: ["更新照裝，但權限給少一點：手電筒 App 要看通訊錄，就別給。就算原廠的更新被動了手腳，它拿得走的也少。"]
note: "做成檔案的那一步叫「建置」，原廠的章是數位簽章。"
fact: {"n": "原廠的章", "t": "只能證明是誰蓋的，不能證明之前沒被動過手腳"}
photo: {"l": "/assets/img/se-library/event-solarwinds.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/event-solarwinds-s.webp", "sw": 480, "sh": 320, "lp": "50% 50%", "alt": "美國財政部大樓，前面立著銅像", "cap": "美國財政部大樓。財政部是這次攻擊的受害機關之一", "by": "Sealy j", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:U.S._Treasury_Building_and_Albert_Gallatin_Statue.jpg"}
related: [{"k": "人物", "t": "Ken Thompson、Dennis Ritchie", "u": "/education/software-engineering/people/thompson-ritchie/", "d": "每樣東西都當成檔案，小程式就能一支接一支。", "img": {"s": "/assets/img/se-library/person-thompson-ritchie-s.webp", "sw": 235, "sh": 294, "pos": "50% 22%", "alt": "Ken Thompson 坐在椅子上，留著長長的白鬍子"}}, {"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}, {"k": "事故與故事", "t": "xz 後門", "u": "/education/software-engineering/events/xz/", "d": "登入時電腦忙得不對勁，他一路追，追到一個後門。", "img": {"s": "/assets/img/se-library/event-xz-s.webp", "sw": 480, "sh": 320, "alt": "xz 的標誌", "fit": true}}, {"k": "人物", "t": "Alan Turing", "u": "/education/software-engineering/people/turing/", "d": "有些問題，再快的電腦也沒有通用的解法。", "img": {"s": "/assets/img/se-library/person-turing-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alan Turing 的黑白照片，穿著粗呢西裝"}}]
sources: [{"t": "美國 CISA 通告 AA20-352A", "u": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a"}, {"t": "SolarWinds 向美國證管會的通報（2020，存檔）", "u": "https://web.archive.org/web/2021/https://www.sec.gov/Archives/edgar/data/1739942/000162828020017451/swi-20201214.htm"}, {"t": "Russ Cox：Ken Thompson 1983 年的那場演講", "u": "https://research.swtch.com/nih"}, {"t": "美聯社：財政部信箱遭入侵（2020）", "u": "https://www.fox5dc.com/news/senator-treasury-dept-email-accounts-compromised-in-hack"}]
gl: [{"t": "後門", "d": "偷偷留下、可以繞過檢查的入口。"}, {"t": "圖靈獎", "d": "電腦科學最受重視的獎，常被稱為電腦界的諾貝爾獎。"}, {"t": "建置", "d": "把原始碼變成可以執行的成品。中間可能要編譯、打包、跑檢查。"}, {"t": "數位簽章", "d": "用數學做的印章。可以確認檔案是誰發布的，而且蓋章之後沒有被改過。"}]
updated: "2026-12-23"
prev_item: {"t": "波音 737 MAX", "u": "/education/software-engineering/events/max/"}
next_item: {"t": "Facebook 從網路上消失", "u": "/education/software-engineering/events/fb21/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
