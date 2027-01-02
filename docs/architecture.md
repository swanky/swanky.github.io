# Architecture Reference

> On-demand reference for swanky.github.io (Layer 3). `docs/` is excluded from Jekyll, so this file is never published. Linked from `CLAUDE.md`. Read before changing layouts, content collections, front matter, or the Human Design engine.

## Layout Inheritance

All layouts extend `default.html`, which assembles the page from includes:

```
default.html  →  head.html + header.html + {{ content }} + footer.html + scripts.html
  ├─ home.html      — Pass-through (used by index, blog, technical, education pages)
  ├─ page.html      — Standard page wrapper
  ├─ post.html      — Blog/photo gallery posts
  └─ article.html   — Articles collection entries
```

## Content Collections

- **`_posts/`** — Two types:
  - Photo gallery posts (`.html`): front matter includes `model_name`, `model_social`, `flickr_album`, `photo_count`, `cover_image`.
  - Article posts (`.md`): front matter includes `layout: article`, `categories`, `cover_image`, `hero_image`, `source_url` (LinkedIn, `www.` subdomain), `source_url_x` (X), `description`, `keywords`. Use `categories: [technical]` for 技術顧問 articles, `categories: [claude-code]` for AI學習分享 articles. `article.html` renders single- or dual-source「本文同步發佈於…」links from whichever `source_url*` fields exist.
- **`_se_library/`** — 軟體工程學習分享的單則頁（事故、人物、做法、書、文章、互動題，共 233 頁）。和 `_data/se_library/*.json` 一起由 `tools/se-library/import.py` 產生，**不要手改**：網站版的改字、補出處、台灣中文版書名、補充名詞寫在 `tools/se-library/overrides.json`，照片與圖說寫在 `tools/se-library/photos_src.json`（先跑 `photos.py` 再跑 `import.py`）。版型 `_layouts/se-item.html`＋`_includes/se-lib/`；相關條目、上一則／下一則在匯入時就算好，版型不掃整個 collection。檢查在 `tests/se-library.test.mjs`、`tests/se-play.test.mjs`。
- **Subdirectory pages** — nested HTML pages organised by section (see Site Structure below). (There is no `_articles/` collection — articles are regular posts with `layout: article`.)

## Site Structure

```
主頁          /
攝影寫真      /photography/  → photo-albums/ awards/ personal-works/ archive/ uniform/ models/ (SWANKY MODELS 虛擬模特兒經紀子站：talent/<slug>/ work/ inquiry/；資料源 _data/models.yml，圖片經 _includes/models/photo.html 參照既有寫真集資料)
技術顧問      /technical/    → articles/ ai-agent-consulting/ (AI Agent 導入顧問 offer page, homepage-funnel CTA target) web3-consulting/ ai-visual-production/ agentic-engineering/ (Agentic 系列策展頁) rwa/
教育訓練      /education/    → agentic-engineering/ (AI 企業培訓正式商品頁，含 #ai-research 應用情境模組) ai/ (免費 AI 學習入口) → learn/ai-basics/ (AI 入門自學教材：總覽＋history/ llm/ prompt/ mcp/ skill/ agent/ 六幕)
                             modeling/ crypto/ (enterprise soochow trading defi nft web3-essentials/)
                             software-engineering/ (軟體工程學習分享：大廳、timeline/ 五十多年的時間軸、九大主題 testing…economics、superintelligence/ 八課、九區總覽 events people techniques books play ai-views industry generations glossary、單則頁、五張圖解、learn/from-zero/ 六幕)
                             llms.txt (整區頁面清單，給 AI 檢索用，由 _data/edu_zone.yml 的 llms 分組產生)
                             claude-code/ → 轉址 agentic-engineering/（ADR 0003）；ai-crypto-research/ → 轉址 agentic-engineering/#ai-research（ADR 0005）
給企業        /enterprise/   ← 可以轉寄給同事的一頁說明（和技術顧問線同一套樣式）
洽詢          /contact/      ← 全站單一洽詢表單；?service=<topic>&from=<page> 預選主題並帶 GA4 來源（option value 是 GA4 連續性鍵，改名只改顯示文字）。對外按鈕一律連到這裡或頁內申請表，不用 mailto（`tests/contact-form-script.test.mjs` 會擋）；訊息欄的開頭由 `_data/contact_briefs.json`（靜態）或 `sessionStorage` 的 `brief:tarot_tool`／`iching_tool`／`numerology_tool`（工具結果）帶入。人類圖單人與合盤報告的頁內申請表共用 `assets/js/core/core-inquiry.js`，不送出生資料
人類圖        /human-design/ ← client-side tool (see Human Design Generator below)
職場塔羅      /tarot/        ← client-side tool (see Tarot Reflection Tool below); compare.html = 原版偉特對照頁; daily/ = 今日一牌
自我探索      /explore/      ← 自我探索實驗室 hub（工具館總覽，data 驅動；see Self-Discovery Lab below）
星座命盤      /astrology/    ← client-side 星盤（beta：行星星座可信，ASC/宮位待 golden 驗證）
八字排盤      /bazi/         ← client-side 八字（beta：四柱五行十神大運可排，日柱錨點待 golden 驗證）
易經問卦      /iching/       ← client-side 起卦（六爻+梅花，本卦/動爻/之卦，非 beta）
奇門策略      /qimen/        ← 奇門策略地圖內容頁 + tool/ 教育示意工具（示意九宮格，非正式排盤）
媒體報導      /press/       ← 內容全在 _data/press.yml；整頁是一張正在印的紙（see 媒體報導 below）
NFT策展       /nft/          ← separate mini-site, copied as-is (no layouts or front matter; files added here go live); index.html includes client-side wallet-connect CloneX gallery (publicnode RPC + Arweave, local-first images with on-chain fallback)
```

