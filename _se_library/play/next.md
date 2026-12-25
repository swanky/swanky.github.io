---
kind: "play"
key: "play-next"
title: "AI 怎麼決定下一個字？"
kt: "AI 怎麼決定｜下一個字？"
widget: "next"
seo_title: "AI 怎麼決定下一個字？抽十次看看"
description: "ChatGPT 一次只往下接一小段，每一段都是抽出來的。調一調溫度、抽十次，看它為什麼每次答得不一樣。"
dig: "分數怎麼變成機率，為什麼每次答得不一樣"
hook: ["傳訊息打到「明天可能會」，手機會先猜你要的下一個字。ChatGPT 做的事很像，一次只往下接一小段：看前面所有的內容，替每個可能的下一段打分數，抽一個接上去，再重來一次。"]
play: ["先猜：抽十次，會不會每次都一樣？把「溫度」調低，抽十次；再調高，重抽十次。這裡的溫度是指抽得多隨性。"]
idea: ["它一次只往下接一小段，不是先寫好整篇再給你看。這一小段叫 token，可能是一個字、半個詞，或常一起出現的幾個字。每一小段又是抽出來的：調溫度時，分數沒有變，變的是被抽中的機會。", "所以同一個問題問兩次，答案可能不同；流暢也不等於正確，因為分數量的是「像不像會出現的文字」。"]
use: ["同一個問題，開一個新對話再問一次。有把握的事，每次說法差不多；編出來的，常常前後對不上。有研究就用這一招抓 AI 亂編。兩次都一樣，也不代表一定對。"]
yet: ["有人追蹤過一個模型裡面的訊號：看過的押韻詩大約有一半，還沒開始寫下一行，就已經在準備句尾要押的字。可是它哪些題真的在推理、哪些只是背過，研究的人也還說不清楚。"]
say: ["把每個分數換算成中獎機會，全部加起來剛好 100%。換算之前先除以「溫度」：除以很小的數，高分和低分差得更開，幾乎都是第一名中；除以很大的數，差距縮小，誰都有機會。"]
core: ["設模型給第 i 個候選的分數為 zᵢ，溫度 T > 0，抽中的機率是 Pᵢ = exp(zᵢ ÷ T) ÷ Σⱼ exp(zⱼ ÷ T)。"]
proof: ["T 趨近 0 時，最大分數的那一項會壓過其他項，等於永遠選第一名；要是有並列第一，就由並列的平分。", "T 趨近無限大時，每個 zᵢ ÷ T 都趨近 0，機率趨近平均。", "兩個候選的機率比是 exp((zᵢ − zⱼ) ÷ T)，所以溫度改變的是差距，不會改變名次。"]
more: ["分數是這樣來的：模型把前文一層一層整理過，最後一步才換算成每個候選 token 的分數。中間每一層都用注意力決定「前面哪些內容值得參考」：Attention(Q, K, V) = softmax(QKᵀ ÷ √dₖ) V。Q 是現在想找什麼，K 是每個位置拿來比對的線索，V 是比對上之後取用的內容。訓練時整段文字一次讀進去，所以還要把後面的字遮住，不讓模型先看到答案。這個 softmax 和上面抽字的不是同一次。", "除以 √dₖ 有理由：若 q 和 k 的各分量獨立、平均 0、變異數 1，內積的變異數就是 dₖ。原作者推測，dₖ 很大又不縮小時，softmax 會擠到極端，梯度變得極小。", "預訓練時最小化交叉熵，等於讓模型的分布靠近資料的分布；很少出現的事實占總損失的比重很小，光靠這個目標，不保證答對。聊天用的模型，後面還會依人的評分再調。", "溫度設為 0 就是直接選最高分，實際的服務仍不保證每次相同：伺服器會把你的問題和別人的湊成一批一起算，批次大小一變，加總的切法和浮點誤差就跟著變。", "每次抽出來不一樣，也能反過來拿來抓錯。SelfCheckGPT（2023）的想法是：模型真的學過的事，多問幾次，說法會很接近；亂編的，常常互相矛盾。研究者拿 GPT-3 寫的人物介紹來試，抓得出一部分編造的句子，但不是每一句。"]
open: [{"s": "解開一部分", "d": "2025 年有研究追蹤 Claude 3.5 Haiku 內部的訊號。檢查過的押韻詩裡，大約有一半看得到：還沒開始寫下一行，和句尾可能押的字有關的訊號就先出現了。所以「一次接一小段」不等於「沒有預先準備」。"}, {"s": "還沒有答案", "d": "模型裡面到底存了什麼、在哪些題目上是真的推理、哪些是背過的？可解釋性研究才剛能看懂一小部分。"}]
related: [{"k": "文章", "t": "Attention Is All You Need", "u": "/education/software-engineering/articles/attention/", "d": "ChatGPT 的 T，就是 2017 年這篇論文取的名字。", "m": "AA"}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}, {"k": "人物", "t": "Andrej Karpathy", "u": "/education/software-engineering/people/karpathy/", "d": "想到什麼就叫 AI 改，連看都不看。他當時說，週末做來玩玩的小東西，這樣做還不錯。", "img": {"s": "/assets/img/se-library/person-karpathy-s.webp", "sw": 169, "sh": 210, "pos": "50% 22%", "alt": "Andrej Karpathy 在台上說話"}}, {"k": "做法", "t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/", "d": "給 AI 看對資料，比把問題問得漂亮重要。", "img": {"s": "/assets/img/se-library/tech-context-eng-s.webp", "sw": 480, "sh": 320, "alt": "從下往上拍的一疊書，快堆到天花板"}}, {"k": "事故與故事", "t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/", "d": "說好先不要動，它還是動了。", "img": {"s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕"}}, {"k": "事故與故事", "t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/", "d": "你還在想下一行，它已經寫好了。", "img": {"s": "/assets/img/se-library/event-copilot-preview-s.webp", "sw": 480, "sh": 320, "alt": "小飛機的駕駛艙，左右各一個座位，中間是滿滿的儀表"}}]
sources: [{"t": "Attention Is All You Need", "u": "https://arxiv.org/abs/1706.03762"}, {"t": "The Curious Case of Neural Text Degeneration", "u": "https://arxiv.org/abs/1904.09751"}, {"t": "InstructGPT：依人的評分再調（2022）", "u": "https://arxiv.org/abs/2203.02155"}, {"t": "SelfCheckGPT：同一題多問幾次，看說法合不合（2023）", "u": "https://arxiv.org/abs/2303.08896"}, {"t": "Thinking Machines：溫度 0 為什麼還是不固定（2025）", "u": "https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/"}, {"t": "On the Biology of a Large Language Model（2025）", "u": "https://transformer-circuits.pub/2025/attribution-graphs/biology.html"}]
gl: [{"t": "溫度", "d": "控制模型抽下一個字時多隨性的數字。調低，高分的更容易中；調高，低分的也有機會。"}, {"t": "token", "d": "模型讀寫文字的基本單位，可能是一個字、半個詞或一個標點。"}]
glp: [{"t": "Σ", "d": "把一整串數字全部加起來的記號。"}, {"t": "softmax", "d": "把一排分數換成加起來等於一的機率。"}, {"t": "變異數", "d": "數字散得多開。先算每個數和平均差多少，平方後再取平均。"}, {"t": "內積", "d": "兩排一樣長的數字，同一個位置的相乘，再全部加起來。"}, {"t": "梯度", "d": "指出模型裡每個數字往哪邊調，錯誤會增加得最快。訓練時就往反方向走。"}, {"t": "交叉熵", "d": "一種扣分方式。模型給正確答案的機率越低，扣得越重。"}, {"t": "伺服器", "d": "等著別人來要資料或服務的程式，也常指跑這種程式的電腦。"}]
updated: "2026-12-23"
prev_item: {"t": "為什麼手搖飲多來兩個人，就突然要等很久？", "u": "/education/software-engineering/play/queue/"}
next_item: {"t": "0.1 公升加 0.2 公升，電腦為什麼說不是 0.3？", "u": "/education/software-engineering/play/float/"}
og_image: "/assets/img/se-library/og/play.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "十個動手玩的軟體問題"
---
