---
name: platform-image
description: 使用 OpenAI Platform 專案金鑰生圖、改圖，或查詢 API 餘額、贈額到期日與金鑰狀態。只在使用者指定平台額度、API 生圖或點名此技能時使用。一般生圖或其他途徑額度用完時，不自動切換。
---

# 平台額度生圖

從本 repo 根目錄執行。Codex 用 `$platform-image`，Claude Code 用 `/platform-image`。兩者共用 Windows 使用者的認證與本機工具。若只問設定、查帳或預覽，不得送出付費請求。

## 執行方式

只有使用者明確要求查帳、餘額、扣款或期限時，才查詢帳務。一般生圖、改圖和驗證金鑰都不查帳。送出後若逾時或失敗，先檢查本機輸出並回報狀況，未經要求不開啟用量頁、不重送。

PowerShell 每次執行先設路徑，以下指令按需求單獨選用。

```powershell
$py = "$env:LOCALAPPDATA/platform-image/venv/Scripts/python.exe"
$dir = ".agents/skills/platform-image/scripts"
```

- 查金鑰可否讀取指定模型，執行 `& $py -I -X utf8 -B "$dir/image.py" verify`。此項不產圖，無法證明有圖片寫入權限。
- 查最新餘額與期限，執行 `& $py -I -X utf8 -B "$dir/credits.py"`。只有這一步使用 Playwright，透過本機 Chrome 新分頁唯讀查看 Personal 帳務。請使用者在 Chrome 確認連線。若無法連線，提供[餘額](https://platform.openai.com/settings/organization/billing/overview)及[到期明細](https://platform.openai.com/settings/organization/billing/credit-grants)，註明未查到最新資料。禁止推估或引用上次餘額充當現值。
- 回報查詢時間、組織、總額、每筆可用餘額、最近到期日與已過期項目。明細如有分頁或與總額不符，明示資料不完整。區分原額度與餘額。金鑰所屬組織由建立者確認，無法指定扣哪一筆贈額。若使用者限定只花特定贈額或要求硬性費用上限，無法確保就先停下來說明。

## 產圖

使用本機 OpenAI Python SDK 直接連線至 OpenAI Images API。Claude Code 也可執行同一支 Python 程式，不必啟動 Codex 對話。生圖流程不開瀏覽器。

每次任務首次付費前，核對[官方圖片指南](https://developers.openai.com/api/docs/guides/image-generation)與[模型清單](https://developers.openai.com/api/docs/models/all)，優先選擇最擅長精細構圖與參考圖編修的旗艦模型。2026 年 12 月 27 日核對後採用 `gpt-image-2.6-sunburst`，預設使用最高畫質 `max`，構圖規劃採 `complexity=high`。兩個參數分別控制繪製品質和規劃程度。不要傳入舊模型的 `input_fidelity`。若官方已有明確接替的旗艦，先更新 image.py 的 MODEL、核對最高畫質參數、驗證模型和預覽請求，再同步技能。不能只按版本號猜測。無法查證、無權存取或模型失敗時先說明，不自動降級。

```powershell
& $py -I -X utf8 -B "$dir/image.py" generate --prompt "晨霧中的台北街景" --out output/imagegen/taipei.png
& $py -I -X utf8 -B "$dir/image.py" edit --image input.jpg --prompt "保留構圖，改為黃昏" --out output/imagegen/dusk.png
```

預設只檢查請求。使用者明確要求使用 API 額度產圖時，才在對應指令加上 `--spend`。每次一張，依指定張數執行。可加 `--size 1536x1024` 或重複指定 `--image`。對內容有幫助的參考圖與素材可直接上傳，不必逐張問；範圍與例外見 `AGENTS.md`「參考圖與素材的上傳授權」。遵守專案品牌參考圖要求，先檢視參考圖。不自動改走其他額度。完成後核對圖檔，交付路徑、模型、提示詞及張數。

預覽和付費使用相同的參數與參考圖順序。預覽不讀金鑰，不能證明模型的成圖效果。批次處理先看第一張的原尺寸成圖，再繼續。需要逐張核算時，加入 `--receipt` 指定私有目錄內未使用的 .json 檔，保留回覆的規格、用量與原圖雜湊。核算時依[模型費率](https://developers.openai.com/api/docs/models/gpt-image-2.6-sunburst)分別計入文字輸入、圖片輸入及圖片輸出，與帳務實扣分開標示。缺用量、規格不合或有 `.png.pending` 時先停下來核對。程式停用自動重試，不覆寫舊稿。

## 本機設定

本機已安裝專用環境。若換機，需 Windows、Python 和支援 `max`、`complexity` 的 OpenAI SDK，再執行以下兩行。

```powershell
python -I -m venv "$env:LOCALAPPDATA/platform-image/venv"
& $py -I -m pip install openai pywin32 pillow playwright
```

新增或輪替金鑰時，請使用者在[金鑰頁](https://platform.openai.com/api-keys)選擇有額度的 Personal 組織與 Default project，建立專案金鑰，開啟 Images 寫入與 Models 讀取。執行 `& $py -I -X utf8 -B "$dir/setup.py"`，讓使用者自行貼入本機文字視窗，按 Ctrl+S。存放位置為 Windows 認證管理員的 `Codex/platform-image/Personal`。禁止把金鑰放進對話、指令、檔案、日誌或版本庫。停用時在平台撤銷金鑰並移除本機認證。
