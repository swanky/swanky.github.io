---
layout: wiki-entry
wiki: web3
wiki_id: prediction-market-history
title: 從愛荷華電子市場到 Augur、Gnosis，預測市場怎麼走上鏈？
summary: 預測市場比區塊鏈老。早年由大學記帳，後來有人把帳搬上大家都能核對的公開帳本，又有人寫出不同題目都能用的分錢規則。至於誰贏，每一道題仍要自己約定去哪裡對答案。
description: 沿著愛荷華大學的研究市場、Augur 在以太坊上的嘗試、Gnosis 的條件代幣三個例子，看懂今天的預測市場各從前人那裡接手了什麼：誰管帳、誰回報答案、份額怎麼拆開與兌回，以及監管為什麼一路跟著。
aliases: [愛荷華電子市場, Iowa Electronic Markets, IEM, Augur, Gnosis, Conditional Tokens]
plain_title: 還沒有區塊鏈時，人們怎麼記下對選舉的預測？
needs: 先知道區塊鏈是大家能核對的帳本
prereq: [blockchain]
takeaways:
  - 大學早就用選舉題目做研究
  - 不同題目可以共用分錢的規則
  - 共用程式仍要有人提供答案
category: prediction
order: 5
verified: 2026-12-10
permalink: /education/crypto/wiki/prediction-market-history/
nav_active: education
related: [prediction-market, why-on-chain, yes-no-shares, uma-optimistic-oracle]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#chain
    note: 專欄拆開現代市場的配對與記帳，可以和早期大學管理帳戶的方式對照。
sources:
  - name: 愛荷華大學商學院〈Iowa Electronic Markets 常見問題〉
    url: https://iemweb.biz.uiowa.edu/about-iem/faq/
    note: 2026-12-10 讀取，核對研究與教學目的、帳戶 5 到 500 美元、兩封函件的日期與適用的市場
  - name: Fortune〈Augur 上線報導〉（2018-07-09）
    url: https://fortune.com/2018/07/09/augur-coin-crypto-rep-vitalik-buterin/
    note: 媒體報導。2026-12-10 讀取，記載 Augur 在 2015 年募得約 550 萬美元，並於報導當週上線
  - name: "Peterson 等人〈Augur: a decentralized oracle and prediction market platform〉"
    url: https://arxiv.org/abs/1501.01042
    note: Augur 白皮書，2015-01-05 初版。2026-12-10 讀取摘要，核對由代幣持有人押代幣回報結果、可加碼提出異議（2026-12-11 複核：這套流程寫在 2018 年以後的版本摘要，2015 年初版摘要沒有）
  - name: Gnosis〈Conditional Tokens 開發者文件〉
    url: https://gnosis-conditional-tokens.readthedocs.io/en/latest/developer-guide.html
    note: 2026-12-10 讀取，核對五個動作的名稱、題目編號的算法與 ERC-1155 介面
  - name: Polymarket 官方文件〈Positions & Tokens〉（網頁存檔 2026-11-03）
    url: https://web.archive.org/web/20261103220445/https://docs.polymarket.com/concepts/positions-tokens
    note: 依 2026-11 的存檔內容，核對兩種份額以 ERC-1155 餘額記帳
  - name: 美國商品期貨交易委員會（CFTC）新聞稿 8478-22（2022-01-03）
    url: https://www.cftc.gov/PressRoom/PressReleases/8478-22
    note: 2026-12-11 讀取，核對 140 萬美元罰款、未取得指定或註冊的違規事由，以及結束不合規市場的要求
---

## 白話說

想像一張寫著「某人會當選」的憑證。選前有人願意花真錢買，選後能領多少，要看開票結果。這就是這裡說的「合約」：雙方事先約好用什麼結果算錢。

