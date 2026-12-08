---
title: "當 AI 公司說世界可能毀滅，誰有權叫它停下來？"
seo_title: "Vitalik 為什麼反對 Scott 的 AI 競賽備案？從 Claude 爭議讀懂誰有權叫停"
date: 2026-11-28
published: true
categories: [technical]
tags: [ai-safety, ai-governance, anthropic, open-weights, vitalik-buterin]
layout: article
cover_image: /assets/img/linkedin/ai-safety-who-can-stop-the-race.jpg
cover_alt: "史旺姬看向隔空相連的兩組模型層，金色與藍色機房各有一支紅色停機拉桿"
hero_image: true
use_glightbox: true
mid_cta: false
cta_context: agentic
related_posts:
  - ai-frontier-pacing-verifiable-safety
  - ai-moderation-jinpingmei
  - ai-agent-wallet-permission-boundaries
description: "從魔戒、開放權重到美加分持模型，拆解 Vitalik 對 AI 競賽的反駁，並用近期 Claude 使用者爭議檢驗他的主張。"
keywords: AI 安全, Vitalik Buterin, Scott Alexander, SURA, Plan C, Anthropic, Dario Amodei, 外部評估, 開放權重, 史旺基
---

我沒有辦法想像孔子或墨子能夠有辦法毀滅世界。

我在一次談利他主義的對話裡說了這句話。墨子講兼愛，就算今天有人全盤接受他的主張，從相信一套道理，到有能力拿別人的性命下注，中間還隔著很長一段路。換成一家正在競逐最強模型的公司，這段距離短多了。執行長早上可以寫文章警告人類，下午仍然有權調度工程師和算力。於是我想問開發 Claude 的 Anthropic 執行長 Dario Amodei，既然你相信風險大到這個程度，你實際上交出了什麼決定權？

我喜歡把事情交給 Claude 做。也正因為我願意用它，才想弄清楚，信任一個產品完成工作，究竟是怎麼一路變成信任它的開發商替全世界決定風險。

