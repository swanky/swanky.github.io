---
layout: se-diagram
title: 測試金字塔，看懂自動測試為什麼要分三層
seo_title: "測試金字塔 Test Pyramid：單元、服務、介面三層怎麼分"
description: "看懂測試金字塔：單元、服務、介面三層各測什麼、為什麼下層要最多，以及把金字塔做反的常見走偏。"
keywords: 測試金字塔, Test Pyramid, 單元測試, 端到端測試, 自動化測試, 冰淇淋甜筒, 軟體測試入門
permalink: /education/software-engineering/test-pyramid/
nav_active: education
use_ai_learn: true
use_glightbox: true
se_slug: test-pyramid
breadcrumbs:
  - name: 主頁
    url: /
  - name: 教育訓練
    url: /education/
  - name: 軟體工程學習分享
    url: /education/software-engineering/
  - name: 測試金字塔，看懂自動測試為什麼要分三層
    url: /education/software-engineering/test-pyramid/
lead: "自動測試跑一次要一小時，還三天兩頭紅燈，最後大家只好說「自動測試不可靠」。問題通常不在寫得不夠多，而在測試放錯了層。測試金字塔就是用來回答「這個問題該在哪一層抓」。"
define: "測試金字塔是把自動測試分成單元、服務、介面三層的做法：越下層數量越多、跑得越快、成本越低，越上層越少。"
fig:
  name: pyramid
  caption: "圖 1：測試金字塔的三層。三層結構依據 Mike Cohn《Succeeding with Agile》（2009），經 Martin Fowler〈TestPyramid〉（2012）轉述；塊數照 Google Testing Blog（2015）的初步猜測 70／20／10 畫，每個團隊不同；各層例子與圖下那句判斷原則為本頁所加的整理，不是原作者的話。"
illus:
  src: /assets/img/se-learn/test-pyramid.webp
  alt: AI 生成插畫：史旺姬把最後一塊發著金光的積木放上三層積木金字塔的頂端，底層的積木最多；戴白色笑臉大帽的老師一手按著底層的桌面，一手比向積木
  width: 1536
  height: 1024
takeaways:
  - 越下層的測試越多、越快、越便宜；越上層越少、越慢、越貴。
  - 一個問題，放在最便宜、又能抓到它的那一層測。
  - 全靠畫面操作腳本的「冰淇淋甜筒」，是最常見的走偏。
  - 上層測試抓到 bug 時，先在下層補一個能重現它的測試，再修。
sources:
  - title: TestPyramid
    by: Martin Fowler，2012
    url: https://martinfowler.com/bliki/TestPyramid.html
    note: 金字塔出自 Mike Cohn 2009 年的《Succeeding with Agile》；單元測試要遠多於透過介面的上層測試；介面測試慢又非常脆弱；中間有一層透過服務層的測試；上重下輕會變成冰淇淋甜筒；先用單元測試重現上層抓到的 bug。
  - title: Just Say No to More End-to-End Tests
    by: Mike Wacker，Google Testing Blog，2015
    url: https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html
    note: "70/20/10 是「好的初步猜測」、各團隊比例不同但要維持金字塔形狀；冰淇淋甜筒與沙漏兩種走偏。"
  - title: Testing Pyramids & Ice-Cream Cones
    by: Alister Scott
    url: https://alisterscott.github.io/TestingPyramids.html
    note: 把倒過來的測試金字塔叫做冰淇淋甜筒，列為反面做法；Fowler〈TestPyramid〉連到這一頁。
---

## 為什麼不全用最像真人的測試

直覺上，最可靠的測試應該最像真人：打開瀏覽器、登入、點按鈕、看畫面。這種測試叫介面測試（照使用者操作流程，從畫面一路測到底）。

問題是它很貴。Martin Fowler 的描述是：透過介面跑的測試很慢，會拖長建置（把程式組裝起來並跑過檢查的那一輪）時間；更要命的是非常脆弱，系統改一點，就可能弄壞一大批測試。常見的情況是畫面調個按鈕位置，好幾支腳本一起紅，還得花時間查到底是程式壞了，還是腳本自己壞了。

所以測試要分層。這個金字塔最廣為人知的版本，出自 Mike Cohn 2009 年的書《Succeeding with Agile》，他叫它「測試自動化金字塔」。

## 三層各守什麼

最下面是單元測試（只測一小段邏輯的測試）。金額怎麼算、狀態怎麼對應、邊界值會不會出錯，都在這裡抓。不用開瀏覽器，跑起來很快。

