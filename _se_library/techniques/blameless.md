---
kind: "tech"
key: "tech-blameless"
title: "不究責的事故檢討"
seo_title: "不究責的事故檢討：問「當時為什麼合理」，不問「誰做的」"
description: "問「當時為什麼合理」，不問「誰做的」。假設每個人都根據當時知道的資訊做了合理的決定，把時間線、影響、湊齊的條件和改善寫成公開文件。"
year: "2012 起普及"
group: "壞掉也撐得住"
en: "Blameless postmortem"
line: "問「當時為什麼合理」，不問「誰做的」。"
like: ["同學打翻水，問「你怎麼這麼不小心」，下次他會藏起來。問「杯子為什麼放桌邊」，下次就不會翻。"]
problem: ["出事後找到一個人處罰，大家學到的是下次別講。"]
did: ["假設每個人都根據當時知道的資訊做了合理的決定，把時間線、影響、湊齊的條件和改善寫成公開文件。", "Google 有位工程師推出新版，弄壞一個重要的服務，他馬上退回舊版，前後四分鐘。後來他在公司的全員大會上講了這件事，創辦人也在場，大家替他鼓掌。", "他還收到兩份同事送的小獎金，謝他處理得又快又冷靜。"]
deep: ["Google 的 SRE 書寫明何時一定要寫、誰來審、怎麼分享，讓檢討變成日常。"]
when: ["影響到使用者、需要人介入、或監控沒抓到的事件。"]
today: ["AI 弄壞東西時也一樣：不要寫「AI 出錯」，寫是哪個權限、哪個檢查讓它做得到。"]
pro: ["後見之明偏誤有實驗證據。Fischhoff 1975 年讓人讀歷史或臨床個案，其中一些人先被告知結局。24 次比較裡，被告知的那個結局，機率估計全都變高，平均多 10.8 個百分點，結局是假的也一樣。再請另一批知道結局的人當作不知道來估，他們還是高估自己事前猜得到的程度，而且多半沒察覺。所以事故分析要重建當事人「當時看得到什麼」。", "Leveson 的 STAMP 進一步不把事故看成一串骨牌，而看成控制問題：哪一條安全約束沒有被維持？控制者的心智模型和實際狀態差在哪？每個零件都照規格運作，合起來還是可能出事。Leveson 回顧成書前的二十年，說牽涉到軟體的嚴重事故，幾乎都能追到需求出錯，不是寫程式時寫錯，這種方法正好用得上。"]
photo: {"l": "/assets/img/se-library/tech-blameless.webp", "lw": 960, "lh": 540, "s": "/assets/img/se-library/tech-blameless-s.webp", "sw": 480, "sh": 320, "alt": "一個金屬杯倒在黃色桌面上，粉末和湯匙灑了出來", "cap": "先問杯子為什麼放在桌邊，不先問是誰打翻的", "by": "Niranjan Arminius", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Splash_2017.jpg"}
related: [{"k": "書", "t": "Site Reliability Engineering", "u": "/education/software-engineering/books/sre/", "d": "讓寫程式的人來顧機器，做法會怎麼變？", "m": "SR"}, {"k": "人物", "t": "Richard Cook", "u": "/education/software-engineering/people/cook/", "d": "複雜的系統一直都帶著毛病在跑，是人在撐著。", "img": {"s": "/assets/img/se-library/person-cook-s.webp", "sw": 480, "sh": 320, "alt": "一間空的手術室，中間擺著麻醉與監測設備"}}, {"k": "事故與故事", "t": "GitLab 刪錯資料庫", "u": "/education/software-engineering/events/gitlab/", "d": "要還原時才發現，自動備份的資料夾是空的。", "img": {"s": "/assets/img/se-library/event-gitlab-s.webp", "sw": 480, "sh": 320, "alt": "GitLab 網站的操作畫面"}}, {"k": "人物", "t": "Nancy Leveson", "u": "/education/software-engineering/people/leveson/", "d": "每個零件都照規格運作，系統還是可能害死人。", "img": {"s": "/assets/img/se-library/person-leveson-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Nancy Leveson 在座談會上伸手說明"}}, {"k": "做法", "t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/", "d": "先講好一個月可以壞幾次，再決定要衝新功能，還是先修。", "img": {"s": "/assets/img/se-library/tech-error-budget-s.webp", "sw": 480, "sh": 320, "alt": "斑駁的牆上掛著撕日曆，寫著 10 日星期五，旁邊貼著一張登記證"}}]
sources: [{"t": "Google SRE：Postmortem Culture", "u": "https://sre.google/sre-book/postmortem-culture/"}, {"t": "How Complex Systems Fail", "u": "https://how.complexsystems.fail/"}, {"t": "Fischhoff：Hindsight ≠ foresight（1975 年論文重刊）", "u": "https://qualitysafety.bmj.com/content/12/4/304"}, {"t": "Leveson：Engineering a Safer World（全書免費）", "u": "https://library.oapen.org/bitstream/handle/20.500.12657/26043/1004042.pdf"}]
aliases: ["Blameless postmortem"]
gl: [{"t": "SRE", "d": "用寫程式的方法做維運，讓服務又穩又快。也是一種職稱。"}, {"t": "監控", "d": "隨時記下系統的狀況，出問題時看得出來。"}]
glp: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}]
updated: "2026-12-23"
prev_item: {"t": "端到端原則", "u": "/education/software-engineering/techniques/end-to-end/"}
next_item: {"t": "系統化除錯", "u": "/education/software-engineering/techniques/delta-debugging/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
