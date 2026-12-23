---
kind: "event"
key: "event-max"
title: "波音 737 MAX"
seo_title: "波音 737 MAX（2018至2019）：兩架同型的飛機，不到五個月接連墜毀"
description: "2018 年 10 月與 2019 年 3 月，兩起空難共造成 346 人死亡。737 MAX 隨後在全球多地停飛。"
year: "2018 至 2019"
group: "人命關天"
line: "兩架同型的飛機，不到五個月接連墜毀。"
what: ["2018 年 10 月與 2019 年 3 月，兩起空難共造成 346 人死亡。737 MAX 隨後在全球多地停飛。", "美國在 2020 年 11 月解除禁飛令，歐洲在 2021 年 1 月批准完成必要修改的飛機復飛。"]
why: ["有個叫 MCAS 的功能會自動壓低機頭，當時它只聽一個感測器的話，那個感測器量的是機翼迎著氣流的角度。感測器給錯數字，它就反覆動作，機組員得在很短時間內判斷。"]
lesson: ["第一次空難之前，飛行員的手冊裡沒有提到這個功能。2016 年初，波音要求拿掉，美國的航空主管機關同意了；當時他們不知道，它的設計已經改過。"]
myth: ["「飛行員沒處理好」不是全部。調查也回頭檢查當初的安全評估：它假設飛行員會怎麼反應？好幾個警報同時響，人能不能及時認出危險、做對動作，設計和驗證的時候就要算進去。"]
teach: ["如果兩個感測器都看，一個說機頭太高，一個說沒事，軟體該聽誰的？還是誰都不聽，把操縱還給人？"]
ans: ["修改後，兩個都要看。差得太多（超過 5.5 度，又持續一段時間），這個功能那趟飛行就整個停用，並且告訴飛行員。"]
use: ["兩篇文章都這樣寫，不等於有兩個來源。如果是互相抄的，只能算一個。"]
fact: {"n": "1 個感測器", "t": "說錯話，軟體就反覆把機頭往下壓"}
photo: {"l": "/assets/img/se-library/event-max.webp", "lw": 960, "lh": 639, "s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "lp": "50% 55%", "alt": "機場邊停滿了停飛的波音 737 MAX", "cap": "2019 年 4 月，停飛的 737 MAX 停在波音機場附近", "by": "SounderBruce", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Boeing_737_MAX_grounded_aircraft_near_Boeing_Field,_April_2019.jpg"}
related: [{"k": "事故與故事", "t": "Therac-25 放射治療機", "u": "/education/software-engineering/events/therac/", "d": "原本由硬體擋下的危險，改由軟體負責，軟體沒擋住。", "img": {"s": "/assets/img/se-library/event-therac-s.webp", "sw": 479, "sh": 320, "alt": "Therac-25 放射治療機，病床旁立著巨大的機身"}}, {"k": "人物", "t": "Nancy Leveson", "u": "/education/software-engineering/people/leveson/", "d": "每個零件都照規格運作，系統還是可能害死人。", "img": {"s": "/assets/img/se-library/person-leveson-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Nancy Leveson 在座談會上伸手說明"}}, {"k": "人物", "t": "Don Norman", "u": "/education/software-engineering/people/norman/", "d": "使用者一直犯同一個錯，要改的是設計。", "img": {"s": "/assets/img/se-library/person-norman-s.webp", "sw": 359, "sh": 448, "pos": "50% 22%", "alt": "Don Norman 戴著帽子，舉手比劃，另一手拿著麥克風"}}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
plays: [{"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "美國運輸安全委員會建議報告", "u": "https://www.ntsb.gov/investigations/AccidentReports/Reports/ASR1901.pdf"}, {"t": "維基：737 MAX groundings", "u": "https://en.wikipedia.org/wiki/Boeing_737_MAX_groundings"}, {"t": "FAA 時間表", "u": "https://www.faa.gov/sites/faa.gov/files/2022-08/737_MAX_Timeline.pdf"}, {"t": "EASA 復飛公告", "u": "https://www.easa.europa.eu/en/newsroom-and-events/news/easa-declares-boeing-737-max-safe-return-service-europe"}, {"t": "美國運輸部監察長報告（2021）", "u": "https://www.oig.dot.gov/sites/default/files/FAA%20Certification%20of%20737%20MAX%20Boeing%20II%20Final%20Report%5E2-23-2021.pdf"}, {"t": "美國聯邦公報：737 MAX 復飛前的修改規定（2020）", "u": "https://www.federalregister.gov/d/2020-25844"}]
updated: "2026-12-23"
prev_item: {"t": "AWS S3 打錯一個參數", "u": "/education/software-engineering/events/s3/"}
next_item: {"t": "SolarWinds 供應鏈攻擊", "u": "/education/software-engineering/events/solarwinds/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
