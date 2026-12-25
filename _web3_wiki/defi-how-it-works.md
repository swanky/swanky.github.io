---
layout: wiki-entry
wiki: web3
wiki_id: defi-how-it-works
title: 沒有銀行行員，鏈上的借錢和換幣是誰在處理？
kt: 沒有銀行行員，｜鏈上的借錢和換幣｜是誰在處理？
summary: 換幣靠一池兩種代幣和一條算價公式，借錢靠先押上價值更高的擔保品；利率跟著池子被借走的比例變，擔保不夠時別人可以替你還一部分債、折價拿走擔保品。
description: 從換幣與借錢兩件事，讀懂去中心化金融的三個機制：流動性池與自動造市、超額抵押與清算、隨使用率變動的利率，以及合約漏洞、擔保品被清算、價格來源出錯、放錢進池子可能虧損幾種風險。只講機制，不談收益與平台選擇。
aliases: [DeFi 怎麼運作, 去中心化金融怎麼運作, 流動性池, liquidity pool, 自動造市, 自動化做市商, AMM, automated market maker, 流動性提供者, LP, 超額抵押, over-collateralized, 清算, liquidation, 使用率, utilization, 健康因子, Health Factor, Uniswap, Aave, Compound]
needs: 知道代幣和智能合約是什麼就能讀
prereq: [defi, smart-contract, token]
takeaways:
  - 換幣是和池子換，價格照公式算
  - 借錢先押更多，擔保不夠會被清算
  - 借走的越多，利率越高
category: defi
order: 1
verified: 2026-12-11
permalink: /education/crypto/wiki/defi-how-it-works/
nav_active: education
related: [stablecoin-types, smart-contract-security, oracle-failures, ledger-guarantees, web2-web3-five-questions]
sources:
  - name: "Uniswap v2 官方文件〈How Uniswap works〉"
    url: https://developers.uniswap.org/contracts/v2/concepts/protocol-overview/how-uniswap-works
    note: 2026-12-11 讀取（docs.uniswap.org 舊網址轉址至此）。核對 Uniswap 是建在以太坊上的去中心化交易協定（built on Ethereum）、每個池子由兩種 ERC-20 代幣的存量組成、任何人存入一對代幣就能當流動性提供者、不靠買賣掛單而是自動造市、交易者直接和池子交易、用恆定乘積公式算價且 k 每筆交易後要維持不變或變大、一種被換走時相對價格隨之移動、手續費依池子與版本設定並歸流動性提供者，治理啟用時另可收協定費（protocol fees may apply when enabled through governance）。
  - name: "Uniswap v2 官方文件〈Understanding Returns〉"
    url: https://developers.uniswap.org/contracts/v2/concepts/advanced-topics/understanding-returns
    note: 2026-12-11 讀取。核對提供流動性的人以手續費為報酬；標的價格大幅且持續變動時，相較於單純持有，有虧損的風險（There is a risk of losing money during large and sustained movement in the underlying asset price compared to simply holding an asset）。
  - name: "Aave V3 官方文件 Overview"
    url: https://aave.com/docs/aave-v3/overview
    note: 2026-12-11 讀取。核對存入資產可賺利息並可當擔保借款、部位一律超額抵押（擔保價值必須高於借款）、Health Factor 低於 1 就可被清算、清算人替借款人還一部分債並以折扣取得擔保品（liquidation bonus）、Health Factor 隨擔保與債務價值變動且價格來自預言機、利率隨使用率調整、兩段斜率與最適使用率、超過最適點利率升得更快、存款收益來自借款利息扣除準備係數（reserve factor）。
  - name: "Aave V3 官方文件 Liquidity Pool"
    url: https://aave.com/docs/aave-v3/concepts/liquidity-pool
    note: 2026-12-11 讀取。核對利息依使用率累計、使用率是存入資金中被借走的比例、擔保價值跌破門檻有清算風險。
  - name: "Compound v2 官方文件 Comptroller"
    url: https://docs.compound.xyz/v2/comptroller/
    note: 2026-12-11 讀取（docs.compound.finance 舊網址轉址至此）。核對借款會降低帳戶的借款額度、額度不足（shortfall）的帳戶可被清算（subject to liquidation）、清算人可多拿一部分擔保品當獎勵（liquidation incentive）、單次可清算的比例（close factor）。
  - name: "Compound v2 官方文件首頁"
    url: https://docs.compound.xyz/v2/
    note: 2026-12-11 讀取。核對市場上借出與存入的比例改變時利率會更新。
  - name: "以太坊官方網站〈Decentralized finance (DeFi)〉"
    url: https://ethereum.org/en/defi/
    note: 2026-12-11 讀取。核對去中心化交易所可隨時換幣、出借人把資金放進池子供借款人借、借款不必表明身分而改要擔保品、以太坊上的產品和任何軟體一樣會有錯誤與被攻擊的漏洞、目前仍要信任看得懂程式碼的技術社群成員。
  - name: "以太坊官方文件〈Smart contract security〉"
    url: https://ethereum.org/en/developers/docs/smart-contracts/security/
    note: 2026-12-11 讀取。核對鏈上價格來源可能被操縱，預言機被汙染而送進錯誤資訊時，智能合約會照錯誤的輸入執行。
---
## 白話說

