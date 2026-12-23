---
kind: "tech"
key: "tech-saga"
title: "Saga：可以往回走的長交易"
kt: "Saga：｜可以往回走的長交易"
seo_title: "Saga：可以往回走的長交易：每一步都先想好怎麼退"
description: "每一步都先想好怎麼退。1987 年 Garcia-Molina 和 Salem 為了解決長交易占住資料庫太久，提出拆成一串小交易，每一個都配補償動作。"
year: "1987"
group: "資料不能算錯"
en: "Sagas"
line: "每一步都先想好怎麼退。"
like: ["旅行訂好了車票和旅館，才發現演唱會取消。車票退掉、旅館退掉，一步一步倒著來。"]
problem: ["訂機票、訂飯店、扣款分屬三個系統，沒辦法一起鎖住。第三步失敗，前兩步怎麼辦？"]
did: ["1987 年 Garcia-Molina 和 Salem 為了解決長交易占住資料庫太久，提出拆成一串小交易，每一個都配補償動作。後來被借用到跨系統流程。"]
deep: ["確定沒扣到錢，就照約定把飯店和機票取消。如果只是等太久沒回應，先查到底扣了沒，再決定要重試、退款還是取消。取消也可能失敗，所以還要能重試，最後留一條「找人來處理」的路。"]
when: ["流程跨系統、跨公司。能放在同一個資料庫裡解決的，先用一般交易。"]
today: ["agent 執行多步驟工作也適用：每一步先寫下「失敗時怎麼退」，也寫下「不知道有沒有成功時，去哪裡查」。"]
pro: ["只要進度存得住、當機後接得下去，需要的補償最後也都做得完，Saga 保證的就是 T₁…Tₙ 全部完成，或 T₁…Tⱼ Cⱼ…C₁ 這種補償序列。它放棄了隔離性（ACID 的 I），中間狀態別人看得到；補償是語意上的撤銷，不保證資料回到原樣。", "步驟可分三類：可補償的、關鍵點（過了就不回頭）、可重試的。可能被拒絕、又撤得回來的先做，例如預留庫存、保留座位；關鍵點之後只放重試到最後一定會成功的步驟，否則前面已經退不回去。", "Cᵢ 要冪等，才能放心重試；它仍可能一直失敗，所以要記下進度，並留人工處理的出口。還有一種容易漏的亂序：逾時後先收到取消、後收到原請求，此時「空補償」要留下記號，擋住遲到的正向操作。"]
photo: {"l": "/assets/img/se-library/tech-saga.webp", "lw": 960, "lh": 521, "s": "/assets/img/se-library/tech-saga-s.webp", "sw": 480, "sh": 320, "alt": "一張舊火車票，左半淡黃色印著回程，右半米白色印著去程", "cap": "曼島北方鐵路的來回票。去程走到一半要退，也有回去的路", "by": "Manx Northern Railway Company, Limited", "lic": "公有領域", "page": "https://commons.wikimedia.org/wiki/File:MNRRamseyWaterfalls.jpg", "noun": "圖"}
related: [{"k": "做法", "t": "冪等", "u": "/education/software-engineering/techniques/idempotency/", "d": "同一件事送兩次，效果和送一次一樣。", "img": {"s": "/assets/img/se-library/tech-idempotency-s.webp", "sw": 480, "sh": 320, "alt": "電梯按鈕面板，0 樓亮著綠燈，負 2 樓亮著藍燈"}}, {"k": "做法", "t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/", "d": "全部成功，或當作沒發生。", "img": {"s": "/assets/img/se-library/tech-transactions-s.webp", "sw": 480, "sh": 320, "alt": "兩個人隔著桌子玩卡牌，桌上排滿卡片"}}, {"k": "事故與故事", "t": "AWS 維吉尼亞區大當機", "u": "/education/software-engineering/events/awsoct/", "d": "兩個自動化程式搶著更新，留下一筆空白的網址紀錄。", "img": {"s": "/assets/img/se-library/event-awsoct-s.webp", "sw": 480, "sh": 320, "alt": "從飛機上往下看，一片白色屋頂的大型建築"}}]
sources: [{"t": "Sagas 論文（1987）", "u": "https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf"}]
aliases: ["Sagas"]
gl: [{"t": "交易", "d": "把一組動作綁成一件事，要嘛全部成功，要嘛當作沒發生。像轉帳，扣款和入帳不能只做一半。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}, {"t": "agent", "d": "會自己讀檔、執行指令、一步步完成任務的 AI 程式。"}]
glp: [{"t": "ACID", "d": "交易的四個保證：要嘛全做要嘛全不做、不破壞規則、同時進行也不互相干擾、做完就不會消失。"}, {"t": "冪等", "d": "同一件事做很多次，效果和做一次一樣。"}, {"t": "逾時", "d": "等到約好的期限，還沒收到回覆。對方可能已經做完，只是消息沒到。"}]
updated: "2026-12-23"
prev_item: {"t": "交易與隔離等級", "u": "/education/software-engineering/techniques/transactions/"}
next_item: {"t": "冪等", "u": "/education/software-engineering/techniques/idempotency/"}
og_image: "/assets/img/se-library/og/techniques.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的重要做法"
---
