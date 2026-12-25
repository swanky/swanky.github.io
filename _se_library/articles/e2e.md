---
kind: "art"
key: "art-e2e"
title: "End-to-End Arguments in System Design"
seo_title: "〈End-to-End Arguments in System Design〉：收到的人打開看才算數"
description: "中間每一站都說好，也要收到的人打開看才算數。傳檔案時，中間每一段都檢查過，還是不能保證檔案正確，因為錯誤可能發生在讀寫磁碟那一刻。最後仍要在兩端核對。"
year: "1984"
group: "想法從哪裡來"
by: "Saltzer、Reed、Clark"
line: "中間每一站都說好，也要收到的人打開看才算數。"
did: ["傳檔案時，中間每一段都檢查過，還是不能保證檔案正確，因為錯誤可能發生在讀寫磁碟那一刻。最後仍要在兩端核對。"]
eg: ["講電話時，聲音斷了一小塊，你會說：「不好意思，剛剛有人打破杯子，再說一次好嗎？」兩個人自己就補回來了，網路不必為了一點雜音停下來重傳。", "換成語音留言就不一樣。聽的人沒辦法叫對方再說一次，存的時候就要越準越好。該在哪裡檢查，要看聲音拿來做什麼：當場對話，還是存起來以後聽。"]
deep: ["中間的檢查不是沒用：它能早點發現問題，省下整份重傳。只是代替不了最後那一次核對，因為來源可能讀錯，目的地也可能寫錯。"]
use: ["套到 agent：每一步都回報成功，不等於事情做完了。最後要在使用者那一端驗一次。"]
related: [{"k": "做法", "t": "端到端原則", "u": "/education/software-engineering/techniques/end-to-end/", "d": "中間每一站都說好，還是要到終點看一眼。", "img": {"s": "/assets/img/se-library/tech-end-to-end-s.webp", "sw": 480, "sh": 320, "alt": "用麻繩綁好的舊紙箱，上面印著紅十字和「戰俘包裹」的英文"}}, {"k": "做法", "t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/", "d": "網路不可靠、不快、不安全，也不免費。", "img": {"s": "/assets/img/se-library/tech-fallacies-s.webp", "sw": 480, "sh": 320, "alt": "幾名戴安全帽的工人站在駁船甲板上，把粗電纜從水裡拉上來"}}, {"k": "文章", "t": "The Protection of Information in Computer Systems", "u": "/education/software-engineering/articles/protection/", "d": "五十年前的安全守則，今天拿來管 AI 還是準。", "m": "PI"}]
sources: [{"t": "全文", "u": "https://web.mit.edu/Saltzer/www/publications/endtoend/endtoend.pdf"}]
gl: [{"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
updated: "2026-12-23"
prev_item: {"t": "The Grug Brained Developer", "u": "/education/software-engineering/articles/grug/"}
next_item: {"t": "Programming as Theory Building", "u": "/education/software-engineering/articles/naur/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
