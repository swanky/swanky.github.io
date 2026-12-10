---
title: "Meta 的 Muse 在台灣開放了：交辦事情之前，先看它和其他個人 AI 代理差在哪"
seo_title: "Meta Muse 台灣開放：和 ChatGPT dots、Gemini Spark、Claude Cowork、OpenClaw 等個人 AI 代理比較（2026-12）"
date: 2026-12-10
published: true
categories: [technical]
tags: [Meta Muse, 個人 AI 代理, AI Agent, ChatGPT dots, Gemini Spark, Claude Cowork, OpenClaw, Hermes Agent]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/meta-muse-personal-ai-agents-compared.jpg
cover_alt: "水手服少女跪坐在深藍色的大廳裡，一手把一串金色鑰匙護在胸前，另一手只遞出其中一把；對面有四台造型不同的小機器人伸手等著：雲朵形的、嵌在機台裡的、放在工作檯上的，還有對話框形狀的"
hero_image: true
cta_context: ai-agent
related_posts:
  - grok-x-relay-experiment
  - ai-agent-wallet-permission-boundaries
  - hermes-bot-mode-persistent-ai-team
description: "Meta 的 Muse 在台灣開放。和 ChatGPT dots、Gemini Spark、OpenClaw 等同類產品比：在哪裡跑、怎麼算錢、動手前問不問你。"
keywords: Meta Muse,Muse 台灣,個人 AI 代理,AI Agent 比較,ChatGPT dots,Gemini Spark,Claude Cowork,Copilot Tasks,Grok Bot,OpenClaw,Hermes Agent,Poke,史旺基
---

