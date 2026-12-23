---
kind: "tech"
key: "tech-di"
title: "依賴注入"
seo_title: "依賴注入：測試訂單程式時，怎麼避免真的寄信給顧客？"
description: "測試訂單程式時，怎麼避免真的寄信給顧客？需要的東西從外面交進來。正式環境交真的寄信工具，測試時交一個只會記錄的替身，訂單程式一行都不用改。"
year: "2004"
group: "寫出來，還要改得動"
en: "Dependency Injection"
line: "測試訂單程式時，怎麼避免真的寄信給顧客？"
like: ["樂團要表演，鼓手由主辦單位安排。主唱不用自己去找，臨時換人也唱得下去。"]
problem: ["程式裡直接寫死「用這個寄信服務」「連這個資料庫」，測試時就會真的寄出去。"]
did: ["需要的東西從外面交進來。正式環境交真的寄信工具，測試時交一個只會記錄的替身，訂單程式一行都不用改。"]
deep: ["好處不在框架，而在方向：訂單程式只知道「有人會幫我寄信」，不知道是誰。最簡單的做法，只是把它放進建構子的參數。"]
when: ["會碰到資料庫、時間、網路、外部服務的程式。純計算的函式不需要。"]
today: ["看看你的程式在測試時會不會真的寄信、扣錢。會的話，把那個工具改成從外面交進來，測試時就換得成假的。Spring 就是靠這個想法紅起來的，它和六角架構是好搭檔。"]
pro: ["注入把「選哪個實作」的決定，從使用者移到組裝處。用型別的眼光看，建構子注入就是把相依當成函數參數，容器則是對相依圖做拓撲排序再求值。若每個建構子都要求立刻拿到做好的物件，圖上有環就沒有起點。注入 Provider 或代理，把取得的時間延到真正使用時，可以拆開其中一條邊，但有環常代表職責沒切好。", "執行期反射容器把錯誤延後到啟動或第一次取用時才爆，編譯期容器（如 Dagger）則把缺少或循環的相依變成編譯錯誤。生命週期不寫在一般的型別裡，編譯器看不到：長壽的單例抓住只該活一個請求的物件，會讓它被錯誤地延命（captive dependency），有些容器能在執行時檢查。"]
photo: {"l": "/assets/img/se-library/tech-di.webp", "lw": 960, "lh": 638, "s": "/assets/img/se-library/tech-di-s.webp", "sw": 480, "sh": 320, "alt": "戴帽子的鼓手在藍色燈光下打鼓", "cap": "今晚換誰打鼓，主唱不用管", "by": "Giulia Ciappa", "lic": "CC BY 2.0", "lic_url": "https://creativecommons.org/licenses/by/2.0/", "page": "https://commons.wikimedia.org/wiki/File:Ana_Popovic_@_Piacenza_Blues_Festival_day_4_18.jpg"}
related: [{"k": "做法", "t": "六角架構", "u": "/education/software-engineering/techniques/hexagonal/", "d": "規則放中間，資料庫和畫面都像插頭，可以換。", "img": {"s": "/assets/img/se-library/tech-hexagonal-s.webp", "sw": 480, "sh": 320, "alt": "黃色牆上三個插座面板，插著形狀不同的黑色插頭"}}, {"k": "人物", "t": "Rod Johnson", "u": "/education/software-engineering/people/rod-johnson/", "d": "寫書抱怨 J2EE 太重，順手附上解法，那份程式碼成了 Spring。", "img": {"s": "/assets/img/se-library/person-rod-johnson-s.webp", "sw": 480, "sh": 320, "alt": "一朵紫色番紅花從雪地裡冒出來"}}, {"k": "做法", "t": "設計模式", "u": "/education/software-engineering/techniques/patterns/", "d": "講出一個名字，大家就知道你想怎麼做。", "img": {"s": "/assets/img/se-library/tech-patterns-s.webp", "sw": 480, "sh": 320, "alt": "從看台往下看的籃球比賽，球員分散在場上"}}, {"k": "做法", "t": "容器與基礎設施即程式碼", "u": "/education/software-engineering/techniques/containers-iac/", "d": "環境寫成檔案，別人才重做得出來。", "img": {"s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒"}}]
sources: [{"t": "Martin Fowler〈Inversion of Control Containers and the Dependency Injection pattern〉", "u": "https://martinfowler.com/articles/injection.html"}, {"t": "維基：Spring Framework", "u": "https://en.wikipedia.org/wiki/Spring_Framework"}]
aliases: ["Dependency Injection"]
gl: [{"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "正式環境", "d": "真正的使用者正在用的那一套系統。"}, {"t": "框架", "d": "幫你搭好骨架的程式，你只填自己的那一塊。"}, {"t": "函式", "d": "一段可以重複呼叫的程式，多半取了名字。給它輸入，它做完事，通常會把結果還給你。"}]
glp: [{"t": "型別", "d": "資料的種類。數字、文字、日期各是一種，不能亂混。"}, {"t": "相依", "d": "一個程式要靠另一個程式才能運作，就叫相依。"}, {"t": "拓撲排序", "d": "把有先後關係的事情排成一列，前置的一定在前面。"}, {"t": "反射", "d": "程式在執行時查看並操作自己的結構。"}, {"t": "編譯器", "d": "把人寫的程式翻譯成另一種形式的工具。可能直接變成機器指令，也可能先變成中間語言。"}, {"t": "單例", "d": "整個程式只建立一個、大家共用的那一份物件。"}]
updated: "2026-12-23"
prev_item: {"t": "六角架構", "u": "/education/software-engineering/techniques/hexagonal/"}
next_item: {"t": "測試驅動開發", "u": "/education/software-engineering/techniques/tdd/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