中間是服務層測試（不經過畫面，直接測背後的功能）。例如直接呼叫 API（程式之間對接的窗口），看回傳的格式和錯誤碼對不對；或是看資料庫查詢有沒有拿到該拿的東西。

最上面才是介面測試，只留給使用者實際操作的關鍵流程，例如登入後查訂單、重新整理不會重送交易。

本頁整理出來的判斷原則只有一句：一個問題，放在最便宜、又能抓到它的那一層測。金額算錯，單元測試就抓得到，不需要動用整個瀏覽器。

## 常見走偏：冰淇淋甜筒與沙漏

最常見的走偏是把金字塔倒過來：幾乎全是畫面操作腳本，單元測試寥寥無幾。上重下輕，Alister Scott 叫它冰淇淋甜筒，Fowler 的文章也引用了這個說法。常見的結果是跑一次一小時、三天兩頭壞，最後沒人相信紅燈。

Google Testing Blog 2015 年的文章還點了另一種：沙漏。那篇文章把中間層叫整合測試、最上層叫端到端測試（從頭到尾模擬使用者操作），大致對應圖上的服務層與介面層。沙漏是下面有很多單元測試，中間該用整合測試的地方，卻直接拿端到端測試去補。

<figure class="sd-dg fg" data-dg>
<figcaption class="sd-dg__cap">同樣三層，三種輪廓</figcaption>
<div class="sd-shapes">
<div class="sd-shape"><b>金字塔<small>越下層越多</small></b><div class="sd-cubes"><p>{% for i in (1..1) %}{% include se-learn/k.html n="cube-ui" %}{% endfor %}</p><p>{% for i in (1..3) %}{% include se-learn/k.html n="cube-api" %}{% endfor %}</p><p>{% for i in (1..5) %}{% include se-learn/k.html n="cube-unit" %}{% endfor %}</p></div></div>
<div class="sd-shape"><b>冰淇淋甜筒<small>把金字塔倒過來，上重下輕</small></b><div class="sd-cubes"><p>{% for i in (1..5) %}{% include se-learn/k.html n="cube-ui" %}{% endfor %}</p><p>{% for i in (1..2) %}{% include se-learn/k.html n="cube-api" %}{% endfor %}</p><p>{% for i in (1..1) %}{% include se-learn/k.html n="cube-unit" %}{% endfor %}</p></div><p>幾乎全是畫面操作腳本，單元測試寥寥無幾。常見的結果：跑一次一小時、三天兩頭壞，最後沒人相信紅燈。</p></div>
<div class="sd-shape"><b>沙漏<small>中間改用最上層去補</small></b><div class="sd-cubes"><p>{% for i in (1..5) %}{% include se-learn/k.html n="cube-ui" %}{% endfor %}</p><p>{% for i in (1..1) %}{% include se-learn/k.html n="cube-api" %}{% endfor %}</p><p>{% for i in (1..5) %}{% include se-learn/k.html n="cube-unit" %}{% endfor %}</p></div><p>單元測試很多，中間的整合測試很少，拿端到端測試來補。</p></div>
</div>
<p class="sd-dg__note">積木的顏色跟最上面那張圖一樣：金色是介面層、綠色是服務層、藍色是單元層。塊數是示意，不是實際比例。甜筒是 Alister Scott 的說法；沙漏是 Google Testing Blog 2015 年的文章點出的另一種，它把中間層叫整合測試、最上層叫端到端測試。</p>
</figure>

那比例該多少？那篇文章說，Google 常給的初步猜測是 70／20／10：七成單元、兩成整合、一成端到端。但它也講明，每個團隊的比例會不同，重點是維持金字塔的形狀。這個數字是起點，不是考核指標。

## 明天可以怎麼開始

不用等團隊開會訂政策，下面幾件事自己就做得到：

- 打開你負責的專案，數一下三層各有幾支測試。形狀像金字塔還是甜筒，一看就知道。
- 下次介面測試抓到 bug，照 Fowler 的建議：修之前，先寫一支能重現它的單元測試。之後同一個錯不用再靠慢測試抓。
- 挑一支最常無故變紅的介面腳本，看它檢查的東西能不能改到服務層或單元層去驗。能的話，就往下搬一支。
- 新寫測試前問自己一句：這個問題，最低在哪一層抓得到？就寫在那一層。
