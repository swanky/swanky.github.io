---
kind: "art"
key: "art-monorepo"
title: "為什麼 Google 把幾十億行放在同一個倉庫"
kt: "為什麼 Google ｜把幾十億行｜放在同一個倉庫"
seo_title: "〈為什麼 Google 把幾十億行放在同一個倉庫〉這篇在講什麼"
description: "一個倉庫，全公司看得到同一份真相。說明單一倉庫的好處和代價：改共用程式時能一次改完所有使用者，但需要自己做一整套工具。"
year: "2016"
group: "大系統怎麼做"
by: "Rachel Potvin、Josh Levenberg"
line: "一個倉庫，全公司看得到同一份真相。"
did: ["說明單一倉庫的好處和代價：改共用程式時能一次改完所有使用者，但需要自己做一整套工具。"]
eg: ["《Software Engineering at Google》記了一個例子：有個 C++ 老工具被用在五十多萬個地方，要全部換成新的標準寫法。因為都在同一個倉庫，可以找出每一處，分批改完。最忙的時候，一天動到超過一萬五千個檔案。"]
deep: ["沒有那套工具，只學「放在一起」，會先得到壞處。"]
use: ["給 agent 用時多一個好處：它看得到上下游。但也要控制它能改多大範圍。"]
related: [{"k": "書", "t": "Software Engineering at Google", "u": "/education/software-engineering/books/swe-at-google/", "d": "軟體工程，是把時間算進去的寫程式。", "m": "SE"}, {"k": "做法", "t": "版本控制與分支", "u": "/education/software-engineering/techniques/version-control/", "d": "岔出去改，改好了再併回來，每一步都留紀錄。", "img": {"s": "/assets/img/se-library/tech-version-control-s.webp", "sw": 480, "sh": 320, "alt": "山谷裡的車站，兩列火車停在並排的軌道上，前方的鐵軌分岔又接回來"}}, {"k": "做法", "t": "持續整合", "u": "/education/software-engineering/techniques/ci/", "d": "大家的修改每天合一次，衝突當天就看得到。", "img": {"s": "/assets/img/se-library/tech-ci-s.webp", "sw": 480, "sh": 320, "alt": "拼圖拼好了外圍，中間還空著一大塊，旁邊散著三十多片"}}]
sources: [{"t": "論文頁", "u": "https://research.google/pubs/why-google-stores-billions-of-lines-of-code-in-a-single-repository/"}, {"t": "《Software Engineering at Google》第 22 章", "u": "https://abseil.io/resources/swe-book/html/ch22.html"}]
gl: [{"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}, {"t": "C++", "d": "從 C 長出來的程式語言。遊戲引擎、瀏覽器這些講究速度的地方常用。"}]
updated: "2026-12-23"
prev_item: {"t": "Use of Formal Methods at Amazon Web Services", "u": "/education/software-engineering/articles/aws-tla/"}
next_item: {"t": "機器學習系統裡看不見的技術債", "u": "/education/software-engineering/articles/ml-debt/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
