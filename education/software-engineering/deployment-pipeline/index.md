---
layout: se-diagram
title: 程式上線前要過哪幾關，部署管線一張圖看懂
seo_title: "部署管線圖解：CI/CD、持續交付與持續部署差在哪"
description: 看懂程式從提交到上線的四道關卡：為什麼前面要快、人工檢查為什麼放後面、一個測試沒過為什麼就算失敗，以及持續交付和持續部署差在哪。
keywords: 部署管線, Deployment Pipeline, 持續整合, Continuous Integration, 持續交付, Continuous Delivery, 持續部署, Continuous Deployment, CI/CD, Martin Fowler
permalink: /education/software-engineering/deployment-pipeline/
nav_active: education
use_ai_learn: true
use_glightbox: true
se_slug: deployment-pipeline
breadcrumbs:
  - name: 主頁
    url: /
  - name: 教育訓練
    url: /education/
  - name: 軟體工程學習分享
    url: /education/software-engineering/
  - name: 程式上線前要過哪幾關，部署管線一張圖看懂
    url: /education/software-engineering/deployment-pipeline/
lead: 你推了一個小改動，十分鐘後收到紅燈通知，心想才一個測試沒過而已。或是功能早就做完，卻遲遲沒上線，不知道卡在誰。這兩件事，其實是同一條管線上的事。
define: 部署管線就是把「從提交程式到上線」切成幾道關卡，每個變更依序通過；前面的關卡快、全自動，後面的慢，但查得更徹底。
fig:
  name: pipeline
  caption: 圖 1：部署管線的四道關卡。依據 Martin Fowler〈DeploymentPipeline〉〈ContinuousDelivery〉（2013）與〈Continuous Integration〉（2024 修訂版）；四關的切法是本頁的整理，實際關卡數因團隊而異；碼錶走多少是示意。
illus:
  src: /assets/img/se-learn/deployment-pipeline.webp
  alt: AI 生成插畫：包裹在輸送帶上依序通過三道亮著綠勾的檢查閘門，史旺姬站在最後的金色按鈕旁；戴白色笑臉大帽的老師在旁邊看
  width: 1536
  height: 1024
takeaways:
  - 管線越前面越快、越自動，目的是讓你趁記憶還熱的時候就知道哪裡壞了。
  - 一千個測試過了九百九十九個，建置還是失敗；先修那一個，不是重跑到過為止。
  - 人工檢查放在後段是正常設計，前提是機器先把能擋的都擋掉。
  - 持續交付是隨時能上線、但可以選擇不上；持續部署是通過就自動上線。
sources:
  - title: Continuous Integration
    by: Martin Fowler，2024（現行修訂版 2024-01-18）
    url: https://martinfowler.com/articles/continuousIntegration.html
    note: 支持「任何一個測試失敗就算建置失敗、99.9% 綠燈還是紅燈」「測試不能證明沒有 bug」「十分鐘內跑完的建置是合理目標」「人工測試跟不上改動的頻率」。
  - title: DeploymentPipeline
    by: Martin Fowler，2013
    url: https://martinfowler.com/bliki/DeploymentPipeline.html
    note: 支持「把建置切成階段；前面回饋快、後面慢但更徹底；後段可以有人工檢查」。
  - title: ContinuousDelivery
    by: Martin Fowler，2013
    url: https://martinfowler.com/bliki/ContinuousDelivery.html
    note: 支持持續交付與持續部署的定義與差別、一鍵部署到任何環境、「要先做到持續交付才能持續部署」。
  - title: "Continuous Delivery: Reliable Software Releases through Build, Test, and Deployment Automation"
    by: Jez Humble、David Farley，2010（Martin Fowler 書介頁）
    url: https://martinfowler.com/books/continuousDelivery.html
    note: 部署管線這套做法的出處：書中講怎麼打造把整合好的程式變成正式上線軟體的部署管線。
---

## 為什麼越前面越快，人工放後面

先問一個問題：每次提交都把所有檢查跑完，要等多久？答案通常是久到沒人想等。

Martin Fowler 的解法是把建置（把程式組裝起來並跑過檢查的那一輪）切成幾個階段：前面的階段能抓到大部分問題，回饋快；後面的階段比較慢，但查得更徹底。第一關常叫提交建置（commit build，有人把改動推進主線時就會跑的那次建置；最上面那張圖寫的「編譯」，是把人寫的程式轉成電腦能執行的形式），他認為極限程式設計（XP，一套強調小步快跑的開發方法）的「十分鐘建置」準則，對多數專案是合理目標。這也是持續整合（每個人常常把改動合進主線，並讓機器自動檢查）的核心。

