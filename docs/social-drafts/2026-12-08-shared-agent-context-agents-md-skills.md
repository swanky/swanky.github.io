# 社群貼文草稿：2026-12-08 多工具共用規則與技能

- 文章：https://swanky.github.io/technical/shared-agent-context-agents-md-skills/
- 起草：Claude（上線這篇的 agent）
- 狀態：未發布，等站主決定
- 同一份正文另存桌面（UTF-8 BOM，可直接複製）：`C:\Users\swank\Desktop\shared-agent-context-agents-md-skills-linkedin.txt`、`C:\Users\swank\Desktop\shared-agent-context-agents-md-skills-x.txt`

---

### X

換 AI 工具那天，什麼帶得走？

我讓 Hermes Agent、Claude Code、Codex 共用同一份總綱和技能：規則只寫一份，能機械判斷的交給測試，對話和記憶則要另外搬。

https://swanky.github.io/technical/shared-agent-context-agents-md-skills/?utm_source=x&utm_medium=social&utm_campaign=shared-agent-context-agents-md-skills&utm_content=claude

### LinkedIn

團隊花了半年把 AI 工具調教好，換一家就要重來嗎？

12 月 7 日有一封公開信主張：使用者寫下來的指令、技能、知識庫，應該能在不同廠商的 agent 之間重複使用。我自己的網站平常就有三個 AI 工具輪流進來做事，這篇記錄我現在的做法：

・一份工具中立的總綱（AGENTS.md），各工具的入口只寫幾行
・技能只留一份正本，鏡像交給腳本產生，兩邊不一致測試就失敗
・被糾正一次，就把教訓寫成測試、技能或總綱，記憶排最後

也寫了它會怎麼壞：共用的規則檔也是共用的攻擊面；讀不到總綱的 agent，只能給通用的答案。

https://swanky.github.io/technical/shared-agent-context-agents-md-skills/?utm_source=linkedin&utm_medium=social&utm_campaign=shared-agent-context-agents-md-skills&utm_content=claude

#AIAgent #ClaudeCode
