# 全站健檢總結 2026-12

基準量測見 `audit/baseline-2026-12.md`（同一分支）。原本規劃五個 PR（SEO、效能、無障礙、連結、CI），量測後縮成兩個，其餘只列清單。理由：SEO 與無障礙分數已在高檔、站內壞連結全在 vendor／mini-site，分開開 PR 只會多出審查負擔；而且每個 worktree 約佔 4.5 GB 硬碟。

## 一、PR 清單與建議合併順序

| 順序 | PR | 內容 | 會改變畫面嗎 |
|---|---|---|---|
| 1 | 本 PR（`audit/ci-and-meta-2026-12`） | 新增 `npm test` 的 CI；四個自帶 `<head>` 的版型補上 twitter 標籤；本總結 | 不會 |
| 2 | 效能 PR（`audit/performance-2026-12`） | 腳本延後載入等，細節見該 PR | 見該 PR 說明 |

本 PR 先合併：之後所有 PR（包括效能 PR）都會先跑過測試。

## 二、本 PR 改了什麼

### 1. CI：`.github/workflows/test.yml`（新檔）

- 觸發：push 到 master、所有 pull request。
- 只跑 `npm test`（`node --test`，不需要 `npm install`，也不需要任何 secret 或 token）。不建置 Jekyll，部署仍由既有的 GitHub Pages 流程負責。
- `permissions: contents: read`；checkout 設 `persist-credentials: false`。
- 使用的 action（都是 GitHub 官方，版本鎖到 commit SHA）：
  - `actions/checkout` v7.0.1 = `3d3c42e5aac5ba805825da76410c181273ba90b1`
  - `actions/setup-node` v7.2.0 = `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce`
- Node 用 24，跟本機一致。

### 2. twitter 標籤補齊（4 個版型）

`_includes/head.html` 本來就有完整的 twitter 標籤；缺的是幾個自己寫 `<head>` 的版型，它們有 og 標籤、沒有對應的 twitter 標籤。這次照各自 og 標籤的值補上，沒有新增圖片、沒有改任何文字：

| 版型 | 補了什麼 | 補上後的頁數（本機建置實測） |
|---|---|---|
| `_layouts/jinpingmei-chapter.html` | twitter:title、twitter:description（圖片原本就由共用 include 提供） | 202 |
| `_layouts/jinpingmei-character.html` | twitter:title、description、image | 19 |
| `_layouts/photobook-literary.html` | twitter:title、description、image | 7 |
| `_layouts/jinpingmei-short.html` | twitter:title、description、image | 3 |

全站「有 og:title、沒有 twitter:title」的頁面，從基準的 256 頁降到 22 頁。剩下的是 `/jinpingmei/` 底下 15 個目錄、導覽、寫真集單頁等頁面（各用不同的頁面寫法），以及 `nft/` 獨立 mini-site 的 7 頁（規定不動）。要補的話再告訴我。

## 三、需要你決定的事（沒有改）

### 1. 編輯索引列的金色字對比不足（會改變畫面）

`/technical/articles/`（8 處）和 `/technical/ai-agent-consulting/`（12 處）的 axe 對比錯誤，在乾淨建置上重測後確認是真的，不是動畫造成的誤判。全部來自同一個元件 `.work-row` 的兩個顏色：

| 元素 | 現在的顏色 | 白底對比 | 標準 | 可改成 | 改後白底／滑過底色 |
|---|---|---|---|---|---|
| 左邊大編號 `.w-num`（25.6px） | `#E5A300`（`assets/css/style.css:6326` 一帶） | 2.19 | 大字 3.0 | `#A87800` | 3.92／3.64 |
| 右上小標 `.w-year`（11px） | `#c9a23a`（`style.css:4952` 一帶） | 2.41 | 小字 4.5 | `#8A6400` | 5.38／4.98 |

這個元件**首頁也在用**（首頁那幾列有淡入動畫，axe 掃描時還沒出現，所以沒被算進去）。改色等於把首頁索引列的品牌金調深，所以列給你決定：

- A. 照上表調深兩個顏色（只影響 `.work-row`，其他地方的品牌金不動）。
- B. 只改 11px 的小標，大編號維持品牌金（大編號偏裝飾，小標是要讀的字）。
- C. 不改。

### 2. title 過長

字元數超過 60 的頁面有 226 頁（基準報告 §六）。主因是後綴 ` | Swanky Studio 史旺基工作室`，`head.html` 已經在標題含「史旺基」或「Swanky」時省略後綴。要不要再縮短，牽涉標題措辭，依規定不動，列給你決定。

## 四、只列清單、沒有改的項目

### 外部連結疑似失效（404）

本機請求得到 404 的外部連結（基準報告 §四）。不刪文章，也沒有改連結，請你決定換網址、改成存檔版本，或保留：

- Flickr 的一個 collection 連結
- digitaljournalist.org
- research.google 的一篇文章
- blur.io、blast.io（出自 `/technical/blur-frontend-shutdown-nft-liquidity/`）
- thinkfacility.com（出自 `/technical/grok-bot-model-routing/`）

`fonts.googleapis.com` 等根網址的 404 是誤報。403／429（博物館、wikisource 等擋自動請求的網站）不算壞，需要的話我可以用真瀏覽器逐一複核。完整清單在 `audit/baseline-2026-12/links.json` 的 `external.problems`。

### 站內壞連結

6 處引用、3 個目標，全在 `nft/` mini-site 和 `assets/vendor/` 的範例檔裡，依規定不動。

### 部署大小

`_site` 1,124.5 MB，超過 GitHub Pages 建議的 1 GB。這次兩個 PR 都沒有新增圖片。瘦身方向仍待你選。

## 五、驗證方式

見 PR 說明。
