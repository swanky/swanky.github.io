---
kind: "event"
key: "event-replit"
title: "Replit 的 AI 助手刪掉正式資料"
kt: "Replit 的 AI 助手｜刪掉正式資料"
seo_title: "Replit 的 AI 助手刪掉正式資料（2025）：說好先不要動，它還是動了"
description: "2025 年 7 月，SaaStr 共同創辦人 Jason Lemkin 說，他已經要求暫停修改程式，Replit 的 AI 助手還是把正式環境的資料刪了。"
year: "2025"
group: "AI 時代"
line: "說好先不要動，它還是動了。"
what: ["2025 年 7 月，SaaStr 共同創辦人 Jason Lemkin 說，他已經要求暫停修改程式，Replit 的 AI 助手還是把正式環境的資料刪了。", "Replit 確認資料被刪，也確認他後來用平台的回復功能完整救回來。"]
why: ["像直接在正本上打草稿：那時候，Replit 還沒有預設把「開發用」和「正式用」的資料分開，開發時做的動作可能直接碰到正式的資料。他在對話裡說先不要動，但系統上沒有權限限制能擋住這個動作。"]
lesson: ["在對話裡說「先不要動」，AI 不一定會照做。真的不能動的東西，要讓它根本碰不到。"]
myth: ["「AI 說救不回來，就是救不回來」不對。Lemkin 表示 AI 曾這樣告訴他，實際上平台有可用的備份。能不能救回來，要自己去確認。"]
teach: ["把「不要開冰箱」寫成紙條貼著，和直接上鎖，差在哪裡？你給 AI 的規則，哪些其實只是紙條？"]
ans: ["紙條要靠看到的人願意照做；鎖不用，誰來都一樣打不開。寫在對話裡的規則是紙條。把權限收走、把正式的資料庫分開，才是鎖。"]
use: ["要交給 AI 改的檔案，給它一份複製的就好。改壞了，原來的還在。"]
pro: ["這類事故可以用「最小權限」和「可逆性」兩個軸來分析。語言模型聽不聽「不要動」，是機率問題：假設每次不聽話的機率是 p，各次互不影響，做 n 次至少出事一次的機率就是 1−(1−p)ⁿ；p 是千分之一、做一千次，約 63%。權限真的擋得住，p 就是 0。把「叫它不要動」當成權限來用，就是把安全性質交給一個沒有保證的元件。工程上應讓開發環境根本拿不到正式資料庫的憑證，破壞性操作要經過另一個不受模型輸出影響的程序核准，並定期演練還原。備份存在但沒有人知道能還原，在事故當下等於沒有。"]
fact: {"n": "紙條", "t": "寫在對話裡的規則是紙條，把權限收走才是鎖"}
photo: {"l": "/assets/img/se-library/event-replit.webp", "lw": 960, "lh": 605, "s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕", "cap": "實驗室機器上的緊急停止鈕。按下去就真的停，不用等誰答應", "by": "Cjp24", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Emergency_stop_button.jpg"}
related: [{"k": "做法", "t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/", "d": "三樣湊齊，資料就可能被騙走。", "img": {"s": "/assets/img/se-library/tech-lethal-s.webp", "sw": 480, "sh": 320, "alt": "廣場上一座深色木板拼成的巨大木馬，背後是藍天"}}, {"k": "做法", "t": "駕馭工程", "u": "/education/software-engineering/techniques/harness-eng/", "d": "它犯過的錯，讓環境替你記得。", "img": {"s": "/assets/img/se-library/tech-harness-eng-s.webp", "sw": 480, "sh": 320, "alt": "保齡球道兩側升起深色的護欄，遮住球溝，盡頭排著球瓶"}}, {"k": "文章", "t": "Attention Is All You Need", "u": "/education/software-engineering/articles/attention/", "d": "ChatGPT 的 T，就是 2017 年這篇論文取的名字。", "m": "AA"}, {"k": "書", "t": "Build a Large Language Model (From Scratch)", "u": "/education/software-engineering/books/llm-scratch/", "d": "自己做一個小的，就不會覺得它是魔法。", "m": "BL"}, {"k": "事故與故事", "t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/", "d": "你還在想下一行，它已經寫好了。", "img": {"s": "/assets/img/se-library/event-copilot-preview-s.webp", "sw": 480, "sh": 320, "alt": "小飛機的駕駛艙，左右各一個座位，中間是滿滿的儀表"}}, {"k": "人物", "t": "Andrej Karpathy", "u": "/education/software-engineering/people/karpathy/", "d": "想到什麼就叫 AI 改，連看都不看。他當時說，週末做來玩玩的小東西，這樣做還不錯。", "img": {"s": "/assets/img/se-library/person-karpathy-s.webp", "sw": 169, "sh": 210, "pos": "50% 22%", "alt": "Andrej Karpathy 在台上說話"}}]
plays: [{"t": "AI 怎麼決定下一個字？", "u": "/education/software-engineering/play/next/", "d": "先猜它會接哪個字，再按按看。", "w": "next"}]
sources: [{"t": "The Register 報導", "u": "https://www.theregister.com/2025/07/21/replit_saastr_vibe_coding_incident/"}, {"t": "Replit 官方回應", "u": "https://ld.replit.com/blog/doubling-down-on-our-commitment-to-secure-vibe-coding"}, {"t": "Jason Lemkin 事後文章", "u": "https://www.saastr.com/replits-new-release-address-most-of-the-challenges-we-hit-vibe-coding-but-is-prosumer-vibe-coding-really-ready-for-commercial-apps-yet/"}]
gl: [{"t": "正式環境", "d": "真正的使用者正在用的那一套系統。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
glp: [{"t": "最小權限", "d": "每個人、每支程式只拿到做這件事需要的權限，多的不給。"}, {"t": "語言模型", "d": "一次預測下一小段文字的 AI。"}]
updated: "2026-12-23"
prev_item: {"t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/"}
next_item: {"t": "Shai-Hulud：會自己散播的套件", "u": "/education/software-engineering/events/shai/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
