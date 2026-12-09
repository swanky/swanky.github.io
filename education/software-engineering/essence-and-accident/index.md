---
layout: se-diagram
title: 打字變快之後，難的那一半為什麼還在
seo_title: "沒有銀彈：本質困難與附帶困難（Brooks, No Silver Bullet）"
description: 看懂 Brooks 把軟體困難分成本質與附帶兩種，知道工具和 AI 削掉的是哪一邊，下次卡關先分辨自己卡在哪一種。
keywords: 沒有銀彈, No Silver Bullet, Brooks, 本質困難, 附帶困難, essence, accidents, 軟體工程, AI 寫程式
permalink: /education/software-engineering/essence-and-accident/
nav_active: education
use_ai_learn: true
use_glightbox: true
se_slug: essence-and-accident
breadcrumbs:
  - name: 主頁
    url: /
  - name: 教育訓練
    url: /education/
  - name: 軟體工程學習分享
    url: /education/software-engineering/
  - name: 打字變快之後，難的那一半為什麼還在
    url: /education/software-engineering/essence-and-accident/
lead: AI 幾秒就寫完一個功能，你卻花了一下午才發現它做的不是你要的東西。這不是 AI 特別笨，而是 1986 年就有人講過的事：寫程式的困難有兩種，過去的工具多半只削得動其中一種。
define: 本質的困難是想清楚要做什麼、怎樣才算對；附帶的困難是把想法寫成程式、讓機器跑起來時多出來的麻煩。
fig:
  src: /assets/img/se-learn/essence-and-accident.svg
  src_mobile: /assets/img/se-learn/essence-and-accident-m.svg
  width: 1000
  height: 636
  alt: "兩欄對照圖。左欄是本質的困難（essence），軟體本身就難的部分，核心是想清楚要做什麼、怎樣才算對；Brooks 列出四個特性：複雜（complexity，零件幾乎沒有兩塊一樣）、配合（conformity，得遷就別人的規定）、常變（changeability，用途、法規一直變）、看不見（invisibility，很難畫成一張圖），他認為最難的是決定到底要做什麼。右欄是附帶的困難（accidents），做的過程中多出來的麻煩，核心是把想法寫成程式、讓機器跑：語法錯誤、位元與暫存器這類機器細節、送出後慢慢等結果、工具之間串不起來；Brooks 說過去的大進步削掉的都是這一邊。下方兩行：Brooks 寫的是，附帶的工作若沒占九成以上，把它壓到零也換不到十倍；放到今天（本頁觀點），AI 工具多半削的是附帶的那一邊，打字變快，本質的難還在。"
  caption: 圖 1：軟體的兩種困難。依 Brooks〈No Silver Bullet〉1986 年技術報告整理，四個特性與右欄例子取自原文第 2、3 節；最下面「放到今天」一行是本頁的觀點，不是原文。
illus:
  src: /assets/img/se-learn/essence-and-accident.webp
  alt: AI 生成插畫：桌上的玻璃水槽裡有一座冰山模型，水面上只露出一小角；戴白色笑臉大帽的老師伸手比向水槽裡的冰山，史旺姬拿著小木槌敲水面上那一小角
  width: 1536
  height: 1024
takeaways:
  - Brooks 把軟體的困難分成兩種：本質的（想清楚要做什麼）和附帶的（把它寫成程式的麻煩）。
  - 過去最有成效的進步，例如高階語言，削掉的都是附帶的那一種。
  - 附帶的工作若沒占九成以上，就算壓到零也換不到十倍；打字變快，難的那一半還在。
  - 卡關時先問自己：我是不知道怎麼寫，還是根本還沒想清楚要什麼？
sources:
  - title: "No Silver Bullet: Essence and Accidents of Software Engineering (TR86-020)"
    by: Frederick P. Brooks, Jr.，University of North Carolina at Chapel Hill，1986
    url: https://www.cs.unc.edu/techreports/86-020.pdf
    note: 支持本頁所有 Brooks 的說法：沒有銀彈的原句、essence 與 accidents 的定義、四個特性、過去突破削的是附帶困難、九成的算術、最難的是決定要做什麼、「沒有捷徑，但有路」。
