---
kind: "tech"
key: "tech-end-to-end"
title: "端到端原則"
seo_title: "端到端原則：中間每一站都說好，還是要到終點看一眼"
description: "中間每一站都說好，還是要到終點看一眼。拿傳檔案當例子：中間的網路再可靠，也擋不住來源讀錯、目的地寫錯，所以兩端還是要核對最後的內容。"
year: "1984"
group: "壞掉也撐得住"
en: "End-to-end argument"
line: "中間每一站都說好，還是要到終點看一眼。"
like: ["便利商店說「包裹已送達」，你還是會打開看看是不是你買的那雙鞋。"]
problem: ["每一段傳輸都檢查過，檔案到手還是壞的。"]
did: ["拿傳檔案當例子：中間的網路再可靠，也擋不住來源讀錯、目的地寫錯，所以兩端還是要核對最後的內容。中間的檢查和重傳，是為了早點發現、少重傳整份檔案。", "論文寫了 MIT 真的出過的一件事。網路的每一段都會檢查，寫程式的人就放心了。可是檢查只管路上，沒管資料停在轉送電腦裡的時候。其中一台壞了，大約每傳一百萬個位元組，就有一對前後對調。", "作業系統的原始碼一再經過它，有些檔案就這樣壞掉。最後只好拿舊的列印稿，人工比對，再一個個改回來。"]
deep: ["網際網路也講究這個想法。1996 年有一份文件，整理了多年累積下來的設計原則，裡面寫：網路的工作，是把一包一包的資料有效率、有彈性地送過去，其他事都放到邊緣做。", "所以中間的機器很單純。有沒有少、要不要重傳，交給兩端的電腦自己核對。"]
when: ["有很多手續、每一站都回報成功的流程。"]
today: ["agent 說「測試都過」之後，自己打開畫面操作一次。"]
pro: ["論證的形式是：若功能 F 只有靠端點的知識才能完整正確地實作，那麼在下層做 F 最多是讓效能變好。該不該做，取決於錯誤率與重傳方式。設每個封包每次傳送都獨立出錯，機率是 p，而且一包錯就整份重送：n 包一次全對的機率是 (1−p)ⁿ，平均要送 (1−p)⁻ⁿ 遍；p=1%、n=1000 時約兩萬三千遍。若只補送壞掉的，合計約 1010 包，等於一遍多一點。", "論文提醒，這種逐段補救放在網路裡或端點都行。放在鏈路層的好處是重傳路徑短、修得快，許多無線網路就這麼做。不管放哪一層，端點最後那次整份核對都省不掉。後來的爭論又多了中間盒：防火牆、CDN、加密讓「端點」到底是誰，變得不再明顯。"]
photo: {"l": "/assets/img/se-library/tech-end-to-end.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-end-to-end-s.webp", "sw": 480, "sh": 320, "lp": "50% 55%", "alt": "用麻繩綁好的舊紙箱，上面印著紅十字和「戰俘包裹」的英文", "cap": "紅十字會寄給戰俘的包裹。寄到了沒、東西對不對，打開的人才知道", "by": "Gaius Cornelius", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Red_Cross_Parcel.jpg"}
related: [{"k": "文章", "t": "End-to-End Arguments in System Design", "u": "/education/software-engineering/articles/e2e/", "d": "中間每一站都說好，也要收到的人打開看才算數。", "m": "EE"}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}, {"k": "事故與故事", "t": "火星氣候探測者號", "u": "/education/software-engineering/events/mco/", "d": "一邊用英制，一邊用公制。", "img": {"s": "/assets/img/se-library/event-mco-s.webp", "sw": 480, "sh": 320, "alt": "火星氣候探測者號飛在火星上空的示意圖"}}]
sources: [{"t": "論文全文", "u": "https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf"}, {"t": "RFC 1958：網際網路的架構原則（1996）", "u": "https://www.rfc-editor.org/rfc/rfc1958.txt"}]
aliases: ["End-to-end argument"]
gl: [{"t": "位元組", "d": "八個位元。一個英文字母通常占一個位元組。"}, {"t": "作業系統", "d": "管理整台電腦的程式，例如 Windows、macOS、Android。"}, {"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "CDN", "d": "把內容先放到各地的機器上，讓附近的人就近拿。"}, {"t": "加密", "d": "把內容打亂，只有拿到鑰匙的人才看得懂。"}]
updated: "2026-12-23"
prev_item: {"t": "尾端延遲與 p99", "u": "/education/software-engineering/techniques/tail-latency/"}
next_item: {"t": "不究責的事故檢討", "u": "/education/software-engineering/techniques/blameless/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
