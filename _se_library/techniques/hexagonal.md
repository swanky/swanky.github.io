---
kind: "tech"
key: "tech-hexagonal"
title: "六角架構"
seo_title: "六角架構：規則放中間，資料庫和畫面都像插頭，可以換"
description: "規則放中間，資料庫和畫面都像插頭，可以換。核心和外界約定好幾個接口，叫做「埠」。畫面、批次腳本、自動測試都從同一個「報名」埠進來；核心要存資料時…"
year: "2005"
group: "寫出來，還要改得動"
en: "Ports and Adapters"
line: "規則放中間，資料庫和畫面都像插頭，可以換。"
like: ["萬用插座。吹風機、充電器都能插，牆裡的電線不用改。"]
problem: ["想測一條「額滿就不能報名」的規則，得先開資料庫、起網站、登入。"]
did: ["核心和外界約定好幾個接口，叫做「埠」。畫面、批次腳本、自動測試都從同一個「報名」埠進來；核心要存資料時，走「名額存取」埠，後面接真的資料庫或記憶體裡的假資料都行。負責轉接的程式叫轉接器。"]
deep: ["測試程式也是一種轉接器，所以同一套規則不用真的資料庫就能跑。"]
when: ["規則多、會活很久的系統值得。只有存取資料的小工具不必。"]
today: ["把規則和外部服務分開後，AI 改完可以先快速測規則，再另外測資料庫和連線。"]
pro: ["核心若寫成對介面參數化的程式，就能換上不同的轉接器執行：真實資料庫、記憶體假資料、只記錄呼叫的探針。這和 tagless final、代數效應是相近的想法：先描述「要做什麼」，再把「怎麼做」交給不同的解譯器或處理器。", "隱藏的風險是假資料庫和真的語意不同，而且兩個方向都可能。記憶體版若讓一整筆交易做完，才輪到下一筆，隔離反而比正式環境強：許多資料庫的預設隔離等級擋不住寫入偏斜，例如 PostgreSQL 的 Read Committed、MySQL 的 Repeatable Read。記憶體版也可能比較鬆，例如不支援交易；或單純不一樣，例如比對字串時分不分大小寫。所以同一套契約測試要對每個轉接器都跑；兩人同時操作的情況，還得在正式使用的資料庫和隔離等級上測。"]
photo: {"l": "/assets/img/se-library/tech-hexagonal.webp", "lw": 960, "lh": 504, "s": "/assets/img/se-library/tech-hexagonal-s.webp", "sw": 480, "sh": 320, "mod": "有裁切", "alt": "黃色牆上三個插座面板，插著形狀不同的黑色插頭", "cap": "南非新舊三種插座，中間那個兩種插頭都能插", "by": "Tommy animator", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Old,_old_and_new_za_plug,_and_new_za_plug.png"}
related: [{"k": "人物", "t": "Alistair Cockburn", "u": "/education/software-engineering/people/cockburn/", "d": "把核心規則放中間，資料庫和畫面都只是插頭。", "img": {"s": "/assets/img/se-library/person-cockburn-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Alistair Cockburn 戴眼鏡微笑"}}, {"k": "做法", "t": "依賴注入", "u": "/education/software-engineering/techniques/di/", "d": "測試訂單程式時，怎麼避免真的寄信給顧客？", "img": {"s": "/assets/img/se-library/tech-di-s.webp", "sw": 480, "sh": 320, "alt": "戴帽子的鼓手在藍色燈光下打鼓"}}, {"k": "做法", "t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/", "d": "先寫好怎樣算對，再動手寫程式。", "img": {"s": "/assets/img/se-library/tech-tdd-s.webp", "sw": 480, "sh": 320, "alt": "海邊一座水泥籃球架，籃框後面是海和藍天"}}, {"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}]
sources: [{"t": "Alistair Cockburn 原文", "u": "https://alistair.cockburn.us/hexagonal-architecture/"}]
aliases: ["Ports and Adapters"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
glp: [{"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}, {"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "正式環境", "d": "真正的使用者正在用的那一套系統。"}, {"t": "隔離等級", "d": "資料庫讓同時進行的交易互相看到多少。管得鬆，通常比較快，也比較可能出怪事。"}, {"t": "寫入偏斜", "d": "兩個人看著同一份舊資料，各改各的。單獨看都合理，加在一起卻違反規則。"}, {"t": "契約測試", "d": "檢查測試用的替身和真的東西，遇到同樣的要求會不會給出同樣的回答。"}]
updated: "2026-12-23"
prev_item: {"t": "絞殺榕：慢慢換掉舊系統", "u": "/education/software-engineering/techniques/strangler-fig/"}
next_item: {"t": "依賴注入", "u": "/education/software-engineering/techniques/di/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
