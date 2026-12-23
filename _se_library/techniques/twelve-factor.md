---
kind: "tech"
key: "tech-twelve-factor"
title: "十二要素應用程式"
seo_title: "十二要素應用程式：換一台機器，不用改程式"
description: "換一台機器，不用改程式。Heroku 的工程師整理出十二條，大致是三件事：設定和程式分開，換地方跑就不用改程式；程式不把資料留在自己身上，隨時可以關掉再開…"
year: "2011"
group: "送上線"
en: "The Twelve-Factor App"
line: "換一台機器，不用改程式。"
like: ["出國時東西都收在行李箱裡，換哪個房間都能住。釘在牆上的，就帶不走。"]
problem: ["設定寫死在程式裡，搬到正式環境就壞。"]
did: ["Heroku 的工程師整理出十二條，大致是三件事：設定和程式分開，換地方跑就不用改程式；程式不把資料留在自己身上，隨時可以關掉再開，也可以多開幾份；開發時的環境，盡量和正式上線的一樣。"]
deep: ["容器和雲端平台後來的慣例，很多都從這裡來。"]
when: ["要部署到雲端的服務。桌面程式、嵌入式不完全適用。"]
today: ["把網址、帳號這類換地方就要改的東西，和程式分開放，搬到新電腦只改那一份。那一份裡有密碼，別跟著程式一起公開。有人仿照同一格式寫了給 agent 的版本，可以對照著讀。"]
note: "十二條依序是：一套程式一個版本庫、相依套件寫明白、設定放環境變數、外部服務當成可換的零件、建置和執行分開、行程不留狀態、自己開連接埠對外服務、多開行程來擴充、快啟動好收尾、開發和正式環境盡量一樣、日誌當成事件流、管理工作用一次性的行程跑。"
pro: ["「行程無狀態」（行程是執行中的程式）的意思是把要留下來的狀態推給外部服務，不是讓狀態消失。行程處理一件工作時可以暫存資料，但不能假設下一個請求還找得到；把同一位使用者綁在同一個行程上（sticky session）也算違規。這讓行程可以隨時殺掉重來。", "十二要素仍要求收到停止訊號時好好收尾，同時也要經得起突然死掉。crash-only software 再往前推一步：停止只有當機一種，啟動只有恢復一種，恢復用的程式每次啟動都會跑到，不會變成沒人測的路。", "代價是跨請求的狀態多半得走網路去拿。需要極低延遲或大量區域運算的系統會反過來做，例如串流處理引擎 Flink 把狀態分片放在運算旁邊，當機就從檢查點恢復，再把後面的資料重播一次。"]
photo: {"l": "/assets/img/se-library/tech-twelve-factor.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-twelve-factor-s.webp", "sw": 480, "sh": 320, "alt": "打開的行李箱裡有衣服、皮鞋和耳機，上面放著一張打勾的清單", "cap": "要帶的都寫在清單上，換哪個房間都能住", "by": "Familydestinationsguide.com Images", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Holiday_Packing_List_-_Packing_Luggage_for_Vacation.jpg"}
related: [{"k": "做法", "t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/", "d": "環境寫成檔案，別人才重做得出來。", "img": {"s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒"}}, {"k": "做法", "t": "持續交付", "u": "/education/software-engineering/techniques/continuous-delivery/", "d": "一條固定的路，每個改動都走。", "img": {"s": "/assets/img/se-library/tech-continuous-delivery-s.webp", "sw": 480, "sh": 320, "alt": "住戶站在白色資源回收車旁，穿黃衣的清潔隊員正在收回收物"}}]
sources: [{"t": "12factor.net", "u": "https://12factor.net/"}, {"t": "12-Factor Agents", "u": "https://github.com/humanlayer/12-factor-agents"}, {"t": "Crash-Only Software（2003）", "u": "https://www.usenix.org/legacy/events/hotos03/tech/full_papers/candea/candea.pdf"}, {"t": "Apache Flink：Stateful Stream Processing", "u": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/stateful-stream-processing/"}]
aliases: ["The Twelve-Factor App"]
gl: [{"t": "正式環境", "d": "真正的使用者正在用的那一套系統。"}, {"t": "雲端", "d": "租別人機房裡的電腦來用。"}, {"t": "部署", "d": "把程式裝到某個環境，讓它能在那裡跑。多半是指放到真的有人在用的地方。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}, {"t": "版本庫", "d": "放一個專案全部檔案和修改紀錄的地方。"}, {"t": "相依", "d": "一個程式要靠另一個程式才能運作，就叫相依。"}, {"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}, {"t": "環境變數", "d": "在程式外面設定、執行時才讀進來的值。換個環境，改這裡就好，不用改程式。"}, {"t": "建置", "d": "把原始碼變成可以執行的成品。中間可能要編譯、打包、跑檢查。"}, {"t": "行程", "d": "正在跑的一支程式。"}, {"t": "連接埠", "d": "一台機器替不同服務分配的號碼，連線時靠它找到要找的那一個。"}, {"t": "日誌", "d": "照時間順序記下發生過什麼事的紀錄。"}]
glp: [{"t": "延遲", "d": "從送出請求到收到回應要等多久。"}]
updated: "2026-12-23"
prev_item: {"t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/"}
next_item: {"t": "SLO、錯誤預算與不究責檢討", "u": "/education/software-engineering/techniques/error-budget/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
