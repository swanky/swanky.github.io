---
kind: "event"
key: "event-therac"
title: "Therac-25 放射治療機"
seo_title: "Therac-25 放射治療機（1985至1987）：原本由硬體擋下的危險"
description: "這台由電腦控制的放射治療機，至少發生六次過量照射，有病人因此死亡。後來查出兩個程式錯誤。第一個：操作員打錯一個設定，馬上改回來。"
year: "1985 至 1987"
group: "人命關天"
line: "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。"
what: ["這台由電腦控制的放射治療機，至少發生六次過量照射，有病人因此死亡。"]
why: ["後來查出兩個程式錯誤。第一個：操作員打錯一個設定，馬上改回來。機器那時正忙著擺好零件，要八秒左右；在這段時間裡改的，程式沒發現，就照一半新、一半舊的設定放射。", "第二個：有個數字每檢查一次就加一，最多到 255，再加就變回零。偏偏程式看到零，就以為不用檢查。前一代機器還有別的零件擋著，這台拿掉了一部分，程式一出錯，就沒有東西擋得住。"]
lesson: ["會傷到人的機器，不能只靠一層保護。軟體判斷錯了，還要有別的東西擋得住；螢幕上的訊息，也要讓操作的人看得懂。"]
myth: ["換掉那個 bug 就安全了？調查者認為問題在整套做法：過度相信軟體、沒有獨立檢查、收到回報卻不相信。"]
teach: ["畫面跳出「故障 54」，機器說治療只是暫停，按一個鍵就能繼續。這台機器平常就愛停，每次按下去都沒事。你會按嗎？"]
ans: ["當年的操作員按了，病人因此又被照了一次。說明書查不到「故障 54」是什麼意思，機器還顯示劑量太少。換成別人，也很可能會按。所以要改的是那句訊息：發生了什麼、現在能不能繼續，都要寫清楚。"]
use: ["畫面跳出看不懂的訊息，按掉之前拍下來的那張照片，比「它突然壞了」好查得多。"]
fact: {"n": "8 秒左右", "t": "這段時間裡改的設定，程式沒有發現"}
photo: {"l": "/assets/img/se-library/event-therac.webp", "lw": 500, "lh": 605, "s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "mod": "有裁切", "lp": "55% 40%", "alt": "Therac-25 放射治療機，病床旁立著巨大的機身", "cap": "Therac-25 的機身", "by": "作者不詳", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Therac_25.png"}
related: [{"k": "人物", "t": "Nancy Leveson", "u": "/education/software-engineering/people/leveson/", "d": "每個零件都照規格運作，系統還是可能害死人。", "img": {"s": "/assets/img/se-library/person-leveson-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Nancy Leveson 在座談會上伸手說明"}}, {"k": "做法", "t": "端到端原則", "u": "/education/software-engineering/techniques/end-to-end/", "d": "中間每一站都說好，還是要到終點看一眼。", "img": {"s": "/assets/img/se-library/tech-end-to-end-s.webp", "sw": 480, "sh": 320, "alt": "用麻繩綁好的舊紙箱，上面印著紅十字和「戰俘包裹」的英文"}}, {"k": "書", "t": "資料密集型應用系統設計", "u": "/education/software-engineering/books/ddia/", "d": "每一種資料庫都在取捨，看懂它捨了什麼。", "m": "資料"}, {"k": "書", "t": "Java Concurrency in Practice", "u": "/education/software-engineering/books/jcip/", "d": "好幾件事同時跑，怎麼才不會打架？作者就是做那些工具的人。", "m": "JC"}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}]
plays: [{"t": "最後一個名額，誰搶到？", "u": "/education/software-engineering/play/last-seat/", "d": "兩個人同時送出報名，每一步都照規矩來。", "w": "last"}, {"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "Leveson、Turner〈An Investigation of the Therac-25 Accidents〉", "u": "https://www.cs.columbia.edu/~junfeng/08fa-e6998/sched/readings/therac25.pdf"}, {"t": "維基：Therac-25", "u": "https://en.wikipedia.org/wiki/Therac-25"}]
gl: [{"t": "bug", "d": "程式裡的錯誤。"}]
updated: "2026-12-23"
prev_item: {"t": "阿波羅 11 號的警報", "u": "/education/software-engineering/events/apollo/"}
next_item: {"t": "Morris 蠕蟲", "u": "/education/software-engineering/events/morris/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
