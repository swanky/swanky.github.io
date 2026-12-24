---
kind: "tech"
key: "tech-iterative"
title: "迭代與風險優先"
seo_title: "迭代與風險優先：每一輪都要讓你更確定一件事"
description: "每一輪都要讓你更確定一件事。Royce 在 1970 年就主張沒做過的東西先做一遍小的；Boehm 的螺旋模型更進一步：每一輪先定目標、可選做法和限制…"
year: "1970、1980 年代"
group: "想清楚要做什麼"
cell: 1
en: "Iterative, risk-driven development"
tag: "先試最可能失敗的那一塊"
line: "每一輪都要讓你更確定一件事。"
like: ["第一次約朋友去露營，先在陽台睡一晚。你會提早發現睡袋太薄，不是到了山上才知道。"]
problem: ["計畫排到半年後，每一格都寫著「完成某模組」，沒有一格寫著「確認這條路走得通」。最大的未知數留到最後才揭曉。"]
did: ["Royce 在 1970 年就主張沒做過的東西先做一遍小的；Boehm 的螺旋模型更進一步：每一輪先定目標、可選做法和限制，評估時找出最大的風險，再決定這一輪做什麼。"]
deep: ["一輪的產出可以是一段程式、一張草圖，或一個「不做了」的決定。判斷這一輪有沒有用，看它消掉了哪個未知數。"]
myth: ["把半年切成十二段，不一定就會早點發現問題。怕各部分接不起來，先做一條最短、但從頭走得到尾的路；怕做錯東西，先去問人、做個樣子給人看；怕人一多就慢，先模擬一大群人來用。"]
when: ["需求或技術有一樣沒把握就該用。兩樣都很確定的小修改，直接做完比較快。"]
today: ["請 AI 花半天做一個用過就丟的版本，只回答一個問題。答案拿到了，程式碼就可以刪。"]
pro: ["可以把每一輪看成花錢買資訊，Boehm 在 1991 年就這樣形容原型。若決策前能得到訊號 S，它的價值是 E_S[max_a E(U_a|S)] − max_a E(U_a)，U_a 是選了做法 a 的效用。只要原本的選項都還在，這個值不會是負的，因為大不了不理它；但要扣掉取得訊號的成本，拖到選項變少，也可能得不償失。不管結果如何都不會改變做法的原型，資訊價值是零。", "Boehm 排優先順序用的是風險暴露：失敗機率 × 損失。它和資訊價值是兩個量：風險很大，不代表剛好有便宜、又能改變決定的實驗。Boehm 也提醒，這兩個數字常靠專家主觀估計，估不準本身就是風險，要儘早縮小。"]
photo: {"l": "/assets/img/se-library/tech-iterative.webp", "lw": 960, "lh": 720, "s": "/assets/img/se-library/tech-iterative-s.webp", "sw": 480, "sh": 320, "lp": "50% 55%", "alt": "一頂綠色小帳篷搭在室內，門簾捲起來，看得到裡面的黑色底布", "cap": "先在家裡搭一次，缺什麼現在就知道", "by": "SeppVei", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:Anglers_tent.JPG"}
related: [{"k": "人物", "t": "Barry Boehm", "u": "/education/software-engineering/people/boehm/", "d": "下一步做什麼，由目前最大的風險決定。", "img": {"s": "/assets/img/se-library/person-boehm-s.webp", "sw": 400, "sh": 500, "pos": "50% 22%", "alt": "Barry Boehm 站在講台後面微笑"}}, {"k": "人物", "t": "Winston Royce", "u": "/education/software-engineering/people/royce/", "d": "他畫了那張瀑布圖，接著就寫：照圖上這樣做，風險很高，容易失敗。", "img": {"s": "/assets/img/se-library/person-royce-s.webp", "sw": 282, "sh": 352, "pos": "50% 22%", "alt": "Winston Royce 演講的錄影畫面"}}, {"k": "事故與故事", "t": "HealthCare.gov 上線", "u": "/education/software-engineering/events/hcgov/", "d": "那麼多單位一起做，卻沒有一個人說了算。", "img": {"s": "/assets/img/se-library/event-hcgov-s.webp", "sw": 480, "sh": 320, "alt": "HealthCare.gov 網站首頁的畫面"}}]
sources: [{"t": "Royce（1970）", "u": "https://www.praxisframework.org/files/royce1970.pdf"}, {"t": "Boehm：A Spiral Model", "u": "https://www.cse.msu.edu/~cse435/Homework/HW3/boehm.pdf"}, {"t": "Boehm：Software Risk Management（1991）", "u": "https://www.cs.virginia.edu/~sherriff/papers/Boehm%20-%201991.pdf"}]
aliases: ["Iterative, risk-driven development"]
gl: [{"t": "模組", "d": "一塊可以單獨理解、單獨更換的程式。"}]
updated: "2026-12-23"
prev_item: {"t": "使用者故事地圖", "u": "/education/software-engineering/techniques/story-mapping/"}
next_item: {"t": "用例子談需求", "u": "/education/software-engineering/techniques/example-mapping/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
