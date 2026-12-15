---
title: "AI 忘得了你的口氣，忘不了你的思路：Vitalik 的 LunarProxy 實驗說了什麼"
seo_title: "LunarProxy 實測：改寫提示詞能匿名嗎？Vitalik 的 AI 隱私代理、zkAPI 與本機模型架構（2026）"
date: 2026-12-15
published: true
categories: [technical]
tags: [AI 隱私, 去匿名化, LunarProxy, zkAPI, 零知識證明, 本機模型, Vitalik Buterin]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/vitalik-lunarproxy-ai-privacy.jpg
cover_alt: "水手服少女在深藍色的管線大廳裡，把畫著流程草圖的信裝進粉紅信封、按上發光的六角形印章；信穿過一圈圈光環、金庫門和稜鏡後換了顏色，左邊巨大鏡頭射出的光束，仍照著信封裡透出的那張草圖"
hero_image: true
cta_context: web3
related_posts:
  - vitalik-ai-math-galactic-algorithm
  - meta-muse-personal-ai-agents-compared
  - grok-bot-model-routing
description: "Vitalik 用本機模型改寫提示詞，想讓 AI 認不出發問者。實驗顯示改寫藏得住文筆，藏不住你怎麼推理；要匿名，得讓本機模型當主腦。"
keywords: LunarProxy,zkAPI,AI 隱私,去匿名化,提示詞改寫,回譯,零知識證明,本機模型,Tor,Vitalik Buterin,史旺基
---

