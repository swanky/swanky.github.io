---
kind: "event"
key: "event-leftpad"
title: "left-pad 下架"
seo_title: "left-pad 下架（2016）：作者收回自己寫的小工具，好幾千個專案跟著倒"
description: "寫程式的人常拿別人寫好的小工具來用，這種工具叫套件，很多放在一個叫 npm 的倉庫。2016 年 3 月，一位作者因為名稱的爭議…"
year: "2016"
group: "大當機"
line: "作者收回自己寫的小工具，好幾千個專案跟著倒。"
what: ["寫程式的人常拿別人寫好的小工具來用，這種工具叫套件，很多放在一個叫 npm 的倉庫。", "2016 年 3 月，一位作者因為名稱的爭議，把自己的 273 個套件收回，包括只會在文字前面補空白的 left-pad。好幾千個專案馬上做不出成品。"]
why: ["很多有名的工具沒有直接用它，是它們用的工具又用到它。那時候，倉庫允許作者隨時收回。"]
lesson: ["你選了一個套件，它用到別的套件，別的又用到別的。最底下那個不見了，上面全部一起倒。"]
myth: ["「把版本號寫死就安全了」只對一半。那只保證不會換到別的版本；原本的套件要是消失了，還是裝不回來，除非自己留了一份。"]
teach: ["程式是他寫的，他想收回就收回，結果好幾千個專案停擺。你站哪一邊？"]
use: ["常用的線上工具，重要的成果自己另存一份，它哪天關掉也不怕。"]
fact: {"n": "11 行", "t": "被收回的那個小套件，全部就這麼長"}
photo: {"l": "/assets/img/se-library/event-leftpad.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/event-leftpad-s.webp", "sw": 480, "sh": 320, "alt": "一座左右交錯、看起來快倒的疊疊樂", "cap": "疊疊樂。抽掉底下一塊，上面就可能一起倒，拿來比方這件事", "by": "Jason7825", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Jenga_arrangement.jpg", "lp": "50% 60%"}
related: [{"k": "做法", "t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/", "d": "先知道自己用了什麼，才知道自己有沒有中。", "img": {"s": "/assets/img/se-library/tech-supply-chain-s.webp", "sw": 480, "sh": 320, "alt": "麵包師傅站在工作檯後面，檯上排滿揉好的麵糰"}}, {"k": "事故與故事", "t": "Log4Shell", "u": "/education/software-engineering/events/log4shell/", "d": "寫日記的工具，看到某種暗號，就照著去做。", "img": {"s": "/assets/img/se-library/event-log4shell-s.webp", "sw": 720, "sh": 480, "alt": "手寫字樣的 Log4Shell 標誌", "fit": true}}, {"k": "事故與故事", "t": "Shai-Hulud：會自己散播的套件", "u": "/education/software-engineering/events/shai/", "d": "偷到一個人的鑰匙，就用他的名義再毒下一個套件。", "img": {"s": "/assets/img/se-library/event-shai-s.webp", "sw": 480, "sh": 320, "alt": "日出時的紅色沙丘，稜線把亮面和暗面切成兩半"}}]
sources: [{"t": "npm 官方說明", "u": "https://blog.npmjs.org/post/141577284765/kik-left-pad-and-npm"}, {"t": "The Register：11 行程式引發的混亂（2016）", "u": "https://www.theregister.com/2016/03/23/npm_left_pad_chaos/"}]
gl: [{"t": "套件", "d": "別人打包好、可以裝進自己程式裡的東西。裝一個，常會連帶裝進它自己要用的其他套件。"}, {"t": "npm", "d": "JavaScript 的套件倉庫，也是安裝套件的工具。"}]
updated: "2026-12-23"
prev_item: {"t": "Heartbleed", "u": "/education/software-engineering/events/heartbleed/"}
next_item: {"t": "GitLab 刪錯資料庫", "u": "/education/software-engineering/events/gitlab/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