---

## 打字快了，專案為什麼沒有一起變快

你一定看過這種場面：程式很快寫完，接著是三天的「這不是我要的」。寫的速度從來不是瓶頸，瓶頸在寫之前。換了更快的鍵盤、更聰明的編輯器、甚至 AI，這段時間常常沒有跟著縮短。

<figure class="sd-dg" data-dg>
<figcaption class="sd-dg__cap">程式很快寫完，接著是三天的「這不是我要的」</figcaption>
<div class="sd-steps"><span><b>程式很快寫完</b></span><span class="is-key"><b>接著是三天的「這不是我要的」</b></span></div>
<p class="sd-dg__note">寫的速度從來不是瓶頸，瓶頸在寫之前。換了更快的鍵盤、更聰明的編輯器、甚至 AI，這段時間常常沒有跟著縮短。</p>
</figure>

Brooks 在 1986 年的技術報告裡講得更直接：「we see no silver bullet. There is no single development, in either technology or management technique, which by itself promises even one order of magnitude improvement in productivity, in reliability, in simplicity.」白話：看不到任何單一的技術或管理方法，能自己讓生產力、可靠度、簡潔度進步十倍（order of magnitude，數量級，也就是十倍）。銀彈是傳說中能一槍解決狼人的子彈，這裡比喻一招治好所有問題的萬靈丹。

## Brooks 怎麼分：本質與附帶

他把困難分成兩種。本質（essence）是軟體本身就有、拿不掉的難；附帶（accidents）是今天做軟體時會碰到、但並非軟體本身固有的難。

他認為難的是「specification, design, and testing of this conceptual construct」，也就是把那套概念想清楚、設計好、驗證對不對，而不是把它寫出來的勞動。他還補一刀：語法錯誤當然還會犯，但跟大多數系統裡的概念錯誤比起來只是雜訊（fuzz）。

本質的難，他列了四個特性：複雜、得配合別人訂的規定、一直在變、看不見。最難的一件，是決定到底要做什麼。

反過來，他說過去最有成效的三個進步：高階語言、分時系統（多人同時共用一台電腦，送出後很快就看到結果）、整合的程式環境（把寫程式要用的工具接在一起），削掉的都是附帶的困難。關鍵在摘要那道算術：除非附帶的工作占了全部力氣的九成以上，否則把它壓到零，也換不到十倍。

（最上面那張圖的「位元、暫存器」是機器內部的細節：位元是用 0 或 1 表示的一單位資料，暫存器是處理器裡暫放資料的位置。用高階語言寫程式時，通常不用自己處理這些。）

## 常見誤讀：這篇不是在說工具沒用

第一種誤讀是「工具沒用」。Brooks 自己記錄，多數人認為高階語言至少帶來五倍生產力。工具很有用，只是它削的是附帶那一邊。

第二種是「懷疑就是悲觀」。原文明講 Skepticism is not pessimism，並說持續、有紀律地改進，累積起來仍可能帶來十倍；沒有捷徑，但有一條路（there is a road）。

第三種是拿它證明「今天的 AI 沒用」。這是 1986 年的文章，不能證明今天任何工具的能力。放到今天怎麼看，是本頁的解讀：AI 寫程式最擅長的，看起來多半落在附帶那一邊，例如打字、樣板、查語法；它削得越乾淨，剩下的越是本質的難。

## 明天可以怎麼開始

下次卡住，先花一分鐘問自己：我卡的是「不知道怎麼寫」，還是「還沒想清楚要什麼」？前者丟給工具或 AI 很划算；後者丟給誰都只會更快做出錯的東西。

動手前，用兩三句話寫下「做完長什麼樣、怎樣算對」，給同事或專案經理看一眼。寫不出來，就代表本質的難還沒處理，這時候打字再快也沒用。

如果你是專案經理，排時程時把「想清楚」也算成一段工作，不要只估寫程式要幾天；這段省下來，常常會在後面變成返工。
