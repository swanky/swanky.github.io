---
kind: "tech"
key: "tech-context-eng"
title: "脈絡工程"
seo_title: "脈絡工程：給 AI 看對資料，比把問題問得漂亮重要"
description: "給 AI 看對資料，比把問題問得漂亮重要。把模型的注意力當預算：挑最少、最相關的放進去；需要時再查；長的摘要，過程存在外面。"
year: "2025"
group: "和 AI 一起工作"
en: "Context engineering"
line: "給 AI 看對資料，比把問題問得漂亮重要。"
like: ["開書考試帶一整箱書進去，光翻頁就翻完一節課。帶對那三頁才有用。"]
problem: ["把所有文件都貼給它，回答不一定變好，有時反而更差。"]
did: ["把模型的注意力當預算：挑最少、最相關的放進去；需要時再查；長的摘要，過程存在外面。", "Anthropic 說，自家寫程式的工具在對話快滿時，會請模型把整段摘要一次：設計上的決定、還沒解的錯留下來，用不到的工具輸出丟掉，再帶上最近看過的五個檔，接著做。"]
deep: ["脈絡變長時，模型可能更難找到關鍵那一句。差多少要看模型、任務和資料怎麼排，用同一組題目測過才知道。"]
when: ["任務長、資料多、要跨好幾輪。短問題不必。"]
today: ["量一次你給 AI 的說明檔有多長，刪掉工具自己就會檢查的規則。"]
pro: ["只看單一個注意力頭：權重經 softmax 加總為 1，原有的分數不變時，每多一個看得到的位置，其他位置分到的權重就會少一點。完整的模型有很多層，每層都重新計算，所以不能光憑這一點預測表現，要靠實驗。", "Liu 等人 2023 年把答案放在不同位置，多數模型在開頭和結尾表現較好，中間較差，畫出來像 U 字；GPT-3.5-Turbo 最差時，成績還不如完全不給文件。因此「放得進脈絡視窗」和「用得到」是兩回事，差多少要看模型和任務。", "成本面，標準自注意力讀完一段輸入，計算量隨長度平方成長；KV 快取省下重算，之後每個新字只需線性時間，但記憶體隨長度線性增加。檢索、摘要、子代理，都是在用不同方式處理同一個資源配置問題。"]
photo: {"l": "/assets/img/se-library/tech-context-eng.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-context-eng-s.webp", "sw": 480, "sh": 320, "alt": "從下往上拍的一疊書，快堆到天花板", "cap": "全部帶進考場，光翻頁就翻完一節課", "by": "cometstarmoon", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Book_tower_up_(5288522363).jpg"}
related: [{"k": "文章", "t": "Effective Context Engineering for AI Agents", "u": "/education/software-engineering/articles/context-anth/", "d": "讀得進去，不代表要用的時候找得到。", "m": "EC"}, {"k": "做法", "t": "檢索增強生成", "u": "/education/software-engineering/techniques/rag/", "d": "先翻書再回答，但要翻對書。", "img": {"s": "/assets/img/se-library/tech-rag-s.webp", "sw": 480, "sh": 320, "alt": "圖書館的木製卡片櫃，一格抽屜拉開，露出整排卡片"}}, {"k": "書", "t": "AI Engineering", "u": "/education/software-engineering/books/ai-engineering/", "d": "用現成的大模型做產品，需要知道的事。", "m": "AE"}, {"k": "文章", "t": "Attention Is All You Need", "u": "/education/software-engineering/articles/attention/", "d": "ChatGPT 的 T，就是 2017 年這篇論文取的名字。", "m": "AA"}, {"k": "書", "t": "Build a Large Language Model (From Scratch)", "u": "/education/software-engineering/books/llm-scratch/", "d": "自己做一個小的，就不會覺得它是魔法。", "m": "BL"}, {"k": "事故與故事", "t": "GitHub Copilot 開放試用", "u": "/education/software-engineering/events/copilot-preview/", "d": "你還在想下一行，它已經寫好了。", "img": {"s": "/assets/img/se-library/event-copilot-preview-s.webp", "sw": 480, "sh": 320, "alt": "小飛機的駕駛艙，左右各一個座位，中間是滿滿的儀表"}}]
plays: [{"t": "AI 怎麼決定下一個字？", "u": "/education/software-engineering/play/next/", "d": "先猜它會接哪個字，再按按看。", "w": "next"}]
sources: [{"t": "Anthropic：Effective context engineering", "u": "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents"}, {"t": "Lost in the Middle（2023）", "u": "https://arxiv.org/abs/2307.03172"}]
aliases: ["Context engineering"]
gl: [{"t": "脈絡", "d": "AI 回答時手上看得到的所有內容。"}]
glp: [{"t": "softmax", "d": "把一排分數換成加起來等於一的機率。"}, {"t": "脈絡視窗", "d": "AI 一次最多看得到多少內容。"}, {"t": "自注意力", "d": "每個字去看自己看得到的字，決定該參考誰多一點。一個一個往下寫時，只看得到自己和前面的。"}, {"t": "KV 快取", "d": "模型把前面每個字算好的中間結果存起來，寫下一個字時不必從頭再算。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
updated: "2026-12-23"
prev_item: {"t": "型別系統", "u": "/education/software-engineering/techniques/types/"}
next_item: {"t": "駕馭工程", "u": "/education/software-engineering/techniques/harness-eng/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