## 媒體報導（`/press/`，2026-12-26 改版）

- **內容**：`_data/press.yml`。`years` 依年份由新到舊，每一則有媒體、類型、日期、標題、說明、連結和照片；`wall` 是首屏那面媒體名牆，`n` 是那一列排滿要幾個字寬。連結分三種標示：站內存檔（`save`）、網路存檔（`kept: true`）、原文已失效（`gone: true`）。新增一則：加進 `years`，媒體沒上過牆就再加進 `wall`。
- **版面與程式**：`assets/css/press.css`（接在 `survey.css` 後面）、`assets/js/press.js`。紙（`#pr-web`）和滾筒（`.pr__roll`，`position: sticky; bottom: 0`）疊在同一格；捲動多少，滾筒就轉多少。滾筒表面的反字，是讀頁面上 `data-ink` 的字和 `.pp__i` 的照片畫進貼圖的，想讓某段字出現在滾筒上，加 `data-ink` 就好。照片的四色疊印是 CSS 混合模式，由 `--k` 決定印到哪裡。
- **退路**：沒有 WebGL2 時是 CSS 畫的滾筒；減少動態時滾筒不轉、照片直接完整；沒有 JavaScript 時整頁照樣能讀。
- **存檔頁**：六頁 `press/*.html` 用 `_layouts/press-article.html`。測試在 `tests/press-layout.test.mjs`。分享圖 `assets/img/press/og-press.jpg`，首屏大改之後要重拍。

## 技術顧問線（`/technical/`、`/technical/ai-agent-consulting/`、`/technical/web3-consulting/`、`/enterprise/`、`/contact/`；2026-12-26 改版）

- **文字**：`_data/advisory.yml`（合作方式、交付物、不做什麼、兩段互動的題目與結論、流程、公開成果、經歷）；資歷列表讀 `_data/enterprise_evidence.yml`，工作坊與培訓讀 `_data/courses/agentic_engineering.yml`。`ways` 的順序＝首屏沙盤的山頭順序（`hub.js` 的 `PEAKS`）。
- **片段**：`_includes/survey/`（`process` 流程、`faq` 問答＋FAQPage、`evidence` 資歷、`workshop` 工作坊）。
- **程式**：`assets/js/survey/`。`terrain.js` 即時地形（WebGL2，JS 的 `height()` 和 GLSL 的 `land()` 是同一條式子，要一起改）；`routes.js` 兩段互動的判斷（純函式，測試直接載入）；`hub.js` 首頁沙盤；`walk.js` AI 與 Web3 兩頁走進地形；`flow.js` AI 頁的瓶頸示意動畫；`page.js` 影片、換圖、複製重點。
- **帶去洽詢頁**：按下「帶著這個結果來信」才把答案存進 `sessionStorage` 的 `brief:ai_route`、`brief:web3_route`（各存各的，不和教育區的 `edu_brief` 共用，才不會帶到別門課的舊內容）。看的是例子就寫「我參考的例子」，訪客自己的那一行留空。洽詢頁左邊的圖跟著主題換（設定在 `_data/contact_topics.json` 的 `pic`，圖檔在 `survey.css` 的 `.ct[data-pic]`）。
- **量測**：挑題目、按例子、作答都記 `advisory_decide`（`place`：`technical_hub`、`ai_route`、`web3_route`；`choice`：選了哪一題或得到哪個結論）。
- **測試**：`tests/survey.test.mjs`。

## 技術專欄列表與 Agentic 系列（`/technical/articles/`、`/technical/agentic-engineering/`；2026-12-26 改版）

- **列表頁的主題**：`_data/column.yml`。每篇 technical 文章歸一個主題（`posts`），樓的順序由程式決定：依篇數從左邊最矮排到右邊最高，篩選鈕反過來由多到少，名單裡的先後不影響畫面；`first` 是先讀哪三篇和為什麼；`series` 是下面四個系列。`label` 只是同一個名字加上斷行位置。**新文章上線要在這裡加一筆**，漏了文章照樣會出現在清單，但城市裡沒有窗，`tests/column.test.mjs` 會擋。
- **系列頁的順序**：`technical/agentic-engineering/index.html` 的 front matter，`agentic_groups` 是三段路的文章順序（系列導覽 `_includes/series-nav.html` 也讀它），`agentic_starts` 是四種人各先走哪四站。
- **小圖**：`<封面檔名>-mini.webp`（256×144），由 `tools/make-cover-minis.py` 產生，`tools/make-cover-thumbs.ps1` 結尾會自動呼叫。窗裡的畫面、列表式清單的縮圖都用它。
- **城市會自己長大**：`city.js` 的 `layout(counts, room, unit)` 依現有篇數算出每層幾扇窗、樓要多高、整座城市縮多小，文章變多會自動加寬、加高、縮小到剛好放得下，上限 12 個主題。測試用現在的篇數和放大後的篇數驗證不會碰到標題。所以加文章不用重做 banner。
- **卡片式與列表式**：清單預設大圖卡片，可以切換成緊密的列表；選擇記在瀏覽器的 `column_look`。卡片圖用 `-card.jpg`。
- **程式**：`city.js` 畫城市（WebGL2，一棟樓一個主題、一扇窗一張小圖），`column.js` 管挑主題、滑過窗、篩選與搜尋；`climb.js` 用 `terrain.js` 畫山，路線固定由山腳往上之字形，每一站一盞燈。
- **清單的連結**：連結放在標題裡，用 `a::after` 鋪滿整列。不要在連結上用 `display:contents`，鍵盤按 Tab 會整個跳過（測試會擋）。
- **分享圖與退路**：`assets/img/survey/city.webp` 是沒有 WebGL2 時的底圖；兩頁分享圖是 `og-column.jpg`、`og-series.jpg`。圖上沒有寫篇數或主題名，加文章不用重拍。

