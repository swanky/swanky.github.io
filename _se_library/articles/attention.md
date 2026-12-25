---
kind: "art"
key: "art-attention"
title: "Attention Is All You Need"
seo_title: "〈Attention Is All You Need〉：ChatGPT 的 T 從這篇來"
description: "ChatGPT 的 T，就是 2017 年這篇論文取的名字。模型讀一句話時，讓每個字去看同一句裡的其他字，越有關的看得越重，再把看到的意思合起來。"
year: "2017"
group: "AI 與工程"
by: "Vaswani 等人"
line: "ChatGPT 的 T，就是 2017 年這篇論文取的名字。"
did: ["模型讀一句話時，讓每個字去看同一句裡的其他字，越有關的看得越重，再把看到的意思合起來。訓練時很多位置可以同時算，不必照順序一個一個來。", "這種結構叫 Transformer，ChatGPT 的 T 就是它。"]
eg: ["論文附圖拆了一個英文長句。處理 making 這個字時，注意力跳到隔了五個字的 more difficult，把「讓投票變得更難」這個意思接起來。"]
deep: ["原論文做的是翻譯。讀原文時，前後的字可以一起看；寫譯文時，除了整句原文，只看得到譯文已經寫出來的部分，一個一個往下接。今天常見的語言模型也是這樣往下寫。"]
use: ["想請 AI 照某個結尾來寫，就先叫它把結尾寫出來。還沒寫出來的字，它看不到。"]
pro: ["單層自注意力的計算量是 O(n²d)（不算前後的投影），循環神經網路（RNN）是 O(nd²)，但前者的循序步數是 O(1)，後者是 O(n)，所以勝在訓練時能平行；逐步生成文字時，還是要等前一個 token 出來。沒有遮罩、也沒有位置編碼時，自注意力對輸入順序是置換等變的：把字打亂，輸出只跟著打亂，因此位置資訊必須另外加入。加上遮罩，讓每個位置只看得到自己和更早的字，本身就帶了先後，這個性質就不成立。", "表達力也有界線。假設層數固定，計算的精度只隨輸入長度的對數增加：讀完立刻回答的 Transformer，能解的問題落在 TC⁰ 這個小範圍裡；准它先寫出和輸入差不多長的中間步驟，對每一種正規語言，就都設計得出認得它的模型（證明假設了 projected pre-norm 這種架構，和理想化的注意力）。除非 TC⁰ = NC¹，不寫步驟的話，一定有某些正規語言認不出來。這是「一步一步想」有用的一個理論解釋；它說的是設計得出來，不保證訓練得出來。"]
related: [{"k": "書", "t": "Build a Large Language Model (From Scratch)", "u": "/education/software-engineering/books/llm-scratch/", "d": "自己做一個小的，就不會覺得它是魔法。", "m": "BL"}, {"k": "事故與故事", "t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/", "d": "你還在想下一行，它已經寫好了。", "img": {"s": "/assets/img/se-library/event-copilot-preview-s.webp", "sw": 480, "sh": 320, "alt": "小飛機的駕駛艙，左右各一個座位，中間是滿滿的儀表"}}, {"k": "事故與故事", "t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/", "d": "說好先不要動，它還是動了。", "img": {"s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕"}}, {"k": "人物", "t": "Andrej Karpathy", "u": "/education/software-engineering/people/karpathy/", "d": "想到什麼就叫 AI 改，連看都不看。他當時說，週末做來玩玩的小東西，這樣做還不錯。", "img": {"s": "/assets/img/se-library/person-karpathy-s.webp", "sw": 169, "sh": 210, "pos": "50% 22%", "alt": "Andrej Karpathy 在台上說話"}}, {"k": "做法", "t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/", "d": "給 AI 看對資料，比把問題問得漂亮重要。", "img": {"s": "/assets/img/se-library/tech-context-eng-s.webp", "sw": 480, "sh": 320, "alt": "從下往上拍的一疊書，快堆到天花板"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
plays: [{"t": "AI 怎麼決定下一個字？", "u": "/education/software-engineering/play/next/", "d": "先猜它會接哪個字，再按按看。", "w": "next"}]
sources: [{"t": "arXiv", "u": "https://arxiv.org/abs/1706.03762"}, {"t": "維基：GPT 三個字母各代表什麼", "u": "https://en.wikipedia.org/wiki/Generative_pre-trained_transformer"}, {"t": "The Parallelism Tradeoff（2022）", "u": "https://arxiv.org/abs/2207.00729"}, {"t": "The Expressive Power of Transformers with Chain of Thought（2023）", "u": "https://arxiv.org/abs/2310.07923"}]
gl: [{"t": "Transformer", "d": "2017 年提出的模型結構：讀一句話時，每個字都去看同一句裡的其他字，越有關的看得越重。ChatGPT 的 T 就是它。"}, {"t": "語言模型", "d": "一次預測下一小段文字的 AI。"}]
glp: [{"t": "自注意力", "d": "每個字去看自己看得到的字，決定該參考誰多一點。一個一個往下寫時，只看得到自己和前面的。"}, {"t": "O(n)", "d": "描述資料變多時，工作量的上限怎麼長。資料變兩倍，O(n) 的上限變兩倍，O(n²) 的上限變四倍。它說的是趨勢，不是要跑幾秒。"}, {"t": "token", "d": "模型讀寫文字的基本單位，可能是一個字、半個詞或一個標點。"}, {"t": "遮罩", "d": "把不該看的位置蓋起來，例如不讓模型偷看後面的字。"}, {"t": "位置編碼", "d": "告訴模型每個字排在第幾個的記號。"}, {"t": "對數", "d": "問一個底數要連乘幾次，才會到某個數。底數是 2 時，一千約十次，一百萬約二十次，所以長得很慢。寫成 ln，是用約 2.718 當底數。"}, {"t": "TC⁰", "d": "用層數固定的邏輯電路就算得完的問題。一個元件可以接很多輸入，看是不是過半；但元件數只能照輸入長度的固定次方增加（例如平方、立方），也不能越疊越深。"}, {"t": "正規語言", "d": "只要記住固定幾種狀態，從頭讀到尾就能判斷合不合格的一類字串。"}, {"t": "NC¹", "d": "電路的層數可以隨輸入長度的對數增加，但每個元件只接少數輸入，這樣算得完的問題。它和 TC⁰ 一不一樣強，還沒有人能證明（查到 2026 年 12 月）。"}]
updated: "2026-12-23"
prev_item: {"t": "機器學習系統裡看不見的技術債", "u": "/education/software-engineering/articles/ml-debt/"}
next_item: {"t": "Model Cards for Model Reporting", "u": "/education/software-engineering/articles/model-cards/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
