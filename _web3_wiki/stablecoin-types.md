---
layout: wiki-entry
wiki: web3
wiki_id: stablecoin-types
title: 穩定幣都說自己值一美元，它們靠什麼撐住？
summary: 這一條把做法分成三種：發行公司留著等值的資產、借幣的人押進價值更高的擔保品，或號稱靠寫好的程式規則維持；撐不住時，市價會明顯離開一美元，這叫脫鉤。
description: 用 USDC、USDT、DAI／USDS 與 2022 年的 TerraUSD，比較穩定幣撐住一美元的三種做法：發行公司留準備資產、超額抵押、演算法，並解釋脫鉤是什麼、價格怎麼被拉回來。只講機制，不做投資建議。
aliases: [穩定幣種類, 穩定幣怎麼維持一美元, 準備資產, 儲備, 法幣儲備, 法幣擔保, fiat-backed, 超額抵押穩定幣, 加密資產抵押, crypto-collateralized, 演算法穩定幣, 算法穩定幣, algorithmic stablecoin, 脫鉤, depeg, USDT, Tether, DAI, USDS, Sky, MakerDAO, TerraUSD, UST, LUNA]
needs: 知道穩定幣是什麼就能讀
prereq: [stablecoin, smart-contract]
takeaways:
  - 三種撐法：留準備、押更多、號稱靠演算法
  - 脫鉤是市價明顯離開一美元
  - 「一比一」要看誰能換、拿什麼換
