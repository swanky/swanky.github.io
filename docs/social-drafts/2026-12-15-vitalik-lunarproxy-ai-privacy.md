# 社群貼文草稿｜2026-12-15 Vitalik 的 LunarProxy 實驗

- 文章 https://swanky.github.io/technical/vitalik-lunarproxy-ai-privacy/
- 起草 Claude（Claude Code）
- 狀態 未發布，等站主決定
- 桌面副本採 UTF-8 BOM，可直接複製
  - `C:\Users\swank\Desktop\vitalik-lunarproxy-ai-privacy-linkedin.txt`
  - `C:\Users\swank\Desktop\vitalik-lunarproxy-ai-privacy-x.txt`
- 配圖沿用文章封面 `assets/img/linkedin/vitalik-lunarproxy-ai-privacy.jpg`。僅在發布平台明文要求時標示 AI 創作。

---

### X

Vitalik 用中文寫提案、再用模型翻成英文，還是被 AI 認出是他寫的。

他這次實驗：翻成中文再翻回英文，能抹掉用字習慣；但 10 位技術作者的貼文，OpenAI 的強模型 Astra 回譯後仍全部猜中作者。

改寫藏得住口氣，藏不住你怎麼推理。怕被認出，就別把能拼出你的細節送出去。
https://swanky.github.io/technical/vitalik-lunarproxy-ai-privacy/?utm_source=x&utm_medium=social&utm_campaign=vitalik-lunarproxy-ai-privacy&utm_content=claude

### LinkedIn

送出前讓 AI 幫你把問題改寫一遍，對方就認不出你了嗎？

Vitalik 曾匿名改寫一份以太坊提案，先寫中文、再用模型翻成英文，還是被 AI 從 27 份文件裡挑了出來。抓到他的不是用字，是他解釋數學的習慣。

這週他公開自己做的 AI 隱私代理 LunarProxy，附上實驗：把文字翻成中文再翻回英文。同一段經文的 10 種譯本，內容一樣、只差文筆，翻完連本機模型都分不出誰是誰；換成 10 位技術作者各寫各的回答，OpenAI 的強模型 Astra 翻完仍全部猜中作者。改寫洗得掉文筆，洗不掉你提到什麼、怎麼推理。

我讀完程式碼和結果檔，帶走的判斷是：「別誤送機密」和「別被認出是誰」是兩件事。前者在送出前把關就有用；後者要從網路、付款、內容一起想，最該留在本機的，是那些單看不敏感、湊在一起就能拼出你的細節。

文章也拆了它怎麼付錢又不露身分，以及這個實驗哪些地方要打折看。
https://swanky.github.io/technical/vitalik-lunarproxy-ai-privacy/?utm_source=linkedin&utm_medium=social&utm_campaign=vitalik-lunarproxy-ai-privacy&utm_content=claude
