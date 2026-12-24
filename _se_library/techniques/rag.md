---
kind: "tech"
key: "tech-rag"
title: "檢索增強生成"
seo_title: "檢索增強生成：先翻書再回答，但要翻對書"
description: "先翻書再回答，但要翻對書。收到問題後，先從文件庫找出相關段落，連問題一起交給模型。資料更新時，換文件就好，不必重新訓練。"
year: "2020"
group: "和 AI 一起工作"
en: "RAG"
line: "先翻書再回答，但要翻對書。"
like: ["開書考。書帶對了、翻對頁了，才輪得到你會不會寫。"]
problem: ["模型自己記得的，只有訓練時看過的東西。新消息、公司文件、你的筆記，沒人拿給它看，它就不知道，卻可能說得很有把握。"]
did: ["收到問題後，先從文件庫找出相關段落，連問題一起交給模型。資料更新時，換文件就好，不必重新訓練。論文拿兩個年份的維基百科問各國領袖是誰：年份對得上，答對約七成；對不上，最多 12%。"]
deep: ["它有兩種錯法：找錯文件，或找對了卻讀錯。要分開量，才知道該修哪一邊。"]
when: ["答案在文件裡、而且文件常常更新。答案散在幾百份文件、需要統計的問題，單純檢索不夠。"]
today: ["準備十個你知道答案、也知道出處的問題，先看它有沒有找到該讀的那一頁。"]
pro: ["原論文把檢索到的文件 z 當成潛在變數，對前 k 份加權加總。RAG-Sequence 整段回答共用同一份文件，p(y|x) ≈ Σ p(z|x) p(y|x,z)；RAG-Token 每產生一個 token 就重新加總一次，可以從不同文件取材。檢索器和生成器一起訓練，但文件端的編碼器和索引固定不動，只調查詢端和生成器。", "今天常見的做法只是「先找再貼」，沒有聯合訓練。向量檢索的近似最近鄰會漏，常和關鍵字分數（BM25）混合，再用較貴的模型重排。", "評估要分開看：檢索看召回率@k，生成看答案是否有文件支持。找回來的文件都沒有答案時，模型只能靠旁邊的線索和自己記得的去猜：論文用 Natural Questions 這份題庫測，這種題目仍有 11.8% 答對，但沒有文件能替答案作證。"]
photo: {"l": "/assets/img/se-library/tech-rag.webp", "lw": 960, "lh": 637, "s": "/assets/img/se-library/tech-rag-s.webp", "sw": 480, "sh": 320, "alt": "圖書館的木製卡片櫃，一格抽屜拉開，露出整排卡片", "cap": "美國國會圖書館的卡片目錄。先找到對的那幾頁，再動筆", "by": "Ted Eytan", "lic": "CC BY-SA 2.0", "lic_url": "https://creativecommons.org/licenses/by-sa/2.0/", "page": "https://commons.wikimedia.org/wiki/File:2011_Library_of_Congress_USA_5466194725_card_catalog.jpg"}
related: [{"k": "書", "t": "AI Engineering", "u": "/education/software-engineering/books/ai-engineering/", "d": "用現成的大模型做產品，需要知道的事。", "m": "AE"}, {"k": "做法", "t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/", "d": "給 AI 看對資料，比把問題問得漂亮重要。", "img": {"s": "/assets/img/se-library/tech-context-eng-s.webp", "sw": 480, "sh": 320, "alt": "從下往上拍的一疊書，快堆到天花板"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
sources: [{"t": "Lewis 等人 2020 年論文", "u": "https://arxiv.org/abs/2005.11401"}]
aliases: ["RAG"]
glp: [{"t": "潛在變數", "d": "看不到、但會影響結果的東西。"}, {"t": "RAG", "d": "先找出相關資料，再讓模型參考那些資料回答。"}, {"t": "Σ", "d": "把一整串數字全部加起來的記號。"}, {"t": "token", "d": "模型讀寫文字的基本單位，可能是一個字、半個詞或一個標點。"}, {"t": "向量", "d": "一排有順序的數字。可以記下一個詞的特徵，也可以記下每個人各做了幾件事。"}, {"t": "召回率", "d": "該找出來的，實際找到了幾成。"}]
updated: "2026-12-23"
prev_item: {"t": "致命三要素", "u": "/education/software-engineering/techniques/lethal/"}
next_item: {"t": "依風險決定放手多少", "u": "/education/software-engineering/techniques/risk-tiers/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
