---
kind: "play"
key: "play-clock"
title: "兩支手機時間不一樣，誰先留言？"
kt: "兩支手機時間不一樣，｜誰先留言？"
widget: "clock"
seo_title: "兩支手機時間不一樣，誰先留言？"
description: "時間戳記會把先後弄反。讓三個人互傳訊息，看電腦怎麼不看幾點，也說得出誰先誰後。"
dig: "不看幾點，怎麼證明誰先誰後"
hook: ["小安先留言，小貝看到才回覆。可是小安的手機快三分鐘，小貝的慢兩分鐘，照時間戳記排，回覆竟然跑到留言前面。電腦也有同樣的麻煩：就算定時對時，每台還是差一點點，幾毫秒就可能把先後弄反。"]
play: ["每個人身上帶一個數字：做一件事就加 1；傳訊息也加 1，再把數字附在訊息上。試試看，收到訊息的人，數字會怎麼變。"]
idea: ["Lamport 的想法是，先不問「幾點」，改問「誰可能影響誰」。每個人自己數，做一件事就加一；收到訊息時，從兩個人裡比較大的那個數字，再往上加一。", "小貝要先看到留言才能回覆，所以回覆的數字一定比留言大。要是兩個人各自留言，誰也沒看到誰的，這套數字就答不出誰先。"]
use: ["想弄清楚誰先說的，找「哪一句回應了哪一句」，比看時間可靠。不是同一個人說的，一路往回追也接不起來的兩句，光看對話分不出先後。"]
yet: ["很多人同時改一份文件，隨時有人加入、有人離開。要分得清誰受到誰的影響，最少得記多少東西？這題還在研究。"]
say: ["要說「甲比乙早」，得有憑據：是同一個人接連做的，或是乙收到了甲的訊息，或是中間能這樣一個接一個連起來。有憑據的，甲的數字一定比較小。只看到數字小，還不能說它比較早。"]
core: ["定義 a → b（a 先於 b）：同一個人先做 a 再做 b；或 a 是送出、b 是收到同一則訊息；或可由前兩者串接而成。Lamport 時鐘保證 a → b 時 C(a) < C(b)。"]
proof: ["同一個人連續做兩件事，計數至少加一，所以成立。", "收到訊息時，新計數是「自己的」和「訊息上的」取大的那個再加 1，一定大於送出時的計數，所以成立。", "其他先後關係都由這兩種串接而成，小於關係可以遞移，所以全部成立。", "反過來不成立。小安先忙了十件事才留言，得到 11；小貝晚一秒留言，但這是小貝的第一件事，得到 1。數字小，不代表比較早。"]
more: ["想要「若且唯若」，要改用向量時鐘：每個人記住所有人的計數，三個人就記三格，一開始都是 0。做一件事，就把自己那格加一；傳訊息也算一件事，加完把整排數字一起送出去；收到時，先逐格取比較大的，再把自己那格加一。這樣每一格記的都是：到目前為止，我知道那個人做了幾件事。", "V(a) < V(b) 的意思是，V(a) 每一格都不大於 V(b)，而且至少有一格更小。它成立，若且唯若 a → b。先假設 a 影響得到 b：a 知道的 b 全都知道，b 還多了自己這一件，所以 V(a) < V(b)。反過來，設 a 是小安的第 k 件事，而且 V(a) < V(b)：b 記的小安那格至少是 k，表示第 k 件事的消息已經一路傳到 b，也就是 a → b。兩邊互有大小，就是誰也沒影響到誰。", "代價是資料量隨人數成長；Charron-Bost 證明，n 個人的系統裡，有些過程非用到 n 格不可。", "真的想知道「幾點」，Google 的 Spanner 走另一條路：用 GPS 和原子鐘，讓每台機器知道現在落在哪一小段時間裡。交易先選定一個時間，等到這一小段最早的那一端也過了它，才公開結果。"]
open: [{"s": "證明做不到", "d": "用逐格比大小的向量，格數卻比人數少，還要保證每次都分得清先後。上面說的 Charron-Bost 在 1991 年證明，有些過程非用到 n 格不可。"}, {"s": "解開一部分", "d": "成員隨時進出的系統裡，怎麼用很小的資料量保留足夠的因果資訊？Interval Tree Clocks（2008）讓成員自己分出代號，不必有人統一發號，資料量也跟著現有人數增減。多人同時編輯文件這類研究還在找更省的做法，例如 2025 年發表的 Eg-walker。"}]
related: [{"k": "人物", "t": "Leslie Lamport", "u": "/education/software-engineering/people/lamport/", "d": "先把問題寫清楚，再寫解法。", "img": {"s": "/assets/img/se-library/person-lamport-s.webp", "sw": 377, "sh": 471, "pos": "50% 22%", "alt": "Leslie Lamport 站在樹籬前，穿淺色 T 恤"}}, {"k": "做法", "t": "CAP 與最終一致", "u": "/education/software-engineering/techniques/cap/", "d": "兩地斷線時，要兩邊都能接單，還是保證兩邊看到的一樣？", "img": {"s": "/assets/img/se-library/tech-cap-s.webp", "sw": 480, "sh": 320, "alt": "黑白照片：一整排接線生背對鏡頭坐在電話總機前，前方兩個人隔著桌子講話"}}, {"k": "事故與故事", "t": "AT&T 長途電話大當機", "u": "/education/software-engineering/events/att/", "d": "程式裡一個字放錯位置，電話交換機就一台接一台倒。", "img": {"s": "/assets/img/se-library/event-att-s.webp", "sw": 480, "sh": 320, "alt": "一棟幾乎沒有窗戶的高樓，外牆是整片的石板"}}]
sources: [{"t": "Lamport 1978 年論文", "u": "https://lamport.azurewebsites.net/pubs/time-clocks.pdf"}, {"t": "維基：Vector clock", "u": "https://en.wikipedia.org/wiki/Vector_clock"}, {"t": "Garg 等人：同步訊息的時間戳（內文說明 Charron-Bost 的下限）", "u": "https://personal.utdallas.edu/~neerajm/publications/journals/timestamping.pdf"}, {"t": "Interval Tree Clocks（2008）", "u": "https://link.springer.com/chapter/10.1007/978-3-540-92221-6_18"}, {"t": "Eg-walker（Gentle、Kleppmann，2025）", "u": "https://arxiv.org/abs/2409.14252"}, {"t": "Spanner 論文頁", "u": "https://research.google/pubs/spanner-googles-globally-distributed-database-2/"}]
gl: [{"t": "時間戳記", "d": "替一件事記下的時間或順序編號。兩台機器的時間不一定對得上。"}]
glp: [{"t": "向量", "d": "一排有順序的數字。可以記下一個詞的特徵，也可以記下每個人各做了幾件事。"}, {"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}]
updated: "2026-12-23"
prev_item: {"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/"}
next_item: {"t": "五個人投票，幾個人不見了還算數？", "u": "/education/software-engineering/play/vote/"}
og_image: "/assets/img/se-library/og/play.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "十個動手玩的軟體問題"
---