去銀行換外幣，櫃台人員看牌價、收錢、給錢。想借錢，行員會看你的收入再決定。[去中心化金融]({{ '/education/crypto/wiki/defi/' | relative_url }})把這些工作交給放在帳本上的程式，這種程式叫[智能合約]({{ '/education/crypto/wiki/smart-contract/' | relative_url }})。這一條看程式怎麼處理其中三件事：算換幣的價格、檢查借款的擔保、決定利率。

**換幣：和一個池子換。** 池子裡放著兩種[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})，是一些人為了賺手續費放進去的，這些人叫流動性提供者，這種池子叫流動性池。你想用甲幣換乙幣，就把甲幣放進池子，從池子拿走乙幣，不用等另一個人掛單跟你成交。價格由公式決定：乙幣被拿走越多，下一枚乙幣就越貴。這種由程式照公式報價的做法叫自動造市（AMM）。換幣的人要付手續費，這筆錢歸放錢進池子的人。

**借錢：先押上價值更高的東西。** 有人把幣存進借貸池賺利息，想借的人要先存進價值高於借款的幣當擔保，這叫超額抵押。程式用送進來的價格算擔保夠不夠。擔保品跌價、碰到界線，其他人就可以替你還掉一部分債，再用打折的價格拿走你的一部分擔保品，這叫清算（liquidation）。這裡的清算是擔保品被拿去抵債；中央銀行文件把款項實際移轉也叫清算（見[結算]({{ '/education/crypto/wiki/settlement/' | relative_url }})），是另一件事。

**利率：看池子被借走多少。** 池子裡的錢被借走的比例叫使用率。被借走的比例越高，利率越高；有的設計過了某個點會升得更快。存錢的人拿到的利息，來自借款人付的利息，系統先扣下一部分。

## 一個例子

以下數字都是假設，不是任何平台的設定。

你押進價值 150 元的幣，借出 100 元的幣，打算下個月還。之後你押的幣跌到只值 110 元，碰到這個池子訂的界線。不必等到下個月，其他人就可以先替你還一部分債，換走你一部分擔保品，而且拿的價格比市價便宜。你借到的錢還在手上，擔保品卻少了一截，少掉的部分比他替你還的債多。

同一段時間，如果很多人來借，池子剩下的錢變少，借款利率就往上調。你當初借的時候看到的利率，下個月可能已經不同。

## 往深一層

- **換幣的公式**：Uniswap（一套建在[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})上的換幣程式）第二版的官方文件寫，每個池子由兩種代幣的存量組成，用恆定乘積公式算價：兩種存量相乘的積（k），每筆交易後要維持不變或變大。假設池裡有甲、乙各 10 枚，k 是 100。有人放進 10 枚甲，甲變 20 枚，乙只能剩 5 枚，他換到 5 枚乙（不計手續費）。下一個人再放 10 枚甲，甲變 30 枚，乙只能剩約 3.33 枚，他只換到約 1.67 枚。同樣放 10 枚，換到的變少，這就是價格在移動。手續費歸流動性提供者；文件也寫，經治理程序（由有決定權的人決定）開啟後，可以另收一筆歸這套程式本身的費用。
- **借錢的界線**：Aave（一套借貸程式）第三版的文件寫，部位一律超額抵押，系統用一個叫 Health Factor 的數字代表擔保夠不夠，低於 1 就能被清算；清算人替借款人還一部分債，以折扣取得擔保品。這個數字跟著擔保和債務的價值變，價格來自[預言機]({{ '/education/crypto/wiki/oracle/' | relative_url }})。Compound（另一套借貸程式）第二版的文件也寫，額度不足的帳戶可以被清算，清算人可以多拿一部分擔保品當獎勵。
- **利率怎麼變**：Aave 第三版的利率分兩段：使用率低於一個預設的點時，借款利率隨使用率慢慢升；超過那個點，升得更快。存款人的收益來自借款利息，扣掉留給系統的比例。Compound 文件寫，借出和存入的比例一變，利率就更新。

## 容易誤會的地方

- 沒有行員，不代表沒有人。以太坊（一條可以放智能合約的區塊鏈）的官方網站寫，這類產品和任何軟體一樣會有錯誤和漏洞，目前仍得信任看得懂程式碼的人。合約出錯時，池子裡的錢可能被轉走，見[智能合約寫錯了會怎樣]({{ '/education/crypto/wiki/smart-contract-security/' | relative_url }})。
- 價格來源出錯，程式照樣執行。以太坊的安全文件寫，預言機送進錯的價格，合約就照錯的輸入做事。擔保品可能因此被清算，見[裁判也會出錯]({{ '/education/crypto/wiki/oracle-failures/' | relative_url }})。
- 把幣放進換幣池不等於存款。Uniswap 第二版的文件寫，價格大幅而且持續變動時，放錢進池子的人可能比單純拿著那些幣虧錢。
- 利率會變。今天看到的數字，是此刻池子的狀態算出來的，沒有人保證明天一樣。

## 自己查證

- 動手算：池裡甲、乙各 10 枚。第一個人放進 5 枚甲，換到幾枚乙？第二個人再放 5 枚甲呢？兩人換到的一樣多嗎？
- 打開 Aave 第三版 Overview，找「Health Factor falls below 1」和「Interest rates adjust with utilization」兩句。
- （進階）讀 Uniswap 第二版〈How Uniswap works〉，找「constant product formula」。
- （進階）讀 Compound 第二版 Comptroller 頁，找「Liquidation Incentive」。