## nav_active Values

- `photography` — all photography section pages
- `technical` — technical consultant pages and `categories: [technical]` posts
- `education` — education pages and `categories: [claude-code]` posts
- `human-design` — human design generator page (`/human-design/`)
- `tarot` — workplace tarot reflection tool (`/tarot/`) and daily-tarot (`/tarot/daily/`)
- `explore` — 自我探索實驗室 hub (`/explore/`). The「自我探索」dropdown parent highlights for any nav_active in the `explore_navs` list (explore/human-design/astrology/bazi/ziwei/tarot/iching/qimen/…), defined at the top of `_includes/header.html`
- `qimen` — qimen strategy map (`/qimen/`) and demo tool (`/qimen/tool/`)
- `press` — press/media pages
- `nft` — NFT pages
- `home` — homepage only

## Front Matter Variables

- `nav_active` — Highlights the active nav item (see values above)
- `header_transparent` — `true` for transparent header (only on index.html)
- `extra_css` — Inline CSS injected into a `<style>` tag in head
- `extra_head` — Additional HTML injected into `<head>` (e.g. JSON-LD blocks)
- `use_isotope` — Loads Isotope JS (photography grid pages)
- `use_glightbox` — Loads GLightbox CSS+JS (photography lightbox pages)
- `use_models` — Loads `assets/css/models.css` (SWANKY MODELS sub-site pages under `/photography/models/`; light gallery theme, `sm-` prefix)
- `use_purecounter` — Loads PureCounter JS (education/crypto, education/modeling pages)
- `use_human_design` — Loads the Human Design engine (vendor astronomy-engine UMD + `hd-ui.js` ES module) via `scripts.html`
- `use_tarot` — Loads the Tarot engine (`tarot-ui.js` ES module) via `scripts.html`
- `use_qimen_demo` — Loads the Qimen demo grid (`qimen-ui.js` → `qimen-grid.js` + `qimen-demo-data.js`) via `scripts.html` (educational demo, not real charting)
- `use_tarot_daily` — Loads the daily-tarot tool (`tarot-daily.js`, reusing the tarot engine + `core-daily.js` day-lock) via `scripts.html`
- `use_astrology` — Loads the astrology chart tool (vendor astronomy UMD + `astro-ui.js` → `astro-chart/houses/aspects/svg` + `core-astro`/`core-cities`) via `scripts.html`. **beta**: ASC/houses pending golden.
- `use_hub`／`use_bazi`／`use_ziwei` — 自我探索首頁、八字、紫微（vendor astronomy UMD ＋ `assets/js/observatory/{hub,bazi,ziwei}-page.js`；後兩支再 import 各自的 `*-ui.js`）。`*-ui.js` 的 `?v=` 寫在 `*-page.js` 裡，改了要兩邊一起換，`tests/observatory.test.mjs` 會核對。
- `use_bazi_daily` — Loads the daily-wuxing tool (`bazi-daily.js`, day-pillar arithmetic only, no astronomy engine) via `scripts.html`.
- `use_iching` — Loads the I Ching tool (`iching-ui.js` → `iching-cast`/`iching-hexagrams`(64 King Wen)/`iching-data-texts`/`iching-svg` + `core-rng`) via `scripts.html`. Coins/plum-number/plum-time casting → primary + moving lines + resulting hexagram.
- `hero_image` — Opt-in top banner on single article pages (requires `cover_image`; default off). Site convention: synced LinkedIn/X articles set it `true`; `cover_image` alone still drives list cards / og:image / JSON-LD.
- **教育訓練區專用**（`/education/` 底下）：`art`（首屏插畫的代號，對 `_data/edu_art.yml`，寫了就載入大廳樣式）、`kt`（大標斷點，`前半｜後半`）、`crumb`（麵包屑短名）、`zone_end`（`false` 不放頁尾兩段、`next` 只放相鄰主題）、`skin`（`lens`＝模特兒課兩頁：沿用大廳骨架，改載紙面＋底片＋紅蠟筆這一套）。說明見下方「Education — 整區共用」。
- **SEO / structured-data fields**: `seo_title` (`<title>` override), `keywords` (meta keywords), `breadcrumbs` (array of `{name, url}` → visible breadcrumb + `BreadcrumbList` JSON-LD via `breadcrumbs-jsonld.html`). See `_includes/head.html` for the full set of SEO/OpenGraph fields.

## Asset Paths

Always use Jekyll's `relative_url` filter:
```liquid
{{ '/assets/img/example.jpg' | relative_url }}
```

## Data Files (`_data/`)

共用的 `survey.css` 由 `_includes/head.html` 統一載入和更新版本號。技術顧問、專欄列表、系列、企業內訓、洽詢與媒體報導等頁面設 `use_survey: true`，其他樣式依原本的 `extra_head` 追加。

