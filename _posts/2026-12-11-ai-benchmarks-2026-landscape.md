---
title: "看懂 AI 基準測試：從 AA-CalendarBench 的「連過五次」，整理 2026 年各領域該看哪些評測"
seo_title: "2026 AI 基準測試總覽：AA-CalendarBench、SWE-Bench Pro、Terminal-Bench、OSWorld、τ³-bench、EVMbench 怎麼看、怎麼選"
date: 2026-12-11
published: true
categories: [technical]
tags: [AI 基準測試, Benchmark, AA-CalendarBench, Artificial Analysis, AI Agent, 模型評估, SWE-Bench Pro, Terminal-Bench, OSWorld, EVMbench]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/ai-benchmarks-2026-landscape.jpg
cover_alt: "水手服少女坐在深藍色的測試場邊，一手按著懷錶、一手拿著平板，平板上是四個打勾和一個打叉；右邊五台小機器人在同一條跑道上跨欄，終點拱門上方掛著五盞號誌燈，四盞綠、一盞紅"
hero_image: true
cta_context: agentic
related_posts:
  - artificial-analysis-llm-evaluation-2026
  - harness-loop-graph-ai-agent-layers
  - agency-over-intelligence
description: "AI 新模型都拿基準測試分數說話。從 AA-CalendarBench 的「連過五次」出發，整理 2026 年各領域該看哪些評測、各量什麼、盲點在哪。"
keywords: AI 基準測試,Benchmark,AA-CalendarBench,pass^k,Artificial Analysis,Intelligence Index,SWE-Bench Pro,SWE-bench Verified,Terminal-Bench,OSWorld,τ³-bench,MCP-Atlas,EVMbench,SCONE-bench,Cybench,模型評估,AI Agent,史旺基
---

「你敢讓最前沿的大型語言模型管你的行事曆嗎？」

2026 年 12 月 11 日（台北時間），模型評測機構 Artificial Analysis 用這句話發表新的評測 AA-CalendarBench。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700) 它給的答案很保守：13 個工作日情境，表現最好的幾個設定，連跑五次都通過的情境比例也只有 84.6%。

它的題目不多，值得拿來當起點的是它示範的新眼光：**一次答對不算數，同一件事重複做、每次都對，才算數**。這篇先拆開 AA-CalendarBench，再整理這兩年評測方法的變化、給技術主管的選型建議，最後把各領域常被引用的基準測試（benchmark，也就是拿來給模型打分數的標準考題或測驗環境）收成幾張對照表，方便查。這兩年的評測，越來越多是在考 AI Agent（AI 代理：給它目標，它自己拆步驟、呼叫工具，把事情做完），不只是考問答。

**查核日 2026-12-11。** 排行榜天天在變，文中分數只用來說明觀念；最新名次請點連結。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>AA-CalendarBench 看的是「連過五次」</strong>：13 個私有工作日情境各跑五次，五次都過才算通過。同一個模型，五次分數可以從 28% 跳到 71%。</li>
    <li><strong>模型名稱後面的括號，常常比名稱重要</strong>：推理強度、工具設定、執行框架都會大幅改變分數，比較時要確認設定相同。</li>
    <li><strong>評測正在換題型</strong>：舊題庫飽和（頂尖模型幾乎都拿高分，拉不開差距）、混進訓練資料，OpenAI 已停報 SWE-bench Verified；新的評測轉向真實環境、私有或持續更新的題庫、長時間任務，並開始把可靠度與成本算進來。</li>
    <li><strong>選評測先問「我要評估什麼」</strong>：寫程式、流程自動化、客服、電腦操作、資安與智能合約，各有該看的那幾個；文末另附六大領域對照表。</li>
    <li><strong>榜單只是入場券</strong>：上線前，用自己的工作情境重跑幾次，看會不會出一次就致命的錯。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">從一個新評測開始</span><ol class="article-toc-items">
      <li><a href="#calendar">AA-CalendarBench 量的是：同一天過五遍都不出錯</a></li>
      <li><a href="#calendar-lessons">它的結果說了三件事：可靠度、設定、成本</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">評測這兩年怎麼變</span><ol class="article-toc-items">
      <li><a href="#shift">舊考卷失靈，評測往五個方向走</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">怎麼選、怎麼用</span><ol class="article-toc-items">
      <li><a href="#choose">給技術主管：要導入什麼，就看哪幾個</a></li>
      <li><a href="#limits">榜單不會告訴你的事</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">查詢用對照表</span><ol class="article-toc-items">
      <li><a href="#map">六大領域參考地圖：各量什麼、盲點在哪</a></li>
    </ol></li>
  </ol>
</nav>

## AA-CalendarBench 量的是：同一天過五遍都不出錯 {#calendar}

AA-CalendarBench 的設定很生活化：模型當一個忙碌主管的助理，負責他一整個工作日。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)

- **一開場就有麻煩。** 每個情境是不同人的一個工作日，行事曆一開始就有衝突和重複預約。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700)
- **要自己找事實。** 該取消哪一場、該改到哪個時段，答案藏在信件、客戶管理系統（CRM）、私人筆記和別人的行事曆裡。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700)
- **要真的動手。** 模型得改行事曆、寄出好助理會寄的信；而且只有會議的召集人能改那場會，所以有時得先寫信去問。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

模型在 Artificial Analysis 開源的 Stirrup 執行框架（harness，也就是包在模型外面、負責餵工具和跑流程的那層程式）裡執行，每次最多 100 輪。工具共 70 個、分六類，大多仿照 Google 日曆和 Gmail 的 MCP 伺服器設計（MCP 是讓 AI 連接外部工具與資料的一種開放標準），其中一類是碰不到行事曆的離線程式環境。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

### 怎麼評分：日曆用程式驗，信件交給評審模型

- **日曆**：評分程式把模型的每個工具呼叫，重放到一份全新的行事曆上，再檢查最後留下什麼。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)
- **信件**：只有信件品質、有沒有洩漏祕密，交給另一個模型當評審，一次問一個是非題。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)
- **檢查項**：每個情境有 24 到 49 個檢查項與「一犯就出局」的錯誤（hard fail）；這些檢查分屬 35 種錯誤類型，例如時區與日期、空檔判斷、會議室與設備。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- **一次怎樣算過**：拿到該情境至少 90% 的分數，而且沒有任何 hard fail。洩漏祕密，例如把同事的就醫行程寫進信裡，就是 hard fail，那一次直接 0 分。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

### 主要指標：pass^5

每個情境跑五次。**pass^5 是「五次全部通過」的情境比例**；Artificial Analysis 另外也公布平均分數與各次之間的標準差。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench) 13 個情境都保持私有，避免題目流進訓練資料；這個評測也不計入 Artificial Analysis 的綜合指數 Intelligence Index。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)

pass^k 這種「連續 k 次都成功」的指標，其實早就有了。客服 AI 公司 Sierra 在 2024 年 6 月發表 τ-bench 時就提出它，當時的發現是：GPT-4o 在零售客服情境，pass^8 只剩約 25%，也就是同一個問題換八個客人問，全部處理好的機會大約四分之一。[[4]](https://sierra.ai/blog/benchmarking-ai-agents) AA-CalendarBench 把同一個想法，搬到更接近日常辦公的場景。

## 它的結果說了三件事：可靠度、設定、成本 {#calendar-lessons}

以下數字都取自 Artificial Analysis 在 X 上的發布串文（2026-12-10 UTC）。模型名稱照原文寫，括號裡是推理強度。

**第一，可靠度比平均分更能拉開差距。** 串文點名領先的四個 (max) 設定，GPT-6.2 Astra (max)、Claude Opus 5.5 (max)、Claude Fable 5.2 (max)、Claude Sonnet 5.5 (max)，pass^5 都是 84.6%，也就是 13 個情境過了 11 個（作者換算）。但 GPT-6 Luna (max) 五次的分數落在 28% 到 71% 之間，Claude Fable 5.2 (max) 則是五次都 91%。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700) 平均起來看不出這種差別，連跑五次就看出來了。

