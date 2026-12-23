---
kind: "tech"
key: "tech-harness-eng"
title: "駕馭工程"
seo_title: "駕馭工程：它犯過的錯，讓環境替你記得"
description: "它犯過的錯，讓環境替你記得。Hashimoto 的說法：每發現 agent 犯一個錯，就花時間做一個解法，讓它不會再犯。輕的寫進規則檔，重的做成工具自動檢查。"
year: "2026"
group: "和 AI 一起工作"
en: "Harness engineering"
line: "它犯過的錯，讓環境替你記得。"
like: ["保齡球道的護欄。不是叫你「不要歪」，是歪了也不會掉進溝裡。"]
problem: ["每次都在對話裡提醒同一件事，下次又忘。"]
did: ["Hashimoto 的說法：每發現 agent 犯一個錯，就花時間做一個解法，讓它不會再犯。輕的寫進規則檔，重的做成工具自動檢查。"]
deep: ["Böckeler 把它拆成事前的引導和事後的回饋。規則檔會被忽略，檢查會發現但不一定擋得住；真的不能發生的事，要接到略不過去的關卡，或直接不給權限。"]
when: ["同一種錯出現第二次。"]
today: ["同一種錯第二次出現，又能機械判斷，就改成 lint 檢查。"]
pro: ["先看一個簡化的情況：同一道題，agent 每次獨立產生答案，答對的機率是 p；檢查器放行正解的機率是 α，誤放錯解的機率是 β。一輪過關的機率是 r＝pα＋(1−p)β，最多試 k 次，能交貨的機率是 1−(1−r)ᵏ；交出去的答案裡，對的占 pα÷r，和 k 無關。所以多試只會更常交貨，不會讓交的貨更好。要更好，得提高 p（事前引導），或壓低 β÷α，讓錯的比對的更難過關。只看 α 減 β 會選錯：p 是一半時，放行六成正解、一成錯解的檢查器，交出去有 85.7% 是對的；另一個放行全部正解、也放過三成錯解，差距更大，卻只剩 76.9%。", "真實的題目有難有易，多試就會改變品質：難題也終於交得出答案，整體的正確比例反而可能往下掉。讓 agent 看了上一次的錯再改，各次也不再獨立，算式要重寫。", "Brown 等人 2024 年讓 Llama-3-8B-Instruct 解 MATH 題庫裡隨機抽的 128 題，每題從試 100 次加到 10,000 次，至少答對一次的比例由 82.9% 升到 98.44%；改用投票或評分模型挑答案，最多只從 40.50% 升到 41.41%。對的答案多半已經在裡面，難的是認出它。"]
photo: {"l": "/assets/img/se-library/tech-harness-eng.webp", "lw": 500, "lh": 451, "s": "/assets/img/se-library/tech-harness-eng-s.webp", "sw": 480, "sh": 320, "mod": "有裁切", "alt": "保齡球道兩側升起深色的護欄，遮住球溝，盡頭排著球瓶", "cap": "兩邊升起護欄的球道。球歪了會彈回來，不會掉進溝裡", "by": "Imply tech", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:Pista_boliche_alta_tecnologia.jpg"}
related: [{"k": "文章", "t": "讓 agent 連續工作好幾個小時的做法", "u": "/education/software-engineering/articles/harness-anth/", "d": "每次開工都像失憶的同事，所以要有交接本。", "m": "讓"}, {"k": "事故與故事", "t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/", "d": "說好先不要動，它還是動了。", "img": {"s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕"}}, {"k": "做法", "t": "AI 評測", "u": "/education/software-engineering/techniques/evals/", "d": "換一種問法，AI 是變好還是變差？出一份考卷才知道。", "img": {"s": "/assets/img/se-library/tech-evals-s.webp", "sw": 480, "sh": 320, "alt": "體育館裡排滿單人桌椅，每張桌上貼著號碼"}}]
sources: [{"t": "My AI Adoption Journey", "u": "https://mitchellh.com/writing/my-ai-adoption-journey"}, {"t": "Harness engineering（Böckeler）", "u": "https://martinfowler.com/articles/harness-engineering.html"}, {"t": "Harness engineering（OpenAI）", "u": "https://openai.com/index/harness-engineering/"}, {"t": "Large Language Monkeys（2024）", "u": "https://arxiv.org/abs/2407.21787"}]
aliases: ["Harness engineering"]
gl: [{"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
updated: "2026-12-23"
prev_item: {"t": "脈絡工程", "u": "/education/software-engineering/techniques/context-eng/"}
next_item: {"t": "規格驅動開發", "u": "/education/software-engineering/techniques/sdd/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
