---
title: "AI 宣稱把乘法算得比 n log n 還快：為什麼大多用不上，密碼學卻要當真？"
seo_title: "Vitalik 拆解 AI 數學：sub-n-log-n 乘法為何是「銀河級演算法」，橢圓曲線傳聞為何不同（2026）"
date: 2026-12-09
published: true
categories: [technical]
tags: [AI 數學, 演算法, galactic algorithm, 整數乘法, FFT, 橢圓曲線, 後量子密碼學, Vitalik Buterin]
layout: article
use_glightbox: true
cover_image: /assets/img/linkedin/vitalik-ai-math-galactic-algorithm.jpg
cover_alt: "水手服少女跪在發光的透明積木旁，把一塊刻著波形的積木接上去；積木一路盤旋堆向遠方的螺旋星系，左上方浮著一個帶細微裂痕的發光鎖頭"
hero_image: true
cta_context: web3
related_posts:
  - y2k-crypto-agility
  - bitcoin-quantum-signatures
  - ai-safety-who-can-stop-the-race
description: "Vitalik 拆解 AI 發現的新乘法演算法：多數 AI 數學成果理論漂亮、實務用不上，但密碼學的安全邊際是指數級，小改善也可能逼參數升級。"
keywords: AI 數學,銀河級演算法,galactic algorithm,整數乘法,n log n,FFT,Walsh 轉換,橢圓曲線,ETH,後量子密碼學,Vitalik Buterin,史旺基
---

2026 年 12 月第一週，密碼學圈連續收到三份聲明。