- `services.yml` — Homepage service cards (title, icon, color, description)
- `divination_services.yml` — Self-discovery lab tool/service cards: `id, title, subtitle, category` (birth-map|inquiry|ritual|service|ethical-boundary), `status` (live|beta|coming-soon|manual-service|not-recommended), `visibility` (public|hidden|internal), `priority, phase, route, icon, input_type, use_cases, cta_label, note, related`; the `qimen` entry also carries `partner_cta {enabled,label,url}`. Public presentation fields only — internal scoring stays in the private plan doc. Rendered via `_includes/explore-category.html` + `explore-card.html`.
- `navigation.json` 共用主選單、網站總覽與頁尾。`links` 放名稱及路徑，`primary`、`overview`、`footer` 決定各自的順序。`children` 供選單和總覽共用。攝影區另以 `overview_items` 排序。課程、書單和探索工具仍由各自的資料檔產生。
- `contact_topics.json` 控制 `/contact/` 的選項、標題、引言、填寫提示、插圖和保密提醒。`id` 也是舊連結的 `service` 和送出事件代號。
- `social_links.yml` 保存公開帳號。有 `icon` 的帳號列在社群列，`homepage` 選出首頁結構化資料的帳號。故事頁的結構化資料使用全部帳號。
- `companion_sites.json` 保存公開專站的 `home`、`enabled` 和回站規則。`portrait_style.yml` 只存五題的查詢條件，站內練習網址在 `navigation.json` 的 `links.portrait.url`。`poteto_reading.yml` 保存各篇的延伸閱讀。
- `_config.yml` 的 `timezone` 固定為 `Asia/Taipei`。Windows 首次建置先跑 `bundle install`，取得 `tzinfo-data`。技術專欄沿用 Jekyll 分類清單的順序，發布時間相同時依原稿路徑降冪排列。`npm run check:site` 會將列表、文章與結構化資料的發布日期和原稿逐篇核對。
- `_config.yml` 的 `email`、`ga_measurement_id`、`forminit_id` 供模板讀取。工具從頁面上的 `site-contact` 取得信箱。`llms.txt` 的文字由人工維護，信箱由 Jekyll 代入。

提交前跑 `npm test`。用正式環境建置後，跑 `npm run check:site` 驗證實際輸出。改到專站或攝影教學開關時，加跑 `JEKYLL_ENV=production bundle exec ruby tools/check-companion-sites.rb --switches`。

## Vendor Libraries (bundled in `assets/vendor/`)

Bootstrap, AOS (`data-aos`), Isotope, GLightbox, PureCounter, Animate.css, Boxicons, Bootstrap Icons. Isotope/GLightbox/PureCounter loaded conditionally via front matter flags.

## Human Design Generator (`/human-design/`) & Composite (`/human-design/relationship/`)

A self-contained, client-side app — no backend; birth data never leaves the browser.

- **Pages**: `human-design/index.html`（`use_human_design: true`）＋ `human-design/relationship/index.html`（`use_hd_composite: true`，合盤）；both inject `WebApplication` + `FAQPage` JSON-LD via `extra_head`; loaded through the corresponding flags in `_includes/scripts.html`（vendor UMD first, then ES module entry）。
- **Engine core** (`assets/js/human-design/`): `hd-engine` (orchestration) → `hd-adapter`（`toHumanDesignChart` 正規化：gates/channels/centers）→ renderers。`hd-astro`（ephemeris via astronomy-engine）、`hd-judge`、`hd-timezone`、`hd-cities`、`hd-data-*`（gates / channels / centers / texts / qr / fixing）。
- **BodyGraph v2 render pipeline**（2026-07 bodygraph v2 全案）: `hd-geometry-v2`（幾何單一事實源：VIEWBOX2/CENTER_SHAPES2/GATE_ANCHORS2/CHANNEL_PATHS2/channelHalfDs2）＋ `hd-theme`（THEMES_V2 三主題 tokens：classic/modern/dark，各含 v26 `skin` 與合盤 `compose` 區塊）＋ `hd-bodygraph`（`renderBodygraph`，assertReportSafe 四紅線：no polygon/style/class/gradient）＋ `hd-export-v2`（匯出四式）。v1（`hd-geometry`/`hd-svg`/`hd-svg-string`）保留供 `?bodygraph=v1` 回退。報告端（swanky-human-design）import 本站幾何與主題＝單一事實源方向：本站 → 報告端，不可反轉。
- **Composite (合盤) modules**（2026-07-11）: `hd-composite`（`computeComposite`：電磁/同伴/主導/妥協四類 truth table、合盤中心＋dynamic 五態、definition 連通分量）＋ `hd-bodygraph-compose`（`renderCompositeBodygraph`：案 B 視覺＝四類色 casing＋A 實線/B 虛線雙編碼）＋ `hd-composite-texts`（文案、禁詞註記檔頭）＋ `hd-composite-ui`（頁面 entry）＋ `hd-export-compose`（合盤匯出四式）＋ `hd-form`（出生表單 factory，prefix 參數化，單人/合盤共用——`hd-ui` 亦改用）。單人→合盤帶入走 `sessionStorage['hd:composite:a']`（表單輸入、非 URL）。
- **首頁畫面層**（2026-12-26）: `assets/css/hd-home.css`（一律加 `.hdx`／`.hs`／`.hm`／`.ho` 等前綴，只給 `/human-design/` 用；`tools.css` 是合盤、星座、八字、易經、數字、奇門共用，不要為這一頁改它）＋ `hd-sky.js`（首屏星盤：讀表單目前的值 → `computeChart` → canvas；算完在 `document` 發 `hd:sky` 事件，帶 `{chart, when}`；離開畫面或訪客關閉動態就停）＋ `hd-read.js`（讀圖區聽 `hd:sky`；`topic()` 決定亮哪裡、說什麼，`answer()` 是「這張圖：…」）。兩支都只呼叫引擎與渲染器，不改它們。圖說和引擎判定的一致性由 `tests/human-design/read-guide.test.mjs` 核對；版面與操作 `npm test` 看不到，改完要在瀏覽器實際排一次盤（電腦、手機、關閉動態）。
- **Fixing arrows**: planet-table ▲/▼ exaltation/detriment markers from `hd-data-fixing.js` (data ported from SharpAstrology, MIT). Nodes intentionally show no arrows — this matches the standard more closely than reference sites.
- **PNG export metadata**: all exported PNGs embed birth data as iTXt chunk（keyword `hd-birth`，`core-export.js` `injectPngText`）。單人 payload＝name/date/time/place（no lat/lon）；合盤 payload＝`{v, kind:'composite', a:{…}, b:{…}}`——報告端 ingest 以 `kind` 分流。SVG 匯出不帶 iTXt。
- **Tests** (`tests/human-design/*.test.mjs`, `npm test` via `node --test`): astro / timezone / geometry(v1+v2) / mandala / judge / bodygraph-v2 / fixing / **golden**（單人 28 組：humandesignasia/Maia 實測）/ **composite golden**（16 組：SelfMap 逐條＋Jovian/Maia 官方數量雙站交叉，方法論見私有 `docs/hd-redesign/composite-golden-design.md`）/ **visual regression**（單人 24＋合盤 24 SVG 快照 byte-identical）。另有 `tools/hd-composite-differential.mjs`（JS↔報告端 Python compose 對拍，本機手動、npm test 不依賴姊妹 repo）。
- **astronomy-engine loading** (non-obvious — see Known Gotchas in `CLAUDE.md`): browser uses the UMD global `Astronomy`; Node tests use `createRequire()` via the vendored `assets/vendor/astronomy-engine/package.json` `"type":"commonjs"` override.