category: defi
order: 2
verified: 2026-12-11
permalink: /education/crypto/wiki/stablecoin-types/
nav_active: education
related: [stablecoin-usdc, defi-how-it-works, is-one-coin-one-dollar, smart-contract-security, oracle-failures]
sources:
  - name: "Circle〈USDC Terms〉"
    url: https://www.circle.com/legal/usdc-terms
    note: 2026-12-11 讀取（頁面標示 2026-10-15 更新）。核對 USDC 由等額美元計價資產全額支持、放在與 Circle 公司資金分開的帳戶、Circle 承諾以 1 枚 USDC 兌回 1 美元、只有 User Type A 能直接向 Circle 兌回。
  - name: "Tether〈Terms of Service〉"
    url: https://tether.to/en/legal/
    note: 2026-12-11 讀取（頁面標示 2026-02-26 更新）。核對每枚流通中的 Tether 代幣由等於其面額的資產（Reserves）百分之百支持、準備（Reserves）由現金、約當現金與其他資產組成並可能包含來自關係企業的應收貸款與其他資產（may include loan receivables and other assets from Affiliates）、要成為 Tether 驗證過的客戶才能請 Tether 發行或兌回、兌回有最低金額與其他要求、兌回價為每枚一單位法幣並在適用時扣除費用（less fees, where applicable）、Tether 代幣不由任何政府支持，也不受 Tether 或其關係企業提供的任何保險保護。
  - name: "Sky 協定開發者文件〈Vat〉"
    url: https://developers.skyeco.com/protocol/core/vat/
    note: 2026-12-11 讀取（原 MakerDAO 文件網址 docs.makerdao.com 現轉址至 developers.skyeco.com）。核對金庫（Vault）記錄被鎖住的擔保品與債務、draw 是增加金庫債務並產生 DAI、spot 是加了安全邊際的擔保品價格，即每單位擔保品最多可產生多少穩定幣。
  - name: "Sky 協定開發者文件〈Spot〉"
    url: https://developers.skyeco.com/protocol/core/spot/
    note: 2026-12-11 讀取。核對擔保品價格除以清算比率（mat）得到 spot、spot 的價格資料來自一組受信任的預言機、這些價格來源失靈時可能鑄出沒有擔保的 DAI 或讓安全的金庫被不公平地清算、par 是 DAI 對參考資產的價值（例如每枚 DAI 1 美元）。
  - name: "Sky 協定開發者文件〈Collateral Liquidation〉"
    url: https://developers.skyeco.com/protocol/vaults/collateral-liquidation/
    note: 2026-12-11 讀取。核對清算是把擔保不足的金庫中的擔保品自動移轉、隨即開拍賣把擔保品換成 DAI、起拍價讀自預言機、每種擔保品各有清算罰金。
  - name: "Sky 協定開發者文件〈USDS〉"
    url: https://developers.skyeco.com/protocol/tokens/usds/
    note: 2026-12-11 讀取。核對 DAI 與 USDS 可經轉換合約以固定 1 比 1 互換、不收費；USDS 代幣合約設計成可升級（designed with upgradeability in mind）。
  - name: "Sky 官方部落格〈What Is USDS? Sky Protocol's Native Stablecoin〉"
    url: https://sky.money/blog/what-is-usds
    note: 2026-12-11 讀取（2026-06-12 發表，Sky 官方部落格自述）。核對 USDS 以 1.00 美元為目標、每枚 USDS 由價值高於流通量的協定擔保品支持、擔保品分八類且穩定幣（USDC、USDT、PYUSD）是「The largest component」（文內標示資料日期 2026-06-12，占比會變動）、任何人可透過 PSM 以 1 比 1 在 USDS 與 USDC 間互換、市價低於 1 美元時買進並經 PSM 換回可賺價差而把價格拉回、市價高於 1 美元時任何人可經 PSM 以 1 比 1 用 USDC 新鑄 USDS、金庫使用者也能押擔保品鑄出 USDS、營運 sky.money 介面的 Skybase International 不保證任何收益、報酬或協定表現。
  - name: "美國證券交易委員會（SEC）新聞稿 2023-32"
    url: https://www.sec.gov/newsroom/press-releases/2023-32
    note: 2026-12-11 讀取（2023-02-16 發布）。核對標題「SEC Charges Terraform and CEO Do Kwon with Defrauding Investors in Crypto Schemes」、UST 被稱為演算法穩定幣、號稱靠著可與被告發行的 LUNA 互換來維持與美元掛鉤（supposedly maintained its peg to the U.S. dollar by being interchangeable for … LUNA）、2022 年 5 月 UST 與美元脫鉤且它和姊妹代幣的價格跌到接近零、SEC 指控被告在 UST 的穩定性上誤導投資人、SEC 執法部門主管 Gurbir S. Grewal 稱其價格由被告控制而非程式。此為起訴時的指控。
  - name: "美國證券交易委員會（SEC）新聞稿 2024-73"
    url: https://www.sec.gov/newsroom/press-releases/2024-73
    note: 2026-12-11 讀取（2024-06-13 發布）。核對標題「Terraform and Kwon to Pay $4.5 Billion Following Fraud Verdict」、2024 年 4 月 5 日陪審團一致認定 Terraform 與 Kwon 須為證券詐欺負責（a jury unanimously found Terraform and Kwon liable for securities fraud）、新聞稿首句寫兩者同意支付超過 45 億美元（agreed to pay more than $4.5 billion following a unanimous jury verdict）、Terraform 的款項透過其破產清理計畫處理並待法院核准、新聞稿稱審判揭露被告就 UST 的穩定性對投資人說謊。本頁只查了 SEC 這件訴訟，沒有查其他程序。
---
## 白話說

遊樂園的儲值卡，卡上的一百元能買一百元的東西，因為樂園答應收。[穩定幣]({{ '/education/crypto/wiki/stablecoin/' | relative_url }})說自己一枚值一美元，也得有東西撐著。這一條把常見的做法分成三種。

**第一種：公司留著等值的資產。** 發一枚，公司就留下等值一美元的資產，這些資產叫準備（也有人叫儲備）；公司答應讓符合資格的人拿幣換回美元。USDC 和 USDT 的條款都這樣寫。USDC 的兌回條件見[一枚 USDC 今天能換回一美元嗎]({{ '/education/crypto/wiki/stablecoin-usdc/' | relative_url }})。USDT 由 Tether 這家公司發行，它的條款寫，準備由現金、約當現金（很快能換成現金的資產）和其他資產組成，可能包含來自關係企業的應收貸款等資產。要先成為 Tether 驗證過的客戶才能直接兌回，有最低金額等要求，適用時要扣費用。USDT 沒有任何政府擔保，Tether 和它的關係企業也沒有替它保險。

**第二種：押進價值更高的擔保品。** 有人把資產鎖進一個[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})，依擔保品的價值借出新的穩定幣，這筆是他欠的債。能借多少，程式用打過折的擔保品價格計算，所以擔保品要比借出的幣值錢。擔保品跌到不夠，就會被拿去拍賣抵債，這一步叫清算（liquidation）。DAI 和 USDS 都出自 Sky 這套系統，用的是這種做法。

