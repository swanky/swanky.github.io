---
kind: "tech"
key: "tech-idempotency"
title: "冪等"
seo_title: "冪等：同一件事送兩次，效果和送一次一樣"
description: "同一件事送兩次，效果和送一次一樣。替這一筆付款產生一個識別碼，逾時重送時沿用同一個。伺服器要把「這個號碼做過了」和扣款綁在一起記，否則兩個請求同時進來…"
year: "長期慣例"
group: "資料不能算錯"
en: "Idempotency"
line: "同一件事送兩次，效果和送一次一樣。"
like: ["電梯按鈕。按一下和連按十下，電梯都只來一次。"]
problem: ["付款請求送出後逾時了。到底扣了沒？再按一次會不會扣兩次？"]
did: ["替這一筆付款產生一個識別碼，逾時重送時沿用同一個。伺服器要把「這個號碼做過了」和扣款綁在一起記，否則兩個請求同時進來，還是會各扣一次。"]
deep: ["送的人有時真的不知道成功了沒有。所以要先講好三件事：這個號碼管哪些動作、記多久；同一個號碼卻帶著不同金額來，要怎麼處理。"]
when: ["付款、發送通知、建立訂單。看起來只讀資料的功能，也確認一下它有沒有順便改了什麼。"]
today: ["檢查每個給 agent 用的工具：它重試一次會怎樣？"]
pro: ["數學上 f(f(x)) = f(x)；HTTP 規範談的是伺服器上的預期效果，回應可以不同。並行系統裡還要考慮別人的操作：「把餘額設為 100」單獨看是冪等的，中間若有人存了 50，重送就會蓋掉那筆錢。所以真正要的是整段歷史等同於每個請求恰好生效一次。", "訊息會遺失時，編號加重傳就能讓每則恰好交付一次，前提是一直重送、總有一次送得到，兩端也都記得編到哪裡。Fekete 等人 1993 年證明，若當機會清掉全部記憶，沒有協定能保證不漏也不重。所以實務是至少送達一次，加上去重，讓效果恰好一次；去重紀錄要存在當機也不會消失的地方，和業務寫入放進同一個原子提交。紀錄保存多久，就決定了你能容忍多晚的重送。"]
photo: {"l": "/assets/img/se-library/tech-idempotency.webp", "lw": 960, "lh": 672, "s": "/assets/img/se-library/tech-idempotency-s.webp", "sw": 480, "sh": 320, "alt": "電梯按鈕面板，0 樓亮著綠燈，負 2 樓亮著藍燈", "cap": "都柏林一家飯店的電梯。按一下和連按十下，電梯都只來一次", "by": "Tony Webster", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Elevator_Negative_Floor_Numbers_in_Ireland_(16785350923).jpg"}
related: [{"k": "做法", "t": "Saga：可以往回走的長交易", "u": "/education/software-engineering/techniques/saga/", "d": "每一步都先想好怎麼退。", "img": {"s": "/assets/img/se-library/tech-saga-s.webp", "sw": 480, "sh": 320, "alt": "一張舊火車票，左半淡黃色印著回程，右半米白色印著去程"}}, {"k": "事故與故事", "t": "AWS 維吉尼亞區大當機", "u": "/education/software-engineering/events/awsoct/", "d": "兩個自動化程式搶著更新，留下一筆空白的網址紀錄。", "img": {"s": "/assets/img/se-library/event-awsoct-s.webp", "sw": 480, "sh": 320, "alt": "從飛機上往下看，一片白色屋頂的大型建築"}}, {"k": "做法", "t": "端到端原則", "u": "/education/software-engineering/techniques/end-to-end/", "d": "中間每一站都說好，還是要到終點看一眼。", "img": {"s": "/assets/img/se-library/tech-end-to-end-s.webp", "sw": 480, "sh": 320, "alt": "用麻繩綁好的舊紙箱，上面印著紅十字和「戰俘包裹」的英文"}}, {"k": "做法", "t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/", "d": "環境寫成檔案，別人才重做得出來。", "img": {"s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒"}}]
sources: [{"t": "AWS Builders' Library：Making retries safe with idempotent APIs", "u": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"}, {"t": "Stripe：Designing robust and predictable APIs with idempotency", "u": "https://stripe.com/blog/idempotency"}, {"t": "HTTP 標準 RFC 9110", "u": "https://www.rfc-editor.org/rfc/rfc9110.html"}]
aliases: ["Idempotency"]
gl: [{"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "HTTP", "d": "瀏覽器和網站互相傳資料的共同規則。"}, {"t": "並行", "d": "好幾件事在同一段時間內交錯進行。"}, {"t": "冪等", "d": "同一件事做很多次，效果和做一次一樣。"}, {"t": "提交", "d": "把這次修改正式存下來，從此算數。版本控制和資料庫都用這個詞。"}]
updated: "2026-12-23"
prev_item: {"t": "Saga：可以往回走的長交易", "u": "/education/software-engineering/techniques/saga/"}
next_item: {"t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
