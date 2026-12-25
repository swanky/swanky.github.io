---
kind: "tech"
key: "tech-containers-iac"
title: "容器與基礎設施即程式碼"
kt: "容器與基礎設施｜即程式碼"
seo_title: "容器與基礎設施即程式碼：環境寫成檔案，別人才重做得出來"
description: "環境寫成檔案，別人才重做得出來。Docker 在 2013 年公開原始碼，讓人把程式和它要用的東西包成一份「映像檔」。"
year: "2013 起"
group: "送上線"
cell: 4
en: "Containers、Infrastructure as Code"
tag: "環境也寫成檔案"
line: "環境寫成檔案，別人才重做得出來。"
like: ["便當盒。飯、菜、筷子都裝好，帶到哪裡打開都是同一份。"]
problem: ["測試機正常，正式機壞掉。查到最後，是三年前有人登入正式機改過一個設定，沒有寫下來。"]
did: ["Docker 在 2013 年公開原始碼，讓人把程式和它要用的東西包成一份「映像檔」。換到別台機器，從這一份跑起來就行，跑起來的那個叫「容器」。", "「基礎設施即程式碼」則是把機器、網路、權限怎麼設也寫成檔案，改了什麼大家看得到，也能先審過。"]
deep: ["平常要改，都改那份檔案，讓機器照檔案重做，不要直接進機器動手。半夜救火只好直接改，事後也要補回檔案，再對一次兩邊是不是一樣；不然下次重做，又會壞一次。"]
myth: ["有設定檔不代表它就是現況。有人手動改過，檔案和機器就分家了，要定期比對。"]
when: ["兩個以上的環境、或機器壞了要能很快重建時。只放一個靜態網頁，用現成服務就好。"]
today: ["讓 AI 改設定檔，看得到差異再套用，比給它正式機的帳號安全得多。"]
pro: ["一般的 Linux 容器共用同一個作業系統核心：命名空間決定看得到什麼，cgroup 決定用得了多少。它和虛擬機的信任邊界不同，核心漏洞可能波及同一台主機上的其他容器。", "基礎設施即程式碼的宣告式工具讓人只寫「要變成什麼樣子」，要做哪些動作由工具去算；但會不會一直追著現況跑，要看工具。Kubernetes 的控制器是控制迴圈，不停把現況推向宣告的狀態；Terraform 要有人或排程執行，才會比對並套用。", "理想的套用動作 f 應滿足 f(f(x)) = f(x)（冪等）：中間沒有別人動過的話，跑過一次，再跑一次不會再變。但冪等不等於和順序無關：資源的先後沒宣告清楚，結果就可能隨執行順序改變。2016 年的 Rehearsal 就用 SMT 求解器檢查 Puppet 設定檔會不會有這種情況。"]
photo: {"l": "/assets/img/se-library/tech-containers-iac.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-containers-iac-s.webp", "sw": 480, "sh": 320, "lp": "50% 60%", "alt": "一盒日式便當，左邊三個柿葉壽司，右邊分格裝著配菜，後面是印著列車的紙盒", "cap": "日本近鐵特急列車的便當：奈良、京都、大阪的菜都裝在同一盒", "by": "Indiana jo", "lic": "CC0", "lic_url": "https://creativecommons.org/publicdomain/zero/1.0/", "page": "https://commons.wikimedia.org/wiki/File:%E3%81%82%E3%82%92%E3%81%AB%E3%82%88%E3%81%97%E5%BC%81%E5%BD%93.jpeg"}
related: [{"k": "做法", "t": "冪等", "u": "/education/software-engineering/techniques/idempotency/", "d": "同一件事送兩次，效果和送一次一樣。", "img": {"s": "/assets/img/se-library/tech-idempotency-s.webp", "sw": 480, "sh": 320, "alt": "電梯按鈕面板，0 樓亮著綠燈，負 2 樓亮著藍燈"}}, {"k": "做法", "t": "十二要素應用程式", "u": "/education/software-engineering/techniques/twelve-factor/", "d": "換一台機器，不用改程式。", "img": {"s": "/assets/img/se-library/tech-twelve-factor-s.webp", "sw": 480, "sh": 320, "alt": "打開的行李箱裡有衣服、皮鞋和耳機，上面放著一張打勾的清單"}}, {"k": "人物", "t": "Rob Pike", "u": "/education/software-engineering/people/pike/", "d": "少一點功能，大團隊反而寫得更快。", "img": {"s": "/assets/img/se-library/person-pike-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Rob Pike 站在講台後面，T 恤上印著一隻熊"}}, {"k": "做法", "t": "虛擬機與位元組碼", "u": "/education/software-engineering/techniques/jvm/", "d": "在程式和機器之間，多放一個翻譯。", "img": {"s": "/assets/img/se-library/tech-jvm-s.webp", "sw": 480, "sh": 320, "alt": "低音大提琴側放在木地板上，前面立著一個空的譜架"}}, {"k": "書", "t": "Software Engineering at Google", "u": "/education/software-engineering/books/swe-at-google/", "d": "軟體工程，是把時間算進去的寫程式。", "m": "SE"}, {"k": "人物", "t": "Joe Armstrong", "u": "/education/software-engineering/people/armstrong/", "d": "出錯就讓它倒，旁邊有人會把它扶起來。", "img": {"s": "/assets/img/se-library/person-armstrong-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Joe Armstrong 戴著眼鏡看向鏡頭，留著灰白的小鬍子"}}]
sources: [{"t": "Docker：What is a Container?", "u": "https://www.docker.com/resources/what-container/"}, {"t": "Martin Fowler：Infrastructure As Code", "u": "https://martinfowler.com/bliki/InfrastructureAsCode.html"}, {"t": "Rehearsal: A Configuration Verification Tool for Puppet（2015）", "u": "https://arxiv.org/abs/1509.05100"}]
aliases: ["Containers、Infrastructure as Code"]
gl: [{"t": "原始碼", "d": "人寫、人讀得懂的程式文字。"}, {"t": "映像檔", "d": "把程式和它需要的檔案打包成一份，拿到別台機器也能照樣啟動。"}]
glp: [{"t": "Linux", "d": "開源的作業系統核心，很多伺服器和 Android 手機都用它。"}, {"t": "作業系統", "d": "管理整台電腦的程式，例如 Windows、macOS、Android。"}, {"t": "命名空間", "d": "把名字分在不同範圍，免得撞名。Linux 用它替一群程式隔出自己的小世界，看不到外面。"}, {"t": "虛擬機", "d": "用軟體模擬出來的一台電腦。有的假裝成一整台主機，有的只負責跑某種語言的程式，例如 Java。"}, {"t": "漏洞", "d": "可以被人利用來做壞事的錯誤。"}, {"t": "Kubernetes", "d": "管理大量容器的工具。哪一個壞了就重開，不夠用就多開幾個。"}, {"t": "冪等", "d": "同一件事做很多次，效果和做一次一樣。"}, {"t": "SMT 求解器", "d": "自動回答「有沒有一組值，能讓這些條件同時成立」的工具。"}]
updated: "2026-12-23"
prev_item: {"t": "功能開關", "u": "/education/software-engineering/techniques/feature-flags/"}
next_item: {"t": "軟體供應鏈安全", "u": "/education/software-engineering/techniques/supply-chain/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
