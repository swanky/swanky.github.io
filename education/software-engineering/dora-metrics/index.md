---
layout: se-diagram
title: 用 DORA 五項指標看團隊交付快不快、穩不穩
seo_title: DORA 五項指標（DORA Metrics）白話圖解：快不快、穩不穩
description: 一張圖看懂 DORA 五項軟體交付指標各量什麼、分成哪兩組，以及為什麼拿來看團隊趨勢，而不是拿來比人、比團隊。
keywords: DORA, DORA metrics, 交付指標, 變更前置時間, 部署頻率, 失敗部署復原時間, 變更失敗率, 部署重工率, Goodhart 定律, 軟體工程
permalink: /education/software-engineering/dora-metrics/
nav_active: education
use_ai_learn: true
use_glightbox: true
se_slug: dora-metrics
breadcrumbs:
  - name: 主頁
    url: /
  - name: 教育訓練
    url: /education/
  - name: 軟體工程學習分享
    url: /education/software-engineering/
  - name: 用 DORA 五項指標看團隊交付快不快、穩不穩
    url: /education/software-engineering/dora-metrics/
lead: 每個人都很忙，提交紀錄一大串，功能卻還是上線得慢、一上線就出事。這時候該看的不是誰比較努力，而是整條交付流程順不順。DORA 的五項指標，就是拿來回答這件事的一把尺。
define: DORA 五項指標是一組看軟體交付的數字：三項問變更送上正式環境快不快，兩項問部署穩不穩，量的是一個服務的交付流程。
fig:
  src: /assets/img/se-learn/dora-metrics.svg
  src_mobile: /assets/img/se-learn/dora-metrics-m.svg
  width: 1000
  height: 676
  alt: DORA 五項軟體交付指標分成兩組。快不快，也就是吞吐量（Throughput）：一、變更前置時間（Change lead time），程式提交進版本控制後，多久部署到正式環境；二、部署頻率（Deployment frequency），一段時間內部署幾次，或兩次部署隔多久；三、失敗部署復原時間（Failed deployment recovery time），部署失敗、需要立刻處理時，多久恢復。穩不穩，也就是不穩定度（Instability）：四、變更失敗率（Change fail rate），部署後需要立刻處理的部署占全部部署的比例；五、部署重工率（Deployment rework rate），沒排進計畫、因正式環境出事而做的部署比例。圖上另外提醒：快和穩要一起看；比較的對象是自己的過去，目標是讓團隊隨時間進步，不是跟別的團隊比。
  caption: 圖 1：DORA 五項交付指標與兩組分法。名稱、定義與分組依據 DORA〈DORA’s software delivery performance metrics〉（頁面標示 2026-01-05 更新，2026-12-06 查閱）；中文定義為本頁白話改寫。
illus:
  src: /assets/img/se-learn/dora-metrics.webp
  alt: AI 生成插畫：牆上並排五個儀表，戴白色笑臉大帽的老師指著其中一個講解，史旺姬拿著記事板記錄
  width: 1536
  height: 1024
takeaways:
  - DORA 五項指標，三項問快不快，兩項問穩不穩，要一起看。
  - 量的單位是一個應用程式或服務，看的是交付流程，不是誰比較認真。
  - 拿來跟自己的過去比，不拿來跟別的團隊比；拿來評個人，數字很快就會被做出來（後半句是本頁的建議）。
  - 先弄清楚自己手上的變更，從提交到上線要多久、卡在哪一關。
sources:
  - title: DORA’s software delivery performance metrics
    by: DORA，2026（頁面標示 2026-01-05 更新）
    url: https://dora.dev/guides/dora-metrics/
    note: 支持五項指標的英文名與定義、吞吐量與不穩定度的分組、從原本四項改為五項、套用在應用程式或服務層級、不與其他團隊比較、不要只看一個指標，以及把指標設成目標會讓人去衝數字（該頁提到 Goodhart 定律）。查閱日 2026-12-06。
---

## 很忙，不等於交付變好

你可以數提交次數、數改了幾行程式、數用了幾次 AI。這些數字很好量，但它們只能回答一件事：大家有沒有在動。

真正想知道的是另一件事：一個改動，從寫好到使用者用得到，要多久？送上去之後，會不會出事？