預測市場比區塊鏈老得多。早在一九九二年，美國愛荷華大學辦的研究市場就收到主管機關的函件，讓人用真錢買賣這種選舉合約。當時由校方管帳，還沒有[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這種讓大家一起核對的帳本。後來的兩個團隊各改了不同的環節。

| 誰 | 怎麼做 |
|---|---|
| 愛荷華電子市場 | 校方為了研究和教學辦這個小市場。它在美國主管機關承辦部門發函不追究的條件下運作。 |
| Augur | 這個做預測市場的團隊把帳搬到[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})，一個公開記帳的網路。到期該怎麼付錢，也在這裡[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})。 |
| Gnosis | 這個團隊寫了共用的分錢規則。換一道題，還是可以用同一套程式記下每個人持有哪種憑證。 |

## 一個例子

假設甲題問「週日的路跑賽會因高溫取消嗎」，乙題問「社區圖書館會在年底前重新開放嗎」。第一題要找主辦單位的公告，第二題得看圖書館的公告。答案要分開查，算錢的方法卻可以一樣。

每題都能把一組憑證拆成[「會」和「不會」各一份]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})，答案確定後，猜中的那份才換得到錢。Gnosis 把這些規則寫成程式，讓不同題目都能用。[Polymarket]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) 這個國外預測市場網站就採用這套程式。至於路跑到底有沒有取消，程式仍得等人回報。

## 往深一層

**愛荷華電子市場（Iowa Electronic Markets）。**校方的常見問題寫明，它是為研究與教學而辦的期貨市場，參與者現在約定怎麼買賣，往後再依結果算錢。這裡用的是真錢，每個帳戶只能放 5 到 500 美元。[美國商品期貨交易委員會]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})（CFTC）的部門在 1992 年 2 月 5 日與 1993 年 6 月 18 日各發一封 no-action letter，意思是在函中條件下不追究，適用範圍是它的政治與經濟指標市場。校方同一頁也寫明，這個市場不受 CFTC 監管。

**Augur。**白皮書初版在 2015 年 1 月。後來的版本寫，外面發生了什麼事，由持有該計畫[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})的人回報。回報時要先[押上代幣作擔保]({{ '/education/crypto/wiki/staking-bond/' | relative_url }})，不服的人可以押更多代幣提出異議。依媒體報導，它在 2015 年募得約 550 萬美元，2018 年 7 月上線。

**Gnosis 條件代幣（Conditional Tokens）。**這套照規則記帳和分錢的程式叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})，提供五個動作：`prepareCondition` 登記一道題與指定的回報者，`splitPosition` 拆出份額，`mergePositions` 合併回去，`reportPayouts` 由回報者寫入答案，`redeemPositions` 兌回。題目的編號由回報者、題目代號、結果數三樣算出來，所以換一個回報者就是另一道題。份額採用[編號 ERC-1155 的共用格式]({{ '/education/crypto/wiki/eip-erc/' | relative_url }})，同一份合約能管理多種憑證。

**接棒的人也碰到監管。**2022 年 1 月，CFTC 以未取得指定或註冊為由，命 Polymarket 的營運公司繳 140 萬美元罰款，並結束不合規的市場。

## 容易誤會的地方

- 函件不等於核准。那兩封信只適用特定的研究市場，而這個市場每個帳戶最多只能放 500 美元。
- 上鏈沒有解決「答案誰說了算」。做法換過好幾種：Augur 交給代幣持有人回報，條件代幣（Gnosis 那套程式）交給合約指定的回報者寫入，Polymarket 採用 UMA 團隊設計的[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})，也就是[讓人提出答案、接受異議的程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})。兩種記帳方式可對照[交易寫在哪裡]({{ '/education/crypto/wiki/why-on-chain/' | relative_url }})。

## 自己查證

- 回到路跑和圖書館的例子。如果把查答案的單位換掉，分錢的方法需要改嗎？不用。兩題能共用取回款項的規則，各自仍要指定誰回報結果。
- （進階）打開愛荷華電子市場的常見問題，搜尋 no-action，兩封信的日期和 $5 to $500 都在同一頁。
- （進階）讀 Gnosis 開發者文件，對照上面五個動作的名稱，看 conditionId 是用哪三個參數算的。
- （進階）讀 CFTC 新聞稿 8478-22 的標題與第一段，核對罰款金額和理由。

在台灣，選舉預測資料適合在開票後拿來研究。[讀資料、轉貼與下注各有什麼界線？]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})
