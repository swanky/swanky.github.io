# 全站健檢基準量測 2026-12

基準：master `33009c31`（2026-12-08）。所有數字用同一組腳本（`audit-tools\`，用法見該目錄 README.md 與文末）對本機建置的 `_site` 量測；各 PR 對自己分支的 `_site` 跑同一套即可比前後差。原始 JSON 在 `audit/baseline-2026-12/`（`links.json` 為摘要版，完整版在 `audit-tools\results\baseline\links.json`）。

## 一、盤點

- 架構：Jekyll 靜態站（Bundler 4.0.8、kramdown），`url: https://swanky.github.io`、`baseurl: ""`，permalink `/:categories/:title/`。
- 頂層目錄（39 個）：內容區 `technical/ education/ photography/ human-design/ tarot/ nft/ story/ jinpingmei/ honglou/ sanguo/ shuihu/ xiyou/ astrology/ bazi/ ziwei/ iching/ numerology/ qimen/ explore/ games/ enterprise/ press/ contact/ ucx/ schema/ books/ content/` 等；`_layouts/`（20）、`_includes/`（42 個檔案或子目錄）、`_data/`、`_posts/`（124 篇）、`assets/`；另有 `docs/`（私有 nested repo）、`tools/`、`tests/`。
- Collections（`_config.yml:179-191`）：`jinpingmei`、`jinpingmei_characters`、`books`（皆 `output: true`）＋內建 posts。plugins：`jekyll-sitemap`、`jekyll-feed`、`jekyll-redirect-from`。
- Layouts：`default, home, page, post, article, press-article, models, book-*, jinpingmei-*, photo-learn-*, photobook-*, ai-learn-chapter, se-diagram`。
- 建置：`bundle exec jekyll build -d _site`，本次實測 **871.7 秒（約 14.5 分）**；GitHub Pages 從 master 部署（內建 `pages-build-deployment`）。
- `_site`：**1,164 個 HTML 檔**（其中 1,119 個是有 `<head>` 的實際頁面，45 個為轉址或無 head 的片段／vendor demo）；sitemap.xml 423 筆 `<loc>`（`_config.yml:210-236` 以 defaults 將書籍全文頁與部分頁排除）；robots.txt、llms.txt、feed.xml 皆存在。**`_site` 總大小 1,124.5 MB（超過 Pages 1 GB 上限，已知議題，見 CLAUDE 記憶「Pages 部署大小上限」）**。
- Sitemap／robots 來源：`sitemap.xml` 由 `jekyll-sitemap` 外掛自動生成；`robots.txt` 為根目錄手寫檔（`Allow: /`、`Disallow: /assets/vendor/`、指向 sitemap）；`llms.txt` 手寫；`feed.xml` 由 `jekyll-feed`（`posts_limit: 1000`）。

### GitHub Actions workflows（`.github/workflows/`）
| 檔案 | name | 觸發 |
|---|---|---|
| `indexnow.yml` | IndexNow | `push` 到 `master`、`workflow_dispatch` |
| `pages-deploy-retry.yml` | Pages deploy retry | `workflow_run`：`pages-build-deployment` completed（失敗且 run_attempt < 3 時重跑） |

沒有任何 PR／測試／連結檢查的 CI；`npm test`（engine 測試）未納入 CI。

### JSON-LD 與 meta 的來源（file:line）
- 共用 head：`_includes/head.html`（由 `_layouts/default.html:5`、`_layouts/models.html:13` include）——`<title>` :17、description :18、og:* :22-40、twitter:* :43-53、canonical :56。title 規則：標題不含「史旺基／Swanky」時自動補 ` | Swanky Studio 史旺基工作室`（:13-15）。
- JSON-LD includes：`_includes/post-jsonld.html`（BlogPosting，由 `_layouts/article.html:4`、`post.html:4`）、`breadcrumbs-jsonld.html`（`home/page/post/models` layout）、`service-jsonld.html`（`home.html:5`、`page.html:5`）、`course-jsonld.html`（`home.html:6`）、`faq-jsonld.html`（頁面 include 帶 faq 參數）、`press-article-jsonld.html`（NewsArticle）、`photography/book-jsonld.html`（`photobook-*.html`）、`photography/myths-volume.html:272`、`photography/standalone-book.html:153`。
- layout 內嵌 JSON-LD：`_layouts/article.html:10`、`book-chapter.html:26,44`、`book-characters.html:26,36`、`book-home.html:15,27`、`book-index.html:22,35`、`jinpingmei-chapter.html:26`。
- `_includes/gtag.html`：GA4 載入。

## 二、Lighthouse（13.7.0；本機靜態伺服器；每格 3 次中位數）

頁面清單固定於 `pages.mjs`；最新 technical 文章＝`/technical/rag-graphrag-agentic-rag-jinpingmei/`（`_posts/2026-12-06-…`，`_site` 內確認存在）。LCP／FCP／TBT 單位 ms。