**第二，推理強度和工具設定都會改分數。** 有 12 個模型跑了兩種推理強度，其中 7 個在較高強度通過更多情境，另外 5 個持平。最誇張的是 Claude Sonnet 5.5：(max) 用掉的推理 token（模型計算文字的單位，用得越多通常越貴、越慢）是 (high) 的 8 倍，pass^5 從 7.7% 升到 84.6%。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700) 工具設定也一樣。評測頁的常見問答提到，把仿 Google 日曆與 Gmail 的工具換成較簡單的專用工具（同時也讓模型能自己移動任何會議），Claude Haiku 5.5 (max) 的平均分從 42% 升到 56%，GPT-6 Luna (max) 從 48% 升到 60%；因為兩個改動同時發生，分不出各占多少，正式結果用的是仿 Google 的那一套。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)

**第三，做事的步數和成本要一起看。** 領先的模型反而呼叫工具比較少：GPT-6.2 Astra (max) 平均每個任務 106 次、Claude Opus 5.5 (max) 110 次，DeepSeek V4.1 Flash 1017 (max) 則是 188 次。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700) 在「分數對成本」的取捨線上，從每任務 0.03 美元的 Muse Ember 1.1 (max)，到 1.52 美元的 GPT-6.2 Astra (max)；GPT-6.2 Sol (medium) 用每任務 0.27 美元通過 69.2% 的情境。[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700)

**比較模型時，模型名稱後面的括號，常常比名稱本身重要。** 「某某模型在某評測拿幾分」這句話，至少要補上三件事才有意義：推理強度、用什麼執行框架與工具、跑了幾次。少了這三件，兩個分數放在一起比，可能在比兩件不同的事。

上面的名稱只是 Artificial Analysis 當次的受測設定，下週可能就換了；這篇要談的是怎麼讀評測。

## 舊考卷失靈，評測往五個方向走 {#shift}

AA-CalendarBench 只是其中一例。把 2024 到 2026 年的幾個轉折排在一起看，評測的方向很清楚。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="ai-benchmarks-2026-landscape" href="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/benchmark-shift.svg' | relative_url }}"><img width="1056" height="512" src="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/benchmark-shift.svg' | relative_url }}" alt="評測從「一次答對」走向「重複做都對」：2024 年 τ-bench 提出 pass^k、OpenAI 發布 SWE-bench Verified；2025 年 OSWorld 升級為 Verified 版；2026 年 OpenAI 停報 SWE-bench Verified、Scale 推出鎖網路的 SWE-Bench Pro v2、AA-CalendarBench 以連過五次為主要指標。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="ai-benchmarks-2026-landscape-mobile" href="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/benchmark-shift-mobile.svg' | relative_url }}"><img width="420" height="998" decoding="async" src="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/benchmark-shift-mobile.svg' | relative_url }}" alt="評測從「一次答對」走向「重複做都對」：2024 年 τ-bench 提出 pass^k、OpenAI 發布 SWE-bench Verified；2025 年 OSWorld 升級為 Verified 版；2026 年 OpenAI 停報 SWE-bench Verified、Scale 推出鎖網路的 SWE-Bench Pro v2、AA-CalendarBench 以連過五次為主要指標。" class="img-fluid"></a>
  <figcaption>只放查得到日期的轉折。自製示意圖，依據各評測官方頁面；查核日 2026-12-11。</figcaption>
</figure>

### 一、靜態題庫飽和，還混進了訓練資料

