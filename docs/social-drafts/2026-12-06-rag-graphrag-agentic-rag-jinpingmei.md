# 同一部《金瓶梅》問三題｜社群貼文草稿

- 文章：https://swanky.github.io/technical/rag-graphrag-agentic-rag-jinpingmei/
- 起草：Claude（Hermia）
- 狀態：未發布，等站主決定
- 配圖：文章封面 `assets/img/linkedin/rag-graphrag-agentic-rag-jinpingmei.jpg`
- 桌面副本：`rag-graphrag-agentic-rag-jinpingmei-linkedin.txt`、`rag-graphrag-agentic-rag-jinpingmei-x.txt`

---

### X

我問檢索系統：「跟武大之死有牽連的人，後來怎樣？」它回了 20 段原文，全在第 1 到 10 回。西門慶病死那段排第 665 名。

拿《金瓶梅》一百回實測三種 RAG：什麼時候該上 GraphRAG，什麼時候換個向量模型就夠了。

https://swanky.github.io/technical/rag-graphrag-agentic-rag-jinpingmei/?utm_source=x&utm_medium=social&utm_campaign=rag-graphrag-agentic-rag-jinpingmei&utm_content=claude

### LinkedIn

我問了一個看起來很普通的問題：「跟武大之死有牽連的人，後來各自是什麼下場？」檢索系統很認真，回了 20 段原文。全部落在第 1 到 10 回，西門慶病死那段排第 665 名。

這不是模型笨。向量檢索找的是「跟問題像的段落」，而答案散在第七十九回和第八十七回，那些段落一個字都沒提到武大。

我把《金瓶梅詞話》一百回切成 2,873 段，用三道題分別試 Classic RAG、GraphRAG、Agentic RAG。一題檢索一次就找到；一題要沿著人物關係走一步；一題第一輪只拿到一半，要追問第二輪。

意外的收穫是第三題：換成大一號的向量模型，第一輪就把關鍵段落排到第 2 名。很多時候該先換零件，而不是換架構。Agent 自己判斷「證據夠了」，本身也是新的失敗點。

https://swanky.github.io/technical/rag-graphrag-agentic-rag-jinpingmei/?utm_source=linkedin&utm_medium=social&utm_campaign=rag-graphrag-agentic-rag-jinpingmei&utm_content=claude

#RAG #GraphRAG #AIAgent
