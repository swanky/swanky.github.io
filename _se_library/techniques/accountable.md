---
kind: "tech"
key: "tech-accountable"
title: "負責的人要停得下來"
seo_title: "AI 做錯了誰負責：要看得到、來得及、停得下來"
description: "只掛名字、停不了它的人，不算負責。上線前對著一個名字問三題。看得到嗎：出事的時候，什麼會通知他。來得及嗎：從他看到，到停下來，中間會多壞掉多少。"
year: "2016、2019"
group: "和 AI 一起工作"
en: "Accountability, moral crumple zone"
tag: "看得到、來得及、停得下來"
line: "只掛名字、停不了它的人，不算負責。"
like: ["救生員坐得高，看得到整個泳池；一個人只顧一池，來得及；脖子上有哨子，一吹大家都停。少一樣，椅子上坐了人也救不了誰。"]
problem: ["系統自己會動了，出事時總要有人出面。名單上的那個人，常常沒收到通知；就算收到了，也沒有權限把它關掉。"]
did: ["上線前對著一個名字問三題。看得到嗎：出事的時候，什麼會通知他。來得及嗎：從他看到，到停下來，中間會多壞掉多少。停得下來嗎：停止鈕在哪裡，他有沒有權限按，已經送出去的怎麼收。"]
deep: ["研究人員 Madeleine Clare Elish 替這種位置取了名字：道德潰縮區。車子的潰縮區撞扁自己，保護裡面的人；道德潰縮區反過來，保住系統，犧牲離它最近的那個人。", "她 2016 年在研討會上就用了這個詞，2019 年寫成期刊論文。論文裡談到三哩島核電廠的事故：操作員知道系統不對勁，卻沒有足夠的資訊，也沒有權力去改。"]
myth: ["「有人在旁邊看著」不等於安全。Lisanne Bainbridge 在 1983 年的論文引用監看研究說，再認真的人，盯著一個幾乎沒事發生的畫面，大約半小時就盯不住了。所以「看得到」要靠警報，不能靠人一直看。"]
when: ["每一個會自己動的東西上線之前：自動發信、自動扣款、自動改資料、AI 自己跑的工作。"]
today: ["上線單上多寫三行：什麼會通知他、他看到以後多久停得下來、按哪裡停。寫不出來的那一行，就是還不能放手的原因。寫完真的按一次，看它停不停得下來。"]
pro: ["壞掉多少，大約是「每分鐘壞幾件 ×（多久才發現＋多久才停下來）」，上限是總共幾件。三百封簡訊內容寫錯，每分鐘寄十封：三分鐘有警報、兩分鐘停下來，寄出五十封；少了警報，或找不到停止鈕，時間一拉長，三百封就寄完了。兩段時間是相加的，只縮短其中一段，另一段夠長，結果還是一樣。", "歐盟《人工智慧法》第 14 條對高風險系統的要求，和這三題很接近：監督的人要看得懂、能監看，要記得人容易太相信機器，要能決定不用或推翻結果，還要能用停止鈕這類方式讓它安全停下。這一條最早 2027 年 12 月 2 日起適用。", "台灣的《人工智慧基本法》2026 年 1 月 14 日公布，第 4 條把「人類自主」和「問責」列為原則，第 17 條要求政府就高風險應用明確責任歸屬和歸責條件。這些是對政府的要求，不會替你的系統指定負責的人。業界也還沒有答案。AI 外面包著一層東西，給它資料、設限制、做檢查。Thoughtworks 歐洲場談到這一層時，大家一再說要有人負責，可是該由誰來，還沒有定論。"]
photo: {"l": "/assets/img/se-library/tech-accountable.webp", "lw": 960, "lh": 640, "s": "/assets/img/se-library/tech-accountable-s.webp", "sw": 480, "sh": 320, "lp": "76% 60%", "alt": "湖邊沙灘上一張高高的白色救生員椅，椅子上沒有人", "cap": "美國維吉尼亞州一座州立公園的湖邊。椅子擺在那裡，不等於有人在看", "by": "vastateparksstaff", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Fall_at_Hungry_Mother_State_Park_(15546352107).jpg"}
related: [{"k": "事故與故事", "t": "Knight Capital 的 45 分鐘", "u": "/education/software-engineering/events/knight/", "d": "舊程式沒刪、更新漏了一台，45 分鐘賠掉四億多美元。", "img": {"s": "/assets/img/se-library/event-knight-s.webp", "sw": 480, "sh": 320, "alt": "紐約證券交易所的交易大廳，一圈圈的螢幕，上方掛著美國國旗"}}, {"k": "事故與故事", "t": "波音 737 MAX", "u": "/education/software-engineering/events/max/", "d": "兩架同型的飛機，不到五個月接連墜毀。", "img": {"s": "/assets/img/se-library/event-max-s.webp", "sw": 480, "sh": 320, "alt": "機場邊停滿了停飛的波音 737 MAX"}}, {"k": "做法", "t": "不究責的事故檢討", "u": "/education/software-engineering/techniques/blameless/", "d": "問「當時為什麼合理」，不問「誰做的」。", "img": {"s": "/assets/img/se-library/tech-blameless-s.webp", "sw": 480, "sh": 320, "alt": "一個金屬杯倒在黃色桌面上，粉末和湯匙灑了出來"}}, {"k": "做法", "t": "可觀測性", "u": "/education/software-engineering/techniques/observability/", "d": "出事時能問新問題，不用先改程式。", "img": {"s": "/assets/img/se-library/tech-observability-s.webp", "sw": 480, "sh": 320, "alt": "汽車儀表板，時速表和轉速表中間亮著紅色里程數和一個車子圖示"}}]
sources: [{"t": "Madeleine Clare Elish：Moral Crumple Zones（2019）", "u": "https://estsjournal.org/index.php/ests/article/view/260"}, {"t": "Madeleine Clare Elish：We Robot 研討會（2016）", "u": "https://robots2016.law.miami.edu/madeleine-elish-on-moral-crumple-zones-cautionary-tales-in-human-robot-interaction/"}, {"t": "Lisanne Bainbridge：Ironies of Automation（1983，PDF）", "u": "https://ckrybus.com/static/papers/Bainbridge_1983_Automatica.pdf"}, {"t": "歐盟《人工智慧法》第 14 條：人為監督", "u": "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14"}, {"t": "歐盟執委會：《人工智慧法》各項規定何時適用", "u": "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"}, {"t": "全國法規資料庫：人工智慧基本法", "u": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0160093"}, {"t": "Thoughtworks：The future of software engineering 歐洲場座談紀錄（2026 年 6 月，PDF）", "u": "https://www.thoughtworks.com/content/dam/thoughtworks/documents/report/tw_future_of_software_engineering_europe_2026.pdf"}]
aliases: ["Accountability, moral crumple zone"]
updated: "2026-12-24"
prev_item: {"t": "依風險決定放手多少", "u": "/education/software-engineering/techniques/risk-tiers/"}
next_item: {"t": "留一點自己做", "u": "/education/software-engineering/techniques/keep-practicing/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
