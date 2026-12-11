---
layout: wiki-entry
wiki: web3
wiki_id: tie-rules
title: 四比四平手，這一題算誰贏？答案早就寫在規則裡
summary: 題目的標題只是簡稱；算進哪些席次、平手怎麼處理，都寫在標題下面那段規則裡，而且是開票前就寫好的。
description: 同一場選舉的兩道席次題，一道算全台二十二個縣市，一道只算九個市，後者開出四比四。用這個例子說明為什麼要先讀採計範圍與平手條款，以及規則還替哪些例外留了出口。
aliases: [平手條款, 同額席次, Tie-breaker]
needs: 知道平手是什麼就能讀
prereq:
takeaways:
  - 先看題目算哪些地方，再數席次
  - 同樣的票數，規則決定這題怎麼判
  - 席次平手和兩個答案都不適用是兩回事
category: prediction
order: 16
verified: 2026-12-10
permalink: /education/crypto/wiki/tie-rules/
nav_active: education
related: [uma-optimistic-oracle, oracle-failures, hit-rate-scorecard, yes-no-shares, taiwan-legal-boundary]
deep:
  - title: 專欄：台灣 22 縣市選舉，預測市場準不準
    url: /technical/taiwan-election-polymarket-scorecard/#tie
    note: 列出全台與九個市的席次算法，以及遇到平手時適用的條款。
sources:
  - name: Polymarket 官方文件〈Resolution〉（Wayback Machine 2026-11-03 存檔）
    url: https://web.archive.org/web/20261103220443/https://docs.polymarket.com/concepts/resolution
    note: 2026-12-10 讀取存檔（原網址在查核環境打不開，依存檔內容）。核對了規則要寫明判定來源、截止時間與例外情形，「標題描述問題、規則決定怎麼結案」這句話，補充說明的限制，以及兩邊都不適用時每份兌回 0.5 美元。這份文件沒有寫個別題目的平手條款。
  - name: UMA 改進提案 UMIP-107（YES_OR_NO_QUERY）
    url: https://github.com/UMAprotocol/UMIPs/blob/master/UMIPs/umip-107.md
    note: 2026-12-10 讀取。核對了無法判定時回傳的 p3 值預設為 0.5。個別市場題目是否採用這個格式未核對。
  - name: 中央選舉委員會，審定 115 年直轄市長、縣（市）長等選舉當選人名單
    url: https://web.cec.gov.tw/central/article/66575
    note: 2026-12-10 讀取，核對了公告標題。各市由誰當選以這份名單為準。
---
## 白話說

運動會算總冠軍，兩個班的金牌一樣多。接下來要比什麼？如果賽前規章寫「比銀牌」，就拿出銀牌紀錄。等成績公布才提議比銅牌，等於賽後才換掉評分規則。

選舉也會遇到這種問題。假設一道題問「九個市裡，哪個政黨贏得最多市長席次？」一個市選出一位市長，贏一個市就算一席。開完票，兩邊各拿四席，另一席由沒有加入政黨的人拿下。要判這道題誰贏，得看題目在開票前約好了什麼。每道題的標題下面都有一段規則，其中兩件事要先找：哪些席次算進去，兩邊一樣多時怎麼辦。

## 一個例子

2026 年台灣地方選舉，國外[預測市場平台]({{ '/education/crypto/wiki/prediction-platforms/' | relative_url }}) Polymarket 讓人用錢表示自己看好哪個結果。當時有兩道看起來很像的題目。一道算全台 22 個縣市長，兩邊贏的席次不同，數完就能分高下。另一道只算六個直轄市，加上基隆市、新竹市和嘉義市，數出來就是前面那個四比四。

[專欄抄錄的平手條款]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#tie)寫的是：如果並列最多席，就比較政黨的英文名稱，照字母順序排在前面的算贏。這行字只決定題目的答案，各市選出來的市長照舊。條款來自專欄作者抄錄的公開規則，本條目沒有另外核對原文，也沒有查平台最後採用了哪個答案。

## 往深一層

**規則要交代三件事。**依 Polymarket 的文件，每道題的規則會寫明判定來源（看哪份公告或哪個網站）、截止時間，以及例外情形怎麼處理。平手條款屬於第三種。文件裡有一句提醒：標題描述問題，規則才決定怎麼結案。

**例外不只平手。**[專欄記下的縣市長題規則]({{ '/technical/taiwan-election-polymarket-scorecard/' | relative_url }}#resolve)還有一條：對結果有歧義時，只看中央選舉委員會公布的正式結果。這一條同樣是專欄的抄錄。

**兩邊都不適用時的出口。**文件列了一種少見的結果：兩個答案都不適用，無論原先選哪邊，最後都照一半來算（五五結案），[每一份]({{ '/education/crypto/wiki/yes-no-shares/' | relative_url }})兌回 0.5 美元。提供答案判定系統的 [UMA]({{ '/education/crypto/wiki/who-is-who/' | relative_url }})，也在是非題的提問規格 UMIP-107 裡替「無法判定」留了一格。這一格叫 p3，程式預設回傳 0.5；個別題目是否採用這個格式，本條目沒有核對。

**事後補充有限制。**交易開始後如果遇到沒料到的情況，平台可以發布補充說明。文件寫明補充不能改變題目的原意，會公布在[區塊鏈]({{ '/education/crypto/wiki/blockchain/' | relative_url }})這本公開帳上，投票的人判斷爭議時要納入考量。

## 容易誤會的地方

- 字母排序只決定這道題的歸屬，兩邊各四席的事實不變。
- 範圍不同就是兩道題。只看標題的人，會以為兩題問的是同一件事。
- 有人對席次題的答案有異議時，[判定程序]({{ '/education/crypto/wiki/uma-optimistic-oracle/' | relative_url }})比對的是當初寫下的規則，不比誰的算法比較合理。規則如果寫得含糊，爭議就容易發生，見[裁判也會出錯]({{ '/education/crypto/wiki/oracle-failures/' | relative_url }})。
- 做[縣市長命中率成績單]({{ '/education/crypto/wiki/hit-rate-scorecard/' | relative_url }})時刻意不採計席次題，因為它和各縣市的結果連動，會重複計分。

## 自己查證

- 從中選會公告的當選人名單找出六都加基隆市、新竹市、嘉義市這九個市的當選人，再對照候選人登記的政黨，自己數各方各拿幾席。
- （進階）讀 Polymarket 文件〈Resolution〉的存檔，找「Edge cases」和「Unknown/50-50」兩處。
- （進階）打開 UMIP-107，找 p3 的說明與預設值。

## 在台灣

這兩道題是用來說明「先讀規則」的教材。用網路拿選舉結果賭財物在台灣會觸法，見[在台灣只能看、不能玩]({{ '/education/crypto/wiki/taiwan-legal-boundary/' | relative_url }})。
