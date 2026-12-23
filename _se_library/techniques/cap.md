---
kind: "tech"
key: "tech-cap"
title: "CAP 與最終一致"
seo_title: "CAP 與最終一致：兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？"
description: "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？CAP 定理說：兩地之間斷線的時候，「兩邊看到的資料永遠一樣」和「每一邊都照常回答客人」，只能保證一個。"
year: "1998 至 2012"
group: "資料不能算錯"
en: "CAP, eventual consistency"
line: "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？"
like: ["兩家分店共賣最後一張票，電話突然斷了。兩邊都賣，可能賣出兩張；都不賣，客人會生氣。"]
problem: ["兩個機房之間的線斷了，兩邊都有客人在下單。"]
did: ["CAP 定理說：兩地之間斷線的時候，「兩邊看到的資料永遠一樣」和「每一邊都照常回答客人」，只能保證一個。"]
deep: ["一種做法是只讓其中一邊繼續接單，另一邊先暫停。另一種是兩邊都先收下，線接回來再對帳。不同的事可以選不同的做法：賣票用前一種，按讚用後一種。"]
when: ["資料放在兩個以上的地方就會碰到。"]
today: ["請業務選：斷線五分鐘時，「先收單後對帳」還是「請稍後再試」。"]
pro: ["證明把節點分成 G₁、G₂ 兩區，比較兩場執行，兩場裡兩區之間的訊息都全部遺失。第一場沒有人寫入，G₂ 的讀取必須回初始值 v₀。第二場 G₁ 先寫入 v₁ 並回報成功，之後才有人在 G₂ 讀取。G₂ 在兩場裡看到的一模一樣，又不能不回應，只能同樣回 v₀，第二場就違反線性一致。", "注意 C 是線性一致，不是 ACID 的 C；A 要求每個沒故障的節點都要回應，不是「幾個九」。PACELC 補上另一半：資料有副本時，就算網路沒有分區，也要在延遲和一致之間取捨。", "CALM 定理換從程式問。在它的計算模型裡，不需協調、結果又一致的分散式做法存在，若且唯若程式是單調的（輸入變多，結論只增不減）。這裡的一致是指結果不受訊息順序影響，不保證讀得到最新寫入。"]
photo: {"l": "/assets/img/se-library/tech-cap.webp", "lw": 960, "lh": 727, "s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "lp": "50% 40%", "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話", "cap": "《貝爾電話雜誌》裡的總機室。線一斷，兩邊就只能各自決定", "by": "Bell Telephone Magazine／Internet Archive", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Bell_telephone_magazine_(1922)_(14569672417).jpg"}
related: [{"k": "人物", "t": "Eric Brewer", "u": "/education/software-engineering/people/brewer/", "d": "網路斷線時，你得在「給舊答案」和「不給答案」之間選一個。", "img": {"s": "/assets/img/se-library/person-brewer-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Eric Brewer 在戶外咖啡座微笑"}}, {"k": "人物", "t": "Werner Vogels", "u": "/education/software-engineering/people/vogels/", "d": "副本會慢一點，但最後會一樣；系統要設計成等得起。", "img": {"s": "/assets/img/se-library/person-vogels-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Werner Vogels 微笑，脖子上掛著識別證"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "事故與故事", "t": "AT&T 長途電話大當機", "u": "/education/software-engineering/events/att/", "d": "程式裡一個字放錯位置，電話交換機就一台接一台倒。", "img": {"s": "/assets/img/se-library/event-att-s.webp", "sw": 480, "sh": 320, "alt": "一棟幾乎沒有窗戶的高樓，外牆是整片的石板"}}, {"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}]
plays: [{"t": "兩支手機時間不一樣，誰先留言？", "u": "/education/software-engineering/play/clock/", "d": "不看幾點，也能證明誰先誰後。", "w": "clock"}]
sources: [{"t": "CAP Twelve Years Later", "u": "https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/"}, {"t": "Eventually Consistent", "u": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html"}, {"t": "Gilbert、Lynch 的證明", "u": "https://groups.csail.mit.edu/tds/papers/Gilbert/Brewer6.pdf"}, {"t": "Keeping CALM（2019）", "u": "https://arxiv.org/abs/1901.01930"}]
aliases: ["CAP, eventual consistency"]
glp: [{"t": "節點", "d": "網路上的一個點，可能是一台電腦，也可能是一支會跟別人傳訊息的程式。在樹狀圖裡，指一個分岔或末端。"}, {"t": "線性一致", "d": "每個操作都像在「提出」到「收到回覆」之間的某一瞬間完成。先做完的，一定排在後來才開始的前面。"}, {"t": "ACID", "d": "交易的四個保證：要嘛全做要嘛全不做、不破壞規則、同時進行也不互相干擾、做完就不會消失。"}, {"t": "副本", "d": "同一份資料放在另一台機器上的拷貝。"}, {"t": "延遲", "d": "從送出請求到收到回應要等多久。"}]
updated: "2026-12-23"
prev_item: {"t": "冪等", "u": "/education/software-engineering/techniques/idempotency/"}
next_item: {"t": "分散式計算的八個錯誤假設", "u": "/education/software-engineering/techniques/fallacies/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
