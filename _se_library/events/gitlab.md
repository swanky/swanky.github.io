---
kind: "event"
key: "event-gitlab"
title: "GitLab 刪錯資料庫"
seo_title: "GitLab 刪錯資料庫（2017）：要還原時才發現，自動備份的資料夾是空的"
description: "2017 年 1 月 31 日，工程師半夜處理資料庫不同步的問題，在錯的機器上刪掉了放資料的目錄。最後靠約六小時前手動做的備份救回來。"
year: "2017"
group: "大當機"
line: "要還原時才發現，自動備份的資料夾是空的。"
what: ["2017 年 1 月 31 日，工程師半夜處理資料庫不同步的問題，在錯的機器上刪掉了放資料的目錄。最後靠約六小時前手動做的備份救回來。", "那之後新增的資料回不來了，估計牽涉五千個專案、五千則留言和七百個新帳號；程式碼沒有遺失。"]
why: ["備份工具的版本和資料庫不合，一直失敗，失敗通知信又被擋掉，沒人知道。"]
lesson: ["沒有還原過的備份，不算備份。他們一邊搶救，一邊把筆記公開，還開了直播，最多約五千人同時在看。"]
myth: ["「那位工程師太粗心」不是重點。報告花很大篇幅談的是，為什麼系統讓人這麼容易刪錯，又這麼難發現備份壞了。"]
teach: ["要是你不小心刪掉大家的資料，你會想偷偷修好，還是像他們一樣開直播，讓五千個人看著你救？"]
use: ["雲端寫「已備份」還不算數，抓得回來才算。挑一張舊照片抓回手機，馬上就知道。"]
fact: {"n": "6 小時前", "t": "手動做的那份備份救回網站，在那之後新增的資料沒救回來"}
photo: {"l": "/assets/img/se-library/event-gitlab.webp", "lw": 960, "lh": 537, "s": "/assets/img/se-library/event-gitlab-s.webp", "sw": 480, "sh": 320, "lp": "40% 30%", "mod": "有裁切", "alt": "GitLab 網站的操作畫面", "cap": "GitLab 2015 年的操作畫面，不是出事當天", "by": "Gitlab", "lic": "CC BY-SA 3.0", "lic_url": "https://creativecommons.org/licenses/by-sa/3.0/", "page": "https://commons.wikimedia.org/wiki/File:GitLabUI_8.png", "noun": "畫面"}
related: [{"k": "做法", "t": "不究責的事故檢討", "u": "/education/software-engineering/techniques/blameless/", "d": "問「當時為什麼合理」，不問「誰做的」。", "img": {"s": "/assets/img/se-library/tech-blameless-s.webp", "sw": 480, "sh": 320, "alt": "一個金屬杯倒在黃色桌面上，粉末和湯匙灑了出來"}}, {"k": "事故與故事", "t": "Replit 的 AI 助手刪掉正式資料", "u": "/education/software-engineering/events/replit/", "d": "說好先不要動，它還是動了。", "img": {"s": "/assets/img/se-library/event-replit-s.webp", "sw": 480, "sh": 320, "alt": "機器控制面板上一顆紅色的緊急停止鈕"}}, {"k": "事故與故事", "t": "AWS S3 打錯一個參數", "u": "/education/software-engineering/events/s3/", "d": "本來只想關幾台，結果關掉一大片。", "img": {"s": "/assets/img/se-library/event-s3-s.webp", "sw": 480, "sh": 320, "alt": "一棟灰白色、沒有窗戶的機房"}}]
sources: [{"t": "GitLab 事後報告", "u": "https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/"}]
gl: [{"t": "雲端", "d": "租別人機房裡的電腦來用。"}, {"t": "資料庫", "d": "專門存資料、查資料的系統。"}]
updated: "2026-12-23"
prev_item: {"t": "left-pad 下架", "u": "/education/software-engineering/events/leftpad/"}
next_item: {"t": "AWS S3 打錯一個參數", "u": "/education/software-engineering/events/s3/"}
og_image: "/assets/img/se-library/og/events.jpg"
og_image_width: 1200
og_image_height: 630
og_image_alt: "軟體工程的事故與故事"
---