12 月 2 日，美國國家網路總監辦公室、NSA、CISA 發出聯合聲明，說近期的密碼學與資安能力進展「do not present an immediate and widespread threat」，也就是依三個機關的判斷，這些進展還不構成立即而廣泛的威脅；聲明沒有點名任何公司或演算法。[[8]](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) 隔天 NIST 也發聲明，說它對自家的後量子密碼標準仍有信心，同時要大家加快遷移。（「後量子密碼」是設計來抵抗量子電腦攻擊的新一代密碼方法；「遷移」是把系統裡現行的密碼方法換成新的。）[[9]](https://www.nist.gov/node/1924576) 12 月 5 日，Anthropic 和 OpenAI 發出聯合聲明：兩家各自用還沒發布的模型，找到了「現行部分網際網路密碼學」的弱點，方法和發現時間都不公開。[[10]](https://www.anthropic.com/news/joint-statement-cryptography)

12 月 7 日，Vitalik Buterin 發了一篇長文。他沒有去猜那些弱點是什麼，而是挑了一個已經公開的 AI 成果，把它從頭拆到尾：一個比 n log n 還快的整數乘法演算法。他想回答的問題是：AI 做出來的數學到底長什麼樣？[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

先給一把尺，後面都會用到。這裡的 n 是要相乘的整數有幾位數。log 可以想成「把一疊紙反覆對半分，要分幾輪才剩一張」；n log n 就是「位數 × 對半分的輪數」。所謂比 n log n 快，意思是位數越多，新方法需要的步數長得稍微慢一點，不代表手上這一筆乘法會比較快算完。

這篇是我讀完他的文章、相關手稿與三份聲明之後的整理和判斷。我沒有逐行檢查任何一份證明，下面提到的 AI 成果，除非特別註明，都是發表方自己的說法。**本文資料截點為 2026-12-09（Asia/Taipei）。**

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>AI 做數學像拼樂高，不是發明外星數學</strong>：Vitalik 拆解的新乘法演算法，零件都是幾十年前就有的，差別在 AI 一次能同時處理的零件多得多。</li>
    <li><strong>多數成果是「銀河級」</strong>：理論上比較快，但常數大到在任何實用規模都派不上用場。我算了一下，這個新乘法要比舊方法快兩倍，數字得大到寫不出來。</li>
    <li><strong>密碼學是例外</strong>：密碼的安全邊際是指數級，同樣是「指數小一點」，換算成攻擊成本可能是兆倍差距。這裡的「位元」是在量攻擊要花多少工：128 位元約等於 2<sup>128</sup> 步，每少 1 位元，步數就減半。傳聞中的橢圓曲線攻擊若成立，128 位元的安全強度會掉到約 85 位元，攻擊步數少了約七兆倍（我的計算，只是傳聞情境）。</li>
    <li><strong>不必慌，但要把升級當成計畫內的事</strong>：Vitalik 預測少有演算法會被徹底破解，但很多會在現行參數下被破，參數得往上調，有些會因為效率輸人而被淘汰。</li>
  </ul>
</div>

<details class="article-glossary">
  <summary><strong>名詞小抄：讀公式時，先看它在數什麼</strong>（點開）</summary>
  <ul>
    <li><strong>n（問題規模）</strong>：講乘法時，n 是整數有幾位；講橢圓曲線時，n 是密碼系統用到的那組點有幾個。兩處的 n 不是同一把尺。</li>
    <li><strong>log₂ n（對數）</strong>：問「2 的幾次方等於 n」，也可以想成一疊紙反覆對半分，分幾輪才剩一張。</li>
    <li><strong>指數</strong>：寫在右上角的數，例如 2<sup>128</sup> 裡的 128。2 的指數每少 1，整個數就減半。</li>
    <li><strong>大 O、漸近</strong>：O(……) 描述「規模越來越大時，工作量照什麼速度長」，前面固定乘上的倍數先不算。</li>
    <li><strong>FFT（快速傅立葉轉換）</strong>：在本文裡，它把兩排數字換一種寫法，讓中間的乘法可以一格對一格算。</li>
    <li><strong>Walsh 轉換</strong>：可以想成一張配對表，讓一批數值沿不同方向換搭檔，兩兩做加減。</li>
    <li><strong>遞迴</strong>：把大問題拆小之後，小問題也用同一套方法處理。</li>
    <li><strong>Lean、形式化證明</strong>：把定理和推理寫成電腦讀得懂的形式，讓電腦逐步核對每一步有沒有推錯。</li>
    <li><strong>ETH（指數時間假設）</strong>：一個「某類問題沒辦法算得太快」的假設，很多不可能更快的論證都以它為前提。</li>
    <li><strong>位元安全強度</strong>：用「2 的幾次方步」估計攻擊要花多少工，128 位元約等於 2<sup>128</sup> 步。</li>
  </ul>
</details>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">AI 數學長什麼樣</span><ol class="article-toc-items">
      <li><a href="#lego">AI 做數學像拼樂高，差在一次能拿幾塊</a></li>
      <li><a href="#layers">一個乘法，被拆成七層積木</a></li>
      <li><a href="#galactic">為什麼叫「銀河級」：快兩倍要多大的數字</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿證據檢查</span><ol class="article-toc-items">
      <li><a href="#evidence">這些宣稱查證到哪一步了？</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">密碼學為什麼不一樣</span><ol class="article-toc-items">
      <li><a href="#crypto">同樣小一點的指數，放到密碼學是兆倍差距</a></li>
      <li><a href="#statements">三份官方聲明說了什麼，沒說什麼</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">判斷</span><ol class="article-toc-items">
      <li><a href="#prediction">Vitalik 的預測，我同意到哪裡</a></li>
      <li><a href="#how-to-read">下一則 AI 數學新聞，我會先問三個問題</a></li>
      <li><a href="#closing">樂高越疊越高，地基還是同一批</a></li>
    </ol></li>
  </ol>
</nav>

## AI 做數學像拼樂高，差在一次能拿幾塊 {#lego}

先講 Vitalik 文章最後給的比喻，因為它比任何公式都好懂。

他說，設計演算法像玩一種遊戲：桌上有幾百種樂高積木，用對的方式組起來，就會得到一個有用的演算法。人類數學家玩這個遊戲，有個限制：我們腦中一次只能同時記住 5 到 9 個東西（原文「only able to keep 5-9 objects in our heads」）。AI 用的是同一批積木，只是能同時記住的數量多得多，他在原文寫的數字是 6,089 個，所以能組出人類很難一口氣想完的構造。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

這個比喻有兩層意思。

第一層：AI 沒有發明新的積木。Vitalik 特別點出，這個乘法演算法的核心技巧，是 Karatsuba 和 Strassen 那一代演算法就在用的老招：把一件昂貴的大工作，拆成比「應該要有的」更少的大工作，再加上一堆便宜的小工作。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

第二層：零件一多，構造就會很高、很複雜。這份複雜既是人類之前沒想到的原因，也是它在現實中用不上的原因。後面講「銀河級」時會回到這一點。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/lego.svg' | relative_url }}"><img width="840" height="640" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/lego.svg' | relative_url }}" alt="人和 AI 用同一盒幾百種積木；人腦一次只能記住 5 到 9 個物件，AI 一次記住的多得多，所以能拼出又高又複雜的構造：不是發明外星數學，而是更大的組合。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm-mobile" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/lego-mobile.svg' | relative_url }}"><img width="400" height="930" decoding="async" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/lego-mobile.svg' | relative_url }}" alt="人和 AI 用同一盒幾百種積木；人腦一次只能記住 5 到 9 個物件，AI 一次記住的多得多，所以能拼出又高又複雜的構造：不是發明外星數學，而是更大的組合。" class="img-fluid"></a>
  <figcaption>積木是同一盒，差在一次能拿多少塊。自製示意圖，依據 Vitalik Buterin〈What AI math is like〉（2026-12-07）的樂高比喻；查核日 2026-12-09。</figcaption>