## Tarot Reflection Tool (`/tarot/`)

A client-side tool framed as a **workplace reflection** aid (not fortune-telling / divination): write a question → spread is recommended by question complexity → draw (crypto-shuffled) → per-position readings → funnels to paid async/1:1 guidance (`/contact/` form + stablecoin), mirroring the HD funnel. Positioning, copy, and safety boundaries come from the owner's `tarot-1on1` skill (tarot as a reflection mirror).

- **Pages**: `tarot/index.html` (tool — sets `use_tarot: true`; injects `WebApplication` + `FAQPage` JSON-LD via `extra_head`; loaded by `_includes/scripts.html`; no third-party vendor, so it avoids the HD `type:module`/UMD gotcha) and `tarot/compare.html` (原版偉特 RWS × 史旺基版 deck-comparison page; shares the `tarot-overlay` lightbox shell with the tool's card modal).
- **Card art**: AI-generated 墨線復古 uniform-girl deck (all 78 rendered PNGs). All tarot imagery lives under one tree `assets/img/tarot/`: `uniform/` + `clonex/` (768×1152 web JPGs), `rws/` (public-domain Waite 720px comparison set), and `print/` (in git but excluded from `_site` via `_config.yml`) holding `uniform/`+`clonex/` 1024×1536 masters and `rws/` 1080×1920 scans. Pip counts must be verified by high-zoom crops of the full-res PNG — low-zoom full-frame counting undercounts.
- **Engine** (`assets/js/tarot/`, ES modules, DOM-free logic layer is Node-testable): `tarot-rng` (crypto.getRandomValues + Fisher-Yates), `tarot-deck` (78-card structure), `tarot-spreads` (single/three/five + `recommendSpread` complexity heuristic), `tarot-draw`, `tarot-data-texts` (merges `tarot-text-{major,wands,cups,swords,pentacles}.js` — original zh-TW four-part readings), `tarot-card-svg` (programmatic card faces), `tarot-export-svg` (PNG + QR/CTA), `tarot-ui` (browser entry; defensive `setHTML`/`setText` like `hd-ui`).
- **Tests** (`tests/tarot/tarot.test.mjs`, `node --test`): deck integrity, shuffle/draw fairness, reading completeness (all 78 have 4 parts), and a banned-scare-word regression.
- **Content spec**: `tools/tarot-writing-spec.md` — voice + 7 safety rules used to author the card readings (no event prediction, no scare words, reversed = another angle, refer out when needed).
- **Gotcha**: the card-face SVG is re-parsed as **strict XML** for PNG export, so font-family names inside `style="…"` MUST use single quotes — double quotes break the attribute and the export silently fails to decode (on-page HTML render is lenient and hides the bug).

## Self-Discovery Lab (`/explore/`)

「Swanky 自我探索實驗室」把 `/human-design/` 與 `/tarot/` 從兩個單點工具，升級成有分類、藍圖、倫理立場與商業服務的工具館（Phase 1，詳規劃見私有 `docs/self-discovery-tools-plan.md`）。Hub 的工具清單吃 `_data/divination_services.yml`；首屏的天球儀與四種讀法由 `hub-page.js` 用各工具自己的引擎即時算。

- **Hub** (`explore/index.html`, `layout: home`): 首屏（填一次生日＋天球儀）→ 同一片天空四種讀法（出生地圖）→ 當下問事 → 行動儀式 → 商業與策略服務（四類都吃 `_data/divination_services.yml`）→ 倫理邊界「有些事，我們選擇不做」（ethical-boundary 項）+ 技術透明區 + 免責。JSON-LD: CollectionPage + BreadcrumbList（後者由 breadcrumbs front matter 自動生成）。
- **共用 include 三件套**（新頁一律用；既有 HD／塔羅暫不強制改用，列 backlog）: `tool-privacy.html`（隱私 pill / 完整框，`daily=true` 加 localStorage 說明）、`tool-disclaimer.html`（`variant='medical-legal'` 加強版）、`tool-method-note.html`（排盤規則手風琴，`rules` 以全形 `｜` 分隔、需唯一 `id`）。文字統一來源見規劃 §13。
- **Hub 元件**: `explore-category.html`（依 category + visibility=public 過濾 data）→ `explore-card.html`（線條清單的一列；beta／content／manual-service 才標狀態，live 不標）、`explore-glyph.html`（每個工具的小圖）。
- **觀星台家族**（2026-12-26；`/explore/`、`/bazi/`、`/ziwei/`，加上 `/human-design/` 共用同一套樣式）: `assets/css/observatory.css`（前綴 `.obs`／`.hs`／`.hx`／`.hm`／`.on`；人類圖頁再加 `hd-home.css`）、`_includes/observatory-form.html`（首屏表單）、`assets/js/observatory/`：`stage.js`（canvas 基底：離開畫面、分頁切走、關閉動態就停）、`hub.js`（天球儀與黃道盤）、`pillars.js`（四柱與節氣盤）、`palaces.js`（十二宮）、`read.js`（讀盤段：講到哪亮到哪）、`*-page.js`（各頁接線；`figure`／`say`／`answer`／`readings` 是純函式，測試直接呼叫）。只呼叫引擎，不改引擎。
- **生日跟著走**: `core-birth-handoff.js` 存在這個分頁的 `sessionStorage`，讀過就清；接收頁用 `core-prefill.js` 的 `prefillBirth()` 填表。合盤頁讀的是另一個鍵 `hd:composite:a`。首頁沒改過表單就不寫入，免得把示範日期當成訪客的。
- **帶著命盤去問 AI**（2026-12-26 重寫；紫微、八字、星座、人類圖、四套對照共用）: 介面與組稿在 `core-ai-brief.js`（`mountAiBrief` 畫輸入區，`buildAiBrief(data, {say, topics, today, age, hide})` 組成一段提問），各系統的資料在自己的 `*-brief.js`，今年和未來三年在 `*-outlook.js`（星座與人類圖共用 `core-transits.js` 找換座、換閘門的日子），紫微頁上的「今年和未來三年」用 `ziwei-years.js`。寫提問的原則：訪客寫的事排第一，其他主題只挑相關的講；資料只給事實，看盤方法交給 AI；用正面的指示（要什麼、放在哪個場景），不列一串禁止事項，也不規定固定開場或每段附依據（回答會千篇一律）；篇幅寫明字數；免責最多一句。財務的比例和停損要請 AI 先說假設、算兩種情況；健康從生活狀況談起，不從命盤推病名。「今年」是國曆年，剩幾天也照國曆算；命盤的年各走各的（紫微農曆正月初一、八字立春），年初時會多列一列還沒走完的去年；國曆年剩不到 100 天時，請 AI 把篇幅留給未來三年。說話對象分三種：成人（60 歲以上另有工作與錢的問法）、13–17 歲由學生自己問、13 歲以下由家長問。人類圖不確定出生時間時，會把幾個時刻的比較一起附上。慢行星要另外找逆行轉折點，不然會漏掉轉折前後的兩次相位；同一條通道被兩顆行星同時接通的日子只算一次；剛出生那一兩年的行星來回不算「回歸」；八字換大運那年，前後兩步大運各比一次。改提問要實際貼給至少兩家 AI 看回答，測試在 `tests/core/{ai-brief,outlook,hd-brief}.test.mjs`、`tests/compare/`。新增匯出要小心快取：訪客瀏覽器裡的舊檔最多留 10 分鐘，舊核心配新資料、新核心配舊資料都要組得出來。
- **Qimen** (`/qimen/`, `/qimen/tool/`): 策略地圖內容頁 + 教育示意工具。**Phase 1 只有示意九宮格，非正式排盤（誠實紅線）**；所有盤面標「示意資料／教育展示」。`assets/js/qimen/`: `qimen-grid.js`（`renderQimenGrid(container, gridData, {mode})`，純 CSS grid、tone 金/灰藍/中性、刻意不用紅色凶煞）+ `qimen-demo-data.js`（固定教學盤，上南下北）+ `qimen-ui.js`（入口，渲染所有 `[data-qimen-demo]`；tool 頁示意表單送出只顯示「開發中」說明）。人工服務 CTA 走 `divination_services.yml` 的 `qimen.partner_cta` fallback 到自營 mailto（不寫死合作人姓名）。正式排盤待 spike（Phase 5）。
- **Daily tarot** (`/tarot/daily/`): 今日一牌，復用塔羅引擎（deck/draw/READINGS/faceSvg/exportReadingPng），`assets/js/tarot/tarot-daily.js` + `assets/js/core/core-daily.js` 每日鎖（當日重訪同一張、「換一張」限一次、跨日重置；localStorage key `swanky-tarot-daily`）。不動塔羅主工具。
- **Astrology（beta）** (`/astrology/`): 星座命盤。`assets/js/core/core-astro.js`（re-export hd-astro 通用函式 + `obliquityDeg`/`gastDeg`，**不改 hd-astro，零回歸**）+ `core-cities.js`（~100 城市加經緯度，import hd-cities 合併，**不改 hd-cities**）。`assets/js/astrology/`: `astro-chart.js`（主計算 → chart JSON）、`astro-houses.js`（ASC/MC 公式 + Whole Sign/Equal + `|φ|>66°` 極地 guard）、`astro-aspects.js`（相位 + orb）、`astro-svg.js`（圓盤）、`astro-ui.js`（表單→`zonedToUtc`→排盤→渲染）、`astro-text-signs.js`（12 星座精簡原創文案）。**beta（誠實紅線）**：行星星座落點採高精度星曆可信；ASC/宮位公式須與 astro.com 逐筆 golden 驗證（±0.5°）才移除 beta。深度 ~172 條文案為後續（子代理生成 + 人工抽校）。`tests/astrology/` 覆蓋純函式 + computeChart sanity（太陽星座正確）。data 檔 astrology `status: beta`（explore-card 有 route 則整卡連結 + beta badge）。啟動包規劃見 `docs/self-discovery-phase2-execution-plan.md`。
- **Bazi（beta）** (`/bazi/`, `/bazi/daily/`): 八字排盤 + 今日五行。**不用農曆庫**：換年立春、換月十二節皆＝太陽黃經（`core-astro.searchSunLongitude`）；日柱＝Fliegel–Van Flandern CJDN + 錨點常數（`DAY_ANCHOR`，測試鎖定、待外部 golden）。`assets/js/bazi/`: `bazi-ganzhi.js`（干支/五行/藏干/納音/五虎遁/五鼠遁）、`bazi-solar.js`（節氣求解）、`bazi-pillars.js`（四柱+大運+真太陽時+子時規則）、`bazi-shishen.js`（十神/五行統計/日主強弱傾向，**不做用神推薦**）、`bazi-data-texts.js`、`bazi-svg.js`（命式卡 SVG + PNG iTXt payload `{tool:'bazi',v:1}`）、`bazi-ui.js`、`bazi-daily.js`。**beta（誠實紅線）**：四柱天文基礎可信；日柱錨點與真太陽時須與多個排盤站逐筆 golden 驗證才移除 beta。`tests/bazi/` 覆蓋五虎遁/五鼠遁全表、藏干、十神 10×10、日柱錨點、立春換年、23:00 換日、大運。data 檔 bazi `status: beta`、wuxing-daily `status: live`。
- **I Ching（易經問卦）** (`/iching/`): 六十四卦問卦。`core-rng.js`（薄封裝 tarot-rng）+ `assets/js/iching/`：`iching-hexagrams`（64卦 King Wen＋linesToHex 反查）、`iching-cast`（銅錢=secureRandomInt(2)×3、梅花數字/時間→本卦+動爻+之卦）、`iching-data-texts`（buildReading 結構化五段：象徵/處境/變化/反思/行動）、`iching-svg`（六爻卦象）、`iching-ui`（複用 recommendTopic）。整合梅花＋六爻起卦。**非 beta**：起卦與 64 卦為標準確定演算法、無需 golden；384 爻辭深度版留付費。`tests/iching/` 8 測試。data iching `status: live`。
- **Ziwei Pro Workbench（紫微斗數三模式工作台）** (`/ziwei/`): 以 `iztro 2.5.8` 為核心，模組化拆為 `ziwei-rules.js`（6 套主流流派預設＋規則碼 `SW-` 編解碼＋古典子斗／雙空亡／年支雜曜公式）、`ziwei-engine.js`（`withIztroConfig` 安全隔離＋宮干飛化＋離心／向心自化＋六層運限疊盤＋整合 `bazi-pillars.js` 節氣八字與精確起運）、`ziwei-board.js`（4×4 CSS Grid＋雙層 SVG 實心三角箭頭與飛星忌沖線）、`ziwei-panels.js`（四頁籤檢視器＋運限時間軸＋流派／個案／研究工作台）、`ziwei-svg.js`（含 1600×1720 專業向量匯出）、`ziwei-export.js`（純文字命盤書與本機命例簿）與 `assets/css/ziwei.css`。測試見 `tests/ziwei/{ziwei,golden,ziwei-pro}.test.mjs`。
- **Cross-System Workbench & Shared Time-Rule Audit（四套地圖跨體系對照與時間邊界稽核）** (`/explore/compare/`、`core-time-rules.js`): `assets/js/core/core-time-rules.js` 統一解析 IANA 歷史時區、夏令時間（DST）、台灣 1937–1945 UTC+9、經度差、均時差、真太陽時與子時換日，並提供 `compareRuleVariants` 四組規則變體即時差異表（共用於 `/explore/compare/` 與 `/bazi/`）。`assets/js/compare/compare-core.js` 擴充為四大結構面向、六大人生問題領域自動偵測、四套分別解讀／共識／矛盾／7 天驗證與高風險責任邊界提醒，並於 `compareBriefData` 支援三深度（一般白話／事實與詮釋分層／顧問會談準備）。`compare-consultant.js` 提供五步解盤教學、10 項互動檢核清單、本機個案管理（`swk:compare-cases:v1`）與純文字／列印報告匯出；專屬樣式在 `assets/css/compare.css`。測試見 `tests/core/time-rules.test.mjs`、`tests/compare/{compare,compare-pro}.test.mjs`。
- **Tests**: `tests/qimen/qimen.test.mjs`（示意盤 9 宮結構 + 8 門/9 星/8 神不重複 + 禁詞）、`tests/core/core-daily.test.mjs`（dayKey/isToday/canReroll date mock + mock localStorage round-trip）。皆已加入 `package.json` 的 `npm test` glob。
- **Nav**: 「自我探索」dropdown（`_includes/header.html` 頂部 `explore_navs` 清單控制父層高亮）收 總覽/人類圖/塔羅/奇門策略地圖；行動儀式類（今日一牌等）不進主導航。首頁 services 區下方有 `.explore-home-cta` banner 導入 hub。
- **Styles**: 共用樣式集中在 `assets/css/style.css` 末尾（「自我探索實驗室」＋「奇門」兩個 section）；daily 頁翻牌 CSS 走頁面 `extra_css`。調色板沿用塔羅頁（金 `#E5A300` / 暖底 `#fffaf0→#fdf3e0`）。

## Education — 整區共用（`/education/` 底下每一頁，2026-12-25 改版）

麵包屑、區內導覽、結尾、結構化資料都由 `_layouts/default.html` 自動放，頁面自己不用寫。規則由 `tests/edu-zone.test.mjs` 把關，漏了會說是哪一頁、該改哪個檔。

| 要改什麼 | 改哪裡 |
|---|---|
| 區名、中間層名稱、培訓帶那一句話、哪些頁是清單或教材、`education/llms.txt` 的分組 | `_data/edu_zone.yml`（`zones`、`names`、`band`、`lists`、`resources`、`llms`） |
| 頁尾「和這一頁有關的其他主題」 | `_data/edu_links.yml`（`titles` 給名字、`links` 給去處和理由） |
| 首屏插畫、取景中心、光線座標 | `_data/edu_art.yml`；圖在 `assets/img/edu/`（原圖、`-960`、`-depth` 景深圖） |
| 分享圖 | `python -X utf8 tools/build-edu-og.py`（產圖到 `assets/img/edu/og/`，對照寫進 `_data/edu_og.json`，`_includes/head.html` 自動套用） |
| 模特兒課兩頁的照片與紅筆座標、四個原則、那天的行程、20 句口令、九種感覺 | `_data/modeling.yml`（口令要和〈情境口令〉那篇逐字相同，`tests/modeling-lens.test.mjs` 會比對） |
| 總入口「用課堂上教的方法做的」九份證據、企業培訓頁四份檔案 | `_data/edu_proof.yml`、`_data/edu_files.yml`（引文會到原檔逐句比對） |

- **版型元件**（`_includes/education/`）：大廳用 `hall-hero`、`living`（會動的插畫）、`station`（一站）、`bubbles`（問題泡泡＋搜尋）、`articles`（文章列）；每頁共用 `zone-nav`、`team-band`（中段培訓帶）、`zone-end`、`zone-jsonld`；企業培訓頁用 `line`（關掉一道檢查的互動）、`files`、`talks`、`ask`、`who-photo`；模特兒課兩頁用 `lens-pen`（紅蠟筆筆觸，頁首放一次）、`lens-proof`（印樣）、`lens-film`（整排底片）、`lens-spread`（大張照片＋在家練）、`lens-sky`（那天的三小時）、`lens-case-art`（手繪線稿）；`kt` 處理大標斷行。**元件裡的變數一律加自己的前綴**：Jekyll 的 include 和頁面共用變數，同名會互相蓋掉而且不報錯。
- **樣式**：`edu-zone.css`（整區）、`edu-hall.css`（有 `art` 的頁）、`edu-course.css`（兩個企業培訓頁）、`edu-lens.css`（模特兒課兩頁，接在 `edu-hall.css` 後面）。
- **程式**：`edu-zone.js`（整區：事件紀錄、複製）、`edu-hall.js`＋`living-art.js`（大廳）、`edu-hub.js`（總入口的地圖與課程建議單）、`edu-line.js`（企業培訓頁）、`edu-lens.js`（模特兒課兩頁）。新增互動元件時，在 `edu-zone.js` 的 `MAP` 加一列，才會記到有沒有人用。
- **課程建議單與「談這一種」**：內容存進瀏覽器這個分頁的 `sessionStorage.edu_brief`，`/contact/` 只在 `from=edu_planner`、`from=edu_format`、`from=model_coaching_card`（模特兒課的洽詢小卡）時帶進訊息欄，不進網址。兩個顧問頁的四題與六題另外存（見「技術顧問線」）。

## Education — AI 路徑（`/education/agentic-engineering/`, `/education/ai/`）

決策紀錄在私有 `docs/adr/`（0001–0005）。

- **Agentic Engineering 企業培訓**（`education/agentic-engineering/index.html`，`layout: home`）：AI 企業培訓唯一的正式商品頁，資料源 `_data/courses/agentic_engineering.yml`（formats / gates / lessons / faq / `applications`；`plain`、`plain_take` 是給非工程背景看的說法，培訓帶、建議單和這一頁的主句都用它）。`applications` 是「應用情境模組」清單，每筆渲染成一個 `id={{ app.id }}` 的段落（目前只有 `ai-research`＝AI 研究流程應用模組，由舊 AI × Crypto 合作課併入，ADR 0005）；洽詢連結走 `/contact/?service=…&from=agentic_engineering_page`（「談這一種」用 `edu_format`，會把選的那一種帶進訊息欄），點擊送 `contact_cta_click`（`service` 沿用洽詢表單 option value）。舊課程頁仍用 `_includes/education/`（hero / instructor）＋ `assets/css/education.css`（`edu-` 前綴）。
- **轉址頁**：`education/claude-code/`（ADR 0003）與 `education/ai-crypto-research/`（ADR 0005）都是 `layout: null` + `redirect_to` + `sitemap: false`（jekyll-redirect-from；`redirect_to` 經 `absolute_url`，`#fragment` 會保留）。舊網址不刪，保留外部連結與搜尋累積。
- **免費 AI 學習入口**（`education/ai/index.html`）：四站自學教材、知識庫、提示詞小抄與文章的大廳，與付費商品頁分開（ADR 0003）。
- **AI 自學教材**（`education/ai/learn/<module>/`，目前 `ai-basics`）：資料源 `_data/ai_learn.yml`（`modules[]` → `chapters[]`：slug／act／title／summary／color／status，各章 `further` 延伸學習連結：official／extra／column）。總覽頁 `education/ai/learn/ai-basics/index.html`；六幕章節頁用 `layout: ai-learn-chapter`（front matter `ai_module`、`ai_chapter`；章序、上下章、識別色都由 yml 決定）。元件 `_includes/ai-learn/*`（`illus`＝插畫位／`.webp` 須有 `-768.webp` 小圖，`chref`＝章節互連，`rail`）。樣式 `use_ai_learn: true` 載 `assets/css/ai-learn.css`，`chapter_css: true` 另載 `assets/css/ai-learn/<module>/<chapter>.css`。插畫在 `assets/img/ai-learn/<module>/`。測試 `tests/ai-learn.test.mjs`（yml 結構、章節頁對得到 yml、chref slug、誤會卡指向）。新增單元：yml 加一筆 module＋建對應頁面，並同步 `llms.txt`。
- `_data/courses/claude_code.yml` 目前無頁面引用（`/education/claude-code/` 轉址後遺留）。
