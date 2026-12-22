# gstack（2026-12-22 已移除）

> 本檔保留三件事：為什麼移除、原本的用途改用什麼、要重裝時怎麼做。`docs/` 已被 `_config.yml` 排除，本檔不會發佈到網站。移除前的完整使用建議見本檔的 git 歷史。

## 不要誤刪

- **repo 根目錄的 `.gstack/` 不是 gstack 的殘留**：裡面是漫畫與書籍的工作檔（約 2.8 萬個檔案），不在 git 裡，刪了救不回來。
- `~/.gstack/` 留有 2026-06 到 2026-09 的設計稽核截圖與報告，`design-review-2026-07-16.md` 會引用。
- 官方的 `gstack-uninstall` 會刪掉「目前所在 repo」的整個 `.gstack/`。日後若重裝又要移除，**一定要在 repo 以外的資料夾執行**，並加 `--keep-state`。

## 為什麼移除

- 真正用過的主要是 `/design-review`，最後一次是 2026-09-02；其餘 skill 大多從安裝起就沒用過，早已關閉。
- 跑一次 `/design-review` 要先載入約 137 KB 的說明，而且每修一處就自動 commit。
- 官方對 Windows 只保證安裝與核心 skill 能用，`/design-review` 不在其中。

## 原本的用途改用什麼

| 當你做這種變更 | 做法 |
|---|---|
| 任一頁的視覺／版面／內容改動 | `/site-verify`（桌機與 390px 手機截圖、頁面錯誤、橫向溢出、破圖、H1） |
| 人類圖引擎 `assets/js/human-design/*.js` | `npm test` |
| 人類圖流程／互動改動 | `/site-verify`，互動部分用 Playwright 操作 |
| 效能敏感頁（人類圖、攝影 grid） | 沒有直接替代；需要時用 Playwright 量載入時間 |

## 要重裝時

1. 新版預設只裝 10 個核心 skill，`design-review` 要另外指定套件：
   `git clone --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup --pack design,browser`
2. `~/.claude/settings.json` 的 `skillOverrides` 已在 2026-12-22 清掉 gstack 的停用項目，重裝後不想用的 skill 要重新設為 `off`。這個設定依名稱比對，會連同名的專案 skill 一起隱藏。
3. setup 會自動註冊 Stop hook（`gstack-timeline-stop`），站主不要。移除指令：
   `~/.claude/skills/gstack/bin/gstack-settings-hook remove-source --source gstack-timeline-stop`

## SEO／名單目標

最對症的是 `marketing-skills` 外掛（`seo-audit`、`schema`、`analytics`、`ai-seo`），不是 gstack。它已安裝，但在本 repo 被 `settings.local.json` 停用；要用時再開。
