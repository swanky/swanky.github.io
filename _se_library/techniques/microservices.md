---
kind: "tech"
key: "tech-microservices"
title: "先單體，再談微服務"
seo_title: "先單體，再談微服務：拆開是為了讓不同團隊能各自上線"
description: "拆開是為了讓不同團隊能各自上線。James Lewis 和 Martin Fowler 在 2014 年整理出微服務的樣貌：一個應用拆成幾個小服務，各自跑…"
year: "2014、2015"
group: "寫出來，還要改得動"
cell: 2
en: "Monolith first、Microservices"
tag: "拆服務之前先問團隊"
line: "拆開是為了讓不同團隊能各自上線。"
like: ["一家餐廳拆成十個攤位。每攤可以自己休息、自己擴大，但客人點一份套餐，得有人跑十攤。"]
problem: ["單體是整套系統做成一個程式、一起上線。它大到一個小改動也要整包重上，十個團隊排隊等同一個上線日。"]
did: ["James Lewis 和 Martin Fowler 在 2014 年整理出微服務的樣貌：一個應用拆成幾個小服務，各自跑、各自部署，照業務能力切。", "隔年 Fowler 又寫了一篇提醒：他聽到的成功案例，幾乎都是從單體長大後才拆的；一開始就用微服務的，多半陷入嚴重麻煩。"]
deep: ["原因有兩個。產品剛起步，不確定有沒有人要，先求快。再來，邊界要畫對才拆得動，而邊界只有做過一陣子才看得清楚。在單體裡搬一條界線是改幾個檔案，跨服務搬就是一個專案。"]
myth: ["微服務不會讓系統變簡單。它把複雜從程式裡搬到網路上：逾時、重試、資料不一致，都要自己處理。"]
when: ["好幾個團隊互相卡住上線時再拆。一個團隊、一個產品，先把單體裡的模組切乾淨。"]
today: ["AI 生出一個新服務只要幾分鐘，養它要好幾年。數一數誰要輪班顧它，再決定。"]
pro: ["串接呼叫的可用性會相乘。一個請求若要 n 個服務全部成功，每個可用性都是 a（用同一種請求、同一段時間量），故障互相獨立，又沒有備援頂替，整體大約是 aⁿ：三十個 99.9% 的服務串起來約 97.0%。拆分真正買到的是部署獨立性，代價是把函式呼叫變成可能部分失敗的遠端呼叫，也把單一資料庫的交易變成分散式協調。", "判斷該不該切，可看共同變更：Lewis 和 Fowler 說，兩個服務若老是一起改，就是該合併的徵兆。徵兆還不是結論，要看原因：同一次法規、共用介面或平台升級，也會讓兩邊一起改，那不代表邊界畫錯。"]
photo: {"l": "/assets/img/se-library/tech-microservices.webp", "lw": 960, "lh": 539, "s": "/assets/img/se-library/tech-microservices-s.webp", "sw": 480, "sh": 320, "alt": "晚上的夜市，攤位招牌寫著藥燉排骨，前面坐滿人", "cap": "台北饒河街夜市：一攤賣一種，各自開店、各自休息", "by": "Yosomono from Fukuoka, Japan", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Raohe_St._Night_Market_(5437592703).jpg", "lp": "60% 50%"}
related: [{"k": "人物", "t": "Martin Fowler", "u": "/education/software-engineering/people/fowler/", "d": "重構是不改變行為，只讓內部更好改。", "img": {"s": "/assets/img/se-library/person-fowler-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Martin Fowler 穿西裝外套，靠在水泥牆邊"}}, {"k": "人物", "t": "Melvin Conway", "u": "/education/software-engineering/people/conway/", "d": "系統的設計，會複製做它的那群人的溝通方式。", "img": {"s": "/assets/img/se-library/person-conway-s.webp", "sw": 480, "sh": 320, "alt": "峽谷兩側的岩壁上，橋拱各自往中間伸出，還沒接起來"}}, {"k": "人物", "t": "David Heinemeier Hansson（DHH）", "u": "/education/software-engineering/people/dhh/", "d": "他說寫程式的人要開心，然後真的照這個原則做了一套框架。", "img": {"s": "/assets/img/se-library/person-dhh-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "David Heinemeier Hansson 穿著賽車服微笑"}}, {"k": "文章", "t": "Google 平台長文", "u": "/education/software-engineering/articles/yegge-rant/", "d": "一篇只想給同事看的貼文，不小心公開，成了講平台的教材。", "m": "Google"}, {"k": "做法", "t": "限界上下文", "u": "/education/software-engineering/techniques/bounded-context/", "d": "不要逼全公司共用同一個「客戶」。", "img": {"s": "/assets/img/se-library/tech-bounded-context-s.webp", "sw": 480, "sh": 320, "alt": "三個籃子並排，裝著綠色小果、蘋果和酪梨"}}]
sources: [{"t": "Microservices（2014）", "u": "https://martinfowler.com/articles/microservices.html"}, {"t": "Monolith First（2015）", "u": "https://martinfowler.com/bliki/MonolithFirst.html"}]
aliases: ["Monolith first、Microservices"]
gl: [{"t": "單體", "d": "整套系統做成一支程式，一起測試、一起上線。"}, {"t": "微服務", "d": "把一套大系統拆成很多支小程式，各自修改、各自上線，靠網路互相呼叫。"}, {"t": "部署", "d": "把程式裝到某個環境，讓它能在那裡跑。多半是指放到真的有人在用的地方。"}, {"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}, {"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}]
glp: [{"t": "可用性", "d": "需要的時候用得到，而且回應是對的。CAP 定理另有定義：每一台沒壞的機器，收到請求最後都要回答。"}, {"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "備援", "d": "平常多準備一份，原本那份壞了就接手。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "合併", "d": "把幾份內容合成一份。版本控制裡，指把兩條修改路線合在一起。"}, {"t": "介面", "d": "露在外面、讓別人使用的那一面。給人用的是畫面和按鈕，給程式用的是一組約定。裡面怎麼做，不必知道。"}]
updated: "2026-12-23"
prev_item: {"t": "設計模式", "u": "/education/software-engineering/techniques/patterns/"}
next_item: {"t": "絞殺榕：慢慢換掉舊系統", "u": "/education/software-engineering/techniques/strangler-fig/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
