---
kind: "art"
key: "art-rewrite"
title: "Things You Should Never Do, Part I"
seo_title: "〈Things You Should Never Do, Part I〉：醜程式是修過的 bug"
description: "舊程式裡醜醜的那幾行，是以前修過的 bug。以 Netscape 重寫瀏覽器為例，說從零重寫是軟體公司最嚴重的策略錯誤。"
year: "2000"
group: "老手的判斷"
by: "Joel Spolsky"
line: "舊程式裡醜醜的那幾行，是以前修過的 bug。"
did: ["以 Netscape 重寫瀏覽器為例，說從零重寫是軟體公司最嚴重的策略錯誤。4.0 版之後將近三年沒有新的大版本，5.0 從來沒出現，市占率一路往下掉。"]
eg: ["有個函式只是要開一個視窗，卻多出一堆沒人看得懂的零碎。他說那些都是修好的錯：一個是有人的電腦沒裝 IE 瀏覽器，一個是記憶體快用完才會發生，還有一個是檔案讀到一半，使用者把磁碟片抽走。重寫，等於把這些全部丟掉。"]
deep: ["讀程式比寫程式難，所以大家總覺得舊的很爛。這個錯覺才是真正的原因。"]
use: ["AI 讓重寫看起來很便宜。先問：舊程式擋過哪些狀況，有沒有測試記得？"]
related: [{"k": "做法", "t": "絞殺榕：慢慢換掉舊系統", "u": "/education/software-engineering/techniques/strangler-fig/", "d": "新的長在舊的外面，一塊一塊接手。", "img": {"s": "/assets/img/se-library/tech-strangler-fig-s.webp", "sw": 480, "sh": 320, "alt": "粗大的樹根從上面垂下來，包住一座石造廟門"}}, {"k": "書", "t": "Working Effectively with Legacy Code", "u": "/education/software-engineering/books/legacy-code/", "d": "先想辦法讓它測得到，再改。", "m": "WE"}, {"k": "文章", "t": "Big Ball of Mud", "u": "/education/software-engineering/articles/mud/", "d": "世界上最常見的架構，是一團泥巴。", "m": "BB"}]
sources: [{"t": "全文", "u": "https://www.joelonsoftware.com/2000/04/06/things-you-should-never-do-part-i/"}]
gl: [{"t": "bug", "d": "程式裡的錯誤。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}, {"t": "記憶體", "d": "電腦暫時記東西的地方，關機就沒了。"}]
updated: "2026-12-23"
next_item: {"t": "The Joel Test", "u": "/education/software-engineering/articles/joel12/"}
og_image: "/assets/img/se-library/og/books.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的文章與論文"
---
