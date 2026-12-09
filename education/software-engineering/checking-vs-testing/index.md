---
layout: se-diagram
title: 分清檢查和測試，才知道哪些該交給機器
seo_title: "Checking vs. Testing：檢查與測試的差別，哪些該自動化"
description: "看懂「檢查」和「測試」的差別：能明確判定的交給機器每次跑，需要判斷與探索的留給人，自動測試全綠也不再等於測過了。"
keywords: 檢查與測試, checking vs testing, Michael Bolton, 自動化測試, 探索式測試, 回歸測試, 軟體測試入門
permalink: /education/software-engineering/checking-vs-testing/
nav_active: education
use_ai_learn: true
use_glightbox: true
se_slug: checking-vs-testing
breadcrumbs:
  - name: 主頁
    url: /
  - name: 教育訓練
    url: /education/
  - name: 軟體工程學習分享
    url: /education/software-engineering/
  - name: 分清檢查和測試，才知道哪些該交給機器
    url: /education/software-engineering/checking-vs-testing/
lead: "每次上線前，有人照著清單把功能點一遍，全部打勾，大家就說「測過了」。可是上線後出事的，往往是清單上根本沒寫的那一種情況。問題不在點得不夠認真，而在把兩件不同的事混成一件。"
define: 檢查是確認我們已經相信的事，結果能明確判定，適合交給機器；測試是去找還不知道的事，要靠人的好奇心和判斷。
fig:
  src: /assets/img/se-learn/checking-vs-testing.svg
  src_mobile: /assets/img/se-learn/checking-vs-testing-m.svg
  width: 1000
  height: 540
  alt: "檢查和測試的對照圖。左邊是檢查（checking）：確認我們已經相信的事；回答「結果跟預期一樣嗎？」；判定方式是有或沒有，能寫成規則；交給機器，每次變更都跑；例子是「登入後應該看到首頁」。右邊是測試（testing）：找出我們還不知道的事；回答「還有什麼我們沒想到？」；靠人觀察，再下判斷；由人來做，AI 可以幫忙擴大範圍；例子是「連按兩次會怎樣？」「提示看得懂嗎？」。底部寫著：檢查全部通過，只代表還在預期之內，不代表沒問題。"
  caption: "圖 1：檢查與測試的對照。區分依 Michael Bolton〈Testing vs. Checking〉（2009）；圖中例子與「AI 可以幫忙擴大範圍」為本頁補充，不是 Bolton 原文。"
illus:
  src: /assets/img/se-learn/checking-vs-testing.webp
  alt: AI 生成插畫：左邊一隻機械手臂停在清單板旁，板上每一格都打了綠勾，右邊史旺姬拿著放大鏡往半開的木箱裡探看；戴白色笑臉大帽的老師站在中間
  width: 1536
  height: 1024
takeaways:
  - 檢查確認已知、測試發現未知，兩件事都要做，但做法不同。
  - 能寫成規則、能明確判定對錯的，交給機器每次跑。
  - 檢查全綠只代表還在預期之內，預期之外的問題要靠人去找。
  - 機器省下來的時間，拿去做真正需要判斷的測試。
sources:
  - title: Testing vs. Checking
    by: Michael Bolton，DevelopSense，2009
    url: https://www.developsense.com/blog/2009/08/testing-vs-checking/
    note: "支持本頁對檢查與測試的定義、「簡單的判定多半機器就能做」，以及「檢查通過只代表仍在預期範圍內」。原頁開頭請讀者先看下面這篇新版。"
  - title: Testing and Checking Refined
    by: James Bach 與 Michael Bolton 合著，Satisfice（頁面最早的讀者留言在 2013 年 3 月）
    url: https://www.satisfice.com/blog/archives/856
    note: "支持「作者後來把說法修正為：測試包含檢查，檢查不能包含測試」。"
---

## 照表點一遍，算測過了嗎？

Michael Bolton 在 2009 年提過一個好用的區分：檢查（checking）和測試（testing）是兩件事。（他後來和 James Bach 合寫了新版，把說法修得更精確：檢查是測試裡的一部分，測試包含檢查，檢查卻包不住測試。這裡用 2009 年的版本，因為它最容易上手。）

檢查，是為了確認我們已經相信的事。原文是「Checking is something that we do with the motivation of confirming existing beliefs.」例如「登入後應該看到首頁」，結果只有兩種：有，或沒有。

測試，是為了找到新的資訊。原文是「Testing is something that we do with the motivation of finding new information.」例如「連按兩次送出會怎樣？」「這個錯誤提示，使用者看得懂嗎？」這些問題沒有現成答案，要有人去試、去看、去想。

用這把尺回頭看：每一版照清單點一遍，其實是檢查，不是測試。

## 能寫成規則的，交給機器

Bolton 在文中指出，這類簡單的判定多半機器就能做（machine-decidable）。所以分工的原則很直接：能重複、能明確判定對錯的，寫成自動化，每次改動都跑。

<figure class="sd-dg" data-dg>
<figcaption class="sd-dg__cap">常見的分法：四類工作，兩類給機器，兩類留給人</figcaption>
<div class="sd-bins">
<div class="is-machine"><p class="sd-bins__h"><i class="bi bi-cpu" aria-hidden="true"></i><span>交給機器<small>能重複、能明確判定對錯</small></span></p><p class="sd-item"><b>每一版都要重跑的主流程</b>例如登入：接進每次改動都會跑的自動流程</p><p class="sd-item"><b>計算規則和邊界值</b>例如欄位剛好填到上限：用單元測試，最快也最便宜</p></div>
<div class="is-human"><p class="sd-bins__h"><i class="bi bi-person" aria-hidden="true"></i><span>留給人<small>要有人去試、去看、去想</small></span></p><p class="sd-item"><b>新功能第一次驗收、試用體驗</b></p><p class="sd-item"><b>要不要接受上線</b>由業務負責人決定；這是判斷，不是規則</p></div>
</div>
</figure>

常見做法大概是這樣分：

- 每一版都要重跑的主流程，例如登入，接進每次改動都會跑的自動流程。
- 計算規則和邊界值（例如欄位剛好填到上限），用單元測試，也就是針對一小段程式寫的自動檢查，最快也最便宜。
- 新功能第一次驗收、試用體驗，留給人。
- 要不要接受上線，由業務負責人決定，這是判斷，不是規則。

## 常見走偏：全綠不等於測過了

最常見的誤會，是看到自動測試全部通過，就以為「沒問題了」。Bolton 說得很清楚：檢查通過，我們並不知道程式是否真的能用，只知道它仍然在我們預期的範圍內運作。

機器只認得它被寫好要認的問題，認不出新的。所以全綠的意思是「我們想得到的都還好」，至於沒想到的，那張報表不會告訴你。

另一個走偏是反方向：把人力全耗在照表點選，沒時間去做真正的探索。把檢查交給機器，正是為了把人的時間空出來。

放到今天怎麼看？AI 可以幫忙試更多情境、整理可疑的線索，擴大探索的範圍；但「這樣算不算對、能不能上線」，判斷仍是人的事。

## 明天可以怎麼開始

挑一份你手上的測試清單，逐條問一句：這條的結果能不能明確判定？能的，標成「可以交給機器」；需要看、需要想的，標成「留給人」。

接著挑一條留給人的項目，花十五分鐘自由試：換個順序操作、填奇怪的值、用新手的眼光讀畫面上的字。把你發現的事記下來，哪怕只有一條。

下次有人說「自動測試都過了」，你可以多問一句：那我們沒想到的部分，誰去看過？這三個小動作都不用等團隊開會，你自己就做得到。