</figure>

## 一個乘法，被拆成七層積木 {#layers}

這一節給想知道「到底怎麼做到」的讀者。不想看細節，可以直接跳到下一節，結論不受影響。

想讀的話，請一路追著一個問題：「哪裡省了一步？」第一、二層先把一件大工作拆開，挑出能互相配合的小算法；第三到第五層是核心：很多相似的小動作，能不能排在一起，讓好幾組數值共用一段搬運路線；第六、七層再把這個省步數的辦法，用回更裡面的步驟。讀完只要能說出「共用路線省了工，安排路線也要花工」，就抓到下一節要算的那筆帳了。

### 起點：用 FFT 做乘法

兩個很大的整數相乘，小學的直式乘法要做 n² 次運算，n 是位數。Vitalik 說這個方法人類用了好幾百年；大約六十年前，出現了用 FFT（快速傅立葉轉換）做乘法的方法。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

拿 1234 × 5678 來想。寫直式時，5678 的每一位都要輪流和 1234 的每一位相乘；兩個數各有 n 位，光是這樣的配對就有 n × n 個。FFT 的巧思是先把兩排數字換一種表示方式，換好之後，就能一格對一格相乘，最後再轉回來、處理進位，讀出答案。

FFT 乘法的流程，照原文拆成五步：

1. 把兩個數字切成一位一位（可以用任何進位制，不一定是十進位）。
2. 對兩組位數各做一次 FFT。FFT 的作用，是把位數轉換成另一種形式，在那個形式裡，乘法可以一格對一格做，不會互相干擾。
3. 一格對一格相乘。
4. 做反向 FFT，轉回位數。
5. 處理進位，讀出答案。

