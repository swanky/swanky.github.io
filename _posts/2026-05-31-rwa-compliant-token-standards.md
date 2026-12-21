---
title: "合規型代幣標準：ERC-3643 與 ERC-1404 的設計哲學"
date: 2026-05-31 00:01:00 +0800
last_modified_at: 2026-12-19
categories: [technical]
layout: article
cover_image: /assets/img/rwa/rwa-compliant-token-standards.svg
og_image: /assets/img/rwa/rwa-compliant-token-standards-og.jpg
hero_image: true
seo_title: ERC-3643 vs ERC-1404 設計哲學｜合規型代幣標準與 CMTAT 解析
description: "比較 ERC-3643 與 ERC-1404 怎麼檢查轉帳，用 CMTAT 的不同版本看懂身分驗證、限制代碼與外接規則的差別。"
keywords: ERC-3643,ERC-1404,CMTAT,合規型代幣,證券代幣標準,RWA,T-REX,RuleEngine,ONCHAINID,智能合約,區塊鏈,史旺基
cover_alt: "黑底封面寫著「合規型代幣標準」，以兩欄對照 ERC-1404 與 ERC-3643。"
cta_context: technical
tags: ["ERC-3643", "ERC-1404"]
mid_cta: false  # 小標由 ### 改 ## 後 h2 變多；不在舊文中段新增 CTA
---

這是我 RWA 系列裡技術含量最高的一篇，寫給正在評估證券代幣架構的工程師與技術主管。如果你還不熟悉 RWA 標準的整體脈絡，建議先讀 [〈RWA 代幣化標準演進史〉]({{ '/technical/rwa-standards-evolution/' | relative_url }})，再回來看這篇的設計細節。

假設帳戶裡有 100 枚代幣，其中 40 枚已凍結。你想轉出 70 枚，錢包能在送出交易前告訴你，剩下能動用的只有 60 枚嗎？如果你改轉 50 枚，收款人卻還沒通過客戶身分查核（KYC），又由誰擋下這一筆？

把現實世界資產（Real World Assets，RWA）做成代幣時，**誰能收、能轉多少、怎麼讓人知道被拒絕的原因**，是三個不同的問題。

<div class="article-tldr"><span class="article-tldr-label">30 秒結論</span>
<ul>
<li>想讓錢包說明轉帳被拒絕的原因，可以用 ERC-1404 查限制代碼，再把代碼換成文字。</li>
<li>想讓多種代幣共用投資人身分，可以評估 ERC-3643。各種代幣接受哪些資格，仍要分別確認。</li>
<li>評估 CMTAT 時，先查版本、部署方式和外接規則。用同一筆轉帳，比對錢包預查與合約執行的結果。</li>
</ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">誰能收，誰來擋？</span>
      <ol class="article-toc-items">
        <li><a href="#一簡化派erc-1404-的極簡主義">ERC-1404 怎麼說明拒絕原因</a></li>
        <li><a href="#二整合派erc-3643-的完整框架">ERC-3643 怎麼檢查身分</a></li>
        <li><a href="#三一張表看懂兩派取捨">兩套標準的比較表</a></li>
      </ol>
    </li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿一筆轉帳來驗收</span>
      <ol class="article-toc-items">
        <li><a href="#四cmtat-的解法不選邊站">CMTAT 能告訴錢包什麼</a></li>
        <li><a href="#五所以該怎麼選">按需求選擇標準</a></li>
        <li><a href="#結語">用兩個帳戶核對結果</a></li>
      </ol>
    </li>
  </ol>
</nav>

## 一、簡化派：ERC-1404 的極簡主義

