---
kind: "art"
key: "art-dynamo"
title: "Dynamo：Amazon 的高可用鍵值儲存"
seo_title: "〈Dynamo：Amazon 的高可用鍵值儲存〉：購物車隨時都要能加東西"
description: "購物車隨時都要能加東西，對不上的之後再合。同一個購物車存在好幾台機器上。為了讓客人隨時都能加東西，允許各台暫時不一樣，等讀的時候再合併。"
year: "2007"
group: "大系統怎麼做"
by: "DeCandia 等人"
line: "購物車隨時都要能加東西，對不上的之後再合。"
did: ["同一個購物車存在好幾台機器上。為了讓客人隨時都能加東西，允許各台暫時不一樣，等讀的時候再合併。"]
eg: ["合併的時候，「加進購物車」一定不會不見，可是刪掉的東西可能又跑回來。這種對不上的情形多嗎？他們量了 24 小時：99.94% 的讀取只看到一個版本。", "會出現好幾個版本，多半不是機器壞掉，是同時來改的變多了。來改的常常是自動跑的程式，很少是真的客人。"]
deep: ["好處是業務規則決定技術：購物車合併時多一樣商品，比少一樣好。"]
use: ["業務和工程一起讀的好論文：你的「購物車」是什麼？哪一種錯比較能接受？"]
related: [{"k": "人物", "t": "Werner Vogels", "u": "/education/software-engineering/people/vogels/", "d": "副本會慢一點，但最後會一樣；系統要設計成等得起。", "img": {"s": "/assets/img/se-library/person-vogels-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Werner Vogels 微笑，脖子上掛著識別證"}}, {"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}, {"k": "事故與故事", "t": "AWS 維吉尼亞區大當機", "u": "/education/software-engineering/events/awsoct/", "d": "兩個自動化程式搶著更新，留下一筆空白的網址紀錄。", "img": {"s": "/assets/img/se-library/event-awsoct-s.webp", "sw": 480, "sh": 320, "alt": "從飛機上往下看，一片白色屋頂的大型建築"}}]
sources: [{"t": "全文", "u": "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"}]
gl: [{"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}]
updated: "2026-12-23"
prev_item: {"t": "Paxos Made Simple", "u": "/education/software-engineering/articles/paxos/"}
next_item: {"t": "Dapper：Google 的分散式追蹤", "u": "/education/software-engineering/articles/dapper/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