2024 年 12 月，有人匿名改寫了以太坊的一份技術提案 EIP-7503（零知識蟲洞，一種讓人能把刻意燒掉的 ETH 重新鑄回來、又不透露是哪個帳戶的設計）。[[13]](https://eips.ethereum.org/EIPS/eip-7503) 寫的人很小心：先用中文寫，再用 Qwen 2.5 翻成英文，最後手動修過譯文。

2026 年夏天，Co-Invest 執行長 Franklyn Wang 用 AI 輔助分析 27 份文件，把這份匿名改寫稿的作者排在第一名：Vitalik Buterin，信心約 20%，大約是第二名的 10 倍。Vitalik 隨後承認那是他寫的，並說 AI 抓到的線索是他「解釋數學和演算法的思考習慣」；他的掩飾策略只處理了文字，沒擋住這些習慣。[[12]](https://cointelegraph.com/news/vitalik-buterin-confirms-ai-identified-his-anonymous-ethereum-proposal-contribution)

2026 年 12 月 15 日中午（台灣時間），Vitalik 連發五則貼文，介紹他在做的 LunarProxy：一個裝在自己電腦上的 AI 隱私代理，讓你呼叫遠端的大模型，又不讓對方知道請求是誰送的。[[1]](https://x.com/VitalikButerin/status/2132693883742249316) 這套工具裡有一個「改寫提示詞」的功能，就是在問題送出前，先用本機模型把你的話重寫一遍。他也公布了實驗結果：這招擋得住一部分，擋不住全部。[[3]](https://x.com/VitalikButerin/status/2132693890029555786)

這篇是我讀完五則貼文、LunarProxy 的程式碼與實驗結果檔、zkAPI 官方文件和一篇相關論文後的整理與判斷。我沒有自己架起 LunarProxy 重跑實驗，下面的實驗數字都是 Vitalik 公布的結果，我只核對了檔案內容和計算方式。**本文資料截點為 2026-12-15（Asia/Taipei）。**

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>改寫藏得住文筆，藏不住思路</strong>：把問題先翻成中文再翻回英文，能抹掉用字和句型；但在 Vitalik 的測試裡，OpenAI 的 Astra 模型仍然把 10 位技術作者全部認了出來（從已知的 10 人名單裡挑，且只跑完一半批次）。</li>
    <li><strong>一個請求會在三個地方露餡</strong>：從哪裡送（網路）、誰付錢（付款）、說了什麼（內容）。LunarProxy 用匿名網路和 zkAPI 處理前兩層，第三層最難。</li>
    <li><strong>「別誤送機密」和「別被認出是誰」是兩個目標</strong>：Vitalik 認為改寫器拿來匿名非常不足；但如果只是怕誤送機密，用本機模型在送出前把關是好主意。</li>
    <li><strong>他的答案是讓本機模型當主腦</strong>：在本機跑模型，再讓它把更強的模型當工具呼叫。照這個方向推下去，記憶和私人檔案都留在本機，只外包需要強模型的部分。我同意方向，但硬體和拆解品質都是真成本。</li>
    <li><strong>現在別當成保證</strong>：LunarProxy 自稱還很早期；zkAPI 已在以太坊主網運作，但官方文件寫明不抗量子，系統參數也只由單方產生。</li>
  </ul>
</div>

<details class="article-glossary">
  <summary><strong>名詞小抄：先認識這幾個詞</strong>（點開）</summary>
  <ul>
    <li><strong>去匿名化</strong>：從看似匿名的資料，找回是哪個人。</li>
    <li><strong>代理（proxy）</strong>：夾在你和服務之間的轉送站。你的程式把請求交給它，它再轉給遠端。</li>
    <li><strong>提示詞改寫</strong>：送出前，先讓另一個模型把你的問題重寫一遍，保留意思、換掉說法。</li>
    <li><strong>回譯</strong>：把一段話翻成另一種語言再翻回來，常用來洗掉原本的用字習慣。</li>
    <li><strong>Tor</strong>：一種匿名網路，請求經過好幾個中繼站轉送，讓收件方看不到你的真實 IP 位址。</li>
    <li><strong>零知識證明</strong>：一種密碼學方法，讓你證明「某件事成立」（例如我有足夠餘額），又不透露細節（例如是哪一筆錢）。</li>
    <li><strong>zkAPI</strong>：以太坊基金會和 Open Anonymity Project 做的付費機制，用零知識證明付 API 費用，讓收錢的一方不知道付款的是誰。</li>
    <li><strong>repo、README、commit</strong>：repo 是放在 GitHub 上的程式專案；README 是專案附的說明文件；commit 是一次存檔紀錄，後面那串英數字（例如 6be352d）可以指到某個時間點的版本。本文引用的程式和數字，都固定在 2026-12-15 那一版。</li>
    <li><strong>辨識者</strong>：實驗裡負責猜「這段文字是誰寫的」的 AI。Vitalik 用了兩種：在自己電腦上跑的開源模型 Qwen4，以及 OpenAI 的雲端強模型 Astra（程式裡寫的是 gpt-6.2-astra-pro）。</li>
    <li><strong>TEE（可信執行環境）</strong>：處理器裡隔開的一塊安全區，理論上連伺服器的主人都看不到裡面處理的資料。</li>
  </ul>
</details>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">LunarProxy 在擋什麼</span><ol class="article-toc-items">
      <li><a href="#three-layers">一個 AI 請求，會在三個地方露餡</a></li>
      <li><a href="#zkapi">zkAPI：證明「我付得起」，不說「我是誰」</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿實驗檢查</span><ol class="article-toc-items">
      <li><a href="#experiment">回譯能洗掉文筆，洗不掉推理習慣</a></li>
      <li><a href="#limits">這個實驗證明了什麼，還沒證明什麼</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">判斷</span><ol class="article-toc-items">
      <li><a href="#guard">防誤送機密和匿名，是兩件事</a></li>
      <li><a href="#local-first">本機模型當主腦，雲端模型當工具</a></li>
      <li><a href="#what-i-do">如果是我，現在會先做這四件事</a></li>
    </ol></li>
  </ol>
</nav>

## 一個 AI 請求，會在三個地方露餡 {#three-layers}

先用寄匿名信來想。你想寄一封信又不想被認出來，至少得處理三件事：

1. **從哪個郵筒寄**：郵戳會透露你在哪一區。對應到網路上，就是你的 IP 位址。
2. **用什麼付郵資**：刷自己的卡買郵票，就留下一筆記錄。對應到 AI 服務，就是綁在帳號上的付款方式和 API 金鑰。
3. **信裡寫了什麼、怎麼寫**：字跡、用詞、你提到的事情，都可能讓收信人猜出是你。對應到 AI，就是提示詞本身。

LunarProxy 剛好是照這三層設計的。它是一支用 Go 寫的常駐程式，在你的電腦上開一個和 OpenAI 相同格式的介面（預設 `http://127.0.0.1:8790/v1`），所以原本會呼叫 OpenAI 的程式，改指到這個位址就能用。[[6]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50)

- **網路層**：請求可以走 Tor，或走 ShadeNet（另一個需要先質押資金入會的匿名網路，repo 簡介標註它「very alpha」，也就是非常早期），也可以直連。
- **付款層**：透過 zkAPI 付費，或改接一般的 API 端點。
- **內容層**：選用的本機改寫器，送出前先用本機模型（Vitalik 用的是 qwen4:35b）把你的問題重寫一遍。[[2]](https://x.com/VitalikButerin/status/2132693886770479128)

三層可以各自開關。開機時的設定精靈就是一層一層問：要用 Tor、ShadeNet 還是不加網路隱私？zkAPI 要用主網、測試網，還是直接連一般端點？要不要開改寫器？[[6]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/three-layers.svg' | relative_url }}"><img width="1200" height="720" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/three-layers.svg' | relative_url }}" alt="一個 AI 請求從你的電腦送到 AI 供應商，沿途有三層：匿名網路藏住 IP 位址，zkAPI 藏住付款身分，本機改寫只能換掉說法。三層都做完，AI 供應商仍然看得到提示詞的內容。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy-mobile" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/three-layers-mobile.svg' | relative_url }}"><img width="400" height="900" decoding="async" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/three-layers-mobile.svg' | relative_url }}" alt="一個 AI 請求從你的電腦送到 AI 供應商，沿途有三層：匿名網路藏住 IP 位址，zkAPI 藏住付款身分，本機改寫只能換掉說法。三層都做完，AI 供應商仍然看得到提示詞的內容。" class="img-fluid"></a>
  <figcaption>前兩層藏的是「誰」，第三層碰到的是「說了什麼」，也最難做。自製示意圖，依據 LunarProxy README 與以太坊基金會的 zkAPI 介紹文；查核日 2026-12-15。</figcaption>
</figure>

為什麼要三層一起做？因為任何一層漏掉，其他兩層就白做了。用 Tor 藏住 IP，卻用綁信用卡的帳號付錢，對方照樣知道是誰；匿名付款、匿名連線都做了，問題裡卻寫著自己公司的專案名稱，也一樣。zkAPI 的官方介紹文自己就列了一張表：AI 供應商仍然看得到提示詞與回應，也看得到 IP 這類網路資訊，還能試著用時間點把不同的對話串起來。[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi)

## zkAPI：證明「我付得起」，不說「我是誰」 {#zkapi}

付款這一層是整套系統裡密碼學最重的部分。我認為這也是 Web3 和 AI 接得最自然的地方：付錢、證明資格、不透露身分，剛好都是區塊鏈和零知識證明擅長的事。

一般的 API 服務，帳務是一條直線：註冊帳號、綁信用卡、拿到 API 金鑰，之後每一次呼叫都掛在同一把金鑰下。改用區塊鏈付款也不一定比較隱密，如果每次都從同一個錢包地址付錢，整條使用紀錄反而公開在鏈上。

zkAPI 把「存錢」和「用錢」拆開。以太坊基金會 2026 年 10 月 1 日的介紹文說，它由 Open Anonymity Project 和以太坊基金會一起做，設計源自 Davide Crapis 與 Vitalik 在以太坊研究論壇發表的方案，已經在以太坊主網上運作。[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi) 白話流程是這樣：

1. **先存一筆錢進合約**。存款這筆交易在鏈上看得到，但它在系統裡被記成一個「承諾值」，像是封起來的信封。外人看得到誰存了錢，卻看不出之後哪一次花用是這筆錢付的。
2. **要用的時候，在自己電腦上產生一份零知識證明**，證明三件事：我的存款在有效名單裡、餘額夠付這次的上限、這份額度沒被用過。
3. **伺服器驗證通過，發一把短效、有金額上限的 API 金鑰**，這把金鑰只存在你的裝置記憶體裡。
4. **你拿這把金鑰直接找 AI 供應商**送出問題（協定文件裡的供應商是 OpenRouter）。[[10]](https://zkapi.openanonymity.ai/docs/protocol) 收錢的伺服器從頭到尾沒看到你的問題。
5. **用完照實際用量扣款**，不是照預留的上限扣。[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi)

官方文件用的詞很直接：處理錢的伺服器「never sees content」（從不看到內容）。協定文件也寫明計費伺服器不轉送推論請求。[[10]](https://zkapi.openanonymity.ai/docs/protocol) 這是它和「找一家匿名中轉站」最大的差別：中轉站看得到你的所有對話；zkAPI 的設計讓收錢的一方只能驗證你付得起。（介紹文也提到它另有一種較簡單的代理模式，由伺服器幫你轉送，那種模式下中轉方就看得到流量。）[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi)

<details class="article-deep-dive">
  <summary><strong>往深一層：zkAPI 用了哪些密碼學零件</strong>（點開）</summary>

  <p>以下整理自 zkAPI 協定文件與介紹文，查核日 2026-12-15。<a href="https://zkapi.openanonymity.ai/docs/protocol">[10]</a></p>
  <ul>
    <li><strong>默克爾樹（Merkle tree）</strong>：存款的承諾值放進一棵 32 層深、用 Poseidon 雜湊的樹。證明「我的存款在樹上」時，不必說是哪一片葉子。</li>
    <li><strong>Groth16（BN254 曲線）</strong>：產生和驗證零知識證明的方法，證明本身很小、驗證很快。</li>
    <li><strong>作廢碼（nullifier）</strong>：每次花用都公開一個由秘密算出的單向序號，伺服器看到重複的序號就知道有人重花，但從序號推不回是哪筆存款。</li>
    <li><strong>Schnorr 簽章（Baby-JubJub 曲線）</strong>：伺服器扣款後，簽一份新的餘額狀態給你，下次再用它證明餘額。</li>
    <li><strong>結清</strong>：關閉時，剩餘餘額付回你指定的地址；這個地址可以和當初存款的地址不同。</li>
  </ul>
  <p>文件自己列出的限制：目前的橢圓曲線構造「not post-quantum」（不抗量子電腦）；程式庫裡的可信設定只由單方完成，還沒有辦過多方參與的設定儀式。（可信設定是 Groth16 這類證明系統上線前，產生系統參數的一次性程序；只由一方完成，等於要相信那一方沒有留下能偽造證明的秘密。）另外兩份官方文件對幣別的寫法不一致：介紹文說可以存 ETH、USDC 等，主網金庫存的是 USDC；協定文件則寫目前的開發套件與金庫只支援原生 ETH。<a href="https://blog.ethereum.org/2026/10/01/introducing-zkapi">[9]</a><a href="https://zkapi.openanonymity.ai/docs/protocol">[10]</a></p>
</details>

zkAPI 解決的是「誰付的錢」，沒有解決「說了什麼」。存款和提款在鏈上仍然公開；AI 供應商仍然讀得到你送去的每個字。[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi) 第三層，也就是內容本身，就是 Vitalik 這次實驗的重點。

## 回譯能洗掉文筆，洗不掉推理習慣 {#experiment}

第三層的想法很直覺：既然對方可能從文筆認出你，那就在送出前，讓本機模型把你的話重寫一遍。Vitalik 在貼文裡說，寫作風格是很容易被拿來去匿名化的線索，就算其他環節都做對了也一樣，所以這類功能有必要；但它「far from perfect」（離完美很遠）。[[2]](https://x.com/VitalikButerin/status/2132693886770479128)

他的測試方法是這樣：準備 10 位作者的文章，每位作者給一個假名，附上一疊參考文章（README 說每次給辨識者 10 段）；再拿一段經過改寫的新文章，請辨識者判斷它屬於哪個假名。10 選 1，亂猜的命中率是 10%。這樣設計是為了測「認文筆」，不是測 AI 背不背得出名人。每種改寫策略分成約 10 批來考，每批 10 題。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)

改寫策略有好幾種，最主要的是 `chain`（預設值）：偵測語言、翻成中文（原文是中文就翻成英文）、再翻回原本的語言。其他還有只改寫一次的 `simple`、加上中性文風規則的 `chain-style-a`／`chain-style-b`、多繞一種語言的 `chain-double`，以及先抽出語意再重新生成的 `semantic`。[[6]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50)

兩組最關鍵的測試結果差很多：

**第一組：同一段經文的 10 種英文譯本。** 每批裡都是同一段聖經經文、10 種譯本，內容完全一樣，只剩文風不同。這是最乾淨的「純文筆」測試。用本機的 Qwen4 當辨識者，不改寫時命中 47%，經過 `chain` 回譯降到 9%，和亂猜的 10% 差不多。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)

**第二組：現代技術社群的回答。** 來自 Hacker News 和 Stack Overflow，參考文章和測試文章刻意選自不同的討論串，避免靠同一個話題配對。換成 Astra 當辨識者，不管有沒有改寫、用哪種改寫，五種策略的命中率都是 100%（各完成 5 批、50 題）。連較弱的本機 Qwen4，在這組回譯後也還有 70%。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md) 這就是貼文說的「Astra deanonymized everyone (out of a pool of 10 authors)」。[[3]](https://x.com/VitalikButerin/status/2132693890029555786)

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/rewrite-results.svg' | relative_url }}"><img width="1200" height="760" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/rewrite-results.svg' | relative_url }}" alt="10 位作者、10 選 1 的辨識測試。同一段經文的 10 種譯本：本機 Qwen4 不改寫認得 47%，回譯後 9%，接近亂猜的 10%；Astra 不改寫 100%，回譯後仍有 25% 到 28%（部分批次）。現代技術回答：Astra 不論怎麼改寫都是 100%（只跑完一半批次）。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy-mobile" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/rewrite-results-mobile.svg' | relative_url }}"><img width="400" height="1000" decoding="async" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/rewrite-results-mobile.svg' | relative_url }}" alt="10 位作者、10 選 1 的辨識測試。同一段經文的 10 種譯本：本機 Qwen4 不改寫認得 47%，回譯後 9%，接近亂猜的 10%；Astra 不改寫 100%，回譯後仍有 25% 到 28%（部分批次）。現代技術回答：Astra 不論怎麼改寫都是 100%（只跑完一半批次）。" class="img-fluid"></a>
  <figcaption>內容一樣時，回譯能把弱的辨識者壓到亂猜；內容不同時，強的辨識者照樣全中。三組的辨識者、語料和完成批次都不同，只能各自比較，不能疊成一條排名。自製圖表，數字取自 LunarProxy 的 rewriter_stress_tests 結果檔（commit 6be352d）；查核日 2026-12-15。</figcaption>
</figure>

圖裡有一個細節，貼文沒講。貼文說回譯後「AI cannot tell apart different authors' translations of KJV better than random chance」（AI 分辨欽定版聖經各家譯本的能力不比亂猜好）。[[3]](https://x.com/VitalikButerin/status/2132693890029555786) 這句話對本機 Qwen4 成立；換成 Astra，不改寫時 100 題全中，同一組經文回譯後，兩輪部分測試的命中率是 25%（80 題）和 28%（50 題），仍是亂猜的兩倍多。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md) README 自己也把 Astra 的這幾輪標成「directional」（只看方向），因為 zkAPI 金鑰的發放額度和票證狀態中斷了測試。另外，第二則貼文附圖那張表的數字（不改寫 52%、回譯 10%）和 repo 結果檔（47%、9%）不同；從表上「10% (chance)」的標示看，應該也是經文那組測試，但 repo 裡和這組測試有關的兩次提交都找不到這組數字，我無法確認它出自哪一輪。

那 Astra 到底靠什麼認人？測試腳本請 Astra 為猜對的案例附上引文和理由，再把理由歸類。出現最多的五種線索是：[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)

1. 為一個技術選擇辯護時，會講出它的前提、條件或代價。
2. 把話收窄到來源或自己知識撐得住的範圍，例如「我沒看過確認的說法」。
3. 反覆回到熟悉的技術主題和特定詞彙。
4. 解釋細微差異時，先固定相同的部分，再指出唯一改變的地方。
5. 習慣用短短一句加冒號帶出來源、例子或清單。

README 的結論是：這些是論述和推理的習慣，不只是主題或用字。回譯會保留一個人怎麼組織論點、怎麼加但書、怎麼帶出證據。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md) 第三則貼文的說法更白：回譯去不掉「非文風的線索」，例如你會引用哪些知識；他還說，今年他被認出是蟲洞 EIP 的改寫者，也是同一回事。[[3]](https://x.com/VitalikButerin/status/2132693890029555786) 他當時擋住了文字，沒擋住數學和演算法的解釋方式。[[12]](https://cointelegraph.com/news/vitalik-buterin-confirms-ai-identified-his-anonymous-ethereum-proposal-contribution)

## 這個實驗證明了什麼，還沒證明什麼 {#limits}

「10 位作者全被認出」很嚇人，但讀數字前要先看清楚考題。我讀了資料集，有三點要先講。

**第一，這 10 位作者分屬四種語言。** 上一節第二組的現代技術回答裡，英文 4 位、葡萄牙文 2 位、西班牙文 2 位、日文 2 位，資料集每人備有 10 段測試文、15 段參考文。[[15]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests) 而 `chain` 回譯最後會翻回原本的語言，所以語言線索一直都在。我算了一下：辨識者如果只看語言，再在同語言的作者裡亂猜，英文作者猜中機率 1/4，其他語言 1/2，整體期望命中率是 (4×1/4＋6×1/2)÷10＝40%，不是 10%。英文 4 人裡又分成 Hacker News 2 位、Stack Overflow 2 位，連社群也分得出來的話，基準升到 50%。這是我的計算，Astra 的 100% 仍然遠高於它，但「從亂猜的 10% 衝到 100%」的落差沒有表面上那麼大。README 的注意事項也承認，語言、社群、技術主題、程式碼、網址和排版，本來就會在改寫後留下來。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)

**第二，這是「已知 10 人裡挑一個」。** 辨識者手上有每位候選人的參考文章。這和「從幾百萬名網友裡找出你」、或「只憑一段提示詞猜出你的真名」是不同難度的題目。Vitalik 的實驗主要支持第一種。

**第三，Astra 的測試只跑完一部分。** 主題分離語料每種策略只完成前 5 批；README 說後面的批次被 zkAPI 金鑰的發放額度擋住了。[[7]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)

那「從大量網友裡找人」有沒有證據？有一篇獨立研究可以補上。2026 年 2 月，ETH Zurich、Anthropic 等單位的六位研究者發表〈Large-scale online deanonymization with LLMs〉，已收錄於 USENIX Security 2026。他們用三組資料測試：把 Hacker News 帳號對到 LinkedIn 個人頁、在不同 Reddit 電影社群之間配對同一人、把同一位 Reddit 使用者的發文依時間切成兩個假帳號再配回來。摘要的結論是大型語言模型的方法在精確率 90% 時，召回率最高到 68%，最好的非 LLM 方法接近 0%。論文第 4 節把 Hacker News 帳號對到 LinkedIn 的實驗拆開看：候選人 1,000 位時召回率 68.3%，候選池擴大到約 8.9 萬人，仍有 55.2%。[[11]](https://arxiv.org/abs/2602.16800) 候選人多了將近 90 倍，找回的比例只少了約 13 個百分點。

（精確率 90% 的意思是「它說是同一人的配對裡，九成是對的」；召回率 68% 是「真正是同一人的帳號裡，它找回了將近七成」。）

論文裡有一張表特別值得長期用 AI 的人看：在 Reddit 電影社群的實驗裡，兩個帳號共同聊過的電影越多，就越容易被配對。只聊過 1 部共同電影的帳號，精確率 90% 下的召回率只有 3.1%；聊過 10 部以上，升到 48.1%。[[11]](https://arxiv.org/abs/2602.16800)

所以我的讀法是：Vitalik 的實驗規模小，候選只有 10 人、每人都附了參考文，單獨看不足以證明「改寫一定沒用」；但它和論文、和他自己被認出的經驗指向同一個方向。改寫處理的是「怎麼說」，而能認出一個人的線索，大多在「說什麼、怎麼推理」。

## 防誤送機密和匿名，是兩件事 {#guard}

Vitalik 在第四則貼文把話講得很清楚：他認為改寫器作為匿名工具「very insufficient」（非常不足），但如果你只是想避免不小心送出機密資訊，用本機模型在送出前把關是很好的主意。[[4]](https://x.com/VitalikButerin/status/2132693892076318835)

這兩個目標容易被混在一起，差別在於：

- **防誤送機密**：要擋的是特定的東西，例如客戶名單、密碼、內部網址。只要找得到、拿得掉，就算成功。
- **匿名**：要擋的是「把所有片段拼起來能認出你」這件事。單看每一句都不敏感，組合起來就是指紋。

LunarProxy 的程式碼也反映了這個分工。我讀了它的改寫邏輯：送出前，所有系統提示（AI 工具在背景附上的設定，常含使用者的家目錄、工作資料夾、安裝的技能和專案背景）會被整批換成固定的標準版：Claude Code、Codex CLI 等常見工具各有一份精簡版，認不出的工具就改用通用版；[[6]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50)使用者的提問會被改寫；但對話紀錄裡 AI 的回答和工具執行結果，原樣保留、原樣送出。[[8]](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewrite.go)

以下是我依程式碼推論的兩個風險，不是 Vitalik 的說法：

- **工具結果會原樣送出去。** 如果你用程式助手讀了一份檔案或跑了一個指令，那份檔案內容或錯誤訊息裡的路徑、帳號名稱，都會在下一輪原封不動地送到遠端。
- **你自己加的專案規則也一起被拿掉了。** 標準版保留的是工具本身的通用規則；你寫在專案設定裡的「不准動正式環境」「刪檔前要問」這類限制，遠端模型就看不到了。真正的權限控管得放在模型以外的地方做。

還有一點 README 寫得很明白：就算沒開詳細記錄模式，LunarProxy 也會把每次提問的前段印在終端機上，例如 `Request received: "Tell me about dogs ...."`。[[6]](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50) 自己用沒問題；如果有人把它包成服務，又把終端機輸出收進集中的記錄系統，原始問題就會出現在另一個地方。

## 本機模型當主腦，雲端模型當工具 {#local-first}

既然改寫不夠，Vitalik 的建議是換一個架構：如果你要匿名，就在本機跑 qwen4:35b，再讓這個本機模型把更強的模型當成工具呼叫。[[4]](https://x.com/VitalikButerin/status/2132693892076318835)

這和現在大多數人用 AI 的方式剛好相反。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/local-first.svg' | relative_url }}"><img width="1200" height="700" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/local-first.svg' | relative_url }}" alt="左邊是現在常見的做法：雲端大模型當主腦，你的記憶、檔案和工具結果都送上去。右邊是 Vitalik 建議的方向：本機模型當主腦，把雲端強模型當工具呼叫；圖中記憶和私人檔案留在本機、只把切好的子問題經過 LunarProxy 交出去，是作者的延伸。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-lunarproxy-ai-privacy-mobile" href="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/local-first-mobile.svg' | relative_url }}"><img width="400" height="1000" decoding="async" src="{{ '/assets/img/technical/vitalik-lunarproxy-ai-privacy/local-first-mobile.svg' | relative_url }}" alt="左邊是現在常見的做法：雲端大模型當主腦，你的記憶、檔案和工具結果都送上去。右邊是 Vitalik 建議的方向：本機模型當主腦，把雲端強模型當工具呼叫；圖中記憶和私人檔案留在本機、只把切好的子問題經過 LunarProxy 交出去，是作者的延伸。" class="img-fluid"></a>
  <figcaption>差別在「誰看得到全部的你」。左圖是常見用法，右圖的主軸（本機模型主導、強模型當工具）出自 Vitalik 第四則貼文；「留在本機」的範圍和「切成子問題」這一步是我的延伸，貼文沒有細講。自製示意圖；查核日 2026-12-15。</figcaption>
</figure>

現在常見的用法是雲端模型當主腦：它讀你的檔案、記得你的偏好、決定下一步要做什麼。好用，但它看得到全部的你。Vitalik 的方向是倒過來，貼文只寫到「本機模型把強模型當工具呼叫」這一句。照這個方向推下去（以下是我的延伸）：本機模型知道你是誰、掌握記憶和私人文件，由它決定哪些問題需要外包；遠端強模型只看到被切出來的一小塊，看不到整體。

為什麼不乾脆用 TEE，讓雲端在安全區裡處理、連供應商都看不到？第五則貼文的回答很務實：到目前為止，閉源模型都不支援 TEE 推論，只有對企業客戶的有限支援。他直說這很「shameful」（可恥），但這就是現況；既然藏不住請求的內容，次好的辦法是藏住請求的來源，這正是 LunarProxy 在做的事。[[5]](https://x.com/VitalikButerin/status/2132693894207070707)

我同意這個方向，但要說清楚代價。

**硬體不便宜。** Vitalik 今年 4 月寫過他的本機 AI 環境：在 24GB 顯示記憶體的 RTX 5090 筆電上跑 Qwen3.5 35B，每秒約 90 個詞元（token）；他說低於每秒 50 個就慢到不值得用。[[14]](https://vitalik.eth.limo/general/2026/04/02/secure_llms.html) 那篇文章開頭還特別警告，不要以為照抄他的工具就安全，那只是一個起點，不是完成的產品。

**拆解品質決定一切。** 本機模型要夠聰明，才知道哪些資訊可以送、哪些要留；拆得太碎，遠端模型缺少上下文，答案會變差；拆得太粗，等於把指紋整包送出去。這是我的判斷，貼文沒有討論這個取捨。

**拆開的子問題仍可能被拼回來。** 如果所有子問題都從同一條連線、在同一個時段、送到同一家供應商，對方仍有機會把它們串起來。zkAPI 的介紹文也提醒，供應商可以試著用時間點串連不同的對話。[[9]](https://blog.ethereum.org/2026/10/01/introducing-zkapi) 三層要一起做，就是這個原因。

## 如果是我，現在會先做這四件事 {#what-i-do}

LunarProxy 還在很早期的階段，Vitalik 自己說「Still very alpha software!」。[[1]](https://x.com/VitalikButerin/status/2132693883742249316) 我不會建議一般人現在就裝起來當主力。但這次的實驗提醒了幾件今天就能做的事。以下是我的建議：

1. **先問自己要防哪一件事。** 怕把客戶資料或密碼貼給 AI，那是「防誤送」，送出前用本機工具掃一遍、遮掉就有用。怕被認出是誰，那是「匿名」，改寫幫不了太多，要從網路、帳號、內容一起想。
2. **檢查工具結果和背景設定。** 用程式助手時，錯誤訊息、檔案路徑、設定檔內容常常比你打的問題更敏感。把它們當成提問的一部分來看待。
3. **把會組合出身分的情境留在本機。** 單獨問「某個技術怎麼部署」沒什麼；同一個對話裡再加上所在城市、產業、公司規模、正在進行的專案，就可能只剩少數幾個人符合。論文裡共同電影從 1 部變 10 部，召回率就從 3.1% 跳到 48.1%。[[11]](https://arxiv.org/abs/2602.16800)
4. **不把實驗性工具當成保證。** zkAPI 已在主網運作，但它的官方文件自己寫了不抗量子、可信設定由單方完成。[[10]](https://zkapi.openanonymity.ai/docs/protocol) 拿來研究、拿小額試用都好，別放大筆資金，也別把它當成法規上的匿名承諾。

反方的看法也要放進來：多數人用 AI 的主要風險不是被認出身分，而是誤送機密、帳號被盜、或 AI 做錯事。對這些人來說，第 1、2 點比整套匿名架構更實際。

## 文筆可以重寫，思考方式是你自己的 {#closing}

Vitalik 用中文寫、用模型翻譯、再自己修過，還是被認了出來。這次他把同樣的手法拿去測別人的文章，結果也一樣：回譯磨掉了用字，留下了每個人怎麼解釋、怎麼加但書、怎麼帶出證據。

與其在送出前把話洗一遍，不如先想清楚，哪些想法根本不必送出去。

## 參考資料

- **[1]** [Vitalik Buterin（X）：Have been slowly improving lunarproxy lately…（2026-12-15）](https://x.com/VitalikButerin/status/2132693883742249316)
- **[2]** [Vitalik Buterin（X）：The prompt rewriter feature, using local models…（2026-12-15）](https://x.com/VitalikButerin/status/2132693886770479128)
- **[3]** [Vitalik Buterin（X）：The basic summary: English -> Chinese -> English translation…（2026-12-15）](https://x.com/VitalikButerin/status/2132693890029555786)
- **[4]** [Vitalik Buterin（X）：For this reason, I think the concept of a rewriter is very insufficient…（2026-12-15）](https://x.com/VitalikButerin/status/2132693892076318835)
- **[5]** [Vitalik Buterin（X）：For the question "why this and not TEE inference"…（2026-12-15）](https://x.com/VitalikButerin/status/2132693894207070707)
- **[6]** [GitHub：vbuterin/lunarproxy README（commit 6be352d）](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50)
- **[7]** [GitHub：lunarproxy rewriter_stress_tests README（commit 6be352d）](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests/README.md)
- **[8]** [GitHub：lunarproxy rewrite.go（commit 6be352d）](https://github.com/vbuterin/lunarproxy/blob/6be352de07a6f0f75195868c633818182b33ae50/rewrite.go)
- **[9]** [Ethereum Foundation Blog：Introducing zkAPI: private usage credits for any API（2026-10-01）](https://blog.ethereum.org/2026/10/01/introducing-zkapi)
- **[10]** [zkAPI 文件：Protocol](https://zkapi.openanonymity.ai/docs/protocol)
- **[11]** [arXiv：Lermen 等，Large-scale online deanonymization with LLMs（2026）](https://arxiv.org/abs/2602.16800)
- **[12]** [Cointelegraph：Buterin Confirms AI Identified Anonymous Ethereum Proposal Contribution（2026-07-07）](https://cointelegraph.com/news/vitalik-buterin-confirms-ai-identified-his-anonymous-ethereum-proposal-contribution)
- **[13]** [Ethereum Improvement Proposals：EIP-7503 Zero-Knowledge Wormholes](https://eips.ethereum.org/EIPS/eip-7503)
- **[14]** [Vitalik Buterin：My self-sovereign / local / private / secure LLM setup, April 2026](https://vitalik.eth.limo/general/2026/04/02/secure_llms.html)
- **[15]** [GitHub：lunarproxy rewriter_stress_tests 資料與結果檔（commit 6be352d）](https://github.com/vbuterin/lunarproxy/tree/6be352de07a6f0f75195868c633818182b33ae50/rewriter_stress_tests)