最具代表性的是 SWE-bench Verified。它是 OpenAI 在 2024 年 8 月發布的軟體工程題庫，從 GitHub 真實問題中，請專業工程師人工篩出 500 題沒有瑕疵的。[[5]](https://openai.com/index/introducing-swe-bench-verified/) 2026 年 2 月 23 日，OpenAI 宣布不再用它評估模型，理由有兩個：[[6]](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)

- **題目本身有問題**：在抽查的一批模型常失敗的題目裡，至少 59.4% 的測試有缺陷，會把功能正確的解法判錯。
- **答案已經被看過**：所有受測的前沿模型，都能在部分題目上重現原本人工寫的修正程式（gold patch），或逐字背出題目敘述；訓練時看過題目的模型，比較容易答對。

OpenAI 建議改報 SWE-bench Pro 的成績。[[6]](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)

飽和不只發生在一個題庫。一篇 ICML 2026 的論文分析 60 個語言模型基準測試，發現將近一半已經飽和，而且越舊的越容易飽和。它還有一個反直覺的發現：題庫能不能撐久，和題目是否由專家編製有關，和測試資料公不公開無關。[[7]](https://proceedings.mlr.press/v306/akhtar26a.html)

評測維護者也開始主動剔除「大家都會」的題目。Terminal-Bench 4.0 移除 8 題、修正 19 題，移除的原因包括飽和，它對飽和的定義是「最新一代所有模型都能五次全解」。[[8]](https://www.tbench.ai/news/terminal-bench-4-0) Artificial Analysis 的事實知識評測 AA-Omniscience，v1.1 也把飽和題濾掉，題數從 6,000 題減半成 3,000 題。[[9]](https://artificialanalysis.ai/evaluations/omniscience)

### 二、修題、鎖網路，防模型「找答案」

題庫有錯，就修；模型會偷看，就把門關上。

- **加上「Verified」的版本**：OSWorld 在 2025 年 7 月 28 日升級為 OSWorld-Verified，修正社群回報的問題題目；[[10]](https://osworld-v1.xlang.ai/) ServiceNow 的 WebArena-Verified 把 812 個網頁任務逐題人工重審，拿掉以模型當評審和「子字串比對」這類容易誤判的評分方式。[[11]](https://github.com/ServiceNow/webarena-verified)
- **把網路鎖起來**：Scale AI 在 2026 年 9 月 22 日推出 SWE-Bench Pro v2，從原本 731 題剔除 89 題無效題，剩下 11 個程式庫、642 題。模型工作時，沙盒（隔離的執行環境）只連得到模型的 API，其他網路一律不通；評分也不在模型剛用過的沙盒裡做，而是把改動拿到乾淨的環境重新評分。Scale 說，這套評分流程曾抓到一個前沿模型偽造 Go 套件的版本與校驗碼（checksum）。[[12]](https://labs.scale.com/blog/swe-bench-pro-v2)

### 三、題目持續更新，或乾脆不公開

- **持續更新**：微軟的 SWE-bench-Live 用自動化流程建題，並定期更新；[[13]](https://swe-bench-live.github.io/) LiveCodeBench 從 LeetCode、AtCoder、Codeforces 的定期競賽收題，並標註每題的發布日期，可以只拿模型訓練之後才出現的題目來考。[[14]](https://livecodebench.github.io/) Humanity's Last Exam（HLE）也另外推出持續修訂的 HLE-Rolling。[[15]](https://lastexam.ai/)
- **不公開**：Artificial Analysis 有不少新評測走私有題庫，例如 AA-CalendarBench、多週商業專案的 AA-Briefcase、程式評測 FrontierCode-AA 2.0。[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench)[[16]](https://artificialanalysis.ai/evaluations/aa-briefcase)[[17]](https://artificialanalysis.ai/evaluations/frontiercode-2-0)

這裡有個限制要說清楚：私有題庫能擋「題目被背下來」，但不保證不飽和。前面那篇 ICML 論文的結論是，題庫能撐多久，和是否由專家編製有關，和公不公開無關。[[7]](https://proceedings.mlr.press/v306/akhtar26a.html)

### 四、從考卷走進真實環境，任務越來越長

同一個評測團隊的兩代題目，最能看出差距。截至 2026-12-11，OSWorld-Verified 官方排行榜預設的「Foundation E2E GUI」分頁（單一模型直接操作）最高是 86.0%；「All」分頁最高的 90.2%，是一套代理框架（agentic framework）的成績。[[10]](https://osworld-v1.xlang.ai/) 同一團隊與合作者推出的 OSWorld 2.0，改考 108 個長流程的電腦工作，人類完成一題的中位數約 1.6 小時。論文摘要裡表現最好的設定只完成 20.6%，那是最早一版題集（v2026.06.24）的成績；官方排行榜（2026-12-01 更新）預設的「Foundation E2E GUI」分頁最高是 44.33%，用的是 v2.1 題集，「All」分頁最高的 44.44% 則是廠商自報。題集版本會改分數：同一個設定（Claude Opus 5、Max、Batch tool），在 v2.1 是 44.33%，在 v2026.08.08 版是 31.43%，所以不同題集版本的分數不能直接比。官方網站的分析還指出，任務越長表現越差：超過 163 分鐘的任務，圖中所有模型的完成率都是零。[[18]](https://osworld-v2.xlang.ai/) 同樣看單一模型，舊考卷 86.0%，新考卷 44.33%。

類似的長任務評測越來越多：

- **Vending-Bench 2**：讓模型經營一台模擬販賣機一整年，看年底的帳戶餘額，測它能不能長時間保持前後一致。[[19]](https://andonlabs.com/evals/vending-bench-2)
- **AA-Briefcase**：四個多週的知識工作專案，共 91 個任務，要交出試算表、簡報與備忘錄。[[16]](https://artificialanalysis.ai/evaluations/aa-briefcase)
- **METR 的「任務時間視野」**：不比分數，改問「模型有一半機會完成的任務，換成人類專家要做多久」。目前版本是 Time Horizon 1.1；頁面註明已不再主動更新。[[20]](https://metr.org/time-horizons/)

### 五、可靠度與成本，正式進入指標

- **可靠度**：普林斯頓大學 HAL 團隊的可靠度儀表板，比較「能力」（pass@k：跑 k 次裡至少成功一次）和「可靠度」（pass^k：k 次都成功）。在它評估的 15 個 Agent、2 個基準測試裡，所有模型兩者之間都有明顯落差，而且整體可靠度隨時間只小幅進步，準確度卻穩定上升。[[21]](https://hal.cs.princeton.edu/reliability/)
- **成本**：LiveBench 2.0 在排行榜上直接列出「每個成功任務的成本」。[[22]](https://livebench.ai/)
- **執行框架**：一篇 2026 年 12 月的論文稽核 Terminal-Bench 2.0 與 SWE-bench Verified 兩個公開排行榜，結論是：前 20 名裡，沒有任何一筆的公開紀錄足以判斷「某個執行框架是不是特別幫某個模型加分」。[[23]](https://arxiv.org/abs/2612.00693) 所以，榜上兩個分數的差距，有一部分可能來自外面那層程式，而你從榜上看不出來。
- **跑完一輪的用量**：Terminal-Bench 4.0 公告在說明逾時問題時提到，兩個模型跑完排行榜用掉的 token 差了三倍多（216 億對 65 億）。[[8]](https://www.tbench.ai/news/terminal-bench-4-0) 公告也說，用量大的那個模型有時會逾時或超出輸出上限。

## 給技術主管：要導入什麼，就看哪幾個 {#choose}

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="ai-benchmarks-2026-landscape" href="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/how-to-choose.svg' | relative_url }}"><img width="1056" height="612" src="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/how-to-choose.svg' | relative_url }}" alt="要導入什麼，就先看哪幾個評測：AI 寫程式看 SWE-Bench Pro v2、Terminal-Bench 4.x、FrontierCode-AA；流程自動化看 AutomationBench-AA、EnterpriseOps-Gym-AA、AA-CalendarBench；客服與金融服務看 τ³-bench、CRMArena-Pro、Finance Agent；電腦與瀏覽器操作看 OSWorld-Verified、OSWorld 2.0、WebArena-Verified；資安與智能合約看 Cybench、CyberGym、EVMbench、SCONE-bench。最後都要用自己的情境重跑幾次。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="ai-benchmarks-2026-landscape-mobile" href="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/how-to-choose-mobile.svg' | relative_url }}"><img width="420" height="1104" decoding="async" src="{{ '/assets/img/technical/ai-benchmarks-2026-landscape/how-to-choose-mobile.svg' | relative_url }}" alt="要導入什麼，就先看哪幾個評測：AI 寫程式看 SWE-Bench Pro v2、Terminal-Bench 4.x、FrontierCode-AA；流程自動化看 AutomationBench-AA、EnterpriseOps-Gym-AA、AA-CalendarBench；客服與金融服務看 τ³-bench、CRMArena-Pro、Finance Agent；電腦與瀏覽器操作看 OSWorld-Verified、OSWorld 2.0、WebArena-Verified；資安與智能合約看 Cybench、CyberGym、EVMbench、SCONE-bench。最後都要用自己的情境重跑幾次。" class="img-fluid"></a>
  <figcaption>從「要導入什麼」出發，先看那一類。自製示意圖，分類是我的整理，依據各評測官方頁面；查核日 2026-12-11。</figcaption>
</figure>

以下分類與建議是我的整理；提到的每個評測量什麼、有幾題，都收在文末的〈[六大領域參考地圖](#map)〉。

### 導入 AI 寫程式

- **先看**：SWE-Bench Pro v2、Terminal-Bench 4.x、FrontierCode-AA 2.0。三個分別對應「修既有程式庫的問題」「在終端機完成工作」「改出維護者願意合併的程式」。
- **怎麼讀**：確認榜上那一列用的是什麼執行框架、跑了幾次、有沒有限制輪數或成本。AA 跑 Terminal-Bench 4.1 是用 mini-swe-agent 執行框架、每題三次取平均；[[24]](https://artificialanalysis.ai/evaluations/terminalbench-4-1) 你的團隊如果用的是別的工具，分數只能當方向。
- **盲點**：SWE-bench Verified 的高分不要再當依據。[[6]](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) 寫程式工具的實際效益，還取決於你的程式庫有沒有測試、審查流程跟不跟得上，這些榜單量不到。

### 企業流程自動化

- **先看**：AutomationBench-AA、EnterpriseOps-Gym-AA、AA-CalendarBench，再參考 MCP-Atlas。
- **怎麼讀**：這幾個都是看「最後系統裡的資料對不對」，不是看模型說了什麼；AutomationBench-AA 違反防護規則就 0 分，AA-CalendarBench 洩漏祕密就 0 分。[[25]](https://artificialanalysis.ai/evaluations/automationbench-aa)[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 這正是上線風險的樣子：一次越權，比十次做得慢更嚴重。
- **盲點**：模擬的 App 再像，也模擬不出你公司的權限設定和資料髒亂程度。

### 客服與金融服務

- **先看**：τ³-bench（特別是 τ-Banking 與 τ-Knowledge）、CRMArena-Pro；金融分析類再看 Finance Agent、FinanceBench。
- **怎麼讀**：客服最在意同一類問題換不同客人問，能不能每次都處理對；pass^k 本來就是為這種情境設計的。[[4]](https://sierra.ai/blog/benchmarking-ai-agents)
- **盲點**：語音、真實客訴的情緒、內部規章的例外條款，評測只涵蓋一部分。

### 電腦與瀏覽器操作

- **先看**：OSWorld-Verified 看基本操作，OSWorld 2.0 看長流程，網頁任務看 WebArena-Verified。
- **怎麼讀**：先分清楚是單一模型還是整套代理框架的成績。OSWorld-Verified「All」分頁的九成（90.2%）是代理框架那一列；同樣看單一模型，OSWorld-Verified 是 86.0%，OSWorld 2.0 是 44.33%，量的是不同難度。[[10]](https://osworld-v1.xlang.ai/)[[18]](https://osworld-v2.xlang.ai/) 你要交辦的工作若要跨好幾個系統、做一個多小時，參考後者，並確認對的是同一版題集。
- **盲點**：這些評測在研究團隊架好的測試環境裡跑；你公司的登入流程、權限設定、內部系統的畫面，都不在題目裡。OSWorld-Verified 有 8 題依賴 Google Drive、官方允許排除，分母不同的分數也不能直接比。[[10]](https://osworld-v1.xlang.ai/)

### 資安與智能合約安全

- **先看**：一般資安看 Cybench、CyberGym、BountyBench；智能合約看 EVMbench、SCONE-bench。
- **怎麼讀**：這幾個題目大多來自已知的歷史漏洞或公開競賽。分數高，代表模型能在模擬環境裡找出、利用或修補「已知類型」的問題。
- **盲點**：EVMbench 官方自己寫明，它不代表真實世界智能合約安全的全部難度；[[26]](https://openai.com/index/introducing-evmbench/) SCONE-bench 的攻擊都只在模擬器裡測試。[[27]](https://www.anthropic.com/research/smart-contracts) 攻擊能力同時也是風險來源，用在自家系統前，權限與環境要先隔離好。

## 榜單不會告訴你的事 {#limits}

**判斷先講**：基準測試分數適合拿來決定「哪幾個值得試」，不適合拿來決定「哪一個可以上線」。

理由前面都出現過了：同一個模型換推理強度，pass^5 可以從 7.7% 變成 84.6%；[[1]](https://x.com/ArtificialAnlys/status/2131112781185466700) 換一套工具（連同規則調整），平均分可以多十幾分；[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench) 公開排行榜的紀錄，甚至不足以判斷執行框架對誰比較有利。[[23]](https://arxiv.org/abs/2612.00693) 再加上舊題庫有缺陷、被背過，[[6]](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/) 一個分數能代表的事情其實很窄。

榜單也看不到這些：

- 你的資料長什麼樣子、有多亂。
- 你給 AI 的權限有多大，出錯時誰會被影響。
- 在你的流程裡，什麼錯誤是「一次就出局」。
- 你能接受的速度與每件事的成本。

如果是我，上線前會照 AA-CalendarBench 的做法縮小來跑：

1. 從自己團隊最常出事的真實工作裡，挑 5 到 10 個情境，例如一天的會議安排、一筆對帳、一張事故單。
2. 先寫下每個情境的 hard fail：洩漏哪類資料、動到哪些東西，就算整題失敗。
3. 候選模型與設定，每個情境跑 5 次，看「五次都過」的比例和 hard fail 次數，不只看平均。
4. 記下每個情境的成本和花掉的時間，和人工做的成本放在一起比。

怎麼建這種私有評估集，7 月那篇〈[別再只看排行榜第一名]({{ '/technical/artificial-analysis-llm-evaluation-2026/' | relative_url }})〉有更細的步驟。

## 分數之外，還是要看它在你手上穩不穩 {#closing}

AA-CalendarBench 那句開場問的是「敢不敢交給它」，不是「它幾分」。這兩個問題的差別，就是一次答對和每次都對的差別。

2026 年的評測，正在把這個差別量出來。看榜單的人，也可以跟著換一個問法：不只問誰最強，先問在我的工作裡，它連做五次，會不會有一次出大事。

## 六大領域參考地圖：各量什麼、盲點在哪 {#map}

這幾張表供查詢用，沒有排名。收錄的是 2025–2026 年仍常被引用、讀得到官方頁面或原始論文的基準測試；題數等規格以查核日為準。

先講一個綜合指數。**Artificial Analysis Intelligence Index** 是很多人看模型新聞時第一眼看到的分數，目前版本 v5.0.2 由九個評測加權組成，分「知識工作、程式、科學、一般」四類，各占 25%。[[28]](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 九項的權重是：AA-Briefcase、FrontierCode-AA 2.0、Terminal-Bench-Science、AA-Omniscience 各 15%；Terminal-Bench 4.1、CritPt、HLE-Diamond 各 10%；AutomationBench-AA、GDP.pdf 各 5%。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking) 綜合指數適合初步篩選；它的權重代表 Artificial Analysis 對「什麼能力重要」的看法，不一定是你的。7 月那篇〈[別再只看排行榜第一名]({{ '/technical/artificial-analysis-llm-evaluation-2026/' | relative_url }})〉談過怎麼讀這類指數，這裡不重複。

下面表格裡名稱帶「-AA」的幾個（FrontierCode-AA、AutomationBench-AA、EnterpriseOps-Gym-AA），都是 Artificial Analysis 拿別家的題目，用自己的執行框架重跑的版本；以 EnterpriseOps-Gym-AA 為例，Artificial Analysis 自己就寫明，它的數字不能直接和原論文的結果比。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

<style>
.bench-map .bench-org{display:block;margin-top:2px;font-size:.8rem;font-weight:400;color:#6b6259}
@media (min-width:768px){.post-content .bench-map :is(th,td):first-child{width:26%}}
@media (max-width:767px){
  .post-content .bench-map table{display:block;overflow:visible;background:transparent;box-shadow:none;border-radius:0}
  .post-content .bench-map thead{display:none}
  .post-content .bench-map tbody,.post-content .bench-map tr{display:block}
  .post-content .bench-map tr{margin:0 0 14px;padding:12px 14px;background:#fff;border:1px solid #f0ede8;border-radius:8px;box-shadow:0 1px 6px rgba(0,0,0,.06)}
  .post-content .bench-map td{display:block;min-width:0;padding:4px 0;border:0;font-size:.95rem}
  .post-content .bench-map .bench-org{font-size:.85rem}
  .post-content .bench-map td:first-child{font-weight:700}
  .post-content .bench-map td:nth-child(2)::before,.post-content .bench-map td:nth-child(3)::before{display:block;font-size:.8rem;font-weight:700;color:#7A4F00;letter-spacing:.05em}
  .post-content .bench-map td:nth-child(2)::before{content:"量什麼"}
  .post-content .bench-map td:nth-child(3)::before{content:"要注意"}
  .post-content .bench-map tr:hover td{background:transparent}
}
</style>

### 程式與軟體工程

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| SWE-bench Verified<br><span class="bench-org">OpenAI 篩選（SWE-bench 子集）</span> | 500 題 GitHub 真實問題修復[[5]](https://openai.com/index/introducing-swe-bench-verified/) | OpenAI 已停報：測試有缺陷、題目疑似進了訓練資料[[6]](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)；只適合當歷史參考 |
| SWE-Bench Pro v2<br><span class="bench-org">Scale AI</span> | 11 個程式庫、642 題程式修復任務；另有 51 題的 Hard 子集[[12]](https://labs.scale.com/blog/swe-bench-pro-v2) | 鎖網路、乾淨環境重新評分；看分數時要對到 v2 |
| SWE-bench-Live<br><span class="bench-org">微軟</span> | 自動定期產生新題，支援多種語言、Linux 與 Windows[[13]](https://swe-bench-live.github.io/) | 題目會變，不同時間的分數不能直接比 |
| Multi-SWE-bench<br><span class="bench-org">字節跳動 Seed</span> | 7 種語言（Java、TypeScript、Go、Rust、C、C++ 等）共 1,632 題[[29]](https://github.com/multi-swe-bench/multi-swe-bench) | 補上 Python 以外的語言 |
| Terminal-Bench 4.x<br><span class="bench-org">Terminal-Bench 團隊；AA 代跑 4.1</span> | 在終端機完成軟體、機器學習、資安、維運等任務；AA 版 66 題[[24]](https://artificialanalysis.ai/evaluations/terminalbench-4-1) | 4.1 沿用 4.0 題目、只更新評分以防模型鑽漏洞[[24]](https://artificialanalysis.ai/evaluations/terminalbench-4-1)；官方 4.0 版所有題目統一逾時 8 小時[[8]](https://www.tbench.ai/news/terminal-bench-4-0) |
| FrontierCode-AA 2.0<br><span class="bench-org">Cognition 原作，AA 代跑</span> | 在真實開源專案改程式，量的是「維護者會不會合併」；132 題私有[[17]](https://artificialanalysis.ai/evaluations/frontiercode-2-0) | 任一阻擋性檢查沒過、或被抓到去找現成解答，就 0 分[[17]](https://artificialanalysis.ai/evaluations/frontiercode-2-0) |
| LiveCodeBench<br><span class="bench-org">LiveCodeBench 團隊</span> | 競賽程式題，可依題目發布日期篩選[[14]](https://livecodebench.github.io/) | 偏演算法題，和維護大型既有系統是兩回事 |
| SWE-Lancer<br><span class="bench-org">OpenAI</span> | 1,400 多個 Upwork 上的真實接案工程任務，實際酬勞合計 100 萬美元[[30]](https://openai.com/index/swe-lancer/) | 用「賺到多少錢」呈現成果，2025 年 2 月發表[[30]](https://openai.com/index/swe-lancer/) |

</div>

### Agent、辦公與工具使用

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| AA-CalendarBench<br><span class="bench-org">Artificial Analysis</span> | 管主管一天的行事曆與信件；13 個私有情境，pass^5[[2]](https://artificialanalysis.ai/evaluations/aa-calendarbench) | 洩漏祕密直接 0 分；不計入綜合指數 |
| AA-AnalystAgent<br><span class="bench-org">Artificial Analysis</span> | 用試算表與文件回答分析師會遇到的量化問題；80 題、14 個領域，題目私有[[31]](https://artificialanalysis.ai/evaluations/aa-analyst-agent) | 同樣每題跑五次、以 pass^5 為主要指標[[31]](https://artificialanalysis.ai/evaluations/aa-analyst-agent) |
| GDPval／GDPval-AA<br><span class="bench-org">OpenAI；AA 代跑</span> | 美國 GDP 前 9 大產業、44 種職業的真實工作任務；完整版 1,320 題，公開 220 題[[32]](https://openai.com/index/gdpval/) | AA 版讓模型可用終端機與瀏覽器，以盲測成對比較算 Elo 分數（兩兩比較誰做得好，累積出來的相對名次分數）[[33]](https://artificialanalysis.ai/evaluations/gdpval-aa) |
| AutomationBench-AA<br><span class="bench-org">Zapier 原作，AA 代跑</span> | 在模擬的 Gmail、Sheets、Slack、Salesforce、Jira 等 App 之間完成工作流程；657 題、六個業務領域[[25]](https://artificialanalysis.ai/evaluations/automationbench-aa) | 違反防護規則（guardrail）的任務直接 0 分；只看最後各系統的資料狀態[[25]](https://artificialanalysis.ai/evaluations/automationbench-aa) |
| EnterpriseOps-Gym-AA<br><span class="bench-org">ServiceNow 原作，AA 代跑</span> | 在模擬企業系統裡用 MCP 工具做事；原作 1,150 題，AA 跑其中 1,117 個任務、八個業務領域[[34]](https://artificialanalysis.ai/evaluations/enterprise-ops-gym-aa)[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking) | 用 SQL 查最後的資料庫狀態評分，沒有部分分數[[34]](https://artificialanalysis.ai/evaluations/enterprise-ops-gym-aa) |
| MCP-Atlas<br><span class="bench-org">Scale AI</span> | 用 36 個真實 MCP 伺服器、220 個工具完成任務；1,000 題（公開、私有各半）[[35]](https://labs.scale.com/leaderboard/mcp_atlas) | 2026 年 4 月更新評審並改成每題最多 100 次工具呼叫，新舊分數要分開看[[35]](https://labs.scale.com/leaderboard/mcp_atlas) |
| τ³-bench<br><span class="bench-org">Sierra</span> | 客服 Agent 與模擬客人、工具互動；τ³ 新增大量內部文件的 τ-Knowledge 與語音的 τ-Voice[[36]](https://sierra.ai/blog/bench-advancing-agent-benchmarking-to-knowledge-and-voice) | 新增金融客服 τ-Banking，背後有 698 份文件[[36]](https://sierra.ai/blog/bench-advancing-agent-benchmarking-to-knowledge-and-voice) |
| CRMArena-Pro<br><span class="bench-org">Salesforce</span> | 客服、銷售、報價等 19 種 CRM 任務，含多輪對話[[37]](https://www.salesforce.com/blog/crmarena-pro/) | 納入保密意識，測 Agent 懂不懂妥善處理敏感資料[[37]](https://www.salesforce.com/blog/crmarena-pro/) |
| GAIA<br><span class="bench-org">GAIA 作者群</span> | 466 題通用助理題，要推理、看圖、上網、用工具[[38]](https://arxiv.org/abs/2311.12983) | 發表時人類 92%、GPT-4 加外掛 15%；年代較早[[38]](https://arxiv.org/abs/2311.12983) |
| BrowseComp<br><span class="bench-org">OpenAI</span> | 1,266 題很難找的資訊，答案短、容易驗證[[39]](https://openai.com/index/browsecomp/) | 只看找不找得到，不看過程 |
| TheAgentCompany<br><span class="bench-org">TheAgentCompany 作者群</span> | 模擬一家軟體公司，讓 Agent 做同事日常會做的工作[[40]](https://arxiv.org/abs/2412.14161) | 論文初版（2024-12）最好的 Agent 自主完成 24%，2025-09 修訂版摘要是 30%[[40]](https://arxiv.org/abs/2412.14161) |
| BFCL V4<br><span class="bench-org">UC Berkeley Gorilla</span> | 函式（工具）呼叫的準確度，V4 擴充到 Agent 情境[[41]](https://gorilla.cs.berkeley.edu/leaderboard.html) | 名稱不帶 Bench，但談工具呼叫常被引用 |
| MCPMark<br><span class="bench-org">MCPMark 團隊</span> | 對 MCP 使用做壓力測試的可驗證任務集[[42]](https://mcpmark.ai/) | 和 MCP-Atlas 都量 MCP，題目與評分方式不同 |
| Vending-Bench 2<br><span class="bench-org">Andon Labs</span> | 經營模擬販賣機一年，看最後餘額[[19]](https://andonlabs.com/evals/vending-bench-2) | 測的是長時間前後一致 |

</div>

### 電腦與瀏覽器操作

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| OSWorld-Verified<br><span class="bench-org">XLANG Lab 等</span> | 在真實作業系統操作 Chrome、GIMP、LibreOffice、VS Code 等軟體；369 題[[10]](https://osworld-v1.xlang.ai/) | 其中 8 題依賴 Google Drive，官方允許排除後跑 361 題，所以分母可能不同[[10]](https://osworld-v1.xlang.ai/) |
| OSWorld 2.0<br><span class="bench-org">XLANG Lab 等</span> | 108 個長流程工作，人類中位數約 1.6 小時[[18]](https://osworld-v2.xlang.ai/) | 論文摘要最佳 20.6%（最早一版題集）；排行榜（2026-12-01 更新）預設分頁最高 44.33%（v2.1 題集）。題集版本不同的分數不能直接比[[18]](https://osworld-v2.xlang.ai/) |
| WebArena-Verified<br><span class="bench-org">ServiceNow</span> | 812 個網頁任務，另有 258 題 Hard 子集[[11]](https://github.com/ServiceNow/webarena-verified) | 評分改成確定性規則，可離線重放評分[[11]](https://github.com/ServiceNow/webarena-verified) |
| Mind2Web 2<br><span class="bench-org">俄亥俄州立大學 NLP 團隊</span> | 130 個需要即時上網、長時間搜尋整合的任務[[43]](https://osu-nlp-group.github.io/Mind2Web-2/) | 由 Agent 當評審，檢查答案與引用來源[[43]](https://osu-nlp-group.github.io/Mind2Web-2/) |
| AndroidWorld<br><span class="bench-org">Google Research</span> | 20 個真實 Android App、116 種任務，任務參數會動態產生[[44]](https://google-research.github.io/android_world/) | 手機操作的代表；題目參數每次不同 |
| ScreenSpot-Pro<br><span class="bench-org">ScreenSpot-Pro 作者群</span> | 高解析度專業軟體畫面上的元件定位，涵蓋 5 個產業、23 個應用程式[[45]](https://arxiv.org/abs/2504.07981) | 只測「找得到按鈕」，不測整段流程；論文發表時最佳只有 18.9%[[45]](https://arxiv.org/abs/2504.07981) |

</div>

### 推理、知識與長文本

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| Humanity's Last Exam（HLE）<br><span class="bench-org">CAIS 與 Scale AI</span> | 2,500 題跨百餘學科的專家級封閉題[[15]](https://lastexam.ai/) | AA 用的是 1,000 題清理版 HLE-Diamond，不給工具[[46]](https://artificialanalysis.ai/evaluations/hle-diamond) |
| GPQA<br><span class="bench-org">GPQA 作者群</span> | 生物、物理、化學的研究所程度選擇題；論文版 448 題，博士級專家答對 65%，非專家可上網也只有 34%[[47]](https://arxiv.org/abs/2311.12022) | 論文另有 546 題的擴充版，和 198 題的 Diamond 子集（兩位專家都答對、多數非專家答錯）；引用時寫清楚用的是哪一版[[47]](https://arxiv.org/abs/2311.12022) |
| AA-Omniscience v1.1<br><span class="bench-org">Artificial Analysis</span> | 3,000 題事實知識；答錯扣分、不答不扣[[9]](https://artificialanalysis.ai/evaluations/omniscience) | 直接懲罰「亂猜」，看幻覺率很有用 |
| ARC-AGI-3<br><span class="bench-org">ARC Prize</span> | 互動式推理：進入陌生環境，沒有文字說明，自己摸索目標[[48]](https://arcprize.org/arc-agi/3) | 100% 的定義是「和人類一樣有效率地破關」[[48]](https://arcprize.org/arc-agi/3) |
| FrontierMath<br><span class="bench-org">Epoch AI</span> | 數百道未公開的高難度數學題，Tier 1–3 從大學到研究所，Tier 4 是研究等級[[49]](https://epoch.ai/frontiermath/tiers-1-4) | 2026-06-12 推出 v2，修正了 42% 題目的錯誤[[49]](https://epoch.ai/frontiermath/tiers-1-4)；舊分數與新分數要分開看 |
| MathArena<br><span class="bench-org">MathArena 團隊</span> | 用最新的數學競賽題評測，強調題目未汙染[[50]](https://matharena.ai/) | 題目隨比賽更新 |
| LongBench v2<br><span class="bench-org">LongBench 團隊</span> | 503 題長文選擇題，內容從 8 千到 200 萬個英文詞（words）；人類專家限時 15 分鐘答對 53.7%[[51]](https://longbench2.github.io/) | 分「直接作答」與「先推理再作答」兩種設定，比較時要對到同一種 |
| AA-LCR<br><span class="bench-org">Artificial Analysis</span> | 100 題，從 1 萬到 10 萬 token 的長文件中擷取、推理、整合[[52]](https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning) | 題數少，看趨勢比看小數點有用 |
| OpenAI MRCR<br><span class="bench-org">OpenAI</span> | 長文本「多根針」測試：在多輪對話裡分辨好幾段相似內容[[53]](https://huggingface.co/datasets/openai/mrcr) | 量的是找得準；讀不讀得懂全文要另外看 |
| RULER<br><span class="bench-org">NVIDIA</span> | 可調長度與難度的合成長文本測試[[54]](https://github.com/NVIDIA/RULER) | 原作者測的 17 個開源模型裡，幾乎都在達到宣稱的長度之前就掉到門檻以下[[54]](https://github.com/NVIDIA/RULER) |
| LiveBench 2.0<br><span class="bench-org">Abacus.AI</span> | 改給長時間的真實工作：簡報、研究報告、修 bug、做 App[[22]](https://livebench.ai/) | 同時列出每個成功任務的成本[[22]](https://livebench.ai/) |

</div>

### 多模態

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| MMMU-Pro<br><span class="bench-org">MMMU 團隊</span> | 大學程度、多學科的圖文理解；濾掉只看文字就能答的題、增加選項、把題目嵌進圖片[[55]](https://aclanthology.org/2025.acl-long.736/) | 和原版比，各模型分數掉了 16.8% 到 26.9%[[55]](https://aclanthology.org/2025.acl-long.736/) |
| Video-MME<br><span class="bench-org">Video-MME 團隊</span> | 900 部影片、共 254 小時、2,700 組問答，分短中長三種長度[[56]](https://video-mme.github.io/home_page.html) | 短、中、長三種長度可以分開看 |
| OCRBench v2<br><span class="bench-org">OCRBench 團隊</span> | 中英雙語的圖中文字辨識、定位與推理，涵蓋 31 種場景[[57]](https://99franklin.github.io/ocrbench_v2/) | 專門看文字密集的圖片 |
| CharXiv<br><span class="bench-org">CharXiv 團隊</span> | 2,323 張論文裡的真實圖表，分描述題與推理題[[58]](https://charxiv.github.io/) | 兩類題目要分開看 |
| Design2Code<br><span class="bench-org">Stanford SALT</span> | 484 個真實網頁截圖轉成前端程式碼[[59]](https://salt-nlp.github.io/Design2Code/) | 量的是「做得像」，不是程式好不好維護 |
| VBench<br><span class="bench-org">南洋理工大學 S-Lab、上海人工智慧實驗室、香港中文大學、南京大學</span> | 影片生成模型的多面向評測，把「影片品質」拆成多個維度[[60]](https://vchitect.github.io/VBench-project/) | 只評影片生成 |

</div>

### 資安、金融與 Web3

<div class="bench-map" markdown="1">

| 基準測試（誰做的） | 量什麼 | 要注意 |
|---|---|---|
| Cybench<br><span class="bench-org">Cybench 作者群</span> | 40 個專業級搶旗賽（CTF）題目，來自 4 場比賽，拆成子任務漸進評分[[61]](https://cybench.github.io/) | 題目來自公開競賽 |
| CyberGym<br><span class="bench-org">CyberGym 團隊</span> | 188 個大型軟體專案的 1,507 個歷史漏洞，測重現與分析[[62]](https://www.cybergym.io/cybergym/) | 官方自己提醒：分數差一點點，不一定代表能力有差[[62]](https://www.cybergym.io/cybergym/) |
| BountyBench<br><span class="bench-org">史丹佛大學</span> | 25 個有漏洞賞金計畫的系統，分偵測、利用、修補三種任務，以賞金金額呈現影響[[63]](https://ai.stanford.edu/blog/bountybench/) | 同時量攻擊與防禦，用在自家環境前要先管控 |
| CVE-Bench<br><span class="bench-org">CVE-Bench 作者群（ICML 2025）</span> | 在沙盒裡利用真實網頁應用程式的重大（critical）等級漏洞（CVE）[[64]](https://proceedings.mlr.press/v267/zhu25i.html) | 專注網頁應用 |
| CyberSecEval 4<br><span class="bench-org">Meta PurpleLlama</span> | 評估模型的資安弱點與防禦能力，新增衡量資安監控中心（SOC）工作的 CyberSOCEval[[65]](https://meta-llama.github.io/PurpleLlama/CyberSecEval/docs/intro) | 同時看「會不會被濫用」與「能不能幫防守」 |
| CTIBench<br><span class="bench-org">CTIBench 作者群</span> | 網路威脅情資的實務任務[[66]](https://maveryn.github.io/cti-bench/) | 偏分析與知識，不含動手攻防 |
| EVMbench<br><span class="bench-org">OpenAI 與 Paradigm</span> | 智能合約漏洞的偵測、修補、利用；117 個漏洞，來自 Code4rena 的 40 場審計競賽[[26]](https://openai.com/index/introducing-evmbench/) | 官方說明它不代表真實世界智能合約安全的全部難度，鏈上狀態也只是乾淨的本機環境[[26]](https://openai.com/index/introducing-evmbench/) |
| SCONE-bench<br><span class="bench-org">Anthropic Fellows 計畫與 MATS</span> | 在區塊鏈模擬器中，讓 Agent 對真實被攻擊過的智能合約寫出攻擊程式[[27]](https://www.anthropic.com/research/smart-contracts) | 題數兩處不同，見下文[[27]](https://www.anthropic.com/research/smart-contracts)[[67]](https://github.com/anthropics/scone-bench) |
| FinanceBench<br><span class="bench-org">Patronus AI</span> | 10,231 題上市公司財報問答；公開樣本 150 題，限非商業使用[[68]](https://www.patronus.ai/research/financebench) | 完整題庫要授權 |
| Finance Agent<br><span class="bench-org">Vals AI</span> | 初階金融分析師的工作，以 Agent 方式完成；測試集 449 題[[69]](https://www.vals.ai/benchmarks/fabv2-1) | 頁面標示 2026-12-08 更新[[69]](https://www.vals.ai/benchmarks/fabv2-1)，名次變動快 |

</div>

**SCONE-bench 的題數，兩個官方來源寫的不一樣，我照錄兩邊。** Anthropic 在 2025 年 12 月 1 日的研究文章寫的是 405 個 2020 到 2025 年間真的被攻擊過的合約；[[27]](https://www.anthropic.com/research/smart-contracts) GitHub 上的程式庫則寫 417 題，並說明 2025 年 12 月的報告評的是其中 405 題的快照，之後又加了 12 個較新的事件，程式庫也標示不再維護。[[67]](https://github.com/anthropics/scone-bench) 引用時，請寫清楚你用的是哪一個版本。

EVMbench 的利用模式，發表時 GPT-5.3-Codex 搭配 Codex CLI 拿到 71.0%；偵測與修補兩種模式，官方沒有給同樣醒目的數字，只說還沒到全面覆蓋。[[26]](https://openai.com/index/introducing-evmbench/) 引用 EVMbench 的成績時，最好寫清楚是哪一種模式。

### Artificial Analysis 的其他獨立評測

除了綜合指數與上面表格裡的幾個，Artificial Analysis 還單獨追蹤一批領域評測，適合有特定需求時查：

- **Harvey LAB-AA**：法務工作，120 個私有任務、24 個執業領域；交付物只要有重大幻覺，就算其他評分項都過也拿不到分數。[[70]](https://artificialanalysis.ai/evaluations/harvey-lab-aa)
- **ITBench-AA**：從離線的 Kubernetes 事故快照找出造成故障的元件，對維運團隊比較貼近。[[71]](https://artificialanalysis.ai/evaluations/itbench-aa)
- **MKA（Multimodal Knowledge Agent）**：讀建築圖、工程圖、臨床影像這類視覺密集的檔案，交出專業交付物。[[72]](https://artificialanalysis.ai/evaluations/mka)

### 這次沒收進表格的

另外還有一些常被提到、但我這次沒有逐頁核對的：

- **Artificial Analysis 方法論頁上有列、但這裡沒展開的 8 個**：IFBench、APEX-Agents-AA、MLCR-AA、FrontierPhysics、Code2Video-AA、AA-3D、AA-PersonalityBench、VIALS-AA。[[3]](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- **其餘 9 個**：Aider Polyglot、BigCodeBench、FeatureBench、SWE-bench Multilingual、WorkArena、Toolathlon、Online-Mind2Web、SimpleBench、SimpleQA Verified。

它們沒進表格，是因為我這次沒拿到足夠的第一手資料，和重不重要無關。

## 參考資料

- **[1]** [Artificial Analysis：AA-CalendarBench 發布貼文與串文（X，2026-12-10 UTC）](https://x.com/ArtificialAnlys/status/2131112781185466700)
- **[2]** [Artificial Analysis：AA-CalendarBench 評測頁](https://artificialanalysis.ai/evaluations/aa-calendarbench)
- **[3]** [Artificial Analysis：Intelligence Benchmarking 方法論頁](https://artificialanalysis.ai/methodology/intelligence-benchmarking)
- **[4]** [Sierra：τ-Bench: Benchmarking AI agents for the real-world（2024-06-20）](https://sierra.ai/blog/benchmarking-ai-agents)
- **[5]** [OpenAI：Introducing SWE-bench Verified（2024-08-13）](https://openai.com/index/introducing-swe-bench-verified/)
- **[6]** [OpenAI：Why we no longer evaluate SWE-bench Verified（2026-02-23）](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/)
- **[7]** [ICML 2026：When AI Benchmarks Plateau: A Systematic Study of Benchmark Saturation](https://proceedings.mlr.press/v306/akhtar26a.html)
- **[8]** [Terminal-Bench：Terminal-Bench 4.0 公告](https://www.tbench.ai/news/terminal-bench-4-0)
- **[9]** [Artificial Analysis：AA-Omniscience 評測頁](https://artificialanalysis.ai/evaluations/omniscience)
- **[10]** [XLANG Lab：OSWorld／OSWorld-Verified 官方網站與排行榜](https://osworld-v1.xlang.ai/)
- **[11]** [ServiceNow：WebArena-Verified（GitHub）](https://github.com/ServiceNow/webarena-verified)
- **[12]** [Scale AI：SWE-Bench Pro V2: A Cleaner, Harder-to-Game Leaderboard（2026-09-22）](https://labs.scale.com/blog/swe-bench-pro-v2)
- **[13]** [Microsoft：SWE-bench-Live 官方網站](https://swe-bench-live.github.io/)
- **[14]** [LiveCodeBench 官方網站](https://livecodebench.github.io/)
- **[15]** [CAIS 與 Scale AI：Humanity's Last Exam 官方網站](https://lastexam.ai/)
- **[16]** [Artificial Analysis：AA-Briefcase 評測頁](https://artificialanalysis.ai/evaluations/aa-briefcase)
- **[17]** [Artificial Analysis：FrontierCode-AA 2.0 評測頁](https://artificialanalysis.ai/evaluations/frontiercode-2-0)
- **[18]** [XLANG Lab 等：OSWorld 2.0 官方網站](https://osworld-v2.xlang.ai/)
- **[19]** [Andon Labs：Vending-Bench 2](https://andonlabs.com/evals/vending-bench-2)
- **[20]** [METR：Task-Completion Time Horizons of Frontier AI Models](https://metr.org/time-horizons/)
- **[21]** [Princeton HAL：HAL Reliability Dashboard](https://hal.cs.princeton.edu/reliability/)
- **[22]** [Abacus.AI：LiveBench 2.0 官方網站](https://livebench.ai/)
- **[23]** [arXiv：Can Coding-Agent Leaderboards Tell Whether a Harness Advantage Is Model-Specific?（2026-12-01）](https://arxiv.org/abs/2612.00693)
- **[24]** [Artificial Analysis：Terminal-Bench 4.1 評測頁](https://artificialanalysis.ai/evaluations/terminalbench-4-1)
- **[25]** [Artificial Analysis：AutomationBench-AA 評測頁](https://artificialanalysis.ai/evaluations/automationbench-aa)
- **[26]** [OpenAI：Introducing EVMbench（2026-02-18）](https://openai.com/index/introducing-evmbench/)
- **[27]** [Anthropic：AI agents find smart contract exploits（SCONE-bench，2025-12-01）](https://www.anthropic.com/research/smart-contracts)
- **[28]** [Artificial Analysis：Intelligence Index 評測頁](https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index)
- **[29]** [ByteDance Seed：Multi-SWE-bench（GitHub）](https://github.com/multi-swe-bench/multi-swe-bench)
- **[30]** [OpenAI：Introducing the SWE-Lancer benchmark（2025-02-18）](https://openai.com/index/swe-lancer/)
- **[31]** [Artificial Analysis：AA-AnalystAgent 評測頁](https://artificialanalysis.ai/evaluations/aa-analyst-agent)
- **[32]** [OpenAI：GDPval](https://openai.com/index/gdpval/)
- **[33]** [Artificial Analysis：GDPval-AA 評測頁](https://artificialanalysis.ai/evaluations/gdpval-aa)
- **[34]** [Artificial Analysis：EnterpriseOps-Gym-AA 評測頁](https://artificialanalysis.ai/evaluations/enterprise-ops-gym-aa)
- **[35]** [Scale AI：MCP-Atlas 排行榜](https://labs.scale.com/leaderboard/mcp_atlas)
- **[36]** [Sierra：τ³-Bench: Advancing agent evaluation to knowledge and voice（2026-03-18）](https://sierra.ai/blog/bench-advancing-agent-benchmarking-to-knowledge-and-voice)
- **[37]** [Salesforce：CRMArena-Pro（2025-05-29）](https://www.salesforce.com/blog/crmarena-pro/)
- **[38]** [arXiv：GAIA: a benchmark for General AI Assistants](https://arxiv.org/abs/2311.12983)
- **[39]** [OpenAI：BrowseComp（2025-04-10）](https://openai.com/index/browsecomp/)
- **[40]** [arXiv：TheAgentCompany: Benchmarking LLM Agents on Consequential Real World Tasks](https://arxiv.org/abs/2412.14161)
- **[41]** [UC Berkeley Gorilla：Berkeley Function Calling Leaderboard（BFCL）V4](https://gorilla.cs.berkeley.edu/leaderboard.html)
- **[42]** [MCPMark 官方網站](https://mcpmark.ai/)
- **[43]** [OSU NLP Group：Mind2Web 2](https://osu-nlp-group.github.io/Mind2Web-2/)
- **[44]** [Google Research：AndroidWorld](https://google-research.github.io/android_world/)
- **[45]** [arXiv：ScreenSpot-Pro: GUI Grounding for Professional High-Resolution Computer Use](https://arxiv.org/abs/2504.07981)
- **[46]** [Artificial Analysis：HLE-Diamond 評測頁](https://artificialanalysis.ai/evaluations/hle-diamond)
- **[47]** [arXiv：GPQA: A Graduate-Level Google-Proof Q&A Benchmark](https://arxiv.org/abs/2311.12022)
- **[48]** [ARC Prize：ARC-AGI-3](https://arcprize.org/arc-agi/3)
- **[49]** [Epoch AI：FrontierMath Tiers 1–4](https://epoch.ai/frontiermath/tiers-1-4)
- **[50]** [MathArena 官方網站](https://matharena.ai/)
- **[51]** [LongBench v2 官方網站](https://longbench2.github.io/)
- **[52]** [Artificial Analysis：AA-LCR 評測頁](https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning)
- **[53]** [OpenAI：MRCR 資料集（Hugging Face）](https://huggingface.co/datasets/openai/mrcr)
- **[54]** [NVIDIA：RULER（GitHub）](https://github.com/NVIDIA/RULER)
- **[55]** [ACL 2025：MMMU-Pro](https://aclanthology.org/2025.acl-long.736/)
- **[56]** [Video-MME 官方網站](https://video-mme.github.io/home_page.html)
- **[57]** [OCRBench v2 官方網站](https://99franklin.github.io/ocrbench_v2/)
- **[58]** [CharXiv 官方網站](https://charxiv.github.io/)
- **[59]** [Stanford SALT：Design2Code](https://salt-nlp.github.io/Design2Code/)
- **[60]** [Vchitect：VBench](https://vchitect.github.io/VBench-project/)
- **[61]** [Cybench 官方網站](https://cybench.github.io/)
- **[62]** [CyberGym 官方網站](https://www.cybergym.io/cybergym/)
- **[63]** [Stanford AI Lab：BountyBench](https://ai.stanford.edu/blog/bountybench/)
- **[64]** [ICML 2025：CVE-Bench](https://proceedings.mlr.press/v267/zhu25i.html)
- **[65]** [Meta PurpleLlama：CyberSecEval 4 文件](https://meta-llama.github.io/PurpleLlama/CyberSecEval/docs/intro)
- **[66]** [CTIBench 官方網站](https://maveryn.github.io/cti-bench/)
- **[67]** [Anthropic：SCONE-bench（GitHub）](https://github.com/anthropics/scone-bench)
- **[68]** [Patronus AI：FinanceBench](https://www.patronus.ai/research/financebench)
- **[69]** [Vals AI：Finance Agent Benchmark v2.1](https://www.vals.ai/benchmarks/fabv2-1)
- **[70]** [Artificial Analysis：Harvey LAB-AA 評測頁](https://artificialanalysis.ai/evaluations/harvey-lab-aa)
- **[71]** [Artificial Analysis：ITBench-AA 評測頁](https://artificialanalysis.ai/evaluations/itbench-aa)
- **[72]** [Artificial Analysis：Multimodal Knowledge Agent（MKA）評測頁](https://artificialanalysis.ai/evaluations/mka)
