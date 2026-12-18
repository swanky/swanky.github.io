# Hermes 插件黑客松前 10 名／Harness、Loop、Graph 社群貼文草稿

- 文章一：https://swanky.github.io/technical/hermes-plugin-hackathon-top10/
- 文章二：https://swanky.github.io/technical/harness-loop-graph-ai-agent-layers/
- 起草：Claude
- 狀態：未發布，等站主決定
- 配圖：文章封面 `assets/img/linkedin/hermes-plugin-hackathon-top10.jpg`、`assets/img/linkedin/harness-loop-graph-ai-agent-layers.jpg`

## 文章一：Hermes 插件黑客松前 10 名

### X

在提示詞寫「不准合併 PR」，AI 說記住了；三小時後對話被壓縮，它還是合了。

Hermes 插件黑客松前 10 名，多數把這種規則搬到工具執行前的關口。我讀了十個專案的程式，每件畫一張圖：怎麼擋、哪裡擋不到。

https://swanky.github.io/technical/hermes-plugin-hackathon-top10/?utm_source=x&utm_medium=social&utm_campaign=hermes-plugin-hackathon-top10&utm_content=claude

### LinkedIn

你在提示詞裡寫「不准合併 PR，要先問我」，AI 回答好的。三小時後對話被壓縮兩次，它覺得測試都綠了，就把 PR 合了。它沒有說謊，只是那句話已經不在它的記憶裡。

Nous Research 的 Hermes 插件黑客松前 10 名，多數在處理這件事：把「請 AI 記得」換成「AI 忘了也照樣會執行的關口」。我讀了十個專案的 README 與程式，替每一件畫了一張運作圖。

比得獎名單更有用的，是作者自己在 README 列出的「擋不到的路」。Plan Mode 的 82%、Mandate 的 29/29，分母是什麼，我也一併拆開。

https://swanky.github.io/technical/hermes-plugin-hackathon-top10/?utm_source=linkedin&utm_medium=social&utm_campaign=hermes-plugin-hackathon-top10&utm_content=claude

## 文章二：Harness、Loop、Graph

### X

AI Agent 又失敗了，先別改提示詞。

問問是哪一層壞了：它能不能動手（執行框架）、結果是不是真的（迴圈）、接下來輪到誰（工作圖）。附診斷表、證據強度與檢查清單。

https://swanky.github.io/technical/harness-loop-graph-ai-agent-layers/?utm_source=x&utm_medium=social&utm_campaign=harness-loop-graph-ai-agent-layers&utm_content=claude

### LinkedIn

Karpathy 請 ChatGPT 外推 OpenAI 的估值，它回答約 1.7 兆美元。他要求把變數直接印出來，結果是約 20 兆。

模型沒有存心說謊，只是整個流程裡沒有任何一步要它拿出證據。Whitemon 把 AI Agent 的失敗拆成三層：執行框架管它能不能動手，迴圈管結果是不是真的，工作圖管接下來輪到誰。從最上面找第一個符合的症狀，就是下一個該修的地方。

我把原文的圖全部重畫，補上 Karpathy 的 autoresearch 逐格對照，也寫了原文沒說透的六個限定：測試綠了不代表規格都對、worktree 不是權限沙盒、檢查本身也要防止被改。

https://swanky.github.io/technical/harness-loop-graph-ai-agent-layers/?utm_source=linkedin&utm_medium=social&utm_campaign=harness-loop-graph-ai-agent-layers&utm_content=claude
