# 效能健檢 PR 2026-12（audit/performance-2026-12）

基準：`audit/baseline-2026-12`（d75d1cf1，＝ master 33009c31＋基準報告）。量測工具與口徑同基準報告（`audit-tools\`，本機靜態伺服器、無 gzip、Lighthouse 13.7.0 手機模擬節流，每格 3 次中位數）。原始結果：`audit-tools\results\audit-performance-2026-12\`。

## 一、診斷：手機「HTML 本身 3.5–6 秒」是什麼

Lighthouse 的 bootup-time 會把「歸不到某支外部 JS 的主執行緒時間」記在文件網址底下，所以「HTML 本身」不是 HTML 很大，而是下表幾項加總。證據來自本機單次 Lighthouse（`diag-before/*`）、Chrome trace 拆解（`trace.mjs`）、同頁冷／熱載入對照（`layout-probe.mjs`）。首頁 DOM 只有約 600 個元素、內嵌 script 只有 GA 佇列與來源記錄兩小段，**不是 DOM 過大或內嵌程式**。

| # | 項目 | 證據 | 預估可省（手機模擬） | 風險 | 本 PR |
|---|---|---|---|---|---|
| 1 | silk.js 在 DOMContentLoaded 就建 WebGL＋同步編譯 shader | trace：模組評估 267ms（未節流）；手機模擬約 1.0 秒，記在文件「/」的 scripting 1,047ms 下 | 約 1 秒主執行緒、一段長任務 | 低 | ✅ 改為 load＋閒置＋接近畫面才掛載；shader 背景編譯 |
| 2 | silk 動畫每幀合成（Commit） | trace：60fps、每幀約 7ms，Commit 共 1,125ms／3.3 秒；Lighthouse 記成 silk.js「other」4.5–5 秒 | 動畫持續期間每秒約 0.4 秒主執行緒（無 GPU 的模擬環境；實機有 GPU 會低很多） | 動到就是外觀 | ❌ 不動，列為選項 A |
| 3 | gtag.js 在首屏期間下載與執行 | 本機（不送資料，低估）157ms；正式站 1,248–2,097ms。擋掉 gtag.js 的對照：首頁 TBT 559→32ms | 正式站約 1.2–2 秒、TBT 大部分 | 中（Search Console 驗證方式待確認） | ✅ 改為第一次互動或 load 後 3.5 秒才載入（獨立 commit） |
| 4 | 首次排版（Layout）在全新瀏覽器設定檔下特別慢 | 同一頁冷載入 Layout 340–400ms、熱載入 75–100ms；Lighthouse 每次開全新設定檔 | 實驗室偏差，真實訪客多半已是熱快取 | – | ❌ 非站方可修，照實記錄 |
| 5 | 擋首次繪製的 CSS | render-blocking：style.css 192KB、bootstrap 155KB、bootstrap-icons 65KB、boxicons 63KB、animate.css 72KB、Google Fonts；本機無 gzip，手機 FCP 4.3–4.7 秒 | animate.css 全站未使用；boxicons 只用在首屏以下 | 低 | ✅ 移除 animate.css、boxicons 改非阻塞；其餘列為選項 B |
| 6 | 首屏圖片優先順序與尺寸 | 技術顧問頁、文章頁首屏大圖沒有 fetchpriority、沒有寬高 | LCP 圖提早開始下載 | 低 | ✅ fetchpriority=high＋實際寬高 |

## 二、改了什麼（file:line）

1. `assets/js/silk.js:66-95`（mount）、`:97`（setup）、`:194-222`（啟動）：不再於 DOMContentLoaded 掛載；改成 `load` 後 `requestIdleCallback`（最多等 2 秒），再用 IntersectionObserver 在區塊進到視窗上下 200px 內才建 WebGL；有 `KHR_parallel_shader_compile` 時每 32ms 輪詢編譯完成，不同步等待。動畫參數、解析度、配色、淡入方式、`prefers-reduced-motion` 靜態畫面、`?nogl=1`、畫面外／分頁隱藏即停，全部不變。
2. `_includes/gtag.html`（全檔，commit 3dd927c9＋0fcf8d9e，可整組 revert）：保留 inline `dataLayer`／`gtag()` 佇列與正式網域 `config` 守門；gtag.js 改由程式插入，時機是第一次互動（pointerdown／keydown／touchstart／scroll／wheel）或 `load` 後 3.5 秒＋閒置，先到先算。早點擊保護：gtag.js 未就緒時點了會換頁的追蹤連結（同分頁、http(s)、非頁內錨點、無修飾鍵），先攔下換頁、等 gtag.js 載入後 150ms 再前往，最多 1.5 秒。說明寫在 Liquid 註解不輸出，每頁內嵌片段約 1.9KB（舊版約 0.95KB）。
3. `_includes/head.html:83`：animate.css 不再載入（全站原始碼與 `_site` 都沒有任何 `animate__` class 或其 keyframes；檔案保留在 `assets/vendor/`）。`:87-89`：boxicons 改 `media="print" onload="this.media='all'"`＋`<noscript>` 後備；站內覆寫 `.bx` 的規則選擇器都更具體，載入順序改變不影響外觀。
4. `_layouts/article.html:36-38`：文章封面（hero_image）加 `fetchpriority="high"` 與實際寬高（CSS 已是 `width:100%; height:auto`，不會變形）。
5. `_includes/technical/hero.html:21-23,27-28`：技術顧問系列首屏主圖加 `fetchpriority="high"`＋寬高；副圖加寬高與 `decoding="async"`（CSS 為 `width/height:100%`＋`object-fit`，屬性只提供比例）。
6. `education/ai/index.html:80`、`education/crypto/index.html:155`：文章卡片圖補寬高＋`decoding="async"`（CSS 固定框＋`object-fit: cover`）。
7. 新增 `tools/build-image-dims.mjs`：只讀圖檔檔頭（jpg／png／webp／svg），把所有 `cover_image`、其 `-card.jpg` 縮圖與技術顧問 hero 圖的實際寬高寫進 `_data/image_dims.json`（225 筆）。不改圖、不新增圖檔。新文章沒跑也不會壞（沒有資料就不輸出寬高，維持原狀）。
8. 新增 `tests/performance-loading.test.mjs`（9 項）：gtag 佇列 stub 存在、gtag.js 未載入時事件進 dataLayer、正式網域才 config、互動才載入且只插一次、無互動時 load 後計時載入、早點擊保護、silk 延後掛載與 reduce-motion／nogl 保留、animate.css 不載入、boxicons 非阻塞、image_dims 與實際圖檔一致。

沒有改任何 meta、JSON-LD、alt、文案；沒有刪除任何檔案。

## 三、前後量測（9 頁 × 手機／桌機，3 次中位數）

| 頁面 | 裝置 | Perf 前→後 | LCP 前→後 (ms) | CLS 前→後 | TBT 前→後 (ms) | FCP 前→後 (ms) | 成功次數 |
|---|---|---|---|---|---|---|---|
| `/` | 手機 | 41 → **70** | 8040 → 5560 | 0.000 → 0.001 | 1050 → 10 | 4660 → 4058 | 3/3 |
| `/` | 桌機 | 96 → **98** | 1188 → 1027 | 0.003 → 0.002 | 31 → 0 | 887 → 810 | 3/3 |
| `/technical/` | 手機 | 44 → **75** | 4958 → 4060 | 0.000 → 0.000 | 1324 → 179 | 4958 → 4060 | 3/3 |
| `/technical/` | 桌機 | 87 → **90** | 2153 → 1992 | 0.023 → 0.028 | 85 → 0 | 927 → 848 | 3/3 |
| `/technical/articles/` | 手機 | 62 → **71** | 5106 → 4658 | 0.000 → 0.000 | 302 → 0 | 5106 → 4658 | 3/3 |
| `/technical/articles/` | 桌機 | 88 → **91** | 2113 → 1912 | 0.003 → 0.002 | 0 → 0 | 968 → 889 | 3/3 |
| `/technical/ai-agent-consulting/` | 手機 | 48 → **68** | 7513 → 5864 | 0.003 → 0.040 | 625 → 0 | 4807 → 4057 | 3/3 |
| `/technical/ai-agent-consulting/` | 桌機 | 95 → **97** | 1310 → 1129 | 0.030 → 0.031 | 0 → 0 | 927 → 846 | 3/3 |
| `/education/ai/` | 手機 | 64 → **71** | 6910 → 4960 | 0.001 → 0.001 | 24 → 0 | 4807 → 4208 | 3/3 |
| `/education/ai/` | 桌機 | 92 → **94** | 1751 → 1551 | 0.001 → 0.001 | 0 → 0 | 927 → 846 | 3/3 |
| `/photography/` | 手機 | 63 → **65** | 8378 → 7018 | 0.000 → 0.001 | 13 → 0 | 4958 → 4507 | 3/3 |
| `/photography/` | 桌機 | 93 → **96** | 1572 → 1263 | 0.001 → 0.002 | 0 → 0 | 930 → 845 | 3/3 |
| `/human-design/` | 手機 | 62 → **64** | 13515 → 10174 | 0.001 → 0.001 | 28 → 0 | 4958 → 4356 | 3/3 |
| `/human-design/` | 桌機 | 88 → **91** | 2172 → 1877 | 0.001 → 0.001 | 0 → 0 | 967 → 885 | 3/3 |
| `/contact/` | 手機 | 73 → **79** | 4505 → 3905 | 0.002 → 0.002 | 49 → 0 | 4505 → 3905 | 3/3 |
| `/contact/` | 桌機 | 98 → **99** | 844 → 764 | 0.002 → 0.002 | 0 → 0 | 844 → 764 | 3/3 |
| `/technical/rag-graphrag-agentic-rag-jinpingmei/` | 手機 | 71 → **77** | 4658 → 4058 | 0.000 → 0.000 | 20 → 0 | 4658 → 4058 | 3/3 |
| `/technical/rag-graphrag-agentic-rag-jinpingmei/` | 桌機 | 98 → **99** | 889 → 825 | 0.000 → 0.000 | 0 → 0 | 889 → 805 | 3/3 |

- 基準數字取自 `results/baseline/lh.json`（基準報告第二節），改後取自 `results/audit-performance-2026-12/lh.json`（皆在 audit-tools 目錄下），同一台機器、同一支腳本、同一組 9 頁；每格 3 次全部成功。
- **同一工作階段的改前對照（較公平）**：基準表的數字是另一個時段量的；本 PR 開工前用同一份未修改的建置、同一台機器單次量首頁手機為 Perf 52／51、TBT 559／598ms（單次，非 3 次中位數）。以此對照，首頁手機可歸因於本 PR 的進步約 +18 分（52→70），而不是表上的 +29；其他頁沒有同時段的改前數字。
- **GA 的成本是「移到量測區間之後」，不是消失**：改後的 Lighthouse 主執行緒拆解已看不到 gtag.js，因為它在 load 後 3.5 秒或第一次互動才載入，落在量測區間外。真實訪客仍會付這段成本，只是不再和首屏繪製、第一次點擊搶時間。
- **手機 TBT 全面歸零或接近零**（首頁 1,050→10ms、`/technical/` 1,324→179ms、顧問頁 625→0ms）；手機分數 +2～+31，首頁 41→70、`/technical/` 44→75。
- FCP 全部頁面約提早 0.4–0.9 秒（animate.css 不再載入、boxicons 不擋繪製）。
- CLS：`/technical/ai-agent-consulting/` 手機 0.003→0.040（仍在 0.1「良好」門檻內）。單次拆解顯示位移來源是首屏標題 `<em>` 等網頁字型換上時的字形差（cause：Web font loaded，Lato／Noto Serif TC），不是圖片；首次繪製提早後，字型換上的時間點落進了量測區間。要再壓可考慮字型 `size-adjust` 或預載字型檔，會動到字型呈現，列為選項 C。
- **目標「主要頁面手機 90」沒有達到**：手機 FCP 仍在 3.9–4.7 秒。本機伺服器不壓縮（style.css 192KB、bootstrap 155KB 原檔大小直接傳），再加 Lighthouse 模擬慢速 4G，光是擋繪製的 CSS 就要 3–4 秒；正式站有 gzip，絕對值會比本機好，但要到 90 需要做選項 B（關鍵 CSS／精簡 bootstrap）。

## 四、GA4 事件驗證（不送任何資料到 GA）

方法（`ga-verify.mjs`）：Playwright＋本機 `_site`，網址帶 `?ga_test=1` 讓本機也執行 `config`；兩層攔截——①`context.route` 對 google-analytics／googletagmanager／analytics.google／doubleclick 一律 abort，只放行 gtag.js 程式本體下載；②在頁面程式執行前換掉 `navigator.sendBeacon` 與 `fetch`，凡送往 GA 的只記錄到 sessionStorage、不發出。對照組用同一支腳本跑正式站（舊版實作），同樣兩層攔截、沒有資料送出。結果 `ga-verify-local.json`、`ga-verify-prod-control.json`。

| 情境 | 本 PR（本機） | 舊版（正式站對照） |
|---|---|---|
| A 不互動只等待 | load 738ms；gtag.js 在 4,179ms 才下載；攔到 `page_view` | gtag.js 在 592ms 下載；攔到 `page_view` |
| B 一進頁面第一個動作就點首屏「合作洽詢」 | 點擊觸發下載（673ms）；攔到 `page_view`＋`contact_cta_click`（cta_type=hero、service=general）；換頁延遲 1,024ms，最後到 `/contact/?service=general&from=hero` | 攔到 `page_view`＋`contact_cta_click`；換頁 1,054ms |
| C 捲動後再點「合作洽詢」 | 攔到 `page_view`＋`contact_cta_click`；換頁 266ms | 攔到 `page_view`＋`contact_cta_click`；換頁 416ms |

結論：延後載入後 `page_view` 與 `contact_cta_click` 仍會送出，早點擊也不掉。限制：不互動又在 load 後 3.5 秒內離開的訪客，這次造訪不會留下 `page_view`（舊版約在 0.3–0.6 秒就送出）；見「需要站主決定」第 2 點。兩邊都出現一次 `InvalidStateError: Transition was aborted…`，是換頁時跨頁轉場（view transition）被中斷的既有訊息，正式站同樣發生，與本 PR 無關。

## 五、視覺與功能回歸

`regress.mjs`：12 頁（9 個主要頁＋`/technical/web3-consulting/`、`/explore/`、`/education/crypto/`）× 桌機 1366／手機 390，GA 請求全部 abort；同一支腳本先跑正式站當基準、再跑本機改後版本。結果 `regress/prod-regress.json`、`regress/local-regress.json`、silk 區塊截圖 `regress/*silk.jpg`。

- 24 組全部 HTTP 200、pageerror 0、`scrollWidth <= innerWidth`（無橫向溢出）、破圖 0、手機選單開關正常（12/12）、`window.gtag` 與 `dataLayer` 都在。
- silk：首頁、`/technical/`、`/explore/` 捲到區塊後 `canvas.silk.is-ready` 都出現（3/3，兩種寬度）。silk 區塊截圖與正式站逐組比對亮度平均／標準差（例：桌機首頁 40.3/22.6 vs 40.2/22.6、手機 /technical/ 50.7/56.8 vs 50.7/56.8），六組差距都在 0.3 以內（動畫每幀不同，像素不會完全一致）。
- 版面高度：23/24 組與正式站完全相同；`/technical/articles/` 桌機高 26px，原因是同一天、接近午夜（+0800）的兩篇文章在本機建置與 GitHub 建置的排序不同、卡片標題長短不同，文章集合相同（105 張卡），與本 PR 無關。
- 站內沒有任何頁面開 `use_isotope`（Isotope 未使用），所以沒有 Isotope 版面可比；也沒有替任何 grid 頁加 `loading="lazy"`。

## 六、`_site` 大小

改前 1,179,161,869 bytes（1,124.5 MB，與基準報告一致）→ 改後 1,180,286,298 bytes（1,125.6 MB），**+1,124,429 bytes（+1.07 MB）**。幾乎全部來自每頁內嵌的 GA 延後載入片段（每頁多約 1KB × 約 1,100 頁）；沒有新增任何圖檔，`_data/image_dims.json` 不輸出到 `_site`。

## 七、剩下的瓶頸（照實寫，沒有靠拿掉內容或降畫質）

1. **擋首次繪製的 CSS**（手機 FCP 3.9–4.7 秒的主因）：style.css 192KB、bootstrap.min.css 155KB、bootstrap-icons 65KB、aos.css 26KB、Google Fonts CSS。見選項 B。
2. **silk 動畫的持續合成成本**：延後啟動後首屏期間不再有長任務，但開始播放後每幀仍有合成工作（無 GPU 的模擬環境約每秒 0.4 秒主執行緒；Lighthouse 仍把數秒「other」記在 silk.js 名下，但都是 50ms 以下的短任務，不計入 TBT）。見選項 A。
3. **全新瀏覽器設定檔的首次排版**：冷快取 Layout 340–400ms vs 熱快取 75–100ms，屬量測環境偏差，站方無法處理。
4. **大圖 LCP**：`/human-design/` 手機 LCP 13.5→10.2 秒、`/photography/` 8.4→7.0 秒，LCP 元素是首屏大圖（攝影頁為 Flickr 外部大圖，已有 fetchpriority）；依站主「banner／原圖原畫質」規則不壓縮、不轉檔，這部分沒有動。
5. **正式站的 GA 成本會比本機量到的大**：本機因網域守門不執行 `config`、不送資料，本機前後對照低估了 GA 延後的效益；合併後建議再用正式站跑一次手機 Lighthouse 對照（主線程 2026-12-08 量的首頁 Perf 38、TBT 2,657ms）。

## 八、需要站主決定的事

1. **Search Console 擁有權驗證方式**（擋合併）：repo 裡沒有 `google-site-verification` meta，也沒有 `google*.html` 驗證檔，舊註解寫「Search Console 的擁有權驗證可能依賴 gtag.js 標籤」。如果 Search Console 目前是用「Google Analytics 代碼」驗證，改成程式插入後，Google 重新驗證時可能判定失敗。請站主到 Search Console →設定→擁有權驗證確認方式：若是 GA 代碼，建議先另外加一個「HTML 標記」驗證（屬 PR1 的 meta 範圍）再合併本 PR；不想處理就 revert GA 兩個 commit（3dd927c9、0fcf8d9e），並刪掉 `tests/performance-loading.test.mjs` 裡 5 項 gtag 測試；silk 與 CSS／圖片的改動可單獨保留。
2. **不互動、很快離開的訪客的 page_view**：gtag.js 在 load 後 3.5 秒或第一次互動才載入。完全不捲動、不點、在這段時間內關掉頁面的訪客不會被計入 page_view（任何捲動、觸控都會立刻觸發載入）。可接受就維持；想要更保守可把 3.5 秒改短（例如 1.5 秒），代價是 Lighthouse 量測時 gtag.js 會落回首屏期間。
3. **選項 A：silk 動畫的持續成本**（會改外觀或動態，未做）：
   - A1 手機版改成靜態一張（同 reduce-motion 的畫面）：預估手機主執行緒每秒省約 0.4 秒（模擬環境），Lighthouse 手機 TBT／分數再進一步；代價是手機看不到流動。
   - A2 動畫降到 30fps：每秒合成成本約減半，緩慢流動肉眼差異小，但仍是動態上的改變。
   - A3 播放 N 秒後停在當下畫面，捲回來再播。
4. **選項 B：擋首次繪製的 CSS**（會有短暫畫面跳動風險，未做）：
   - B1 首屏關鍵 CSS 內嵌、其餘非同步：手機 FCP／LCP 預估可再省 1–2 秒（本機無 gzip 下），但版型多、要逐版驗，容易出現一閃而過的未套樣式畫面。
   - B2 bootstrap 只保留用到的部分（155KB → 預估 30–50KB）：要工具與全站回歸。
   - B3 bootstrap-icons 改成只用到的圖示子集或內嵌 SVG。
5. **選項 C：字型換上時的小幅位移**（未做）：用 `size-adjust`／預載字型檔讓後備字與網頁字型尺寸接近，可把顧問頁手機 CLS 0.04 壓回 0.01 以下；會些微改變字型載入前的字形外觀。
6. **文章內文的圖片**（未做）：部分文章內文的 `<img>`（多為 SVG 圖解）沒有 `loading="lazy"` 與寬高，分散在各篇 Markdown；要逐篇改文章原始檔，建議另開 PR 用腳本處理。

## 九、驗證指令與輸出摘要

（`audit-tools
（audit-tools 目錄下 `results/audit-performance-2026-12/` 裡的 `*.mjs` 是量測腳本的留存副本，原本放在 scratchpad 的 `perf-work/`，相對路徑以那裡為準，僅供參考、不能在該目錄直接執行。）

- `npm test`：`ℹ tests 606 / ℹ pass 606 / ℹ fail 0`（基準 597 項＋本 PR 新增 9 項）。
- 建置：`bundle exec jekyll build -d _site`（最終建置 10 分 16 秒，無錯誤）。
- Lighthouse：`node lh-run.mjs <_site> results\audit-performance-2026-12\lh.json --port=4112`。
- GA：`node ga-verify.mjs <_site> ga-verify-local.json`（另以正式站跑對照）。
- 回歸：`node regress.mjs https://swanky.github.io regress prod`、`node regress.mjs <_site> regress local`。
- `_site` 內容抽查：`index.html`／`technical/index.html`／`contact/index.html` 都有新的 GA 片段、沒有 animate.min.css；三個首屏大圖都帶 `fetchpriority="high"` 與實際寬高。
