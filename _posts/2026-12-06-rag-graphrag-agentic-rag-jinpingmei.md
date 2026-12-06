---
title: "同一部《金瓶梅》問三題：什麼時候 RAG 該升級成 GraphRAG、Agentic RAG"
seo_title: "Classic RAG、GraphRAG、Agentic RAG 差在哪？用《金瓶梅》一百回實測三種檢索"
date: 2026-12-06
published: true
categories: [technical]
tags: [rag, graphrag, agentic-rag, ai-agent, embedding, jinpingmei]
layout: article
cover_image: /assets/img/linkedin/rag-graphrag-agentic-rag-jinpingmei.jpg
cover_alt: "夜裡的明代書房，水手服少女坐在書桌前，一手拿著古書，一手拉起金色絲線，沿著屏風上互相串連的古裝人物畫像找出關鍵的一條線"
hero_image: true
use_glightbox: true
cta_context: agentic
related_posts:
  - harness-loop-graph-ai-agent-layers
  - jinpingmei-character-lab
  - ai-moderation-jinpingmei
description: "把《金瓶梅詞話》一百回切成 2,873 段實測：一題檢索一次就找到，一題要靠人物關係，一題要追問第二輪。從失敗的樣子判斷該用哪一種 RAG。"
keywords: RAG, GraphRAG, Agentic RAG, 檢索增強生成, 向量檢索, 知識圖譜, embedding, 金瓶梅, 史旺基, Swanky Studio
---

我問了一個看起來很普通的問題：「跟武大之死有牽連的人，後來各自是什麼下場？」

檢索系統很認真，回了 20 段原文。全部落在第 1 到第 10 回：王婆設計、潘金蓮下毒、何九驗屍、武松回來查案。每一段都跟「武大之死」很像，卻沒有一段寫到任何人的結局。西門慶死在第七十九回，潘金蓮和王婆死在第八十七回，離這 20 段都很遠。

模型拿這 20 段去回答，只有兩種結果：老實說不知道，或者用它對《金瓶梅》的印象自己補。第二種比較常見，也比較危險。

ByteByteGo 這週把 RAG 分成三種：Classic RAG、GraphRAG、Agentic RAG，最後問讀者：後兩種值不值得多出來的複雜度？[[1]](https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic) 我覺得這個問題不能用架構圖回答，要拿真的資料去撞。剛好網站上放著《金瓶梅詞話》一百回原文和整理好的人物關係，我就拿它問了三題。

**我的判斷：不要先選架構，先看你的問題是怎麼失敗的。** 三題剛好對應三種失敗，每一種要的解法都不一樣。

<div class="article-tldr">
  <span class="article-tldr-label">30 秒結論</span>
  <ul>
    <li><strong>答案集中在一段，Classic RAG 就夠</strong>：問「毒死武大的砒霜從哪來」，第一名就是原文那一段。</li>
    <li><strong>答案散在很多回、要靠人物串起來，向量檢索會撞牆</strong>：問「牽連的人後來怎樣」，前 20 段都停在第 1–10 回；沿著人物關係走一步就到結局。</li>
    <li><strong>第一輪只拿到一半，要會追問</strong>：問「武松為什麼沒被判死」，小模型第一輪拿到判決，漏掉背後的打點鏈；追問一次，第一名就是關鍵段落。換成大一號的向量模型，第一輪就排到第 2 名。</li>
    <li><strong>每升一級都有代價</strong>：圖要花錢建，而且會把同名的人合併錯；會追問的 agent 可能太早收工。</li>
    <li><strong>選法</strong>：先用 Classic RAG 加一份題庫，看失敗題長什麼樣。能靠換零件（向量模型、切段、重排序）解決的，就不要換架構。</li>
  </ul>
</div>

<nav class="article-toc article-toc--outline" aria-label="文章大綱">
  <span class="article-toc-label">本文大綱</span>
  <ol class="article-toc-parts">
    <li class="article-toc-part"><span class="article-toc-part-title">先搞懂</span><ol class="article-toc-items">
      <li><a href="#three">三種 RAG，就是三種找證據的方法</a></li>
      <li><a href="#setup">實驗怎麼做</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">三題實測</span><ol class="article-toc-items">
      <li><a href="#classic">答案在同一段：Classic RAG 就夠</a></li>
      <li><a href="#graph">答案散在幾十回之外：要沿著關係走</a></li>
      <li><a href="#agentic">第一輪只拿到一半：要會追問</a></li>
    </ol></li>
    <li class="article-toc-part"><span class="article-toc-part-title">拿來用</span><ol class="article-toc-items">
      <li><a href="#failures">升級之後，各自怎麼壞</a></li>
      <li><a href="#choose">如果是我，我會這樣選</a></li>
    </ol></li>
  </ol>