| 頁面 | 裝置 | Perf | A11y | BP | SEO | LCP | CLS | TBT | FCP |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 手機 | 41 | 98 | 100 | 100 | 8040 | 0.000 | 1050 | 4660 |
| `/` | 桌機 | 96 | 98 | 100 | 100 | 1188 | 0.003 | 31 | 887 |
| `/technical/` | 手機 | 44 | 100 | 100 | 100 | 4958 | 0.000 | 1324 | 4958 |
| `/technical/` | 桌機 | 87 | 100 | 100 | 100 | 2153 | 0.023 | 85 | 927 |
| `/technical/articles/` | 手機 | 62 | 95 | 100 | 100 | 5106 | 0.000 | 302 | 5106 |
| `/technical/articles/` | 桌機 | 88 | 96 | 100 | 100 | 2113 | 0.003 | 0 | 968 |
| `/technical/ai-agent-consulting/` | 手機 | 48 | 96 | 100 | 100 | 7513 | 0.003 | 625 | 4807 |
| `/technical/ai-agent-consulting/` | 桌機 | 95 | 96 | 100 | 100 | 1310 | 0.030 | 0 | 927 |
| `/education/ai/` | 手機 | 64 | 100 | 100 | 100 | 6910 | 0.001 | 24 | 4807 |
| `/education/ai/` | 桌機 | 92 | 100 | 100 | 100 | 1751 | 0.001 | 0 | 927 |
| `/photography/` | 手機 | 63 | 100 | 100 | 100 | 8378 | 0.000 | 13 | 4958 |
| `/photography/` | 桌機 | 93 | 100 | 100 | 100 | 1572 | 0.001 | 0 | 930 |
| `/human-design/` | 手機 | 62 | 100 | 100 | 100 | 13515 | 0.001 | 28 | 4958 |
| `/human-design/` | 桌機 | 88 | 100 | 100 | 100 | 2172 | 0.001 | 0 | 967 |
| `/contact/` | 手機 | 73 | 100 | 100 | 100 | 4505 | 0.002 | 49 | 4505 |
| `/contact/` | 桌機 | 98 | 100 | 100 | 100 | 844 | 0.002 | 0 | 844 |
| `/technical/rag-graphrag-agentic-rag-jinpingmei/` | 手機 | 71 | 100 | 100 | 100 | 4658 | 0.000 | 20 | 4658 |
| `/technical/rag-graphrag-agentic-rag-jinpingmei/` | 桌機 | 98 | 100 | 100 | 100 | 889 | 0.000 | 0 | 889 |

觀察：手機 FCP 約 4.5-5 s 是未壓縮傳輸＋Lighthouse 模擬慢速 4G 的結果（正式站有 CDN＋gzip，絕對值會較好）；CLS 全站幾乎為 0；手機效能最差的是首頁（41）與 `/technical/`（44），人類圖手機 LCP 13.5 s 最高。每格 3 次 run 全部成功。

## 三、axe-core 4.14.1（桌機 1280px，Chrome）
critical 全為 0。serious：`/technical/articles/` 1 類（color-contrast，8 處）、`/technical/ai-agent-consulting/` 1 類（color-contrast，12 處）；其餘頁 serious=0。moderate：`/` 2 類；minor：`/photography/` 1 類。

## 四、連結健康
**站內**（掃 1,164 個 HTML，檢查 81,245 個 href/src）：壞連結 **6 個引用、3 個目標**，全在 vendor／mini-site 範圍：
| 來源頁 | 壞目標 |
|---|---|
| `/nft/assets/categories.html` | `single.html`（3 處）、`index.html`（2 處，相對路徑） |
| `/assets/vendor/bootstrap-icons/index.html` | `/assets/css/bootstrap.min.css` |

主要內容頁沒有站內壞連結。（掃描略過含引號／加號的 inline JS 字串片段與 `{}` 樣板；錨點未檢查。）

**站外**（去重 10,419 個 URL；HEAD→GET fallback、並行 8、逾時 15 s）：
| 類別 | 數量 |
|---|---|
| 2xx | 9,747 |
| 3xx（301 104／302 49／303 18／307 4／308 38，未跟隨） | 213 |
| 4xx | 115（403 70、429 36、404 8、401 1） |
| 5xx | 0 |
| 逾時／連線錯誤 | 12（逾時 5、憑證驗證失敗 5、ECONNREFUSED 1、ENOTFOUND 1） |
| 無法自動判定（linkedin／x／twitter／instagram／facebook 等會擋機器人） | 332 |

真正疑似失效的 **404 只有 8 筆**：`fonts.googleapis.com`／`fonts.gstatic.com` 根網址（來自 `/404.html` 的 preconnect，屬誤報）、Flickr 一個 collection、digitaljournalist.org、research.google 一篇、blur.io 與 blast.io（來自 `/technical/blur-frontend-shutdown-nft-liquidity/`）、thinkfacility.com（來自 `/technical/grok-bot-model-routing/`）。403／429 多為 metmuseum、moma、wikisource、theblock 等擋自動請求的站，需人工或瀏覽器複核，不算壞。5 筆憑證錯誤（docs.cdp.coinbase.com、taaze.tw）可能是本機網路環境所致，需複核。完整清單見 `audit/baseline-2026-12/links.json` 的 `external.problems`。

