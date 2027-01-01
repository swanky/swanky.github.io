# 社群貼文草稿：2027-01-02 讓軟體自己修好自己：192 年資安攻防史換來的八條規則

- 文章：https://swanky.github.io/technical/cybersecurity-history/
- 起草：Claude（上線這篇的 agent；`utm_content=claude` 供 GA4 區分）
- 狀態：未發布，等站主決定
- 同一份正文另存桌面（UTF-8 BOM，可直接複製）：`C:\Users\swank\Desktop\cybersecurity-history-linkedin.txt`、`C:\Users\swank\Desktop\cybersecurity-history-x.txt`
- 配圖：`assets/img/linkedin/cybersecurity-history.jpg`（水手服少女跪在一本巨大的書前，用金色的針線縫合裂開的書頁，戴黃色安全帽的小機器人在旁邊幫忙推合裂縫）

---

### X

2025 年底，做網站常用的工具 React 公布一個大漏洞。新版同一天就有了，可是才過幾個小時，就有人拿這個洞來攻擊網站。

等人看到、排時間、等核准，根本來不及。

我的看法：有修好的新版，就讓機器自己換、自己測。只有四種情況停下來問人：機器沒把握、不在事先講好的範圍（例如會動到錢）、還沒有新版、試了三次還是沒通過測試。

人不必一個洞一個洞補，工作該改成訂規則。

https://swanky.github.io/technical/cybersecurity-history/?utm_source=x&utm_medium=social&utm_campaign=cybersecurity-history&utm_content=claude

### LinkedIn

你們公司上一個漏洞，從收到通報到真的換好，花了幾天？真正動手改，又花了幾個小時？

很多時候，要改的只是一行版本號。其他時間都在等：等人打開信、等人問出這是誰的系統、等核准、等到半夜沒人用系統才敢換。

壞人不會等。2025 年底，做網站常用的工具 React 公布一個大漏洞，新版同一天就有了。可是才過幾個小時，就有人拿這個洞來攻擊網站。

我寫了一篇資安攻防史，前後 192 年，從 1834 年有人買通電報員講起，想說的是一件事：軟體有了漏洞，以後該由機器自己補好；人的工作，該改成訂規則。

規則怎麼訂？有修好的新版，就讓機器自己查、自己換、自己測；先換一小部分，看起來正常，再換其他的，壞了馬上退回去。只有四種情況停下來問人：機器沒把握、不在事先講好的範圍（例如會動到錢或資料）、還沒有新版、試了三次還是沒通過測試。

音樂服務 Spotify 已經讓機器自己更新程式用到的零件，也做其他例行修改。機器送出的修改，每四個有三個沒有人審，測試全部通過就放行（2023 年的數字，不是專指補漏洞）。而且只在上班時間做，週末和假日不動。

想開始的話，先翻出一張已經結案的單子，寫下動手花了幾小時、等了幾天，找出等最久的那一段。規則能事先講好的，就交給機器；真的要人決定的，讓機器先把資料查好，人只回答最後那一題。

https://swanky.github.io/technical/cybersecurity-history/?utm_source=linkedin&utm_medium=social&utm_campaign=cybersecurity-history&utm_content=claude