**第三種：號稱靠演算法撐住。** 演算法是一套寫好的計算規則。這類被稱為演算法穩定幣，下面的例子講其中一種：2022 年價格跌到接近零的 TerraUSD（UST）。

不管哪一種，市場上的成交價都可能明顯離開一美元，這叫脫鉤。

## 一個例子

2022 年 5 月，UST 脫鉤。美國證券交易委員會（SEC，管證券市場的政府機關）隔年 2 月起訴發行公司 Terraform Labs 與執行長，新聞稿寫：UST 被稱為「演算法穩定幣」，號稱靠著能和被告發行的另一種幣 LUNA 互換，讓價格跟著美元（掛鉤）；脫鉤之後，UST 和它的姊妹幣價格跌到接近零。SEC 指控被告在 UST 的穩定性上誤導投資人，SEC 執法部門主管在新聞稿裡說，它的價格其實由被告控制，不是由程式。以上是 SEC 起訴時的指控。

SEC 在 2024 年 6 月的另一份新聞稿寫了後續：同年 4 月 5 日，陪審團一致認定 Terraform 與執行長要為證券詐欺負責，新聞稿寫兩者同意支付超過 45 億美元。本頁只查了 SEC 這件訴訟，沒有查其他程序的結果。

## 往深一層

- **超額抵押怎麼算**：Sky 的開發者文件寫，每個金庫（Vault，一筆借款在程式裡的帳）記著鎖住的擔保品和債務，借出時增加債務、產生 DAI。系統把擔保品價格除以一個清算比率，得到「每單位擔保品最多能產生多少穩定幣」。擔保不足的金庫，擔保品會自動移走、開拍賣換回 DAI，並收清算罰金。價格資料來自一組受信任的[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})；文件也寫，這些價格來源失靈時，可能有人借出沒有擔保的 DAI，或擔保足夠的金庫被不公平地清算。
- **DAI 和 USDS**：文件寫，兩者可以經一個轉換合約以 1 比 1 互換，不收費。文件說明 DAI 的參考價值時，舉的例子是每枚 1 美元；Sky 的部落格寫 USDS 以 1.00 美元為目標。
- **現在押的是什麼**：Sky 的部落格自述，USDS 的擔保品價值高於流通量，分成八類；依文內 2026 年 6 月 12 日的資料，最大一類是 USDC、USDT、PYUSD 等穩定幣。占比會變，要看當下的數字。這是 Sky 自己的說法，也說明在那個時點，第二種有一大部分靠別的穩定幣撐。
- **價格怎麼被拉回**：同一篇寫，任何人都能透過一個叫 PSM 的合約，用 1 比 1 在 USDS 和 USDC 之間互換。USDS 市價低於一美元時，有人便宜買進再換成 USDC 賺價差；高於一美元時，有人用 USDC 新換出 USDS 賣掉。這些交易會把價格推回一美元附近。

## 容易誤會的地方

- 第一種的「一比一兌回」只對特定客戶：USDC 要有 Circle Mint 帳戶，USDT 要是 Tether 驗證過的客戶。其他人要賣給市場，拿到多少看當下有人出多少。
- 超額抵押防的是擔保品跌價。合約寫錯、價格資料出錯，是另外的風險。Sky 的文件也寫，USDS 的代幣合約設計成可以升級，也就是有人能改它，見[智能合約寫錯了會怎樣]({{ '/education/crypto/wiki/smart-contract-security/' | relative_url }})。
- 「擔保品價值高於流通量」是 Sky 自己的揭露。同一篇文章也寫，營運 sky.money 網站的公司不保證任何收益或這套系統的表現。

## 自己查證

- 動手算：一個金庫鎖了價值 150 美元的擔保品（假設數字）。如果規定擔保品價值要是債務的 1.5 倍，最多能借出多少穩定幣？擔保品跌到 120 美元時，還夠嗎？
- 打開 SEC 新聞稿 2023-32，找「depegged」那一句，看日期。
- （進階）讀 Tether 的〈Terms of Service〉，找「verified customer」。
- （進階）讀 Sky 開發者文件〈Spot〉，找「par」的說明。