原文用 1234 × 5678 示範整個流程。這套方法的工作量是 O(n·log(n)<sup>1+ε</sup>)，ε 是一個可以小到接近零的數。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html) 2021 年，David Harvey 與 van der Hoeven 在《Annals of Mathematics》發表論文，把整數乘法做到 O(n log n)。[[7]](https://annals.math.princeton.edu/2021/193-2/p04) 新的 AI 成果宣稱比這個還快一點點。

這裡第一次出現大寫的 O(……)。它可以讀成：「位數越來越多時，工作量至多照括號裡這種速度長」，前面固定乘上的倍數先不算。再看右上角的小字，那叫指數。O(n·log(n)<sup>1+ε</sup>) 的指數 1+ε 只掛在 log n 上，ε 是一個可以取得很接近零、但仍大於零的數。接下來每一個乘法成果，比的就是 log n 右上角這個數，能降到哪裡。

### 新方法：骨架不動，只換 FFT 的做法

新演算法保留上面五步，只把第 2、4 步的 FFT 換一種做法。換法一層疊一層：

1. **把寬度換成幾個不同質數的乘積**。每個位置的編號，照它除以各個質數的餘數，放進一個多維的盒子裡，然後沿著每個方向各做一次小 FFT，最後放回原位，就得到整體的 FFT。原文用 3 × 5 = 15 個數字示範：3 和 5 都是質數（只能被 1 和自己整除），15 個位置各寫一個「地址」，用編號除以 3 的餘數決定在哪一列、除以 5 的餘數決定在哪一欄。原本排成一列的 15 個數，就變成一張 3 × 5 的表，可以分別沿著列和欄來算。
2. **小 FFT 用 Rader 演算法做**（論文也用到另一種 Bluestein 演算法）。這兩種方法單看不是最快的，好處是可以跟其他部分疊在一起做。
3. **各個方向的小步驟同時做**。上一層挑 Rader 這類方法，看中的是拆開後的小動作能湊在一起；把一對數值拿出來、算出這一對的新值，就是「蝴蝶運算」。可以把「維度」想成分組方式：同一個數值，換一個方向，就換一個搭檔。很多個方向的「蝴蝶運算」（FFT 裡兩兩一組的基本動作）同時發生時，就換成一個多維的 Walsh 轉換：把 2<sup>k</sup> 個數字排成 k 維的立方體，一個方向一個方向地處理。
4. **不只沿著軸走，也可以斜著走**。Walsh 轉換可以一次沿一個「方向」做，例如同時跨第一、三、四個軸的斜線。方向要符合一個條件（原文寫「odd-weight and even-intersection」）。這個條件的意思是：每個方向要跨過奇數個軸，任兩個方向共同跨過的軸要是偶數個。在 d 個維度裡，沿軸的方向只有 d 個；允許跨三個軸的斜線後，方向大約有 d³/6 個。這裡的「斜」不是要找比較短的路，而是多出很多種配對方式，下一層就靠這批多出來的配對省工。
5. **用中間人搬數值**。這些方向可以配成約 d³/6 組數值，每組都想省一步。做法是安排兩種「中間人」：只有 d+1 條的中央線，負責搬大部分的資訊；每組各自配的側線，負責修正誤差。代價是中央線得來回多走 2d(d+1) 步，換到的是 O(d³) 的節省。可以想成共乘：每組數值各自少走一步，是省下來的工；為了讓大家共用中央線而來回接送，是多付的工。能省的組數約 d³/6，跟 d × d × d 一起長；多走的 2d(d+1) 步，主要跟 d × d 一起長。d 夠大時，省下的比浪費的多。
6. **重複三次、再疊成立方體**。要真正交換一組數值，得做三次這種搬動，所以整個構造又被疊成一個立方體。
7. **遞迴**。最後把最裡面的基本運算，換成整個 Walsh 轉換本身，一層套一層做下去。和上一層的差別是：上一層是同一組數值搬三次才完成一次交換；這一層是發現裡面的某個小步驟，也能交給同一套 Walsh 算法處理。這種「把同一套解法用回更小的問題」的做法，就叫遞迴。

做完這七層，處理一大批 Walsh 轉換的工作量，大約是 O(N·log(N)<sup>1 − 2<sup>−182</sup></sup>)。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

注意 log N 右上角那個指數：原本是 1，現在是 1 減去 2<sup>−182</sup>。負次方是取倒數，所以扣掉的那一點是 1/2<sup>182</sup>，寫成小數，小數點後要先經過五十幾個零，才看得到不是零的數字。它比 1 小，所以理論上比 n log n 快；但只小了這麼一點點。下一節回到整數乘法，用小寫 n 表示位數，用 κ（希臘字母 kappa）代稱這扣掉的一點點。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/layers.svg' | relative_url }}"><img width="840" height="916" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/layers.svg' | relative_url }}" alt="新的整數乘法演算法由下往上疊了七層：FFT 乘法骨架之上，依序是質數乘積寬度、Rader 小 FFT、Walsh 轉換、斜向方向、中央線與側線、疊成立方體、遞迴；每塊積木都是幾十年前就有的工具，每多一層就多一份額外成本。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm-mobile" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/layers-mobile.svg' | relative_url }}"><img width="400" height="1254" decoding="async" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/layers-mobile.svg' | relative_url }}" alt="新的整數乘法演算法由下往上疊了七層：FFT 乘法骨架之上，依序是質數乘積寬度、Rader 小 FFT、Walsh 轉換、斜向方向、中央線與側線、疊成立方體、遞迴；每塊積木都是幾十年前就有的工具，每多一層就多一份額外成本。" class="img-fluid"></a>
  <figcaption>骨架是約六十年前就有的 FFT 乘法，AI 加的是一層一層的疊法。自製示意圖，依據 Vitalik Buterin〈What AI math is like〉（2026-12-07）的演算法拆解與第二點教訓；未重繪原文圖例；查核日 2026-12-09。</figcaption>
</figure>

## 為什麼叫「銀河級」：快兩倍要多大的數字 {#galactic}

Vitalik 在文章開頭就說，這一批 AI 成果大多看起來是「galactic」（銀河級）：漸近複雜度很漂亮，但常數大到在任何實際規模都沒有意義（原文「constant factors so large that they do not matter at any practical sizes」）。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

「漸近」的意思是：只看數字大到無限大時誰長得比較慢，不管前面乘了多大的常數。一個演算法可以在漸近意義上比較快，但在你這輩子會碰到的任何數字上都比較慢。

可以用搬資料來比喻。新路線要跑的趟數長得比較慢，但每一趟都得額外繞一大段路。比「趟數怎麼長」時可以先不管繞路，真的搬完資料時卻每一趟都要付這筆成本。「銀河級」說的就是這種落差：資料要多到難以想像，趟數上的優勢才會顯出來。

