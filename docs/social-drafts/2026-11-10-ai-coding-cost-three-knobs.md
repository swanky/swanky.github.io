# 社群貼文草稿：2026-11-10 AI 寫程式的錢花在哪

- 文章：https://swanky.github.io/technical/ai-coding-cost-three-knobs/（2026-11-10 已上線，正式站 200，可以發）
- 起草：Hermes（Hermia）。注意：連結的 `utm_content=claude` 與起草者不符；規則只有 claude／gpt／grok 三個值，Hermes 該歸哪一個由站主決定，發文前改
- 狀態：未發布，等站主決定
- 配圖：封面是史旺姬在黃銅計費錶前拚命把閃電旋鈕往回轉的插畫；依 2026-10-18 站主立場，貼文不標示 AI 創作，平台明文要求時才標

---

### X

同一個 prompt、同一個模型，只把 effort 從 high 拉到 max，有開發者的花費從 24 美元變成 88 美元。

同一天 Anthropic 說，Fable 5.2 開 high 每題只要 Opus 5.5 開 max 的一半。

兩件事都是真的。差在你算的是哪一題、開哪一檔。這篇拆 AI 寫程式的錢到底花在哪。

https://swanky.github.io/technical/ai-coding-cost-three-knobs/?utm_source=x&utm_medium=social&utm_campaign=ai-coding-cost-three-knobs&utm_content=claude

### LinkedIn

AI 寫程式太貴，第一個反應常常是：換個模型吧。

這週 Claude 出了新模型 Fable 5.2，我把官方數字、官方的選模指南，還有開發者在 X 上貼的實測放在一起看，結論有點反直覺：

一、牌價只是起點。同一個模型，只改 effort，花費就能差三倍多；別人量的每題成本，不能直接套到你身上。

二、錢大多花在「讀」。有人拆帳單，94% 是讀取和快取，輸出只占 6%；長時間工作時，98% 的 token 是模型在重讀自己的對話。

三、官方建議的順序是：先讓它能檢查自己的成果，再調 effort，最後才換模型。

四、用 API 和付月費訂閱，是兩本帳。前者算每件任務的錢，後者算每週能做完多少事。

文末附一個一個下午就能做完的自測方法：三題、兩個模型、兩檔 effort。

https://swanky.github.io/technical/ai-coding-cost-three-knobs/?utm_source=linkedin&utm_medium=social&utm_campaign=ai-coding-cost-three-knobs&utm_content=claude

#AIAgent #ClaudeCode #AI導入