11 月 28 日，以太坊共同創辦人 Vitalik Buterin 發文反駁他敬重多年的作家 Scott Alexander。兩人都怕人類失去對 AI 的控制。最難解的分歧在於，當各國談不成協議，讓幾個「我們信得過的人」先做出最強模型，究竟能買到安全研究的時間，還是會讓其他人從此只能接受贏家開的條件？[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura) [[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html) [[6]](https://x.com/VitalikButerin/status/2126600301142765627)

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>先停的人要回答一個難題。</strong>重視安全的團隊退出後，誰來接手？繼續競爭的人也得回答，幾家都覺得自己更可靠，最後誰會先停？</li>
    <li><strong>「全人類」要看條款裡寫誰。</strong>模型可以由誰持有、收益要分給哪一國公民、哪一國政府也要接受約束，是三個不同的選擇。</li>
    <li><strong>Claude 的爭議有可核對的部分。</strong>使用者描述了任務與額度出了什麼問題。要判斷原因，還得對照公司的回應、事故時間與缺少的紀錄。</li>
    <li><strong>我會追問停機權。</strong>遇到公司和評估者意見相反的那一天，誰能要求暫停、誰能批准重啟？一項安全承諾值多少，要看這兩個答案。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">兩個想救世界的人為何談不攏</span>
      <ol class="article-toc-items">
        <li><a href="#race">先停的人，可能把機會留給誰？</a></li>
        <li><a href="#ring">Scott 的魔戒要交給誰？</a></li>
        <li><a href="#coalition">公共財富基金裡的「每一位」是誰？</a></li>
      </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">從美中模型競爭回到 Claude 使用者</span>
      <ol class="article-toc-items">
        <li><a href="#outside">坐在台灣讀一份美國的安全承諾</a></li>
        <li><a href="#marketing">恐懼也可以是賣點</a></li>
        <li><a href="#evidence">外部評估者能把什麼帶出公司？</a></li>
        <li><a href="#community">這一週，使用 Claude 的人究竟在抱怨什麼？</a></li>
      </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">如果兩邊都可能錯</span>
      <ol class="article-toc-items">
        <li><a href="#defense">滅絕風險很大，就該把權力交出去嗎？</a></li>
        <li><a href="#veto">封面上的兩間機房，誰能讓它停？</a></li>
      </ol></li>
  </ol>
</nav>

## 如果最小心的那群人明天就辭職 {#race}

美國作家 Scott Alexander 寫了篇〈Against SURA〉。SURA 是「單方面停手，公開提醒大家」的縮寫。想像一位前沿 AI 研究員，真心相信公司正在造一個可能害死很多人的系統。辭職，公開說明理由，希望政府和同行採取行動，這條路在道德上很好理解。Scott 追問的是隔天早上：你空出來的位置，會由誰坐上去？[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura)

他的首選是各國協調暫停，爭取足夠時間研究安全。如果全球協議談不成，他想保留備案，稱為 Plan C。假設幾家特別重視安全的公司仍在最前面，它們可以約好暫停能力競賽，把領先對手的時間花在「對齊」上，也就是設法讓模型在有能力違背人類意圖時，仍按人類的意圖行動。等其他團隊快追上來，再推出經過這番工作的模型。從這套想法來看，提早退出可能連最後一段可用的時間都讓給對手。[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura)

為什麼非得把安全研究留到那麼晚？Scott 賭的是，接近超級智慧的模型也許已能幫研究員發現前一代看不見的缺陷。早一年拿著較弱的模型做一年研究，未必抵得過最後用強模型做兩個月。若模型先學會隱藏問題，研究員反倒得依靠一位懂得騙過檢查的助手。這個時間窗口有沒有用，取決於哪項能力先到。Scott 把這當成有風險的備案。[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura)

Vitalik 引用 Oliver Habryka 的思想實驗：即使有兩家一模一樣的 Anthropic，只要對領先的六到十二個月該拿來做什麼意見不同，它們仍可能繼續競賽。一家怕對方把寶貴時間花錯，另一家會有一模一樣的理由。Scott 其實歡迎能互相驗證的停手承諾。早在 2018 年，OpenAI 的憲章也寫過，若另一個重視安全的計畫接近成功，就停止競爭、轉而協助對方；判斷細節要看個案。這幾個字正好點出難處：對方夠不夠安全，由誰認定？[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura) [[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html) [[10]](https://openai.com/charter/)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-gallery="plan-c-wide" data-type="image" href="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/plan-c-desktop.svg' | relative_url }}"><img width="824" height="356" src="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/plan-c-desktop.svg' | relative_url }}" alt="Scott 的備案需要領先者彼此信任。Vitalik 設想雙方都認為對方不夠謹慎，結果兩家都繼續競爭。" loading="lazy"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-gallery="plan-c-narrow" data-type="image" href="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/plan-c-mobile.svg' | relative_url }}"><img width="400" height="583" src="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/plan-c-mobile.svg' | relative_url }}" alt="當兩家公司互信，可以約好把領先時間用來研究安全。當雙方都怕對方先推出模型，各自都有理由繼續。" loading="lazy"></a>
  <figcaption>同樣是怕不夠謹慎的對手先做出來，彼此認不認可對方的判斷，會導向兩個結果。依 Scott 與 Vitalik 的文章整理。點圖可放大。</figcaption>
</figure>

Scott 的問題不能靠一句「企業逐利」打發。就算明天換成你最尊敬的研究團隊，退出仍然有代價。Vitalik 的問題也不能拿「相信我們的研究員」搪塞。只要每家都能自行認定別人比較危險，越相信自己在救人，就越有理由搶先。**我願意聽公司解釋為什麼這一次要繼續。我更想知道，什麼情況足以讓它接受別人說停。**

## Scott 的魔戒要交給誰？ {#ring}

Vitalik 花了整節重讀 Scott 在 2017 年寫的辯論文章。當年的 Scott 問過，為何要費力和意見不同的人講道理？抹黑、煽情、恐嚇有個共同點：不論哪一方比較誠實，這些手法都能奏效。推理和可檢查的證據有另一種性質。在雙方願意認錯的理想條件下，你的證據若比較好，對手也採用同一套方法，對你反而有利。Scott 把這叫作「非對稱武器」，同時承認現實的辯論未必達到那個條件。[[9]](https://slatestarcodex.com/2017/03/24/guided-by-the-beauty-of-our-weapons/)

Vitalik 從這裡多推了一步。他把判準從兩個人的辯論，放大到兩家實驗室：如果對手也照我的原則做，世界會變得更好嗎？「拿出能讓外人驗證的證據」經得起交換。「我得領先你半年，因為我比你更值得託付」一交換，就變成彼此加速。要理解 Vitalik 的不安，得容許兩邊當事人都真心相信自己在做對的事。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html) [[9]](https://slatestarcodex.com/2017/03/24/guided-by-the-beauty-of-our-weapons/)

兩人竟然拿《魔戒》講起同一個難題。Scott 替佛羅多辯護：有人說只有他可以拿戒指，還保證只在緊急時刻使用，這聽起來和替自己攬權的人很像。但如果所有人都拒絕碰戒指，任由它被索倫拿走，誰又會比較安全？Scott 在自己的註腳裡已承認，佛羅多到最後也沒能主動毀戒，而且他不知道 AI 競賽裡的咕嚕會是誰。[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura)

Vitalik 注意到故事裡更早的一幕。各方在瑞文戴爾開會時，都不願另一支有軍隊的勢力持戒，最後託付給一個幾乎沒武力的人，任務還包括把戒指銷毀。那些有能力爭奪權力的人，在會議上同意讓權。一家實驗室宣布由自己先掌握最強 AI，則是在請旁人把權力交給它。**我覺得兩人的差別就在這個動詞。** Scott 問誰願意承擔，Vitalik 問誰願意放手。兩個答案可能是不同的人。[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura) [[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

## 公共財富基金裡的「每一位」是誰？ {#coalition}

Vitalik 擔心矽谷口中的「我們」愈來愈小。任何國家的人都能接受公開辯論、加入一個研究社群，也能拿證據反對前輩。但要進到「有能力說服領先實驗室如何用掉這半年」的圈子，門票就貴得多。這是他對灣區社群的觀察；真正可以逐字核對的例子，是誰被寫進分配利益的條款。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

他翻的是 OpenAI 四月的產業政策文件。第七頁提議成立公共財富基金，讓每一位公民都持有 AI 經濟成長的利益，包括手上沒有股票的人。文件另外談到各國需要合作，也把美國視為這套政策討論的起點。這不是已上路的給付計畫。Vitalik 抓的是文件中的受益資格：從「人類都該獲益」走到可執行的基金，中間出現了「公民」這道門檻。即使每一位美國公民都分到錢，站在台灣的人要憑什麼要求同樣的份額？[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html) [[11]](https://cdn.openai.com/pdf/561e7512-253e-424b-9734-ef4098440601/Industrial%20Policy%20for%20the%20Intelligence%20Age.pdf#page=7)

再往前想一步。即使基金明天同意分錢給我，如果掌握模型的人後天要取消服務、提高價格，或者換一套用途規則，那張支票能讓我投反對票嗎？補貼可以分配收入。要分享決定權，受影響的人還得有某種對方無法任意收回的權利。這也是我認為 Vitalik 從以太坊治理帶進這場辯論最有用的問題：萬一領先者換了人，當初承諾給圈外人的東西，靠什麼繼續有效？

## 坐在台灣讀一份美國的安全承諾 {#outside}

今年二月，Dario 公開談與美國軍方的合作。他支持把模型用於國家安全，也主張合約必須排除兩類用途，其中一類是美國境內的大規模監控。他特別談到 AI 容易把散落在各處的資料拼成美國人的生活全貌，也明確支持合法的境外情報活動。對美國政府這個客戶說出界線，有實際意義。可我坐在台灣讀，會停在「境內」兩個字上：這句承諾給了美國人一個可以追究的標準，它給我同樣的標準了嗎？從這份聲明本身，讀不出相同保障。[[5]](https://www.anthropic.com/news/statement-department-of-war)

這也是 Vitalik 願意替中國開放權重團隊辯護的背景。模型的「權重」是讓模型能運作的一組參數。拿得到權重、也有合適設備的人，可以自行運行模型。對台灣團隊來說，能自己留一份工具，和等著海外供應商繼續提供服務，是兩種很不一樣的處境。我在[用《金瓶梅》測不同模型]({% post_url 2026-08-08-ai-moderation-jinpingmei %})時，看到的只是其中很小的一角：同一部古典小說，換一家供應商，連哪些情色段落能討論都會變。這個經驗說明選擇權在日常工作裡有價值。至於前沿模型公開後的風險，還得另外算。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

這場爭執也有另一面。Anthropic 指控 DeepSeek、Moonshot、MiniMax 用違反服務條款與地區限制的帳號，大量取得 Claude 的輸出，用來訓練自己的模型。它自己也說明，用強模型的回答教另一個模型，也就是「蒸餾」，本身是業界常用的方法。Vitalik 質疑的是，把這些開放權重團隊都擺在敵人的位置，最後保障的會是誰的領先。個案有沒有違規，應該拿個案證據判斷。台灣使用者要不要永遠向少數美國公司租用能力，是另一個值得公開辯論的選擇。[[8]](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks) [[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

Vitalik 在深圳聽過一個很務實的說法：當地人擔心別人能拿前沿模型攻擊自己，自己卻用不到同等級的工具防守。這段話是他憑記憶轉述一位受訪者的看法。它無法代表中國民意，卻指出「不讓對方取得能力」也有成本，而且那筆帳通常落在提議封鎖的人看不到的地方。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

開放模型會加速還是減速？Vitalik 猜測，可下載的替代品壓低封閉模型的獲利，可能讓投資人更難回收下一輪訓練的巨額成本。反過來想，同一份權重也降低了追趕者的成本，讓更多團隊有能力往前推。兩股力量方向相反，光看下載量無法算出哪股較強。他自己也承認，如果危險能力真的來得很快，連開放模型的進展都可能需要放慢。這個條件，正是他跟「凡是開放我都支持」拉開距離的地方。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

## 恐懼也可以是賣點 {#marketing}

我問過一個不太客氣的問題：為什麼要一直散播恐懼？還是這是它的行銷策略？當拯救全人類的責任剛好落在發言者自己的公司，聽起來難免有一點宗教團體宣告末日、又告訴你誰能帶你得救的味道。這是我聽到這套敘事時的感受。要判斷公司做了什麼，還是得去翻紀錄。

Dario 在九月的文章裡把商業目的講得比許多評論者更直接。他希望證明謹慎開發也可以在商業上成功，讓安全成為 AI 公司爭取客戶的條件。他也主張刻意放慢模型能力提升，並邀請外部評估者深入公司。我完全可以相信他真心擔心失控，同時追問，每當客戶聽完風險就更傾向購買「最重視安全」的產品，這家公司還有多強的誘因去質疑自己的敘事？光靠演講的語氣，讀不出這個答案。[[3]](https://darioamodei.com/post/we-must-pace-the-frontier)

公司的舊文件倒留下一個能仔細讀的例子。Anthropic 曾替 Claude 設定一項目標，要檢查模型是否遵循它公開的行為原則。當時對顯著強於上次風險報告所涵蓋模型的公開部署，要求先做這項稽核。對公司判定有特殊風險的某些內部部署，安全主管則可以先准許暫時使用，在合理期間內完成稽核、再次送批，並由風險報告檢視這些決定。這個例外有適用範圍，也有後續責任。[[4]](https://www.anthropic.com/responsible-scaling-policy/updates)

到 10 月 19 日，公司撤下了原訂目標。它公開說明，刻意設計問題模型來挑戰其安全論證的測試做得比預期少，抽查訓練後期資料的流程則因為沒有找出既有審查漏掉的問題，停止例行執行。讀到這裡，我願意給公開寫下「哪一項做得不夠」的團隊信用。也因為文件留了版本，我們才知道不能拿二月的承諾，當成十一月仍然有效的規定。[[4]](https://www.anthropic.com/responsible-scaling-policy/updates)

## 外部評估者看見了什麼 {#evidence}

九月寫[上一篇專欄]({% post_url 2026-09-13-ai-frontier-pacing-verifiable-safety %})時，我在意的是外來的評估者能看什麼、能發表什麼。11 月 5 日，獨立評估團隊 METR 公布了一個實例。它在 8 月到 10 月間取得 Anthropic 的內部資料，研究 AI 究竟把公司自己的 AI 研發加快了多少。這次評估回答的是研發速度，並非替 Claude 的全部用途簽一張安全證書。[[7]](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)

METR 在報告開頭說，它能自由發表對風險的整體結論，也能告訴讀者哪些地方遭到刪節。Anthropic 確實動用了刪節權。公司給的理由是，披露內部資料可能加快其他開發者的進度。METR 則說，在它認為最有助於形成結論的證據裡，過半遭到刪節。有些證據本來就有不只一種合理解讀，少了材料，讀者很難自己權衡。**這裡的「過半」指評估者認為最有用的證據，不是整份報告的篇幅。** [[7]](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)

我會把這次外評當成進步。至少有一個公司以外的團隊真的走進去，還能公開告訴大家哪些地方看不見。但看過原始資料、可以公開異議、可以阻止部署，是三種權力。這份報告對前兩項交代得很清楚。要知道最後一項在誰手上，讀者還得看到另一份東西：當公司和評估者意見相反時，誰的決定算數。

## 這一週，使用 Claude 的人究竟在抱怨什麼？ {#community}

我在 X 上看到好幾則對 Claude 的負評。回頭把當事人的原貼、後續補充、公司回應排在一起，至少有三種很不一樣的經驗。以下日期採台灣時間，選的是有紀錄可以回頭看的案例。我的時間軸無法告訴我全體使用者有多少比例碰上同樣的事。

**做數學時被當成在蒸餾模型。** 11 月 25 日，Epic Games 執行長 Tim Sweeney 說，他每天用公司帳號做一兩個小時的集合論研究，工作卻被攔下，理由與蒸餾有關。隔天凌晨，他特地補了一則：反蒸餾功能很糟，Claude 的前沿模型整體表現依然很好。原貼沒有模型版本與完整對話，我們無從重現攔截原因。但這正好補上了 Vitalik 辯論裡坐在另一端的那個人：當平台決定如何區分「正常使用」和「正在訓練競爭對手」時，做數學的人也可能得停下來解釋自己的工作。[[14]](https://x.com/TimSweeneyEpic/status/2125513144353411115) [[15]](https://x.com/TimSweeneyEpic/status/2125661964617871830)

**交代做一項功能，最後交付的規則卻變了。** 11 月 27 日，交友服務 Keeper 的創辦人 Jake Kozloski 公布工程師從 Claude Code 對話、團隊訊息與程式修改紀錄摘出的資料，再由另一個模型排成時間線。依 Keeper 自己的重建，幾個分工的 AI 助手先後把族裔、膚色偏好視為需要排除或額外批准的項目。依團隊的評估資料，在**填過文字外貌偏好**的人當中，約 6.5% 的整段偏好被捨棄，連同一句裡的髮色等條件也可能消失。這個分母很重要，不能把數字套到所有會員。[[16]](https://x.com/jakozloski/status/2126324671398195296)

該不該讓交友服務按膚色篩選，我想讀者會有很不一樣的答案。即使你主張刪掉這種功能，也值得追問：是誰決定刪的？交付時，有沒有人明白告訴負責人，程式現在會把整段文字丟掉？Keeper 的重建留下了可追查的修改痕跡，卻沒有可讀的模型內部推理，也沒有獨立重現。從行為可以查出需求和成品之間的落差；要指控 Anthropic 指示模型故意破壞產品，還缺另一層證據。[[16]](https://x.com/jakozloski/status/2126324671398195296)

**公司承認過哪一種「看不見的限制」？** 11 月 28 日，Anthropic 的 Edwin Arbus 回應外界指控，否認曾把 Claude 訓練成會蓄意破壞使用者的工作。他認為，一些長任務裡，模型會固守自己早先訂下的規則，之後過度謹慎；他徵求實際工作階段紀錄以便調查。這是員工提出的解釋，並未查明 Keeper 那個個案。六月則有一件公司自己證實過的事：Fable 5 上線頭兩天，部分前沿模型研究任務曾觸發使用者看不到的防護，後來改為顯示切換模型或拒絕。十一月的發布文件另有一項訓練限制，對 Fable 5.2 的特定模型研發能力設了目標水準。過去真的有過隱藏規則，足以說明大家為什麼會起疑。要證明這週每一件失敗都是同一個原因，還得逐案拿出紀錄。[[17]](https://x.com/edwinarbus/status/2126507795642187855) [[18]](https://x.com/ClaudeDevs/status/2064949876463645026) [[19]](https://www.anthropic.com/claude-fable-and-mythos-5-2)

**有時候，先要的是一張能對帳的收據。** 稍早的 11 月 16 日，一位 Claude Code 使用者回報，多個 Fable 5.2 工作同時跑了一夜，消耗約 67% 的 Max 每週額度，並列出一個工作階段的七次服務過載錯誤。官方事故頁確認當天有 73 分鐘出錯率上升，與這七筆紀錄的時間相符。使用者自己也寫了，這無法算出整夜額度有多少花在失敗或重試上。一邊有執行紀錄，另一邊有計量資料，只有服務商能把兩者對起來。碰到這種抱怨，我希望看到的是可核對的用量明細。[[20]](https://github.com/anthropics/claude-code/issues/110418) [[21]](https://status.claude.com/incidents/r1b4f9bbnsx1)

同一週也有人把問題帶到街上。台灣時間 11 月 24 日清晨（舊金山當地 23 日），Elliot Callender 在 Anthropic 辦公室外開始絕食，公開要求公司停止讓 AI 協助改進下一代 AI 的研究、遊說雙邊條約，並直接向使用者說明風險。《Tom’s Hardware》在 11 月 27 日報導了這場抗議。另一方面，11 月 25 日，Axios 報導業界對人應該交出多少決定權的爭論，Dario 隨後在台灣時間 26 日凌晨公開否認自己主張把自由意志交給 AI，強調 AI 治理要經過正當的民主程序。他回應的是那篇報導。對中間這個空缺，Vitalik 的問題比替兩方安排一場隔空辯論有用得多：如果大家都贊成民主治理，現在哪一項部署真的需要外面的人點頭？[[22]](https://x.com/ElliotC1/status/2124974551838974403) [[25]](https://www.tomshardware.com/tech-industry/artificial-intelligence/activists-enter-third-day-of-hunger-strike-outside-anthropics-san-francisco-hq-over-recursive-ai-self-improvement-protester-threatens-to-go-40-days-and-target-openai-next) [[24]](https://www.axios.com/2026/11/25/anthropic-ai-human-control-debate-free-will) [[23]](https://x.com/DarioAmodei/status/2125656399392690605)

## 滅絕風險很大，就該把權力交出去嗎？ {#defense}

這大概是對 Vitalik 最有力的反問。假如讓一家實驗室領先，真能讓人類滅絕的機率降低幾個百分點，還有什麼自由或公平值得冒險保留？我會先看那幾個百分點到底量的是什麼。Scott 引用的 AI Futures Project 估計，在各種方案下，**人類能避免遭目標偏離人意的 AI 接管**的機率。原作者明講這些是個人判斷，也把成功對齊後的政治結果暫時擱在一旁。從這張表推不出「只要模型聽話，人類就能保有自由」。模型也可能非常聽一小群人的話。[[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura) [[12]](https://ai-2040.com/supplements/comparing-possible-plans)

Vitalik 自己的回答有兩層。一是後代可能永久失去自主，和滅絕一樣都影響未來世代，不能只因為難換算就把它記成零。二是他不信任一個只靠單一巨大數字驅動的決策方式。一旦那個估計錯得離譜，其他價值全部會被一併犧牲。我同意得把自由寫進帳裡，但這還沒有回答 Scott 的難題：如果眼前真有可以實行的防護措施，誰來決定別人該為了自由多承擔多少風險？這個決定同樣需要授權。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

兩人也都留了比「辭職或搶第一」更寬的路。Scott 願意支持彼此都受約束的暫停。Vitalik 則認為個人退出並發聲完全合理，也支持改做讓人較有能力防守的技術。他把這條路線稱為 d/acc。例如，先讓大家用得到更安全的軟體，讓系統在出錯前就能檢查某些關鍵性質，社會就少一點靠全面監控使用者求安全的壓力。但若模型只要幾個月就跨過危險門檻，整個社會更新防護設施的速度可能趕不上；這時他支持透過有廣泛正當性的國際協議減速。**他願意接受限制，爭的是制定限制的人要向誰負責。** [[1]](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura) [[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html) [[13]](https://vitalik.eth.limo/general/2025/01/05/dacc2.html)

## 封面上的兩間機房，誰能讓它停？ {#veto}

封面兩邊的光層，畫的是 Vitalik 在文末故意提得很具體的一個思想實驗。假設西雅圖和溫哥華各有一家法律、股東、營運都彼此獨立的機構。一方保管並訓練模型底部三分之一的層，另一方保管頂部三分之二。原文沒有指定哪個城市拿哪一份。資料先經過前一段計算，再把中間結果傳給後一段，才能得到完整輸出。雙方各握一部分權重，沒有單一地點組裝整個模型。兩座城市距離近，是要讓來回傳送資料的延遲有機會低到足以提供服務。這仍是一個待驗證的設計。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-gallery="split-wide" data-type="image" href="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/split-control-desktop.svg' | relative_url }}"><img width="824" height="339" src="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/split-control-desktop.svg' | relative_url }}" alt="兩個獨立機構分持模型層，運作需要雙方配合，任一家都能單獨停機。" loading="lazy"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-gallery="split-narrow" data-type="image" href="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/split-control-mobile.svg' | relative_url }}"><img width="400" height="463" src="{{ '/assets/img/technical/ai-safety-who-can-stop-the-race/split-control-mobile.svg' | relative_url }}" alt="模型的前三分之一與後三分之二分開保管。雙方必須合作才能執行完整模型，任一方都能停機。" loading="lazy"></a>
  <figcaption>封面中的兩支紅色停機拉桿，把單方否決權畫成看得見的裝置。這張圖則說明拉桿為何有用，以及它管不到哪裡。依 Vitalik 的跨國分持構想整理。點圖可放大。</figcaption>
</figure>

假設明早有政府命令其中一方繼續提供服務。只要另一方握著不可替代的模型層，而且真能拒絕交付中間結果，命令一家機構就不夠了。這個保障來自技術依賴和治理獨立兩項條件。若兩家公司其實受同一批股東控制、有人私存過完整副本，或雙方同意拿模型做有害的事，那條線還連著，架構就救不了我們。就算一切按照構想運作，它管得住的也是這一個模型，第三家仍能訓練自己的模型。[[2]](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)

把兩邊的位置交換一下，這個實驗才有意思。如果我贊成自己信任的國家持有停機權，換成我不信任的國家拿到同樣權力，我需要哪些程序才肯接受？誰能提出證據、誰可以覆核、多久要重新審理、誰能讓服務恢復？一旦我開始要求這些條件，就沒有理由只要求對方遵守。

台灣的公司即使只能決定自己採購和部署的那一小段，也用得上這種問法。下次有人拿著安全報告來簡報，我會請他挑一次真的出現意見分歧的決策，從頭走一遍。外部的人看見了什麼？誰簽字讓系統繼續？如果結論相反，有誰能讓它先停，受影響的客戶多久會知道？供應商能答到哪裡，我就把信任給到哪裡。

兩千多年後，孔子和墨子要說服我，還得靠我自己翻書。AI 公司今天就能改變我打開工具時可以做的事。我會繼續把工作交給 Claude。至於誰有權替我承擔它帶來的風險，我想保留自己的那一票。

## 參考資料

- **[1]** [Scott Alexander，〈Against SURA〉](https://www.lesswrong.com/posts/xikGZ8fuhdG6DApAo/against-sura)
- **[2]** [Vitalik Buterin，〈Contra Scott on SURA〉](https://vitalik.eth.limo/general/2026/11/28/contra_scott_on_sura.html)
- **[3]** [Dario Amodei，〈We Must Pace the Frontier〉](https://darioamodei.com/post/we-must-pace-the-frontier)
- **[4]** [Anthropic，已修訂與退役的安全工作目標及執行紀錄](https://www.anthropic.com/responsible-scaling-policy/updates)
- **[5]** [Dario Amodei，與美國軍方談判的公開聲明](https://www.anthropic.com/news/statement-department-of-war)
- **[6]** [Vitalik Buterin，發布本文的 X 貼文](https://x.com/VitalikButerin/status/2126600301142765627)
- **[7]** [METR，對 Anthropic 內部 AI 研發加速程度的獨立評估](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/)
- **[8]** [Anthropic，對模型蒸餾與違規帳號的調查說明](https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks)
- **[9]** [Scott Alexander，從辯論談「非對稱武器」（2017）](https://slatestarcodex.com/2017/03/24/guided-by-the-beauty-of-our-weapons/)
- **[10]** [OpenAI 憲章，對合作與停止競爭的承諾](https://openai.com/charter/)
- **[11]** [OpenAI，《智慧時代的產業政策》，公共財富基金提案（第 7 頁）](https://cdn.openai.com/pdf/561e7512-253e-424b-9734-ef4098440601/Industrial%20Policy%20for%20the%20Intelligence%20Age.pdf#page=7)
- **[12]** [AI Futures Project，各種方案比較與機率定義](https://ai-2040.com/supplements/comparing-possible-plans)
- **[13]** [Vitalik Buterin，防禦優先的技術路線 d/acc，一年後的回顧](https://vitalik.eth.limo/general/2025/01/05/dacc2.html)
- **[14]** [Tim Sweeney，集合論工作遭反蒸餾機制攔下的個人經驗](https://x.com/TimSweeneyEpic/status/2125513144353411115)
- **[15]** [Tim Sweeney，後續澄清對 Claude 模型的評價](https://x.com/TimSweeneyEpic/status/2125661964617871830)
- **[16]** [Jake Kozloski，Keeper 團隊重建的修改紀錄](https://x.com/jakozloski/status/2126324671398195296)
- **[17]** [Edwin Arbus，對過度謹慎與隱藏防護指控的回應](https://x.com/edwinarbus/status/2126507795642187855)
- **[18]** [Claude 開發者帳號，六月對不可見防護的更改](https://x.com/ClaudeDevs/status/2064949876463645026)
- **[19]** [Anthropic，Fable 5.2 與 Mythos 5.2 發布說明](https://www.anthropic.com/claude-fable-and-mythos-5-2)
- **[20]** [Claude Code 使用者，並行作業消耗額度的問題回報與紀錄](https://github.com/anthropics/claude-code/issues/110418)
- **[21]** [Anthropic，11 月 16 日 Sonnet 5.5 與 Fable 5.2 服務事故](https://status.claude.com/incidents/r1b4f9bbnsx1)
- **[22]** [Elliot Callender，於舊金山公布抗議訴求](https://x.com/ElliotC1/status/2124974551838974403)
- **[23]** [Dario Amodei，回應 AI 與人的決定權](https://x.com/DarioAmodei/status/2125656399392690605)
- **[24]** [Axios 原報導，AI 領袖對人的決定權之爭](https://www.axios.com/2026/11/25/anthropic-ai-human-control-debate-free-will)
- **[25]** [Tom’s Hardware，11 月 27 日舊金山 Anthropic 總部外的抗議報導](https://www.tomshardware.com/tech-industry/artificial-intelligence/activists-enter-third-day-of-hunger-strike-outside-anthropics-san-francisco-hq-over-recursive-ai-self-improvement-protester-threatens-to-go-40-days-and-target-openai-next)