我拿 9 月那份預印本的複雜度算了一下，看兩個公式的主要部分，要到什麼規模才會差到兩倍。預印本宣稱的工作量是 O(n(lg n)<sup>1−κ</sup>)，κ = 2<sup>−182</sup>。[[3]](https://mathcommunity.github.io/oai-math-revised/papers/Integer-multiplication-below-n-log-n-September-23-2026/)

以下是**我的計算**。我先把兩邊省略的常數都當成 1，只問一件事：整數要有幾位，舊公式的工作量才會是新公式的兩倍？兩個公式都有同一個 n，相除之後，能拉開差距的只剩 log n 右上角那一點點指數。下面倒過來算，要把這點差距放大到兩倍，n 得有多大（Vitalik 說新方法的常數是銀河級的，把常數算進去只會更不利於新方法）：

```text
n·log n 和 n·(log n)^(1−κ) 的比值 = (log n)^κ
想快兩倍：(log₂ n)^κ ≥ 2
         log₂ n ≥ 2^(1/κ) = 2^(2^182)
         n ≥ 2^(2^(2^182))
```

從最裡面讀。先算 2<sup>182</sup>，光這個答案就要寫 55 個十進位數字。接著把這整個 55 位數放到 2 的右上角，得到 2<sup>2<sup>182</sup></sup>，這才是 log₂ n 要達到的大小。再把它放到 2 的右上角一次，才是 n 的門檻。別忘了 n 只是「要相乘的整數有幾位」：光是位數，就得多到這種規模，公式上的工作量才差兩倍，這還是在常數全部當成 1 的前提下。這個數字沒有辦法寫出來，更不可能存進任何電腦。這就是「銀河級」的意思。

Vitalik 把銀河級的來源講得很直接：零件越多，每一層都帶來自己的額外成本。為了能疊在一起，得用比較冷門、實際效率比較差的 FFT；立方體裡面再套立方體，上面再加更多側線；為了在一組數值上省一步，做了數量驚人的加減法。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

他還指出一個報酬遞減的規律。直式乘法用了幾百年，FFT 法用了大約六十年，最新結果壓到 O(n·log(n)<sup>0.5+ε</sup>)，常數仍是銀河級；（這個 0.5 是後來的另一個結果，不是上一節拆解的那一個。）他的說法是，構造的複雜度呈指數往上加，收益卻越來越小：公式估計的步數確實降了，但要接起來的零件多得多，換到的改善一次比一次小。矩陣乘法也是一樣：從 n³ 到 Strassen 的約 n<sup>2.8</sup>，再到越來越複雜的約 n<sup>2.37</sup>，今年 AI 推到 n<sup>2.25</sup>，「but in reality, only Strassen ended up useful」。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

## 這些宣稱查證到哪一步了？ {#evidence}

讀這類新聞，要先分清三件事：誰宣稱的、誰檢查過、檢查到哪裡。

**整數乘法與 ETH（指數時間假設）這兩項，宣稱方是 OpenAI。** Vitalik 的文章裡沒有提到任何公司名，這兩項的出處是 OpenAI 公開存放研究手稿的程式庫（repo，下稱手稿庫）。repo 在 2026 年 10 月 6 日公開，用 Apache-2.0 授權，收了 376 個系列、共 736 份手稿；其中大約 42% 的頂層結果已經用 Lean 形式化（Lean 是一種讓電腦逐步檢查證明的工具）。repo 自己也註明，沒有形式化的部分結果可能有問題。[[2]](https://github.com/openai/math)

**兩個乘法結果要分開看。** Vitalik 拆解的是 9 月 23 日那份預印本，複雜度 O(n(lg n)<sup>1−κ</sup>)。[[3]](https://mathcommunity.github.io/oai-math-revised/papers/Integer-multiplication-below-n-log-n-September-23-2026/) 他自己也說，這個演算法「already not optimal」。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html) 11 月又有一份新結果，宣稱上界做到 n(log n)<sup>1/2+o(1)</sup>，並給出 Ω(n√log n) 的下界，但這個下界依賴一個叫 Weak ETH 的假設；指數能不能剛好做到 1/2，文件自己寫仍未解決。[[4]](https://github.com/openai/math/blob/main/lean/docs/379.md)

這段可以拆成兩個問題讀。第一，這個方法最多要花多少工？這叫「上界」：n(log n)<sup>1/2+o(1)</sup> 的意思是，位數越大，加在 1/2 旁邊的那一小項越接近零。第二，有沒有可能再快？這叫「下界」：Ω(n√log n) 表示工作量至少要照這個規模長，√ 是平方根；但這條下界要先接受 Weak ETH 這個假設才成立。

**有一位獨立專家看過。** David Harvey 是 2021 年 O(n log n) 論文的作者之一，他在 10 月 20 日寫了一份解說筆記，對 9 月那份宣稱的評語是：「I have not checked most of the details, but I think that the claimed o(n log n) bound is plausible」。[[6]](https://web.maths.unsw.edu.au/~davidharvey/research/subnlogn.pdf) 這句話的分量要讀準：最了解這個問題的人之一認為「說得通」，同時明說大部分細節沒有逐一檢查。他的評語只針對 9 月的乘法結果，不涵蓋 11 月的結果，也不涵蓋下面的 ETH。

**ETH 的宣稱更大。** ETH（指數時間假設）是電腦科學裡很多「這題沒辦法算得太快」的論證所依賴的前提。OpenAI 宣稱「our system has recently proved that the ETH is false」，並附上 Lean 形式化。[[5]](https://openai.com/index/building-scientific-understanding-with-academic-communities/)[[5]](https://github.com/openai/math/blob/main/lean/docs/378.md) 推翻 ETH 不等於證明 P = NP，這兩件事不要混在一起：ETH 是替特定一類問題畫的一道速度門檻；P = NP 問的範圍更廣，是「凡是答案能很快核對的問題，是不是也都能很快找到答案」。前一道門檻被推翻，後一個問題仍要另外回答。

我的讀法是：整個 repo 約四成結果有形式化，ETH 附了 Lean，9 月的乘法結果有一位該領域專家說「說得通」，這比一般的廠商新聞稿紮實；但 42% 是整個 repo 的比例，我手上的資料沒有說 9 月那份乘法結果本身有沒有形式化，而 Harvey 的評語也只涵蓋 9 月那一份。到本文資料截點為止，它們仍是廠商公布、還沒走完同儕審查的宣稱。另外，就算有 Lean 檔，電腦檢查的是「證明有沒有推錯」，不檢查「定理寫的是不是大家以為的那件事」。

## 同樣小一點的指數，放到密碼學是兆倍差距 {#crypto}

前面講的都是「AI 數學大多用不上」。Vitalik 在文章後段轉了一個方向：密碼學可能是例外。

他提到，寫文章當下大家最怕的，是一個傳聞中的 O(n<sup>1/3</sup>) 橢圓曲線攻擊（原文用「rumored」與「potential」，是傳聞語氣）；若成立，會讓現實中一些已部署的密碼系統進入可以實際攻擊的範圍，雖然仍然「very very expensive」。他認為這類突破很有可能是「有意義」而非銀河級的，理由是：密碼學的複雜度是指數級的，不是多項式級的，所以更好的漸近表現，比較容易壓過更差的常數。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

算之前，先換一把尺。前面講乘法，n 數的是整數有幾位；現在講橢圓曲線，n 數的是密碼系統拿來運算的那組點有幾個（這組點叫「群」）。下面的例子取 n ≈ 2<sup>256</sup>：同一個規模，用位元描述是約 256，用點的個數描述卻是約 2<sup>256</sup>。指數一動，就是動在這麼大的數上。

用數字看就很清楚。以下同樣是**我的計算**，n 指橢圓曲線群的大小，忽略所有常數，而且是**傳聞情境的純複雜度推算，不代表已知攻擊**：

```text
以群大小 n ≈ 2^256 的曲線為例
現有通用攻擊 ≈ √n = 2^128 步
若傳聞的 n^(1/3) 成立 ≈ 2^(256/3) ≈ 2^85.3 步
差距 = 2^(128 − 85.33) = 2^42.67 ≈ 7 × 10^12 倍
```

「平方根」問的是哪個數自己乘自己會得到原數；因為 2<sup>128</sup> × 2<sup>128</sup> = 2<sup>256</sup>，取平方根就是把右上角的 256 除以 2。同樣道理，取三次方根就是除以 3，得到約 85.3。兩個步數都寫成「2 的幾次方」後，可以直接比右上角：從 128 降到約 85.3，等於把步數連續減半四十幾次，這就是七兆倍的由來。

拿來和乘法比一比。乘法那邊，指數從 1 降到 1 − 2<sup>−182</sup>，要快兩倍得等到寫不出來的數字；橢圓曲線這邊，指數從 1/2 降到 1/3，在今天實際用的參數上，就是大約七兆倍的差距。同樣叫做「指數小一點」，落在 log 上和落在 2<sup>256</sup> 上，結果完全不同。

<figure>
  <a class="portfolio-lightbox d-none d-md-block" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/crypto.svg' | relative_url }}"><img width="840" height="548" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/crypto.svg' | relative_url }}" alt="同樣是指數上的小改善：整數乘法要快兩倍，n 得大到 2 的 2 的 2 的 182 次方次方次方，屬於銀河級；橢圓曲線若傳聞的三次方根攻擊成立，步數從約 2 的 128 次方降到約 2 的 85.3 次方，差約 7 兆倍。這是傳聞情境的作者計算，忽略常數，不代表已知攻擊。" class="img-fluid"></a>
  <a class="portfolio-lightbox d-block d-md-none" data-type="image" data-gallery="vitalik-ai-math-galactic-algorithm-mobile" href="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/crypto-mobile.svg' | relative_url }}"><img width="400" height="942" decoding="async" src="{{ '/assets/img/technical/vitalik-ai-math-galactic-algorithm/crypto-mobile.svg' | relative_url }}" alt="同樣是指數上的小改善：整數乘法要快兩倍，n 得大到 2 的 2 的 2 的 182 次方次方次方，屬於銀河級；橢圓曲線若傳聞的三次方根攻擊成立，步數從約 2 的 128 次方降到約 2 的 85.3 次方，差約 7 兆倍。這是傳聞情境的作者計算，忽略常數，不代表已知攻擊。" class="img-fluid"></a>
  <figcaption>同樣叫「指數小一點」，落在 log 上和落在 2^256 上結果完全不同。自製示意圖；兩組數字都是作者計算，只比漸近項、忽略常數，橢圓曲線的數字是傳聞情境，不代表已知攻擊。依據 Vitalik Buterin〈What AI math is like〉（2026-12-07）與 2026-09-23 預印本〈Integer multiplication below n log n〉；查核日 2026-12-09。</figcaption>
</figure>

85 位元的安全強度在實務上要花多少錢、多久能破，我手上沒有可靠的來源，就不替它下判斷。能說的只有：如果傳聞成立，128 位元這個大家習慣的安全邊際，會一口氣少掉四十幾個位元，也就是攻擊步數少掉四十幾次「減半」。

## 三份官方聲明說了什麼，沒說什麼 {#statements}

回到開頭那三份聲明。我把它們的實際措辭，和讀者最容易腦補的部分分開列。

| 發布方 | 說了什麼 | 沒說什麼 |
|---|---|---|
| 美國三機關[[8]](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) | 近期進展「do not present an immediate and widespread threat」 | 沒有點名任何公司或演算法 |
| NIST[[9]](https://www.nist.gov/node/1924576) | 「remains confident in the security of our post-quantum cryptography standards」；呼籲加速遷移、優先處理高風險與關鍵系統、重新評估量子脆弱加密還能用多久，並將公布更積極的淘汰時程 | 我讀到的措辭裡沒有點名哪個現行演算法 |
| 兩家 AI 公司[[10]](https://www.anthropic.com/news/joint-statement-cryptography) | 各自用未發布模型發現現行部分網際網路密碼學的弱點；不影響 NIST 後量子標準、不是立即的公眾威脅；已通報美國政府；兩家把自家系統的後量子遷移目標提前到 2027 上半年 | 「not publishing our methods or exact discovery timelines」 |

我整理的這些措辭裡，沒有一處點名橢圓曲線，所以不能把它們讀成「官方證實了 Vitalik 文中那個傳聞」。能讀出來的是：兩家公司自己說找到了弱點，美國官方判斷不是立即威脅，而兩家 AI 公司實際做的事，是把自家的遷移時間表往前拉。

還有一個容易混在一起的地方。Anthropic 自己的形式化數學 repo 裡，收了格密碼的量子演算法論文與 Lean 證明，論文自己的描述就是「galactic quasi-polynomial quantum algorithms」。[[11]](https://github.com/anthropics/formal-math) 發表方自己就把那批格密碼結果標成銀河級。這個標籤只適用於那批公開論文，不適用於聯合聲明裡那個沒有公開的弱點；聯合聲明也特別寫明，這次的弱點「unrelated to Anthropic's recent papers on lattice cryptography」。[[10]](https://www.anthropic.com/news/joint-statement-cryptography)

## Vitalik 的預測，我同意到哪裡 {#prediction}

Vitalik 在文末給了一組「對密碼學偏樂觀」的預測：[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

- 他相信 P ≠ NP。
- 我們現在依賴的密碼演算法，很少會被**徹底**破解；比較多的是在**現行參數下**被破。
- 參數得往上調，有些要調很多，然後接受或繞過隨之而來的效率損失。（以前面的曲線為例，群的大小就是一個參數；調大它，是為了把攻擊者要做的工再墊高，代價是系統跑起來比較慢。）
- 有些演算法會死掉，原因不是在任何參數下都不安全，而是在新的安全邊際下效率輸給別人。他舉的例子是：格基簽章在實際效率上，會變得不如雜湊簽章。
- 攻擊的複雜度越來越高，收益會遞減：「the gains from going from 5 to 15 lego bricks will be greater than the gains from going from 15 to 1000 lego bricks」。

格基簽章那一點要讀準：他講的是效率比較，不是說格基簽章不安全，這和 NIST 對後量子標準仍有信心的立場並不衝突。

**我的判斷：「多數 AI 數學是銀河級」這一點，我同意；但我不會把它延伸成「所以密碼學也沒事」。** 乘法這個例子把道理說得很完整：改善落在 log 項上，常數一大就吃光。可是密碼學的帳是用指數算的，Vitalik 自己也這樣說。對要管系統的人來說，「現行參數下被破」和「被徹底破解」在數學上差很多，在工程上卻是同一張待辦清單：哪些地方用了什麼演算法、參數多大、要換時換不換得動。

**限制也要說清楚。** 第一，橢圓曲線的 O(n<sup>1/3</sup>) 到截點為止仍是傳聞，兩家公司不公開方法，外界沒辦法評估它是不是銀河級。我上面那個七兆倍，是把傳聞當真之後的算術，不是已知的攻擊成本。第二，報酬遞減是 Vitalik 從乘法、矩陣乘法這幾段歷史歸納出來的預測，樣本就這幾個；他自己也寫，這是文章裡「very opinionated」的部分。預測可能對，但它是預測，不是定理。

## 下一則 AI 數學新聞，我會先問三個問題 {#how-to-read}

這波新聞還會繼續來。Vitalik 文章開頭就提到，還有更多密碼學攻擊的消息據報即將出現。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html) 與其每次都問「世界是不是要變天了」，我會先問三件事：

1. **改善落在哪裡？** 先問公式裡的 n 在數什麼，再把新舊公式放回實際規模比一比。像乘法這一例，改善落在長得很慢的 log n 上，多半是銀河級，先當學術新聞看；像橢圓曲線的傳聞，改善落在 2<sup>256</sup> 這種指數級的安全邊際上，就算看起來只是「小一點」，也要換算成少了幾個位元。
2. **誰檢查過？** 有沒有形式化證明、形式化的是哪一部分；有沒有該領域的獨立專家表態，表態的措辭是「正確」還是「說得通」。
3. **官方說的是哪個演算法？** 看聲明原文點名了什麼，不要把沒點名的部分自己補上。

如果你負責的系統會用到這些演算法，要做的準備在〈[Y2K 有跨年期限，這次密碼遷移為什麼沒有午夜十二點？]({{ '/technical/y2k-crypto-agility/' | relative_url }})〉寫過：先盤點用了哪些密碼、把系統做成換得動，這篇就不重複。

## 樂高越疊越高，地基還是同一批 {#closing}

Vitalik 認為，未來的演算法進展，大多會是「bigger combinations of familiar lego bricks」：熟悉的積木，組成更大的組合。看到結果時，多數人的反應不會是「我怎麼沒想到」，而是「給我夠多時間和耐心，我大概也組得出來」。[[1]](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)

我覺得這個說法讓人安心的地方，不在於 AI 做不到什麼，而在於它的成果仍然拆得開。這個乘法演算法有七層，每一層都能指出是哪一塊老積木。拆得開，就能檢查、能估成本，也能判斷哪一則新聞跟自己有關。

## 參考資料

- **[1]** [Vitalik Buterin：What AI math is like: a look into the sub-n-log-n multiplication algorithm（2026-12-07）](https://vitalik.eth.limo/general/2026/12/07/what_ai_math_is_like_a_look_into_the_sub-n-log-n_multiplication_algorithm.html)
- **[2]** [OpenAI：openai/math 手稿 repo（2026-10-06 公開，Apache-2.0）](https://github.com/openai/math)
- **[3]** [Integer multiplication below n log n（預印本，2026-09-23；社群整理頁）](https://mathcommunity.github.io/oai-math-revised/papers/Integer-multiplication-below-n-log-n-September-23-2026/)
- **[4]** [openai/math：整數乘法上下界結果說明（lean/docs/379.md，2026 年 11 月）](https://github.com/openai/math/blob/main/lean/docs/379.md)
- **[5]** [OpenAI：Building scientific understanding with academic communities](https://openai.com/index/building-scientific-understanding-with-academic-communities/)；[openai/math：ETH 結果說明（lean/docs/378.md）](https://github.com/openai/math/blob/main/lean/docs/378.md)
- **[6]** [David Harvey：sub-n-log-n 整數乘法解說筆記（2026-10-20，PDF）](https://web.maths.unsw.edu.au/~davidharvey/research/subnlogn.pdf)
- **[7]** [David Harvey、van der Hoeven：Integer multiplication in time O(n log n)，《Annals of Mathematics》193(2)，2021](https://annals.math.princeton.edu/2021/193-2/p04)
- **[8]** [美國 ONCD、NSA、CISA：Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities（2026-12-02，PDF）](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf)
- **[9]** [NIST：NIST Statement on Implications of Recent Research on Cryptographic Security（2026-12-03）](https://www.nist.gov/node/1924576)
- **[10]** [Anthropic、OpenAI：密碼學聯合聲明（2026-12-05）](https://www.anthropic.com/news/joint-statement-cryptography)
- **[11]** [Anthropic：anthropics/formal-math repo（lattices 專案）](https://github.com/anthropics/formal-math)