DORA（網站是 dora.dev）整理出的軟體交付指標，把這件事拆成五個數字。前三個問快不快，官方叫它吞吐量（Throughput），意思是一段時間內有多少變更能走完整個流程；後兩個問穩不穩，官方叫它不穩定度（Instability），看部署做得順不順。

## 五項，分兩組問

快不快：變更前置時間，是程式提交進版本控制（記錄每次改動的系統）後，多久部署到正式環境（使用者真正在用的那一套）；部署頻率，是一段時間內部署幾次，或兩次部署隔多久；失敗部署復原時間，是部署失敗、需要立刻處理時，多久恢復。

穩不穩：變更失敗率，是部署後需要立刻處理的部署占多少比例；部署重工率，是沒排進計畫、因為正式環境出事而臨時做的部署占多少比例。

如果你看過舊資料寫「四項」，沒看錯。DORA 現行頁面寫明，這組指標已經從原本的四項，調整成現在的五項。

注意它量的單位：官方建議套用在一個應用程式或服務上。舉個例子，一個改動要經過審查、測試、部署，任何一關排隊，前置時間就變長。這通常不是某個人慢，是流程哪裡卡住。所以它看的是整個團隊的交付系統。

## 常見走偏

<figure class="sd-dg" data-dg>
<figcaption class="sd-dg__cap">四種常見走偏，和它帶來的問題</figcaption>
<div class="sd-pairs">
<p><i class="bi bi-people" aria-hidden="true"></i><span><b>拿來比團隊</b>跟其他團隊或組織競爭<small>（另外提醒：性質差很多的系統硬比，容易誤導）</small></span><u aria-hidden="true">→</u><em>目標是讓自己的團隊隨時間進步</em></p>
<p><i class="bi bi-person-badge" aria-hidden="true"></i><span><b>拿來評個人</b>數字跟考績綁在一起<small>（這一條是本頁的建議，不是 DORA 指南的原話）</small></span><u aria-hidden="true">→</u><em>大家會去衝數字，而不是改善工作</em></p>
<p><i class="bi bi-bullseye" aria-hidden="true"></i><span><b>設成目標</b>「年底前每個應用程式都要一天部署好幾次」</span><u aria-hidden="true">→</u><em><span class="sd-split" aria-hidden="true"><i></i>→<i class="is-s"></i><i class="is-s"></i><i class="is-s"></i></span>常見例子：把一次部署拆成三次，部署頻率變好看，交付沒有變好</em></p>
<p><i class="bi bi-eye" aria-hidden="true"></i><span><b>只盯一個</b>只衝快、不管穩</span><u aria-hidden="true">→</u><em>問題只是被推到正式環境</em></p>
</div>
<p class="sd-dg__note">官方建議挑幾個彼此會互相拉扯的指標一起看。</p>
</figure>

第一種：拿來比團隊。DORA 指南寫得很直接，目標是讓自己的團隊隨時間進步，不是跟其他團隊或組織競爭。它另外提醒，性質差很多的系統不要硬比：手機 App 和大型主機系統的數字放在一起，容易誤導。

第二種：拿來評個人。這一條不是 DORA 指南的原話，是我的建議：數字一旦跟考績綁在一起，大家會去衝數字，而不是改善工作。

第三種：設成目標。DORA 把它列為常見陷阱，還點名了 Goodhart 定律：喊出「年底前每個應用程式都要一天部署好幾次」，只會讓人想辦法做漂亮數字。常見例子是把一次部署拆成三次，部署頻率變好看，交付沒有變好。

第四種：只盯一個。只衝快、不管穩，問題只是被推到正式環境。官方建議挑幾個彼此會互相拉扯的指標一起看。

## 明天可以怎麼開始

不用等團隊訂政策，自己就能做幾件小事：

- 挑你最近一個合併的改動，算算從提交到上線花了多久，再看時間花在哪一關。
- 下次部署出問題，記下從發現到恢復用了多久，以及事後有沒有臨時補做的部署。
- 在回顧會議上問一句：「我們的改動，通常要多久才上得了正式環境？」
- 如果你是專案經理，把這些數字畫成團隊自己的趨勢線，只跟上個月的自己比，不排名。