後面的階段可以有人工檢查，例如沒辦法自動化的測試。這不是偷懶，是被允許的設計。重點在順序：機器先擋掉能擋的，通過的版本才值得人花時間。舉個例子，請同事親手走一遍新的結帳流程，放在第 3 關剛好；放在第 1 關，每改一行都要等人，Fowler 也說過，人工測試跟不上改動的頻率。

## 99.9% 綠燈，還是紅燈

一次建置跑了 1,000 個測試，999 個通過、1 個失敗，算過還是不算？

Fowler 在〈Continuous Integration〉的標準很硬：任何一個測試失敗，就足以讓建置失敗，99.9% 綠燈還是紅燈。建置壞了要馬上修。

<figure class="sd-dg fg" data-dg>
<figcaption class="sd-dg__cap">1,000 個測試，1 個失敗：這次建置算失敗</figcaption>
<div class="sd-1000" role="img" aria-label="一千個小點，999 個綠色，1 個紅色"><i></i></div>
<p class="sd-key"><span>999 個通過</span><span class="is-bad">1 個失敗</span></p>
<p class="sd-verdict">{% include se-learn/k.html n="light" %}<span><b>建置失敗</b>99.9% 綠燈還是紅燈。建置壞了要馬上修。</span></p>
<div class="sd-pairs">
<p>{% include se-learn/k.html n="repeat" %}<span><b>走偏一</b>把那一個失敗當雜訊，重跑到過為止</span><u aria-hidden="true"></u>{% include se-learn/k.html n="unseen" %}<em>問題沒消失，只是你不再看它</em></p>
<p>{% include se-learn/k.html n="run" %}<span><b>走偏二</b>裝了持續整合（CI）工具，卻沒有自動測試</span><u aria-hidden="true"></u>{% include se-learn/k.html n="belt" %}<em>一條很快的輸送帶，上面沒有任何檢查站</em></p>
</div>
</figure>

常見走偏有兩種。第一種是把那一個失敗當雜訊，重跑到過為止；問題沒消失，只是你不再看它。第二種是裝了持續整合（CI）工具卻沒有自動測試，打個比方，等於一條很快的輸送帶，上面沒有任何檢查站。另外，他也很誠實：測試不能證明沒有 bug，自動化不是全部，這正是後段還留給人的理由。

## 持續交付和持續部署，差在誰按按鈕

這兩個詞常被混用，但 Fowler 分得很清楚。持續交付是軟體隨時都能上線，可以一鍵把任何版本部署到任何環境，但可以選擇不上，通常是因為業務端想放慢上線節奏。持續部署是每個變更只要通過管線，就自動上線。要做持續部署，得先做到持續交付。

<figure class="sd-dg fg" data-dg>
<figcaption class="sd-dg__cap">兩條路只差最後一步：誰按按鈕</figcaption>
<div class="sd-roads">
<div><h3>持續交付</h3><ol><li>{% include se-learn/k.html n="box-ok" %}<span>變更通過管線，隨時都能上線</span></li><li class="is-key">{% include se-learn/k.html n="button" %}<span><b>人決定上不上</b>可以選擇不上，通常是因為業務端想放慢上線節奏</span></li><li>{% include se-learn/k.html n="site" %}<span>上線</span></li></ol></div>
<div><h3>持續部署</h3><ol><li>{% include se-learn/k.html n="box-ok" %}<span>變更通過管線</span></li><li class="is-key">{% include se-learn/k.html n="repeat" %}<span><b>自動上線</b><span class="kt">每個變更只要通過管線，</span><span class="kt">就自動上線</span></span></li><li>{% include se-learn/k.html n="site" %}<span>上線</span></li></ol></div>
</div>
<p class="sd-dg__note">要做持續部署，得先做到持續交付。</p>
</figure>

所以功能做完沒上線，不一定是管線壞了。在持續交付的團隊裡，什麼時候上線常常是業務的決定。專案經理追進度時，值得先分清楚卡在「還不能上」還是「能上但還沒決定上」。

## 明天可以怎麼開始

不用等團隊改流程，下面三件事自己就做得到：

- 看一下自己最近一次提交建置跑了多久。超過十分鐘，記下來，下次討論時拿出來。
- 下次遇到一個測試失敗，先查原因再決定要不要重跑，並把結果寫在合併請求（請同事審查、把改動併進主線的那張單）裡。
- 問清楚自己的團隊是持續交付還是持續部署。答案會決定「做完」和「上線」之間還隔著誰。

這三件事都不需要權限，只需要你多看一眼。管線本來就是用來給回饋的，你肯看，它才有用。
