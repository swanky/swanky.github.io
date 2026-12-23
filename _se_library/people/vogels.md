---
kind: "person"
key: "person-vogels"
title: "Werner Vogels"
seo_title: "Werner Vogels：副本會慢一點，但最後會一樣；系統要設計成等得起"
description: "他是亞馬遜的技術長，2007 年的 Dynamo 論文作者之一；2008 年寫〈Eventually Consistent〉，把各種一致性的等級講清楚。"
year: "2007、2008"
group: "把資料接起來的人"
tag: "把「最終一致」講給工程師聽"
line: "副本會慢一點，但最後會一樣；系統要設計成等得起。"
problem: ["亞馬遜的購物車不能因為某台機器連不上就拒絕客人加東西。"]
did: ["他是亞馬遜的技術長，2007 年的 Dynamo 論文作者之一；2008 年寫〈Eventually Consistent〉，把各種一致性的等級講清楚。"]
deep: ["他把一致性分成好幾級，例如「自己寫的自己一定讀得到」。很多時候使用者要的只是這一級，不必付最強一致的代價。"]
myth: ["最終一致不是「大概會對」。它有明確的條件：沒有新的更新之後，所有副本會收斂到同一個值。"]
today: ["畫面上顯示餘額或名額時，先決定使用者看到舊資料幾秒算可以接受，再選技術。"]
photo: {"l": "/assets/img/se-library/person-vogels.webp", "lw": 799, "lh": 1100, "s": "/assets/img/se-library/person-vogels-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Werner Vogels 微笑，脖子上掛著識別證", "by": "Raysonho @ Open Grid Scheduler / Grid Engine", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:WernerVogels.JPG"}
ai_view: {"when": "2025 年 12 月", "kind": "報導", "say": "他說，靠感覺寫可以，但要緊盯做出來的是什麼。工作是你的，不是工具的。你做的，就由你負責。", "t": "SiliconANGLE：Vogels 的 re:Invent 演講", "u": "https://siliconangle.com/2025/12/05/amazon-cto-werner-vogels-foresees-rise-renaissance-developer-final-keynote-aws-reinvent/"}
related: [{"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}, {"k": "文章", "t": "Dynamo：Amazon 的高可用鍵值儲存", "u": "/education/software-engineering/articles/dynamo/", "d": "購物車隨時都要能加東西，對不上的之後再合。", "m": "Dynamo"}, {"k": "人物", "t": "Eric Brewer", "u": "/education/software-engineering/people/brewer/", "d": "網路斷線時，你得在「給舊答案」和「不給答案」之間選一個。", "img": {"s": "/assets/img/se-library/person-brewer-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Eric Brewer 在戶外咖啡座微笑"}}]
sources: [{"t": "Eventually Consistent（2008）", "u": "https://www.allthingsdistributed.com/2008/12/eventually_consistent.html"}, {"t": "Dynamo 論文（2007）", "u": "https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf"}, {"t": "SiliconANGLE：Vogels 的 re:Invent 演講", "u": "https://siliconangle.com/2025/12/05/amazon-cto-werner-vogels-foresees-rise-renaissance-developer-final-keynote-aws-reinvent/"}]
aliases: ["沃格斯", "AWS", "雲端"]
gl: [{"t": "副本", "d": "同一份資料放在另一台機器上的拷貝。"}, {"t": "一致性", "d": "規定大家在不同地方、不同時間，可以讀到哪些結果。嚴格的一種是：一寫完，之後所有人都讀得到新的。"}]
updated: "2026-12-23"
prev_item: {"t": "Jeff Dean", "u": "/education/software-engineering/people/dean/"}
next_item: {"t": "Margaret Hamilton", "u": "/education/software-engineering/people/hamilton/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
