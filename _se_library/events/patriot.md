---
kind: "event"
key: "event-patriot"
title: "愛國者飛彈的 0.34 秒"
seo_title: "愛國者飛彈的 0.34 秒（1991）：時鐘每跳一下就少算一點點"
description: "波灣戰爭期間，沙烏地達蘭的一組愛國者飛彈沒攔到飛毛腿飛彈，軍營被擊中，28 名士兵死亡。它的時鐘每十分之一秒跳一下。"
year: "1991"
group: "太空與國防"
line: "時鐘每跳一下就少算一點點，開機一百小時後，差了三分之一秒。"
what: ["波灣戰爭期間，沙烏地達蘭的一組愛國者飛彈沒攔到飛毛腿飛彈，軍營被擊中，28 名士兵死亡。"]
why: ["它的時鐘每十分之一秒跳一下。電腦用二進位記「十分之一」，怎麼寫都寫不完，只好切掉尾巴，所以換算成秒的時候，每一下都少算一點點。開機越久，少掉的越多。", "程式裡有些地方又用了比較準的算法，兩種時間對不起來，雷達就看錯了位置。飛毛腿每秒飛約 1,676 公尺，0.34 秒就超過半公里，已經飛出雷達盯著的範圍。"]
lesson: ["會一直開著的機器，要測它開機很久以後的樣子，不能只測剛開機。"]
myth: ["不只是「電腦算小數會有誤差」這麼簡單。程式修過一次，卻只修了一部分，有的地方準、有的地方不準，兩邊對不起來，才放大了問題。"]
teach: ["出事四天前，使用這種飛彈的部隊收到一封通知，說「開太久，雷達看的位置會偏」。通知裡漏寫了一件最要緊的事，你猜是什麼？"]
ans: ["多久才算太久。陸軍後來說，他們以為不會有人連續開那麼久。其實連續開約 20 小時，就可能看錯地方；出事那一組開了 100 多個小時。關掉再開只要一分多鐘，時鐘就會從零重新算。修好的程式，隔天才送到。"]
use: ["手機用久了怪怪的，關掉再開常常就好，道理和這裡很像：有些小問題會越積越多，重開就從頭算起。"]
note: "換算成秒，每跳一下少不到一千萬分之一秒。一小時跳 36,000 下，差約 0.0034 秒；一百小時跳 360 萬下，就差約 0.34 秒。它用固定的 24 個位元記數，和〈0.1 公升加 0.2 公升，電腦為什麼說不是 0.3？〉講的浮點數不同，切掉尾巴的道理一樣。"
fact: {"n": "0.34 秒", "t": "差這麼一點點，飛來的飛彈已經前進超過半公里"}
photo: {"l": "/assets/img/se-library/event-patriot.webp", "lw": 960, "lh": 523, "s": "/assets/img/se-library/event-patriot-s.webp", "sw": 480, "sh": 320, "lp": "68% 55%", "alt": "沙地上架起的愛國者飛彈發射車，旁邊站著幾名士兵", "by": "DoD Photo By Glenn Fawcett", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:U-s-service-members-stand-by-a-patriot-missile-battery-in-gaziantep-turkey.jpg", "cap": "照片是同型飛彈，部署在土耳其，不是當時那一組"}
related: [{"k": "事故與故事", "t": "亞利安五號首航", "u": "/education/software-engineering/events/ariane/", "d": "舊火箭沿用的程式，讓新火箭升空約半分鐘就失去導航能力。", "img": {"s": "/assets/img/se-library/event-ariane-s.webp", "sw": 480, "sh": 320, "alt": "亞利安五號火箭的展示模型，仰角拍攝"}}, {"k": "事故與故事", "t": "Pentium 除法錯誤", "u": "/education/software-engineering/events/pentium/", "d": "少了幾格查表資料，數學教授發現電腦算錯。", "img": {"s": "/assets/img/se-library/event-pentium-s.webp", "sw": 480, "sh": 320, "alt": "一顆 Intel Pentium 處理器晶片，金色的正面印著 intel pentium"}}, {"k": "人物", "t": "Grace Hopper", "u": "/education/software-engineering/people/hopper/", "d": "電腦應該來配合人的語言。", "img": {"s": "/assets/img/se-library/person-hopper-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Grace Hopper 穿著海軍制服，身後是美國國旗"}}]
plays: [{"t": "0.1 公升加 0.2 公升，電腦為什麼說不是 0.3？", "u": "/education/software-engineering/play/float/", "d": "量杯算得對，電腦卻多冒出一個 4。", "w": "float"}]
sources: [{"t": "美國審計署的調查報告（1992，網路存檔）", "u": "https://web.archive.org/web/20130128004841/http://www.fas.org/spp/starwars/gao/im92026.htm"}, {"t": "明尼蘇達大學整理的計算過程", "u": "https://www-users.cse.umn.edu/~arnold/disasters/patriot.html"}]
gl: [{"t": "二進位", "d": "只用 0 和 1 寫數字，滿二就進一位。"}, {"t": "位元", "d": "一個 0 或 1，電腦裡最小的資料。"}, {"t": "浮點數", "d": "電腦用固定位數記小數的方式。放不下的尾巴，會換成附近放得下的數。"}]
updated: "2026-12-23"
prev_item: {"t": "AT&T 長途電話大當機", "u": "/education/software-engineering/events/att/"}
next_item: {"t": "把全球資訊網送給全世界", "u": "/education/software-engineering/events/web-free/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