2026 年 12 月 10 日，Meta 的個人 AI 代理 Muse 在台灣開放。台灣用戶即日起可以用 iOS、Android 的 App 或官方網站 muse.ai 使用，不用再繞路。[[3]](https://www.techbang.com/posts/135389-meta-muse-launches-in-taiwan)

我當天就裝來試。用了一輪之後，腦中留下兩個問題，我猜也是多數人會問的：

- 它跟我已經在用的 ChatGPT、Gemini，到底差在哪？
- 我要不要把信箱、行事曆、付款，交給 Meta 的一個代理？

這篇把 Muse 和市面上我查得到官方資料的同類產品放在一起比。先說清楚範圍：**資料截點是 2026-12-10（Asia/Taipei）**；完整比較的只有我親自讀到官方頁面的九個產品，其餘列在文末「這次沒查證」。價格與功能變動很快，下面每個數字都標了出處。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>Muse 是「一台雲端電腦，加一個你傳訊息就會去做事的代理」</strong>：Meta 給每位用戶一台雲端電腦，代理在上面開瀏覽器、填表單，你關掉 App 它還在做。</li>
    <li><strong>同類產品分四種</strong>：廠商給你雲端電腦的（Muse、ChatGPT dots、Grok Bot）、長在你已訂閱的助理裡的（Gemini Spark、Claude Cowork、Copilot Tasks）、自己架在自己電腦的（OpenClaw、Hermes Agent），還有住在訊息 App 裡的（Poke）。</li>
    <li><strong>差最多的不是聰不聰明</strong>：是它在哪裡跑、動手前問不問你、怎麼算錢，還有你得把多少帳號交出去。</li>
    <li><strong>我的試用印象</strong>：Muse 的強項可能在它和 Meta 自家產品的整合，有點像 Grok Bot 之於 X。這只是一次試用的印象。</li>
    <li><strong>我對 Meta 有保留</strong>：上線後已有三起隱私與安全事件被報導；我自己一個用了十幾年的帳號，去年被停用，至今拿不回來。要用，先從不重要的事開始，權限一次開一個。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先認識 Muse</span><ol class="article-toc-items">
      <li><a href="#what">Muse 是什麼：一台雲端電腦，加一個會做事的代理</a></li>
      <li><a href="#taiwan">台灣版現在有什麼、沒有什麼</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">放在一起比</span><ol class="article-toc-items">
      <li><a href="#map">同類產品分四種，先看它在哪裡跑</a></li>
      <li><a href="#approval">動手之前，它問不問你？</a></li>
      <li><a href="#pricing">錢怎麼算：月費、額度，還是自己付模型費</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">我的判斷</span><ol class="article-toc-items">
      <li><a href="#my-try">我試了一輪：強項可能在自家產品的整合</a></li>
      <li><a href="#trust">最大的問題是信任，而我對 Meta 有保留</a></li>
      <li><a href="#choose">如果是我，會這樣選、這樣開始</a></li>
      <li><a href="#not-covered">這次沒查證的產品</a></li>
    </ol></li>
  </ol>
</nav>

## Muse 是什麼：一台雲端電腦，加一個會做事的代理 {#what}

先分清楚兩個詞。一般的 AI 聊天助理，是你問、它答。「AI 代理」（AI agent）多做一步：你給目標，它自己拆步驟、開網頁、填表單，把事情做到一個段落再回來找你。

Meta 在 2026 年 9 月 8 日於美國發表 Muse，官方的說法是它「doesn't just answer questions, it actually does the work」：不只回答問題，而是真的把事做掉。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

它的做法有三個重點。

**第一，每個人一台雲端電腦。** Muse 官網寫：「所有用戶都會獲得自己的雲端電腦」，那是一台獨立的 Linux 電腦，有完整的瀏覽器、儲存空間、CPU 和記憶體，代理就在上面工作，你隨時可以介入。[[2]](https://muse.ai/) 好處是它做事不佔用你的手機或筆電；Meta 說，比較花時間的任務，你關掉 App 之後它會繼續做，有變化或需要你同意時再回來找你。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

**第二，用傳訊息的方式交辦。** 你可以用手機版或 Mac 版的 Muse App，或直接在 WhatsApp 裡，像傳訊息給朋友那樣跟它說要做什麼。[[2]](https://muse.ai/)

**第三，重要的動作會先問你。** 官網寫，在寄電子郵件或購物這類重要動作之前，它會先向你確認。[[2]](https://muse.ai/) Meta 另外設計了一個叫 Sentinel 的獨立代理，跟 Muse 跑在同一台機器上、但彼此隔開；照 Meta 的說法，Muse 做的任何事要連上網路，都得先經過它放行。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

這三點都是 Meta 自己的說法。實際上守不守得住，後面「信任」那一節會談。

## 台灣版現在有什麼、沒有什麼 {#taiwan}

**有的：**

- **入口**：iOS 與 Android 的 App，以及 muse.ai 網站。[[3]](https://www.techbang.com/posts/135389-meta-muse-launches-in-taiwan)
- **在地合作夥伴**：媒體報導共 11 家，購物有 momo、PChome、蝦皮購物、91APP、ASUS，航空有長榮航空，旅遊與訂位有 Agoda、KKday、Klook、FunNow、inline；相關體驗會陸續上線，所以不是每一家今天都能用。[[4]](https://tw.news.yahoo.com/meta%E5%80%8B%E4%BA%BAai-agent-muse%E6%AD%A3%E5%BC%8F%E7%99%BB%E5%8F%B0-%E5%8A%9F%E8%83%BD-%E4%BD%BF%E7%94%A8-065900175.html)
- **免費額度**：Meta 的說明頁寫，Muse 可以免費使用，但使用額度有限；額度以「每週」計算，用完可以等更新，或升級付費方案。[[5]](https://www.meta.com/help/subscriptions/1021145227643680/)

**還沒有的：**

- **即時語音對談**：台灣首波沒有，報導說列在未來規劃。[[3]](https://www.techbang.com/posts/135389-meta-muse-launches-in-taiwan)
- **官方的台幣價格**：我在 Meta 說明頁只讀到美元價（最高階的方案每月 100 美元），頁面並註明各地區的方案內容可能不同、會在訂閱前顯示給你看。[[5]](https://www.meta.com/help/subscriptions/1021145227643680/) 有科技媒體報導台灣的兩個付費方案是每月新台幣 669 元與 3,299 元，[[6]](https://mashdigi.com/meta-muse-ai-agent-taiwan-launch/) 我沒有在官方頁面看到這組數字，請以你 App 裡顯示的為準。

**登入要注意的一件事**：Muse 必須用 Meta 帳號登入，可以用 Facebook 或 Instagram 帳號建立；使用時要遵守《Muse 附加服務條款》和《Meta 社群守則》。[[5]](https://www.meta.com/help/subscriptions/1021145227643680/) 這一點我後面會回來談。

## 同類產品分四種，先看它在哪裡跑 {#map}

2026 年下半年，幾乎每家大廠都推出了「你交辦、它去做」的個人代理。名字很多，但只要先問一個問題就能分類：**它的工作，是在誰的電腦上做的？**

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="meta-muse-personal-ai-agents-compared" href="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/four-kinds.svg' | relative_url }}"><img width="840" height="488" src="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/four-kinds.svg' | relative_url }}" alt="個人 AI 代理分四種：廠商給你一台雲端電腦（Muse、ChatGPT dots、Grok Bot）、長在你已訂閱的助理裡（Gemini Spark、Claude Cowork、Copilot Tasks）、自己架在自己的電腦（OpenClaw、Hermes Agent）、住在訊息 App 裡（Poke）。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="meta-muse-personal-ai-agents-compared-mobile" href="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/four-kinds-mobile.svg' | relative_url }}"><img width="400" height="816" decoding="async" src="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/four-kinds-mobile.svg' | relative_url }}" alt="個人 AI 代理分四種：廠商給你一台雲端電腦（Muse、ChatGPT dots、Grok Bot）、長在你已訂閱的助理裡（Gemini Spark、Claude Cowork、Copilot Tasks）、自己架在自己的電腦（OpenClaw、Hermes Agent）、住在訊息 App 裡（Poke）。" class="img-fluid"></a>
  <figcaption>先問「工作在誰的電腦上做」，九個產品就分成四種。自製示意圖，分類是我的整理，依據各產品官方頁面；查核日 2026-12-10。</figcaption>
</figure>

### 第一種：廠商給你一台雲端電腦

你不用準備任何設備，代理在廠商的雲端電腦上做事，你關機它還在跑。Muse 屬於這一種。

| 產品 | 怎麼找它 | 官方怎麼描述 |
|---|---|---|
| **Muse**（Meta） | Muse App、Mac 版、WhatsApp | 每位用戶一台雲端 Linux 電腦，含完整瀏覽器[[2]](https://muse.ai/) |
| **ChatGPT dots**（OpenAI） | ChatGPT、Slack、Teams，也能語音通話 | 每個 dot 有自己的雲端電腦，可以全天候朝你的目標工作，能接上四千多個 App[[7]](https://openai.com/index/introducing-dots/) |
| **Grok Bot** | 官方文件沒有列出入口，只稱它是「主動的 AI 隊友」 | 能使用一台真的雲端電腦的代理，可以做簡報、訂餐廳、同步行事曆[[9]](https://docs.grok.com/grok-bot/overview) |

ChatGPT dots 原本只開放給較高階的方案，12 月 2 日起 ChatGPT Plus 訂戶也能用。[[8]](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/) 官方的說法是，合作得越多，它越了解你的偏好和你對成果的要求。[[7]](https://openai.com/index/introducing-dots/) OpenAI 官方寫的是在「符合資格的市場」逐步開放，[[7]](https://openai.com/index/introducing-dots/) 台灣今天能不能用，我沒有查到官方說明。

### 第二種：長在你已經訂閱的助理裡

如果你已經付費訂閱某一家的 AI 助理，代理功能多半是跟著訂閱來的，而且和那一家的服務綁得最緊。

| 產品 | 在哪裡跑 | 特色 |
|---|---|---|
| **Gemini Spark**（Google） | Google 的雲端，全天候在背景運作 | 直接整合 Gmail、Google 文件與試算表；可以設定時間定期執行；繁體中文可用，台灣開放給 Google AI Pro 與 Ultra 訂閱用戶[[10]](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/) |
| **Claude Cowork**（Anthropic） | 直接在你選定的資料夾和工具裡工作 | 你選資料夾和工具，它只在這個範圍內做事；需要上網時自己開瀏覽器，必要時才接手你的螢幕[[11]](https://claude.com/product/cowork) |
| **Copilot Tasks**（Microsoft） | 微軟的服務，用個人 Microsoft 帳號 | 用一句話交辦，可以立刻執行或排程；會瀏覽網站、像人一樣點選和輸入。個人帳號的用戶將陸續轉到 Copilot Cowork[[12]](https://support.microsoft.com/en-us/microsoft-365-copilot/using-copilot-tasks) |

這一種裡面，**Gemini Spark 是我唯一讀到官方明寫「台灣可用、支援繁體中文」的**。[[10]](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/) 如果你的信件和文件本來就在 Google，它是最直接的對照組。

### 第三種：自己架在自己的電腦

這一種是開放原始碼的軟體，程式免費，裝在你自己的電腦上，資料預設留在你這邊；代價是要自己安裝、自己顧安全。

| 產品 | 怎麼找它 | 費用（官方頁） |
|---|---|---|
| **OpenClaw** | 網頁、手機、桌面 App，或 Telegram、Discord、WhatsApp、Slack | 免費、開放原始碼，沒有訂閱費；要用哪家的 AI 模型，費用你自己和那一家算[[13]](https://openclaw.ai) |
| **Hermes Agent**（Nous Research） | Telegram、Discord、Slack、WhatsApp、Signal、Email，或指令列 | 自己架免費（MIT 授權）；也有代管的雲端版，月費 20、100、200 美元三級[[14]](https://hermesagent.com/) |

OpenClaw 官網的對照寫得很直白：別人的在「他們的伺服器」上跑，它在「你的電腦」上跑，它能開你的檔案、操作你的瀏覽器，「由你決定它可以碰多少」。[[13]](https://openclaw.ai) 資安媒體 Kaspersky 的報導提到，Muse 的開發者承認大量參考了 OpenClaw。[[15]](https://www.kaspersky.com/blog/muse-ai-vulnerabilities-and-privacy/56687/) 你可以把 Muse 想成：把這類自架代理搬上雲端，包成一般人裝了就能用的版本。

我自己長期用的是這一種（Hermes Agent），之前寫過〈[Bot Mode 不是多開幾個聊天視窗]({{ '/technical/hermes-bot-mode-persistent-ai-team/' | relative_url }})〉。它適合願意花時間設定的人，不適合只想「裝了就用」的人。

### 第四種：住在訊息 App 裡

| 產品 | 怎麼找它 | 能做什麼 |
|---|---|---|
| **Poke**（Interaction） | iPhone 的「訊息」、WhatsApp、Telegram | 連上你的信箱和行事曆，幫你搜尋、草擬和寄信，在背景主動提醒[[16]](https://poke.com) |

這一種的重點不在給你一台電腦，而在「你不用學新介面」。Muse 能在 WhatsApp 裡用，走的是同一條路；只是台灣人最常用的通訊軟體不是 WhatsApp，這個優勢在台灣會打折扣（這句是我的判斷）。

## 動手之前，它問不問你？ {#approval}

把事情交給代理，最怕的不是它做不到，是它**做了你沒同意的事**：寄錯信、買錯東西、刪掉檔案。所以比功能之前，我會先看每一家怎麼處理「動手前的確認」。

| 產品 | 官方寫的做法 |
|---|---|
| Muse | 寄信、購買這類敏感動作前先問你；提供完整的操作紀錄；可以隨時調整或中斷某個服務的連結[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) |
| ChatGPT dots | 有動作審查與核准的機制；可以在活動檢視裡看進行中的任務，隨時停掉[[7]](https://openai.com/index/introducing-dots/)[[8]](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/) |
| Claude Cowork | 只在你選的資料夾和工具裡工作；刪除任何東西都要你同意[[11]](https://claude.com/product/cowork) |
| Copilot Tasks | 敏感動作會請你核准，或把控制權交還給你；官方直接提醒它可能出錯，也可能被網頁裡藏的惡意指示欺騙[[12]](https://support.microsoft.com/en-us/microsoft-365-copilot/using-copilot-tasks) |
| OpenClaw | 由你決定它可以碰多少[[13]](https://openclaw.ai) |

Gemini Spark 的台灣官方文章舉的例子，多半是「通知我」「預先草擬」這種停在草稿的做法，但那一頁沒有專門說明核准機制，我就不替它填。[[10]](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/) Grok Bot、Hermes Agent、Poke 的官方頁，我這次也沒讀到可以直接引用的核准說明。

這張表有個限制要說清楚：它比的是**官方怎麼寫**，不是我實測的結果。微軟那句提醒其實適用於每一家：網頁上可以藏著給 AI 看的指示，代理讀到之後可能照做。這種攻擊叫「提示詞注入」，目前沒有哪一家宣稱完全防得住；Kaspersky 的報導也提到，Meta 自己承認 Muse 還沒有完全防住它。[[15]](https://www.kaspersky.com/blog/muse-ai-vulnerabilities-and-privacy/56687/)

## 錢怎麼算：月費、額度，還是自己付模型費 {#pricing}

這類產品的計費大致有三種，下面只列我在官方頁面或主要媒體讀到的數字。

| 計費方式 | 例子 |
|---|---|
| **免費起跳，額度用完再付月費** | Muse：免費但額度有限、每週更新；美國的付費方案是每月 20 與 100 美元[[5]](https://www.meta.com/help/subscriptions/1021145227643680/)[[17]](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/) |
| **包在既有訂閱裡** | ChatGPT dots：ChatGPT Plus 以上；Gemini Spark：Google AI Pro 與 Ultra；Claude Cowork：付費方案[[8]](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)[[10]](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/)[[11]](https://claude.com/product/cowork) |
| **軟體免費，模型費自付** | OpenClaw、自己架的 Hermes Agent[[13]](https://openclaw.ai)[[14]](https://hermesagent.com/) |

兩個提醒。

第一，**「免費」的意思是有額度**。代理做一件事會來回跑很多步，用量比聊天大得多。Muse 的 App 裡有用量表可以看，[[17]](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/) 建議先用免費額度跑幾個你真的會交辦的任務，看一週夠不夠，再決定要不要付費。

第二，**已經有訂閱的人，先用手上那一個**。如果你本來就訂了 ChatGPT Plus 或 Google AI Pro，代理功能已經包在裡面，不必為了試新東西多付一份月費。

## 我試了一輪：強項可能在自家產品的整合 {#my-try}

開放當天，我拿了一件需要讀 Instagram 公開內容的整理工作交給 Muse，它交回來的東西是能用的。

只憑這一次，我的印象是：**Muse 的強項，可能在它和 Meta 自家產品的整合。** 這有點像 Grok Bot 和 X 的關係。我之前做過一個實驗，讓 Grok Bot 幫我代發 X 貼文，當時的觀察是它讀得到公開的 X 內容、也能發文，這是別家代理做起來比較費工的事（見〈[我讓兩個 AI 在私有倉庫裡互相留言，幫我把作品發上 X]({{ '/technical/grok-x-relay-experiment/' | relative_url }})〉）。台灣人的社群生活大半在 Facebook、Instagram 和 Threads 上，如果 Muse 在這一塊做得比別人順，那會是它在台灣最實際的賣點。

這段話的限制：這是一次試用的印象，不是測試結論。官方資料裡，Instagram 只出現在「把收藏的食譜短片變成購物清單」這類例子裡。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

## 最大的問題是信任，而我對 Meta 有保留 {#trust}

個人代理要好用，你得給它信箱、行事曆、購物帳號，甚至付款方式。它需要的信任，比任何一個社群平台都多。TechCrunch 在 Muse 發表當天的報導裡寫得很直接：Meta 有說一套、做一套的紀錄，這些安全宣稱還需要資安專家深入檢驗。[[17]](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/)

### 上線三個月，已經有三起事件被報導

以下整理自資安媒體 Kaspersky 的報導：[[15]](https://www.kaspersky.com/blog/muse-ai-vulnerabilities-and-privacy/56687/)

1. **讀到沒被授權的訊息**：記者 Jason Aten 在 iPhone 和 Mac 上安裝 Muse，刻意沒有開放訊息 App 的權限，Muse 卻引用了他和同事的對話內容。Meta 員工的說法是，要另外給權限才讀得到；它為什麼讀到了，報導說仍不清楚，可能和權限介面不夠透明有關。
2. **設定可以被別的程式改掉**：研究員 Patrick Wardle 發現，Muse 存在電腦上的一項設定（語音要送去哪台伺服器）幾乎可以被任何本機程式改掉；攻擊者把它改成自己的伺服器，就能拿到登入憑證，冒用帳號主人的身分遙控代理。
3. **說是 AI 打的電話，有些轉給了真人**：Muse 在美國有個實驗功能，可以代替用戶打電話給商家。報導引述 Reuters 與 404 Media：Meta 曾拿自家員工測試，把這些電話轉給受過訓練的客服人員處理。

這三件事我都只讀到 Kaspersky 的轉述，沒有逐一核對原始報導；Meta 後續怎麼修、修到什麼程度，請以官方公告為準。

Meta 這邊的承諾也要公平列出來：你可以選擇不讓互動內容被拿去訓練 Meta 的 AI 模型；Muse 不會把你的對話和雲端電腦裡的資料分享給 Meta 的廣告系統；Meta 還預告會推出一種加密的雲端電腦，金鑰只在你手上，連 Meta 也打不開。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)

### 我自己的經驗：帳號說停就停

我對 Meta 有保留，還有一個私人的理由。

我有一個從 2007 年就開始用的帳號，去年被 Meta 以違反社群守則為由停用。我不知道是哪一則內容、哪一條規定；試了很多方法，到今天都沒有恢復。連帶的後果是，Facebook、Instagram 和 Threads 一起被鎖，我在 Facebook 上的粉絲專頁，從此沒有任何一個帳號可以進去管理。用了這麼多年，那種感覺像是我的數位身分被判了死刑。

試用 Muse 的時候，我把這件事也告訴了它，它給了一些建議。那個當下我覺得很矛盾：我在請一家公司的 AI，幫我處理這家公司造成的問題。

把這個經驗放回 Muse 來看，有一個具體的風險值得多想一層。前面提過，用 Muse 要有 Meta 帳號，並遵守《Meta 社群守則》。[[5]](https://www.meta.com/help/subscriptions/1021145227643680/) 如果你把信件整理、行程、訂位、購物都交給它，這些事就都掛在同一個帳號上。帳號哪天被停用會發生什麼事、資料拿不拿得回來，我在官方頁面沒有讀到說明。這一段是我從自己的遭遇做的推論，不是已經發生在 Muse 用戶身上的事；但對我來說，它是選不選 Muse 的時候，分量很重的一項。

老實說，我並不喜歡這家公司。只是台灣多數人的社群生活都在它的平台上，要理解大家接下來會怎麼用 AI，我沒辦法不碰。

這也是我一直認為 Web3 仍然必要的原因。Web3 想做的事情之一，是讓你的帳號和資料不必寄放在單一公司手上，不會因為一家公司的一個決定就整個消失。它現在還沒辦法普及，相關的基礎建設也還不完善，短期內幫不了多數人。但中心化服務的這一面，被鎖過一次的人很難忘記。我沒辦法想像哪天連信箱也不見了會怎麼樣。

也許人都得經歷這種不得不放手的過程。只是在那之前，我希望放不放手，是自己決定的。

## 如果是我，會這樣選、這樣開始 {#choose}

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="meta-muse-personal-ai-agents-compared" href="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/how-to-choose.svg' | relative_url }}"><img width="840" height="416" src="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/how-to-choose.svg' | relative_url }}" alt="選個人 AI 代理的四個起點：已經訂閱某家助理，先用它內建的代理；生活都在 Meta 的平台上，再試 Muse；信件和文件都在 Google，用 Gemini Spark；想把資料留在自己電腦又願意動手，選 OpenClaw 或 Hermes Agent。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="meta-muse-personal-ai-agents-compared-mobile" href="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/how-to-choose-mobile.svg' | relative_url }}"><img width="400" height="532" decoding="async" src="{{ '/assets/img/technical/meta-muse-personal-ai-agents-compared/how-to-choose-mobile.svg' | relative_url }}" alt="選個人 AI 代理的四個起點：已經訂閱某家助理，先用它內建的代理；生活都在 Meta 的平台上，再試 Muse；信件和文件都在 Google，用 Gemini Spark；想把資料留在自己電腦又願意動手，選 OpenClaw 或 Hermes Agent。" class="img-fluid"></a>
  <figcaption>從你現在的狀況出發，不是從哪一家最新出發。自製示意圖，內容是我的建議；查核日 2026-12-10。</figcaption>
</figure>

**怎麼選，我會照這個順序問：**

1. **你已經付費訂閱哪一家？** 有的話，先用它內建的代理（ChatGPT dots、Gemini Spark、Claude Cowork），不用多花錢，也不用把資料再交給另一家公司。
2. **你要交辦的事，在哪個平台上？** 信件和文件都在 Google，Gemini Spark 最直接，而且台灣可用、支援繁體中文。事情多半和 Facebook、Instagram 有關，或你想用到 momo、Klook 這些在地夥伴，才輪到 Muse。
3. **你介不介意資料放在廠商那邊？** 很介意、又願意花時間設定，選自己架的 OpenClaw 或 Hermes Agent。
4. **都還沒用過？** Muse 有免費額度、不用設定，拿來體驗「代理是什麼」門檻很低。但照下面的方式開始。

**如果你決定試 Muse，我會這樣開始：**

- **服務一次連一個。** Muse 的設計本來就是讓你自己決定要連哪些 App 和服務，一次加一個。[[17]](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/) 先連一個不重要的，看它實際拿了什麼、做了什麼。
- **信箱先給「只能讀」。** Meta 說信箱可以只開放讀取，或開放讀取加寄信；[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) 先選只能讀，等你看過它草擬的信再說。
- **把「要先問我」的範圍調大。** Kaspersky 建議到設定裡的權限選項，限制它對各個連結服務的自主程度。[[15]](https://www.kaspersky.com/blog/muse-ai-vulnerabilities-and-privacy/56687/)
- **關掉拿你的互動去訓練模型的選項。** Meta 說可以選擇退出。[[1]](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- **先交辦「做錯也沒關係」的事。** 整理資訊、比價、排行程草稿都可以；付款、對外寄信、刪除資料，等你信得過它再開。這個順序我在〈[AI Agent 真的開始替你管錢了]({{ '/technical/ai-agent-wallet-permission-boundaries/' | relative_url }})〉談過：先限制它能動多少，再談它有多聰明。

## 這次沒查證的產品 {#not-covered}

「市面上所有」同類軟體，我沒辦法全部比完。下面這些常被拿來一起比，但我這次沒有讀到可以引用的官方頁面，所以不放進上面的表：

- **Manus**：官方價目頁我抓不到內容。
- **Perplexity 的 Personal Computer 與 Comet 瀏覽器**：官方頁面擋掉了我的查詢。
- **Genspark Super Agent**：只讀到二手報導。
- **Amazon Alexa+、Apple Siri**：沒有讀到在台灣提供同類功能的官方資料。
- **豆包、通義千問、Kimi、MiniMax 等的代理產品**：沒有查到在台灣提供、可以直接比較的官方資料。

沒列進來，不代表它們不好，只代表我這次沒有足夠的第一手資料下判斷。

## 交辦之前，先想好哪些事你不想交出去 {#closing}

Muse 在台灣開放，最大的意義是「個人 AI 代理」第一次用免費、免設定的方式，送到一般人的手機上。不管你最後用不用它，接下來一年，你會越來越常遇到「這件事要不要交給 AI 去做」的選擇。

我的建議是把順序倒過來想。先別問哪一個代理最厲害，先問哪些事你不想交出去、哪些帳號你不想綁在一起，再從剩下的事情裡，挑一件小的開始。

## 參考資料

- **[1]** [Meta：Introducing Muse（官方新聞稿，2026-09-08）](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/)
- **[2]** [Muse 官方網站（繁體中文）](https://muse.ai/)
- **[3]** [T客邦：Meta Muse 個人 AI Agent 正式登台（2026-12-10）](https://www.techbang.com/posts/135389-meta-muse-launches-in-taiwan)
- **[4]** [Yahoo 新聞：Meta 個人 AI Agent Muse 正式登台（2026-12-10）](https://tw.news.yahoo.com/meta%E5%80%8B%E4%BA%BAai-agent-muse%E6%AD%A3%E5%BC%8F%E7%99%BB%E5%8F%B0-%E5%8A%9F%E8%83%BD-%E4%BD%BF%E7%94%A8-065900175.html)
- **[5]** [Meta 使用說明：關於 Muse 訂閱服務](https://www.meta.com/help/subscriptions/1021145227643680/)
- **[6]** [Mashdigi：Meta AI 代理 Muse 登台（2026-12-10）](https://mashdigi.com/meta-muse-ai-agent-taiwan-launch/)
- **[7]** [OpenAI：Introducing dots（2026-09-29，2026-11-03 更新）](https://openai.com/index/introducing-dots/)
- **[8]** [TechCrunch：OpenAI rolls out Dots agent to ChatGPT Plus（2026-12-02）](https://techcrunch.com/2026/12/02/openai-rolls-out-dots-agent-to-chatgpt-plus/)
- **[9]** [Grok Bot 官方文件](https://docs.grok.com/grok-bot/overview)
- **[10]** [Google 台灣官方部落格：Gemini Spark 在台灣開放（2026-07-29）](https://blog.google/intl/zh-tw/products/devices-services/gemini-spark-ai/)
- **[11]** [Anthropic：Claude Cowork 產品頁](https://claude.com/product/cowork)
- **[12]** [Microsoft 支援：Using Copilot Tasks](https://support.microsoft.com/en-us/microsoft-365-copilot/using-copilot-tasks)
- **[13]** [OpenClaw 官方網站](https://openclaw.ai)
- **[14]** [Hermes Agent 官方網站](https://hermesagent.com/)
- **[15]** [Kaspersky：Capabilities and vulnerabilities of the Muse AI agent](https://www.kaspersky.com/blog/muse-ai-vulnerabilities-and-privacy/56687/)
- **[16]** [Poke 官方網站](https://poke.com)
- **[17]** [TechCrunch：Meta debuts its Muse AI agent. Will consumers trust it?（2026-09-08）](https://techcrunch.com/2026/09/08/meta-debuts-its-muse-ai-agent-will-consumers-trust-it/)