2018 年提出的 [ERC-1404 草案](https://github.com/ethereum/EIPs/issues/1404) 在 ERC-20 的基本轉帳功能上加了兩個函數。第一個用來查有沒有轉帳限制，第二個把限制代碼翻成文字。

```solidity
interface IERC1404 {
    function detectTransferRestriction(address from, address to, uint256 value)
        external view returns (uint8);          // 0 = 放行，非 0 = 拒絕碼

    function messageForTransferRestriction(uint8 restrictionCode)
        external view returns (string memory);  // 把拒絕碼轉成人類可讀訊息
}
```

草案讓發行人決定具體規則，像是查收款人是否在名單上，或檢查代幣是否還在鎖定期。**它也規定檢查的時機。** 直接轉帳（`transfer`）和代人轉帳（`transferFrom`）都須在執行時評估 `detectTransferRestriction`，若回傳非零代碼，交易應撤銷。

錢包可以事先查詢，再把被擋的原因顯示給使用者。能看到多少資訊，取決於合約提供的訊息和錢包有沒有接上這兩個函數。至於誰負責認證投資人、認證何時失效，草案留給發行人設計。

## 二、整合派：ERC-3643 的完整框架

[ERC-3643（T-REX）](https://eips.ethereum.org/EIPS/eip-3643) 把鏈上身分驗證納入規格。讀它的轉帳流程，可以先認識六個角色。

| 合約 | 角色 |
|---|---|
| Token | ERC-20 相容代幣，執行一般轉帳前檢查身分與合規規則 |
| Identity Registry (IR) | 合格投資人的鏈上身分入口 |
| IR Storage | 身分資料儲存（可跨代幣共用） |
| Claim Topics Registry | 定義此代幣需要哪些聲明（KYC、合格投資人…） |
| Trusted Issuers Registry | 定義哪些聲明發行者可信 |
| Modular Compliance | 可插拔的合規模組（國別、持倉上限…） |

回到開頭那筆 50 枚的轉帳。假設代幣要求收款人通過 KYC，身分登記合約的 `isVerified` 會檢查收款地址連到的鏈上身分，確認它具有指定的資格聲明（claim），且簽發者受信任。通過這一關，合規合約的 `canTransfer` 還要檢查這筆交易會不會讓持有人數或個人持倉超過上限。

兩種檢查分開，差別在[增發和強制移轉](https://eips.ethereum.org/EIPS/eip-3643#transfer)時特別清楚。規格要求 `mint` 和 `forcedTransfer` 仍要驗收款人身分，但略過一般轉帳的合規規則。不同代幣也可以[共用身分資料](https://eips.ethereum.org/EIPS/eip-3643#identity-registry-storage-interface)，各自指定接受哪些資格聲明與簽發者。

如果打算直接採用現成程式碼，還得逐檔核對授權。以 Tokeny 的 T-REX 4.2.0-beta2 為例，[代幣合約](https://github.com/TokenySolutions/T-REX/blob/4.2.0-beta2/contracts/token/Token.sol#L43-L51)列出專有授權或 GPL 第三版，[國別許可模組](https://github.com/TokenySolutions/T-REX/blob/4.2.0-beta2/contracts/compliance/modular/modules/CountryAllowModule.sol#L63-L66)另有 CC BY-NC 4.0 的註記。這些條款屬於具體實作，選用 ERC-3643 規格時，仍可自行實作。

## 三、一張表看懂兩派取捨

| 維度 | ERC-1404（簡化派） | ERC-3643（整合派） |
|---|---|---|
| 介面範圍 | 在 ERC-20 上加兩個函數 | 涵蓋代幣、鏈上身分與合規合約 |
| 一般轉帳 | 執行時檢查限制代碼 | 驗證收款人身分、轉帳狀態與合規規則 |
| 事先查詢 | 可查限制代碼及說明 | 合規合約回覆是否符合規則，身分另驗 |
| 資格聲明與簽章 | 發行人自行設計 | 依指定的聲明類型與可信簽發者查驗 |
| 跨代幣共用 | 未規定共用方式 | 可共用身分資料，各自訂資格 |
| 評估執行成本 | 看限制函數要查多少資料 | 還要看身分查驗和啟用的規則模組 |
| 適用場景 | 輕量受限代幣、特殊規則 | 機構級 RWA、跨機構 KYC |

要比較鏈上執行成本（gas），建議兩邊用相同的轉帳條件，分別量一次放行、一次拒絕。光數函數呼叫次數，無法算出各自實際讀寫多少資料。

<h2 id="四cmtat-的解法不選邊站">四、同樣叫 CMTAT，能查到的資訊卻不同</h2>

資本市場與技術協會（Capital Markets and Technology Association，CMTA）推出的 CMTA Token（CMTAT），可以拿來看「支援標準」這句話有多容易誤讀。光問版本號還不夠，得再問一句，**鏈上部署的是哪一款合約？**

以 [CMTAT v3.0.0 的支援表](https://github.com/CMTA/CMTAT/blob/v3.0.0/README.md#cmtat-version-support)為例。一般獨立部署版（Standalone）提供 ERC-1404 的查詢函數和部分 ERC-3643 功能，沒有內建 ERC-3643 要求的鏈上身分系統。同版的[許可名單款（Allowlist）](https://github.com/CMTA/CMTAT/blob/v3.0.0/README.md#allowlist)由代幣合約自己管理名單，沒有 ERC-1404 介面，也不能外接規則引擎（RuleEngine）。

### 轉 70 枚，兩種問法各會得到什麼？

用 v3.0.0 一般獨立部署版，照原始碼推算開頭的例子。轉出方有 100 枚，其中 40 枚凍結，能用的只剩 60 枚。

- 問「能不能轉」時，[`canTransfer`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/1_CMTATBaseRuleEngine.sol#L99-L109) 會先[檢查可用餘額](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/internal/ERC20EnforcementModuleInternal.sol#L99-L108)。70 大於 60，回傳 `false`。
- 問「哪一條限制擋下來」時，[`detectTransferRestriction`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/2_CMTATBaseERC1404.sol#L76-L89) 會回傳[可用餘額不足的代碼](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/interfaces/tokenization/draft-IERC1404.sol#L47-L55)。錢包可以[查到原因](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/2_CMTATBaseERC1404.sol#L32-L39)，但要顯示還能轉幾枚，得另查餘額與凍結數量。

改轉 50 枚，通過內部檢查後，如果有外接規則引擎，前者會呼叫引擎的 [`canTransfer`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/wrapper/extensions/ValidationModule/ValidationModuleRuleEngine.sol#L114-L125)，後者則呼叫 [`detectTransferRestriction`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/wrapper/extensions/ValidationModule/ValidationModuleERC1404.sol#L95-L109)。兩者走不同的程式路徑。真正[執行轉帳](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/0_CMTATBaseCommon.sol#L91-L113)時，合約還會經由 [`_checkTransferred`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/1_CMTATBaseRuleEngine.sol#L137-L140) 呼叫引擎的 [`transferred`](https://github.com/CMTA/CMTAT/blob/v3.0.0/contracts/modules/wrapper/extensions/ValidationModule/ValidationModuleRuleEngine.sol#L128-L142)。如果你要求收款人通過 KYC，驗收時要看這三條路徑能否一致擋下不合格的收款人。

### ERC-7943 從哪一版開始？

依 [CMTA 公告](https://cmta.ch/news-articles/cmtat-solidity-implementation-adds-support-for-erc-7943-standard)和 [v3.2.0 發行紀錄](https://github.com/CMTA/CMTAT/releases/tag/v3.2.0)，CMTAT 的 Solidity 實作到 **v3.2.0** 才加入 ERC-7943（Universal RWA，簡稱 uRWA）支援。這套[共用介面](https://eips.ethereum.org/EIPS/eip-7943)涵蓋轉帳資格、凍結和強制移轉。[v3.3.0 的變更紀錄](https://github.com/CMTA/CMTAT/blob/v3.3.0/CHANGELOG.md#330---2026-11-04)又把查詢帳戶能否交易的 `canTransact` 拆成 `canSend` 和 `canReceive`。錢包若還沿用舊問法，升版時得一起改。

機構案例也要分清楚能證明什麼。[瑞銀（UBS）公告](https://www.ubs.com/global/en/media/display-page-ndp/en-20241101-first-tokenized-investment-fund.html)證實它在 2024 年推出代幣化基金 uMINT。[CMTA 的案例說明](https://github.com/CMTA/CMTAT/blob/v3.0.0/README.md#tokenized-market-funds)補充，這項基金的合約用了 CMTAT 程式碼。這兩份資料沒有交代它採用哪一版、是否外接 ERC-3643 身分系統，也無法據此推算整個市場的採用率。

## 五、所以該怎麼選？

我的建議是從你要驗收的功能開始。

- **既有系統已能判斷資格，錢包需要顯示拒絕原因**，可先評估 ERC-1404，確認代人轉帳也會執行限制。
- **多種代幣需要共用投資人的鏈上身分**，可評估 ERC-3643。先列出各自接受的簽發者與資格，看看能共用到哪一層。
- **想獨立調整轉帳規則**，可評估支援 RuleEngine 的 CMTAT 合約。記下版本、部署款式和引擎地址，連同實際採用的模組一起核對授權。

## 結語

拿同一對測試帳戶，把條件一次改一項。先轉 70 枚看餘額限制，再轉 50 枚看收款資格，最後讓收款人取得資格再試一次。**每次都比對錢包預先顯示的結果和合約實際執行的結果。** 兩邊答得一樣，你才知道使用者看到的理由，能不能解釋這一筆交易。

> 2026 年 12 月 19 日核對原始碼與官方文件，修正 ERC-1404 的檢查時機、CMTAT 支援 ERC-7943 的版本及機構案例。文中數字是推算範例，未在鏈上送出交易。

延伸閱讀本系列：[〈RWA 是什麼〉]({{ '/technical/rwa-tokenization-overview/' | relative_url }})、[〈標準演進史〉]({{ '/technical/rwa-standards-evolution/' | relative_url }})、[〈債券代幣化〉]({{ '/technical/rwa-bond-tokenization/' | relative_url }})。

> 需要為團隊深入解析 RWA 技術架構或 Web3 標準？歡迎了解我的 [技術顧問服務]({{ '/technical/' | relative_url }}) 與 [Web3 企業內訓]({{ '/education/crypto/' | relative_url }})。
