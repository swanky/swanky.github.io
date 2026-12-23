---
kind: "event"
key: "event-crowdstrike"
title: "CrowdStrike 全球藍屏"
seo_title: "CrowdStrike 全球藍屏（2024）：定義了 21 個欄位，只給了 20 個"
description: "2024 年 7 月 19 日，資安軟體 CrowdStrike 的一個內容更新，讓大量 Windows 電腦當機、整個畫面變藍，機場、醫院、銀行都受影響。"
year: "2024"
group: "大當機"
line: "定義了 21 個欄位，只給了 20 個。"
what: ["2024 年 7 月 19 日，資安軟體 CrowdStrike 的一個內容更新，讓大量 Windows 電腦當機、整個畫面變藍，機場、醫院、銀行都受影響。"]
why: ["想成一張表格：規則那一頭說有 21 格，程式這一頭只準備了 20 格。以前的規則都寫「第 21 格填什麼都行」，所以程式沒有真的去看，也就沒有出事。", "7 月 19 日的新規則第一次要看第 21 格，程式去讀了不屬於這張表的記憶體，電腦就當掉。上線前的檢查也以為 21 格都在，沒有攔下來。"]
lesson: ["「只是設定檔、不是程式」的更新，一樣能弄垮系統，也該先放給一小批電腦，沒事再放給下一批。"]
myth: ["不是微軟的更新，也不是攻擊。"]
teach: ["這種更新是拿來認出新攻擊的，晚一天發，就有一天認不出來。先發給一百台試試看，還是一次全發？"]
use: ["要改全班共用的表單時，複製一份改，請兩個人填填看，沒事再換上去。改壞了，也只有兩個人看到。"]
fact: {"n": "21 格", "t": "規則說有 21 格，程式只準備了 20 格"}
photo: {"l": "/assets/img/se-library/event-crowdstrike.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的", "cap": "紐約拉瓜迪亞機場的行李區，看板也當了", "by": "Smishra1", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:CrowdStrike_BSOD_at_LGA.jpg", "lp": "40% 50%"}
related: [{"k": "事故與故事", "t": "Cloudflare 的設定檔變兩倍大", "u": "/education/software-engineering/events/cf25/", "d": "改了資料庫權限，一大批網站跟著打不開。", "img": {"s": "/assets/img/se-library/event-cf25-s.webp", "sw": 480, "sh": 320, "alt": "一整面牆擺滿五顏六色的熔岩燈"}}, {"k": "做法", "t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/", "d": "一條固定的路，每個改動都走。", "img": {"s": "/assets/img/se-library/tech-continuous-delivery-s.webp", "sw": 480, "sh": 320, "alt": "住戶站在白色資源回收車旁，穿黃衣的清潔隊員正在收回收物"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}, {"k": "做法", "t": "性質測試與變異測試", "u": "/education/software-engineering/techniques/mutation-property/", "d": "故意改壞程式，看測試抓不抓得到。", "img": {"s": "/assets/img/se-library/tech-mutation-property-s.webp", "sw": 480, "sh": 320, "alt": "樹下一座有大片玻璃的警衛亭"}}]
plays: [{"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "CrowdStrike 根因分析報告", "u": "https://www.crowdstrike.com/wp-content/uploads/2024/08/Channel-File-291-Incident-Root-Cause-Analysis-08.06.2024.pdf"}, {"t": "維基：2024 年 CrowdStrike 事件（受影響的行業）", "u": "https://en.wikipedia.org/wiki/2024_CrowdStrike-related_IT_outages"}]
gl: [{"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
updated: "2026-12-23"
prev_item: {"t": "xz 後門", "u": "/education/software-engineering/events/xz/"}
next_item: {"t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
