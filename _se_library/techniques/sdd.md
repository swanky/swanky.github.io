---
kind: "tech"
key: "tech-sdd"
title: "規格驅動開發"
seo_title: "規格驅動開發：先寫規格再讓 AI 寫程式，但「規格」有三種意思"
description: "先寫規格再讓 AI 寫程式，但「規格」有三種意思。Thoughtworks 的工程師 Birgitta Böckeler 把它分成三層：先寫規格再動手…"
year: "2025"
group: "和 AI 一起工作"
en: "Spec-driven development"
line: "先寫規格再讓 AI 寫程式，但「規格」有三種意思。"
like: ["請人畫生日卡，說「漂亮一點」和說「A5、藍色、要有貓、寫三個字」，拿到的東西差很多。"]
problem: ["大家都說在做規格驅動，做的卻不是同一件事。"]
did: ["Thoughtworks 的工程師 Birgitta Böckeler 把它分成三層：先寫規格再動手；做完還留著規格一起維護；規格才是主檔，人不改程式碼。"]
deep: ["層次越高，越要面對老問題：規格和程式不同步怎麼辦。", "工具也可能小題大作。她請其中一個修一個小錯，它寫出 4 則需求、16 條驗收條件。她說，這像拿大鐵鎚敲核桃。"]
when: ["需求複雜、會改很多次。一行就能修好的不必。"]
today: ["請 AI 做東西之前，先寫三行：給誰用、一定要有什麼、怎樣算完成。聽到有人說 SDD，先問：說的是哪一層？"]
pro: ["規格可看成對行為的限制。精煉關係 P ⊑ S 要求程式 P 的每個行為都被規格 S 允許；弱規格很容易滿足，卻幫不上忙。規格若自相矛盾，一支也寫不出來；只要做得到，在一般的程式語言裡，符合的程式就有無限多支，沒寫到的部分由實作者（或模型）自由填補。", "程式合成研究從 1960 年代就在做「由規格產生程式」，一直有兩個難題。一是可能的程式太多，搜不完。二是規格本身難寫：完整的形式規格常常和寫程式一樣複雜，使用者也往往要開始互動，才發現自己漏了什麼。大型模型讓自然語言寫的規格也能產生程式，於是「它自己補了什麼假設」成了要檢查的重點。把那個假設換掉，使用者看得出差別嗎？看得出，就該補進規格。"]
photo: {"l": "/assets/img/se-library/tech-sdd.webp", "lw": 960, "lh": 736, "s": "/assets/img/se-library/tech-sdd-s.webp", "sw": 480, "sh": 320, "lp": "30% 75%", "alt": "藍底白字的建築藍圖標題欄，左下角框著一段英文", "cap": "1926 年的藍圖，光圖上就記了三次修改。左下角寫著：施工的人要到現場核對每一個尺寸", "by": "caveatpartners", "lic": "CC BY-SA 4.0", "lic_url": "https://creativecommons.org/licenses/by-sa/4.0/", "page": "https://commons.wikimedia.org/wiki/File:Blueprint_Title_Block_for_Mouse%27s_Hall_completed_in_1927.jpg", "noun": "圖"}
related: [{"k": "做法", "t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/", "d": "規則聽起來都懂，一舉例就知道誰想的不一樣。", "img": {"s": "/assets/img/se-library/tech-example-mapping-s.webp", "sw": 480, "sh": 320, "alt": "一個黑框鬧鐘放在木條桌上，背景是模糊的磚牆"}}, {"k": "做法", "t": "駕馭工程", "u": "/education/software-engineering/techniques/harness-eng/", "d": "它犯過的錯，讓環境替你記得。", "img": {"s": "/assets/img/se-library/tech-harness-eng-s.webp", "sw": 480, "sh": 320, "alt": "保齡球道兩側升起深色的護欄，遮住球溝，盡頭排著球瓶"}}, {"k": "做法", "t": "架構決策紀錄", "u": "/education/software-engineering/techniques/adr/", "d": "不知道當初的理由，後人只能盲目照做，或盲目推翻。", "img": {"s": "/assets/img/se-library/tech-adr-s.webp", "sw": 480, "sh": 320, "alt": "浴室裡的蓮蓬頭正在灑水"}}]
sources: [{"t": "規格驅動開發三工具", "u": "https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html"}]
aliases: ["Spec-driven development"]
gl: [{"t": "規格", "d": "把要求寫清楚的文件：東西該做到什麼、碰到各種情況該怎麼反應。"}]
updated: "2026-12-23"
prev_item: {"t": "駕馭工程", "u": "/education/software-engineering/techniques/harness-eng/"}
next_item: {"t": "AI 評測", "u": "/education/software-engineering/techniques/evals/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
