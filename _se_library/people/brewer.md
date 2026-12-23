---
kind: "person"
key: "person-brewer"
title: "Eric Brewer"
seo_title: "Eric Brewer：網路斷線時，你得在「給舊答案」和「不給答案」之間選一個"
description: "他提出 CAP：一致性、可用性、容忍網路分斷三者不能同時全拿。2002 年由 Gilbert 和 Lynch 給出證明。"
year: "1998 至 2000、2012"
group: "把資料接起來的人"
tag: "提出 CAP 定理的人"
line: "網路斷線時，你得在「給舊答案」和「不給答案」之間選一個。"
problem: ["資料放在好幾台機器上，彼此的網路偶爾會斷。斷線時有人來寫資料，該收還是不收？"]
did: ["他提出 CAP：一致性、可用性、容忍網路分斷三者不能同時全拿。2002 年由 Gilbert 和 Lynch 給出證明。"]
deep: ["2012 年他自己寫文章修正大家的理解：「三選二」一直有誤導性。網路沒斷的時候，一致和可用不必二選一；而且同一個系統裡，不同操作可以做不同選擇。"]
myth: ["「我們選 AP，所以不用管一致性」。實際要設計的是：斷線時怎麼辦，接回來之後怎麼對帳。"]
today: ["跟業務談的時候換句話問：「連不上的那五分鐘，要讓客人先下單、事後對帳，還是直接請他稍後再試？」"]
photo: {"l": "/assets/img/se-library/person-brewer.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/person-brewer-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Eric Brewer 在戶外咖啡座微笑", "by": "Vera de Kok", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:TNW_Con_EU15_-_Eric_Brewer_(scientist)-2.jpg"}
related: [{"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}, {"k": "人物", "t": "Werner Vogels", "u": "/education/software-engineering/people/vogels/", "d": "副本會慢一點，但最後會一樣；系統要設計成等得起。", "img": {"s": "/assets/img/se-library/person-vogels-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Werner Vogels 微笑，脖子上掛著識別證"}}, {"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}]
sources: [{"t": "CAP Twelve Years Later（2012）", "u": "https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/"}, {"t": "維基：Eric Brewer", "u": "https://en.wikipedia.org/wiki/Eric_Brewer_(scientist)"}]
aliases: ["布魯爾"]
gl: [{"t": "一致性", "d": "規定大家在不同地方、不同時間，可以讀到哪些結果。嚴格的一種是：一寫完，之後所有人都讀得到新的。"}, {"t": "可用性", "d": "需要的時候用得到，而且回應是對的。CAP 定理另有定義：每一台沒壞的機器，收到請求最後都要回答。"}]
updated: "2026-12-23"
prev_item: {"t": "Tim Berners-Lee", "u": "/education/software-engineering/people/berners-lee/"}
next_item: {"t": "Jeff Dean", "u": "/education/software-engineering/people/dean/"}
og_image: "/assets/img/se-library/og/people.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要人物"
---
