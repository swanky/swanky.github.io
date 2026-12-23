---
kind: "tech"
key: "tech-evals"
title: "AI 評測"
seo_title: "AI 評測：換一種問法，AI 是變好還是變差？出一份考卷才知道"
description: "換一種問法，AI 是變好還是變差？出一份考卷才知道。收集真實案例，先寫能自動判斷的檢查，再人工看紀錄，最後才讓模型當評審，並確認它和人的判斷一致。"
year: "2023 起"
group: "和 AI 一起工作"
en: "Evals"
line: "換一種問法，AI 是變好還是變差？出一份考卷才知道。"
like: ["模擬考要考得像真的大考。題目外洩了，一百分也不算數。"]
problem: ["改了一句提示詞，這題變好，另外三題變差，沒人發現。"]
did: ["收集真實案例，先寫能自動判斷的檢查，再人工看紀錄，最後才讓模型當評審，並確認它和人的判斷一致。", "有個給房仲用的 AI 助手，回答裡不可以出現資料庫的內部編號。這種題目不用人看，寫一條規則，電腦就能抓。那家公司有幾百條這樣的檢查，看到新的錯就再加。"]
deep: ["Shreya Shankar 等人發現「標準漂移」：人要看過輸出，才知道自己的標準是什麼。所以考卷要邊評邊改。"]
when: ["同一個 AI 功能會被用很多次。只用一次的不必。"]
today: ["先收十筆真的出錯的案例，當第一份考卷。"]
pro: ["評測是統計推論，前提是題目能代表真正的任務，而且互相獨立。n 題答對率 p̂ 的標準誤約 √(p̂(1−p̂)/n)；100 題考 80%，95% 區間大約是 71% 至 87%（Wilson 區間）。另一個模型考 78%，單看總分分不出高下。", "用同一批題目做配對檢定（如 McNemar），只看兩邊結果不同的題；兩個模型的對錯越相關，誤差降得越多。可是只差兩題時，精確檢定的 p 值最小也有 0.5，還是得加題目。同一篇文章出好幾題，題目就不獨立；有人拿閱讀測驗題庫 DROP 算過，真正的標準誤是上面算法的 3.05 倍。", "用模型當評審時，先拿人工標註校準它的敏感度 s 與特異度 t，再修正估計值：評審放行的比例是 q 時，真正的答對率約是 (q＋t−1)÷(s＋t−1)。前提是評審在校準題和正式題上一樣準；要是到了正式題變差，這樣修反而會修錯。s、t 都是 90%、看到八成過關，反推約 87.5%；s＋t 若接近 1，算出來的數字會非常不穩。題目外洩、反覆對著同一份考題調整，都可能讓分數高估真實能力。"]
photo: {"l": "/assets/img/se-library/tech-evals.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "lp": "50% 60%", "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼", "cap": "一所高中的考場。題目要是先看過，一百分也不算數", "by": "Wing045", "lic": "CC BY 3.0", "lic_url": "https://creativecommons.org/licenses/by/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Exam_Hall.jpeg"}
related: [{"k": "文章", "t": "SWE-bench", "u": "/education/software-engineering/articles/swebench/", "d": "拿真的 GitHub 問題來考 AI。", "m": "SWE"}, {"k": "書", "t": "AI Engineering", "u": "/education/software-engineering/books/ai-engineering/", "d": "用現成的大模型做產品，需要知道的事。", "m": "AE"}, {"k": "文章", "t": "Attention Is All You Need", "u": "/education/software-engineering/articles/attention/", "d": "ChatGPT 的 T，就是 2017 年這篇論文取的名字。", "m": "AA"}, {"k": "書", "t": "Build a Large Language Model (From Scratch)", "u": "/education/software-engineering/books/llm-scratch/", "d": "自己做一個小的，就不會覺得它是魔法。", "m": "BL"}, {"k": "事故與故事", "t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/", "d": "你還在想下一行，它已經寫好了。", "img": {"s": "/assets/img/se-library/event-copilot-preview-s.webp", "sw": 480, "sh": 320, "alt": "小飛機的駕駛艙，左右各一個座位，中間是滿滿的儀表"}}, {"k": "事故與故事", "t": "CrowdStrike 全球藍屏", "u": "/education/software-engineering/events/crowdstrike/", "d": "定義了 21 個欄位，只給了 20 個。", "img": {"s": "/assets/img/se-library/event-crowdstrike-s.webp", "sw": 480, "sh": 320, "alt": "機場行李轉盤旁的大看板跳出藍色當機畫面，後面一整排螢幕也是藍的"}}]
plays: [{"t": "AI 怎麼決定下一個字？", "u": "/education/software-engineering/play/next/", "d": "先猜它會接哪個字，再按按看。", "w": "next"}, {"t": "測了一千次都沒事，就安全了嗎？", "u": "/education/software-engineering/play/tests/", "d": "能說到多安全，其實算得出來。", "w": "tests"}]
sources: [{"t": "Hamel Husain：Your AI Product Needs Evals", "u": "https://hamel.dev/blog/posts/evals/"}, {"t": "Who Validates the Validators?", "u": "https://arxiv.org/abs/2404.12272"}, {"t": "Adding Error Bars to Evals（2024）", "u": "https://arxiv.org/abs/2411.00640"}]
aliases: ["Evals"]
gl: [{"t": "提示詞", "d": "你寫給 AI 的話。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
glp: [{"t": "評測", "d": "拿一批固定的題目，量 AI 做得好不好。"}, {"t": "互相獨立", "d": "知道其中一件的結果，也不會改變另一件的機率。兩台機器共用一個插座，就不算互相獨立。"}, {"t": "標準誤", "d": "抽樣結果大約會飄多少。"}, {"t": "區間", "d": "估計時給的一段範圍，不是單一數字。說「95% 區間」，是指這套算法反覆用，大約 95% 的時候蓋得住真正的數字。"}, {"t": "McNemar", "d": "比較兩個人考同一份題目的方法。只看一個對、一個錯的那些題，判斷差距是不是運氣。"}, {"t": "p 值", "d": "先假設其實沒有差別，再算這時候看到這麼大或更大差距的機率。越小，越不像巧合；但它不是「這次結果是巧合」的機率。"}]
updated: "2026-12-23"
prev_item: {"t": "規格驅動開發", "u": "/education/software-engineering/techniques/sdd/"}
next_item: {"t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