</nav>

## 三種 RAG，就是三種找證據的方法 {#three}

RAG（Retrieval-Augmented Generation，檢索增強生成）的意思是：模型回答前，先去你的資料裡找相關段落，放進提示詞，讓它照著證據回答。這個做法出自 2020 年 Facebook AI Research（現在的 Meta）等團隊的論文，出發點就是模型記不住、也不該硬記所有知識。[[2]](https://arxiv.org/abs/2005.11401)

三種 RAG 的差別，不在用哪個模型回答，而在**怎麼把證據找回來**。用圖書館員來比喻：

- **Classic RAG** 像一位聽完問題、馬上抽出最像的幾本書的館員。快、便宜，但他只看「像不像」。
- **GraphRAG** 像一位手上有人物關係圖的館員。你問到某個人，他會順著關係去找相關的人和事。
- **Agentic RAG** 像一位會先翻一輪、覺得不夠再去找的館員。他會自己判斷證據夠不夠。

<figure>
  <a href="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="rag-jinpingmei" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag.svg' | relative_url }}" alt="三種 RAG 的比較：Classic RAG 檢索一次，問題轉成向量取最像的段落，擅長答案集中在一段的問題，便宜快速好除錯但只看像不像；GraphRAG 先建人物關係圖、沿關係取證據，擅長答案散在多回的問題，但建圖要花大量模型呼叫；Agentic RAG 檢查證據夠不夠、不夠就改問題再查，擅長第一輪只拿到一半的問題，代價是呼叫多、慢，也可能太早收工" width="760" height="528"></picture>
  </a>
  <figcaption>自製圖解，做法依 ByteByteGo EP235 整理，「擅長」一列對應本文三道實測題。<a href="https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic">[1]</a></figcaption>
</figure>

把三條流程攤開來看，差別更清楚。下面這張圖依 ByteByteGo 的原圖重畫，文字改寫成中文：[[1]](https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic)

<figure>
  <a href="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag-flow.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="rag-jinpingmei" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag-flow-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/three-rag-flow.svg' | relative_url }}" alt="三種 RAG 的流程對照：Classic RAG 事先把文件切成小段、轉成向量存進索引，提問後搜尋一次、把最像的幾段組進提示詞交給模型回答；GraphRAG 事先把知識來源整理成節點與關係存進圖資料庫，提問後沿著圖找出相關的節點、關係或子圖，轉成上下文再回答；Agentic RAG 由規劃 agent 挑工具去找，取回結果後檢查夠不夠，不夠就改寫再查，夠了才彙整回答" width="760" height="780"></picture>
  </a>
  <figcaption>自製圖解，依 ByteByteGo EP235 的流程圖重新繪製。虛線框是事先建好的資料，虛線箭頭是資料供檢索使用，或 agent 回頭再查。<a href="https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic">[1]</a></figcaption>
</figure>

每一欄先看最上面那一塊，再照編號往下讀：

- **Classic RAG**：事先把文件切成小段，每一段轉成一串數字（向量），存進向量索引。使用者提問後，系統到索引裡找出最像的幾段，連同問題一起放進提示詞，模型照著這些段落回答。從頭到尾只找一次。
- **GraphRAG**：事先整理的是「有哪些人事物」和「誰跟誰有什麼關係」，存進圖資料庫。問題進來後，檢索器在圖上找出相關的節點、關係，或一小塊連在一起的子圖，轉成模型讀得懂的文字，再交給模型回答。
- **Agentic RAG**：多了一位會規劃的 agent。它依任務挑工具去找，可以是向量資料庫、文件、關係圖、網路搜尋，或其他外部工具；找回來先檢查夠不夠回答，不夠就改寫搜尋條件再找一次，夠了才彙整成答案。圖上那條繞回去的虛線，就是它跟前兩種最大的不同。

三欄放在一起看，前兩種差在事先把資料整理成什麼，第三種差在找完之後有沒有回頭檢查。

GraphRAG 這個名字最常指 Microsoft Research 2024 年的做法：先讓模型讀完所有文件，抽出人物、組織、事件和它們的關係，建成知識圖譜，再分群做摘要。[[3]](https://arxiv.org/abs/2404.16130) 官方文件講得很直接：一般的 RAG 很難把散在各處、靠共同屬性連起來的資訊串起來（原文說 connect the dots），也很難回答需要綜觀整份資料的問題。[[4]](https://microsoft.github.io/graphrag/)

Agentic RAG 則是把檢索放進 agent 的迴圈：規劃、檢索、檢查結果、不夠就改寫問題或換工具再查。2025 年的一篇綜述把它整理成一整個家族，共同點是檢索不再是一次性的動作。[[5]](https://arxiv.org/abs/2501.09136)

## 實驗怎麼做 {#setup}

資料是網站收錄的[《金瓶梅詞話》萬曆本]({{ '/jinpingmei/' | relative_url }})一百回原文，依 Wikisource 整理本收錄，沒有刪改。[[6]](https://zh.wikisource.org/wiki/%E9%87%91%E7%93%B6%E6%A2%85%E8%A9%9E%E8%A9%B1%EF%BC%88%E8%90%AC%E6%9B%86%E6%9C%AC%EF%BC%89)

- **切段**：依段落切，每段約 300 字，最長不超過 480 字，共 2,873 段、約 85 萬字元。
- **向量模型**：主要用 BAAI 的 `bge-small-zh-v1.5`，一個小型的中文 embedding 模型（把文字轉成向量，用來算兩段文字有多像），在筆電上就跑得動。[[7]](https://huggingface.co/BAAI/bge-small-zh-v1.5) 另外用同一家的多語模型 `bge-m3` 再跑一次對照。它大得多，在我的筆電上只用 CPU，光是把全書轉成向量就花了約 35 分鐘；小模型不到 2 分鐘。[[9]](https://huggingface.co/BAAI/bge-m3)
- **檢索**：把問題也轉成向量，取最像的前 5 段。
- **只看檢索，不看生成**：我沒有接模型去寫答案。前 5 段裡沒有證據，換多強的模型回答都只能猜，所以先看證據有沒有回來就夠了。

這是一個刻意做小的實驗：兩個模型、一種切法、三道題。它證明不了「GraphRAG 比較好」，只能讓你看到三種失敗各長什麼樣子。

## 答案在同一段：Classic RAG 就夠 {#classic}

第一題：「毒死武大的砒霜是從哪裡來的？」

第一名就是[第五回]({{ '/jinpingmei/text/005/' | relative_url }})這一段：

> 且說西門慶去不多時，包了一包砒霜，遞與王婆收了。

前 5 段裡有 4 段在第五、六、九回，全是這條線上的內容；換成 `bge-m3`，第一名也是同一段。答案集中在一個地方，問題的用詞（砒霜、武大）也跟原文重疊，向量檢索最擅長這種題目。

企業裡大部分的問題長這樣：「退貨要幾天內申請」「這支 API 的速率上限是多少」。答案就在某一頁，Classic RAG 加上合理的切段就夠了。這時候上 GraphRAG，是花大錢解決不存在的問題。

## 答案散在幾十回之外：要沿著關係走 {#graph}

第二題就是開頭那題：「跟武大之死有牽連的人，後來各自是什麼下場？」

向量檢索回來的前 5 段，都在第四、五、六、九回；前 20 段全落在第 1 到第 10 回。我去查真正寫到結局的段落排第幾名：

- 第八十七回，武松殺潘金蓮、王婆那段：第 46 名。
- 第七十九回，西門慶「三十三歲而去」那段：第 665 名。

換成大一號的 `bge-m3` 也沒有好多少。前 20 段多了一段第八十七回，寫武松遇赦回鄉、聽說西門慶已經死了，但潘金蓮和王婆怎麼死的，還是沒有一段排進來。

原因不難理解。向量檢索找的是「跟問題像的段落」，而問題裡最有份量的詞是「武大之死」。寫結局的段落講的是病榻、靈前、梁山，跟「武大之死」一點都不像。答案確實在書裡，只是散在好幾十回之外，要先知道「這幾個人是誰」，才知道要去哪裡找。

這正是 Microsoft 說的 connect the dots。[[4]](https://microsoft.github.io/graphrag/)

換成關係圖，路徑就很短。網站的[角色研究頁]({{ '/jinpingmei/characters/' | relative_url }})整理了 19 位主要角色，每人列 3 到 7 條人物關係，也都附原文引句與回目。從武植出發，往外走一步，就是王婆、西門慶、潘金蓮、武松四個人；每個人的結局，就寫在自己的人物弧線裡。

<figure>
  <a href="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/wuda-graph.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="rag-jinpingmei" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/wuda-graph-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/wuda-graph.svg' | relative_url }}" alt="從武植出發走一步的關係圖：王婆出主意下毒，第 87 回被武松所殺；西門慶拿來砒霜，第 79 回三十三歲病死；潘金蓮親手下毒，第 87 回被武松殺死祭兄；武松是親弟弟、負責追查，第 87 回殺嫂後投梁山。對照：同一題直接做向量檢索，前 20 段全落在第 1 到 10 回，西門慶病死那段排第 665 名" width="760" height="526"></picture>
  </a>
  <figcaption>自製圖解。關係依本站角色頁，下場依第七十九回、第八十七回原文；向量檢索名次為本文實測（bge-small-zh-v1.5）。</figcaption>
</figure>

要老實說一件事：我這裡用的不是 Microsoft GraphRAG 本身。網站的人物關係早就整理好了（AI 協作整理，附原文引句與回目），所以我直接跳過了最貴的那一步：建圖。真的從零開始，要讓模型讀完 85 萬字、抽出所有人物和關係。Microsoft 的入門文件開頭就警告，GraphRAG 會吃掉大量 LLM 資源，建議先拿小資料集和便宜的模型試。[[8]](https://microsoft.github.io/graphrag/get_started/)

所以這題真正的教訓是：**你的資料如果本來就有結構（人物表、組織圖、合約的當事人欄位），先把它當圖用，不一定要叫模型重抽一次。**

## 第一輪只拿到一半：要會追問 {#agentic}

第三題：「武松打死了人，為什麼沒有被判死刑？」

這題向量檢索表現得不錯。前 5 段有 4 段在[第十回]({{ '/jinpingmei/text/010/' | relative_url }})，第一名就是清河縣呈給東平府的公文，知縣原本擬判「絞」。另外幾段寫到知縣收了西門慶的賄賂、府尹陳文昭改寫供詞並下令把西門慶提來審，最後武松被刺配孟州。

如果系統拿這 5 段就作答，答案會是：知縣收了錢想判他死，清廉的府尹看出冤情，從輕發落。

這只對了一半。府尹明明下令要抓西門慶，後來呢？西門慶為什麼沒事？關鍵的那段排在第 13 名，沒進前 5：西門慶央親家陳宅的心腹，差家人來保連夜上東京找楊提督，楊提督再轉託蔡太師；而陳文昭正是蔡太師的門生。原文的說法是「人情兩盡」：武松免死、刺配二千里，西門慶和潘金蓮免提。

Agentic RAG 要做的，就是在作答前多問一句「還缺什麼」。我照這個做法，把第二輪的問題改成「西門慶透過誰去打點東平府府尹陳文昭？」，這次第一名就是那段打點鏈。

不過，這題還有另一個解法。換成 `bge-m3`，同一個問題第一輪就把打點鏈排在第 2 名。也就是說，第三題的失敗有一部分是小模型不夠好，不一定要動用 agent。

<figure>
  <a href="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/agentic-followup.svg' | relative_url }}" class="portfolio-lightbox" data-gallery="rag-jinpingmei" data-type="image">
    <picture><source media="(max-width: 600px)" srcset="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/agentic-followup-mobile.svg' | relative_url }}"><img src="{{ '/assets/img/technical/rag-graphrag-agentic-rag-jinpingmei/agentic-followup.svg' | relative_url }}" alt="追問的五個步驟：第一輪檢索拿回知縣受賄擬判絞、府尹改寫供詞並下令提西門慶到案、最後刺配孟州；檢查時發現還缺西門慶為什麼沒事；第二輪改問西門慶透過誰打點府尹，第一名就是關鍵段落；再檢查，親家陳宅、楊提督、蔡太師到府尹的鏈條齊了；作答：府尹人情兩盡，武松免死刺配，西門慶與潘金蓮免提" width="760" height="686"></picture>
  </a>
  <figcaption>自製圖解，依第十回原文與本文實測（bge-small-zh-v1.5）。第二輪的問題由我手動改寫，不是 agent 產品自動產生。</figcaption>
</figure>

還有一個細節。第二輪的問題是我寫的，我知道答案在哪，當然問得準。真正的 agent 要自己想出「府尹要抓西門慶，後來呢？」這一步，而這正是它最容易偷懶的地方。第一輪的 5 段讀起來很完整，有判決、有理由、有結果，一個急著收工的 agent 很可能就停在這裡。

## 升級之後，各自怎麼壞 {#failures}

三種做法都有自己的失敗方式，升級不是免費的。

**Classic RAG：切段會把因果切斷。** 第三題的判決、改供詞、打點鏈，在原文裡是連著的三段（我的切法剛好把它們切開）。段切得太碎，因果被切斷；切得太大，每段混了太多事，又不容易排上來。這通常先調切段、加關鍵字檢索、加重排序就能改善，還不到要換架構的程度。

**GraphRAG：同名的人會被合併錯。** 「六姐」這個稱呼在詞話本裡出現 81 次，分散在 37 回。[第一回]({{ '/jinpingmei/text/001/' | relative_url }})說潘金蓮「排行六姐」，孟玉樓也叫她六姐；[第三十七回]({{ '/jinpingmei/text/037/' | relative_url }})介紹王六兒，也是「排行叫六姐」。自動抽人物時，如果只看名字合併，兩個女人的關係就會被併成一個人，圖越大，錯得越難發現。版本也是個坑：同一個人，詞話本寫「陳經濟」，崇禎本寫「陳敬濟」。企業資料一樣有這種問題：同名同姓的客戶、改過名的部門、合併過的子公司。

**Agentic RAG：太早收工，或停不下來。** 判斷「證據夠了沒」的是模型自己。它可能像第三題第一輪那樣，拿到一半就覺得完整；也可能一直覺得不夠，一輪又一輪地查，花掉時間和預算。每多一輪就多一次模型呼叫，延遲和成本都跟著疊上去。

## 如果是我，我會這樣選 {#choose}

1. **先做 Classic RAG，加一份題庫。** 題庫就是 20 到 50 個真實會被問的問題，每題標好正確答案在哪一段。沒有題庫，就沒辦法判斷升級有沒有用。
2. **看失敗題長什麼樣。** 答案在原文、但排不上來，先換向量模型、調切段、加關鍵字檢索和重排序；第三題就是換模型就救回來的例子。答案散在很多地方、要靠人物或實體串起來，考慮圖。第一輪的證據看起來完整、其實少一塊，考慮讓它追問。
3. **圖先用現成的結構。** 人物表、組織圖、資料庫裡的外鍵，都是現成的關係。叫模型從頭抽，是最貴、也最容易出錯（例如兩個六姐被併成一個）的做法。
4. **Agentic 一定要有上限。** 最多查幾輪、預算多少、什麼情況直接回答「找不到」，都要事先寫死。不要讓模型自己決定要不要停。

回到 ByteByteGo 的問題：GraphRAG 和 Agentic RAG 值不值得多出來的複雜度？我的答案是，要看你的題庫有沒有它們能解決的失敗。《金瓶梅》一百回、幾百個人物、同名的稱呼，這種資料確實會撞到 Classic RAG 的極限。大部分公司的 FAQ 和產品文件，還撞不到。

## 參考資料

檢索名次為本文實測（bge-small-zh-v1.5 與 bge-m3，2,873 段，取前 5 名；未特別註明者為 bge-small-zh-v1.5），資料查核日：2026-12-06。

- **[1]** [ByteByteGo：EP235: Classic RAG, GraphRAG & Agentic RAG（2026-12-05）](https://blog.bytebytego.com/p/ep235-classic-rag-graphrag-and-agentic)
- **[2]** [Lewis et al.：Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks（arXiv，2020）](https://arxiv.org/abs/2005.11401)
- **[3]** [Edge et al.：From Local to Global: A Graph RAG Approach to Query-Focused Summarization（arXiv，2024）](https://arxiv.org/abs/2404.16130)
- **[4]** [Microsoft GraphRAG：官方文件首頁](https://microsoft.github.io/graphrag/)
- **[5]** [Singh et al.：Agentic Retrieval-Augmented Generation: A Survey on Agentic RAG（arXiv，2025）](https://arxiv.org/abs/2501.09136)
- **[6]** [維基文庫：金瓶梅詞話（萬曆本）](https://zh.wikisource.org/wiki/%E9%87%91%E7%93%B6%E6%A2%85%E8%A9%9E%E8%A9%B1%EF%BC%88%E8%90%AC%E6%9B%86%E6%9C%AC%EF%BC%89)
- **[7]** [Hugging Face：BAAI/bge-small-zh-v1.5 模型卡](https://huggingface.co/BAAI/bge-small-zh-v1.5)
- **[8]** [Microsoft GraphRAG：Getting Started](https://microsoft.github.io/graphrag/get_started/)
- **[9]** [Hugging Face：BAAI/bge-m3 模型卡](https://huggingface.co/BAAI/bge-m3)