## 五、圖片
| 項目 | 數值 |
|---|---|
| `_site` 總大小 | 1,124.5 MB |
| 圖片檔數／總大小 | 6,774 個／945.9 MB |
| 格式分布 | jpg 2,716（494.6 MB）、webp 3,438（433.6 MB）、svg 567、jpeg 24、png 26、gif 2、ico 1 |
| >500 KB 的圖片 | 220 個（前 30 名在 `image-stats.json`；最大 `assets/img/linkedin/bitcoin-quantum-signatures.jpg` 2.6 MB） |
| HTML `<img>` 總數 | 6,775（分布在 421 頁） |
| 缺 width／height | 712 |
| 缺 alt 屬性／空 alt | 0／127 |
| loading=lazy／eager／未設 | 5,715／48／1,012 |

（banner、LinkedIn 圖依站主決定維持原檔原畫質，故 >500KB 清單含 banner。）

## 六、Meta／JSON-LD（掃 1,119 個有 head 的頁面；排除 45 個轉址／片段）
| 欄位 | 有 | 缺 |
|---|---|---|
| title | 1,119 | 0 |
| description | 1,116 | 3 |
| canonical | 1,115 | 4 |
| og:title／description／image／url／type | 各 1,115 | 各 4 |
| twitter:card | 1,115 | 4 |
| twitter:title | 863 | 256（例：jinpingmei 角色頁，見 meta-scan.json） |
| twitter:image | 1,076 | 43 |
| JSON-LD | 1,075 | 44 |

缺 description／canonical／og 的 4 頁都是 vendor 或 mini-site 的 demo 檔（`/assets/vendor/bootstrap-icons/`、`/nft/assets/categories.html`、`/nft/assets/fonts/...`）。
- title 過長：以全形算 2 的寬度 >60 者 **1,014 頁**（主因是每頁後綴 ` | Swanky Studio 史旺基工作室` 就占約 28 寬）；改以「字元數 >60」則 **226 頁**。前 20 例見 `meta-scan.json`。重複 title：0 組。
- description >160 字元：2 頁（`/jinpingmei/studio/` 195、`/photography/models/talent/swanky-ji/` 515）。
- JSON-LD 全部可 `JSON.parse`（解析錯誤 0）。@type 分布：BreadcrumbList 848、Chapter 690、BlogPosting 124、ImageGallery 61、FAQPage 17、WebApplication 11、Book 11、Course 8、CollectionPage 7、NewsArticle 6、Service 5、Person 2、Article 2、DefinedTermSet 2、Organization／WebSite／ProfessionalService／SearchResultsPage／VideoGame／CreativeWorkSeries 各 1。

## 七、量測方法與限制
- 環境：Windows 11、Node v24.18.1、Chrome（`C:\Program Files\Google\Chrome\Application\chrome.exe`，headless=new、--no-sandbox）、Lighthouse 13.7.0（CLI，預設 mobile 模擬節流；桌機 `--preset=desktop`）、axe-core 4.14.1（playwright-core 驅動 Chrome）。
- 流程：`bundle exec jekyll build -d _site`（worktree `swanky-audit-base`，master `33009c31` ＋ `_config.yml` exclude `audit`）；各腳本自帶本機靜態伺服器（`127.0.0.1:4101`，無 gzip、無快取、非 CDN），依序（非並行）跑 9 頁×手機／桌機×3 次，取中位數；Lighthouse 跑完才跑連結檢查，避免互相干擾 CPU。
- 限制：①本機無壓縮、無 CDN，分數絕對值不等於正式站，只適合前後相對比較；②單機單次量測有雜訊（Lighthouse 分數約 ±3-5）；③站外連結結果是當下網路狀態，429／403 多為擋機器人，憑證錯誤可能是本機環境；④axe 只掃 9 頁桌機視窗；⑤站內連結不檢錨點。
- 指令（於 `audit-tools\` 內）：
  - `node lh-run.mjs <_site> <out.json> [--runs=3] [--port=4101]`（約 25 分鐘）
  - `node links-check.mjs <_site> <out.json> [--no-external]`（含站外約 12 分鐘）
  - `node image-stats.mjs <_site> <out.json>`
  - `node meta-scan.mjs <_site> <out.json>`
  - `node axe-run.mjs <_site> <out.json>`
- 腳本位置：`C:\Users\swank\AppData\Local\Temp\claude\s\908116368886\scratchpad\audit-tools\`；基準完整結果在其 `results\baseline\`。
- 備註：`links.json` 的站內部分是以修正後的腳本（略過 inline JS 字串誤判）重算後合併，站外部分來自第一次完整掃描並套用同樣的過濾；之後用目前腳本一次跑完會得到相同口徑。
