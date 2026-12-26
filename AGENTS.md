# AGENTS.md — 專案共用規範（單一真相來源）

適用任何 coding agent（Claude Code、Hermes、Codex 等）。本檔只寫跨 agent 共用的專案事實與規範；各執行器的工具、權限與載入方式在各自的適配層（`CLAUDE.md`、`.claude/`、`~/.hermes/`、`.codex/`），不在此檔。遷移準則見 `docs/agents/cross-agent-sharing.md`（私有）。

## 專案概觀

Jekyll 靜態網站：史旺基工作室（Swanky Studio）的作品集與服務網站，部署於 GitHub Pages。深度架構脈絡讀 `docs/architecture.md`（layouts、collections、front matter、Human Design engine），視覺設計脈絡讀 `docs/design.md`。`docs/` 中的 `architecture.md`、`design.md`、`gstack-skills.md` 和 `social-drafts/` 由公開主 repo 追蹤。其餘文件由 `docs/` 內的私有 repo 管理，不進公開 repo。

## 建置、測試與部署

- `bundle install` — 安裝相依。
- `bundle exec jekyll build` — 建置到 `_site/`。
- `bundle exec jekyll serve` — 本機開發（http://127.0.0.1:4000）。**agent 執行時避免使用**：殘留的 `--watch` 程序會在操作間隙回復／清空工作目錄檔案（單次操作內穩定、操作間隙回復）；檔案神秘回復時先終止殘留的 ruby 程序（PowerShell：`Get-Process ruby | Stop-Process -Force`）。
- `npm test` — engine 測試（`node --test` 跑 `tests/**/*.test.mjs`，免 npm install）。便宜可靠，開發期的主要驗證手段。
- Push 到 `master` 即自動部署。正式站 **https://swanky.github.io**（Flickr 帳號 `swanky-hsiao` 不是網域的一部分）。
- 部署狀態用 GitHub Actions 查詢（`gh run list --limit 5`）。**build** job 失敗→回 repo 除錯；build 綠但 **deploy** 在 `syncing_files` 失敗且訊息為「Deployment failed, try again later」→ GitHub Pages 瞬態問題，`.github/workflows/pages-deploy-retry.yml` 會等一分鐘自動重跑失敗的 job，最多跑到第 3 次；第 3 次仍失敗才手動 `gh run rerun <id> --failed`。run 顯示 cancelled 通常是被較新的 push 取代，改看最新那次。

## 完成的定義（可驗證）

「完成」＝改了＋驗了＋證據在手。宣告完成必須附可貼出的驗證輸出（測試輸出、`_site/` 建置產物檢查、頁面實測）；缺證據一律寫「已改、未驗」。開發期用便宜檢查（`npm test`、原始碼 grep、diff）；push 前對全部改動**批次跑一次**完整 `bundle exec jekyll build`＋`_site/` 產物檢查（或瀏覽器實測）。

## 產出物品質標準（2026-12-10 站主核定，適用全站所有內容）

站主原話：「我希望內容都是正確的、完備的、容易理解又不失技術深度的、能實證的、最好也是有趣能讓人看了會感興趣的」「這些指標適用於全站所有內容」。任何上站或交付的內容（專欄、教材、知識庫條目、頁面文案、圖解、簡報）交付前逐項自評；與另一個工作區（rwa repo）共用同一份標準，改動時兩邊同步。

| # | 標準 | 一句定義 | 怎麼驗 |
|---|---|---|---|
| 1 | 正確 | 每個事實、數字、引述都指得到一手來源 | 逐條打開出處核對並記查證日；查不到就刪或標「未查證」；數量從源頭重數 |
| 2 | 完備 | 讀者需要知道的都在，不比參考資料單薄 | 對照素材與開頭承諾的問題逐項找對應段落；拿掉的細節要有延伸段或連結 |
| 3 | 容易理解 | 設定的讀者不用另外查資料就讀得下去 | 術語第一次出現附全名與白話；用生活化例子；從非工程背景讀者角度通讀，列出會卡住的詞 |
| 4 | 不失技術深度 | 懂行的人也有收穫，白話之後沒有說錯 | 另有一段講實際機制（欄位、規格、參數、流程）；簡化處不得與原始資料矛盾 |
| 5 | 能實證 | 讀者能自己查證；宣稱做過、測過的附得出證據 | 出處可點可驗；給可動手算或重現的例子；實測附輸出、截圖或紀錄，沒有就寫「未驗」 |
| 6 | 有趣 | 讀者想看下去，看完想分享 | 用具體場景、反直覺事實或好問題開場；例子有畫面；不誇大、不堆情緒 |
| 7 | 用得上 | 讀完能做判斷或採取行動 | 每篇至少一個明確判斷，加一個限制或反方觀點；不寫「未來值得期待」式收尾 |
| 8 | 事實與意見分開 | 推論、建議、估計、觀察都明確標示，不說太滿 | 找「估計」「建議」「觀察」「依媒體報導」是否標齊；「一定」「唯一」「每次」改成有條件的說法 |
| 9 | 時效 | 會變的事實寫明查證日期 | 頁面或條目有最後查核日；產品狀態、價格、法規類到期前重查 |
| 10 | 圖文相符、版面無誤 | 圖只畫有出處的內容，和旁邊文字對得上 | 圖上文字對照內文與素材；桌機與 390px 手機實看，無溢出、無破圖 |

取捨規則（都來自站主歷次裁示）：

- **易懂與深度、字少與完備衝突時，分層，不刪**：白話與例子在前，機制與細節放後面的延伸段（教材用折疊區或「往深一層」）。
- **有趣可以壓過「保守」，不能壓過「正確」**；法規與風險邊界照樣交代。
- **強度依類型調整**：專欄、教材、知識庫十項從嚴；工具頁、服務頁、按鈕等短文案以 1、3、8、10 為主，不硬塞深度與趣味。
- **AI 產出要獨立審查**：Codex 或其他模型寫的內容，上站前預設由未參與撰稿的審稿者在本機對照成品與原始資料審一輪。只有站主在當次任務中明確指定使用 Fable 時，才可在指定範圍內呼叫 Fable。要求審稿、依既有流程製作或授權自主上線，都不代表授權使用 Fable。每條意見都要回原始資料核實後才採用。審查意見與站主已裁示的事衝突時，以站主裁示為準，列為待決定而不直接改。
- **句子層級的修稿（去 AI 腔）**：所有中文內容交付前照 `.agents/skills/website-technical-column/references/writing-craft.md` 修一輪（刪沒作用的字、長短句交錯、AI 腔句型檢查表、修稿不得新增事實）；它是第 3、6 項的驗法，不只用在專欄。
- **整理分享對話要看實際畫面**：收到 ChatGPT 等分享對話並據以整理、改寫或製作內容時，用獨立的無頭 Playwright 瀏覽器從頭到尾查看渲染結果，預設不連接或操作站主日常瀏覽器。純文字、原始 HTML、單張長截圖都不足以證明看過完整內容。逐輪盤點表格、圖像、流程、特殊排版、收合內容及互動工具，分區截圖並實際打開核對。檢查延遲載入、空白、遮擋與裁切，試用會改變內容的安全選項並比對前後狀態。不觸發提交、付費或外部操作。來源只有文字、需登入或有區塊無法檢視時，標示「視覺未驗」及影響，不把沒看到當成沒有。
- **保留素材的表達方式與隱私**：把主要視覺的用途、截圖位置、採用／重畫／省略理由及未驗部分記入私有工作紀錄。先判斷原圖或互動如何幫讀者理解，交付前逐項對照成品。除非站主明確要求公開，分享網址、對話識別碼與原始對話紀錄不進公開檔案、圖說、頁面中繼資料或版本庫。專欄操作步驟見 `.agents/skills/website-technical-column/SKILL.md`。
- 公開邊界（雇主名、內部資訊）與用語硬規則見下一節，優先於本表。

## 內容規範（不可違反）

- **品牌手冊是全站品質與風格的標準**（2026-10-09 站主核定）：任何對外文案、新內容區、新頁面或改版，動手前先讀 `docs/brand-book.md`（私有文件），照其中的受眾地圖、語氣、視覺識別與各類頁面及格線執行；本段以下的硬規則仍然優先。

- **語言**：站上文案一律繁體中文（zh-TW）。中文行文用全形標點「，：；？！」；英文引號內與程式碼維持半形。
- **對外文案從 TA（目標受眾）角度審查**：這是個人品牌／服務網站，不是給工程師看的。所有面向訪客的文字（按鈕、標題、說明、alt text）一律用 TA 看得懂的白話，不用工程師或領域內行術語——檔案格式（Markdown／JSON／PNG／.ics）、技術實作（localStorage／manifest／schema／render）、領域黑話一律換成「動作或效果」的說法（例：「存成文字檔」「下載完整備份」「加進行事曆提醒」）。功能名優先用中文，除非是既定品牌名（Cyber Tarot Lab、CloneX）或下方有中文大標的裝飾性英文小標。**寫的當下就做，別等交付後被使用者抓**（訪客平均互動僅約 11 秒，一個看不懂的詞就流失）。
- **資產路徑**：一律 `{{ '/path' | relative_url }}`。
- **RWA**：一律寫「現實世界資產」（絕不寫「真實世界資產」）；保留 RWA 縮寫與英文全名。
- **個人稱謂**：站上文案一律「大型電信業技術主管」——絕不出現雇主公司名或內部職稱（品牌／雇主切割）；**JSON-LD 等結構化資料也一樣**：不放 `worksFor`，`description` 不含雇主名（2026-10-10 站主決定）。
- **兩位熊熊絕不混淆**：吳暐榕＝制服模特兒；卓毓彤＝一線藝人。
- **漫畫圖庫（站主 2026-12-20 指定）**：本站所有新漫畫與後續回目的正式畫格、回目封面及漫畫專用圖，一律先放進 [swanky/comic-gallery](https://github.com/swanky/comic-gallery/tree/books) 的 `books` 分支，按作品與回目分目錄，例 `honglou/006/006-01.webp`。既有《金瓶梅》百回沿用同一圖庫的 `main` 分支 `v1/`。主站保留閱讀器、文字、對照及驗收清單，圖庫網址集中在 `_data/comic_gallery.json`（既有《金瓶梅》用 `_data/jinpingmei_comic.json`）。上線前逐張核對公開檔案、尺寸與雜湊，再驗目錄、收藏、分享及雙向對讀。《紅樓夢》用 `node tools/verify-honglou-gallery.mjs --chapter 006`（換成當回）複驗。原稿、試作和未核可的版本留本機。
- **《金瓶梅》漫畫逐回驗收**：依 [逐回驗收與試讀紀錄](tests/jinpingmei-acceptance.md) 核圖、核對兩版與回跳。贈緞格曾因沿用同頁段號而誤連，應按固定畫格編號分版查證。
- **小說配圖與漫畫補戲**：沒有對應漫畫或專繪插圖的段落保留純文字，禁止用程式繪製的 SVG、關鍵字套圖或裝飾圖填補。檢查漫畫是否漏戲時，逐版對照原文、前後畫格與人物動作。缺少重要情節就補敘事畫格並核對回跳，不能以段落有圖當作劇情完整的證據。
- **版本學事實是資料，不是文案**：古典小說的底本、作者署名、成書年代、版本關係、來源與授權等書目事實，一律以 repo 內 metadata（`_data/books.yml`）與可驗證來源為準，**不得憑模型知識補寫或推斷**；metadata 沒有的標「待考」，有爭議的用「（傳）」等寫法保留不確定性；用字／忠實度陳述必須出自實測統計。細則見 `docs/novel-platform/architecture.md` §4。
- **新增內容區塊時同步更新 `llms.txt`**：`llms.txt` 是寫給 AI 檢索器的站台脈絡地圖（這站有什麼、為什麼重要、從哪讀起），與 `sitemap.xml` 分工不同——sitemap 由外掛自動生成、管「爬得到」；`llms.txt` 是**手寫**的、管「知道那是什麼」，沒有任何機制會提醒它落後。因此新增內容區塊（新工具、新書、新課程頁、新專案子站）時，**同一筆改動裡一併更新 `llms.txt`**，否則 AI 爬得到頁面卻拿不到脈絡（2026-08-26 曾累積到只涵蓋 sitemap 876 條 URL 中的 118 條）。條目描述沿用該頁既有 `description` front matter 與 `_data/books.yml`，不自行改寫或補寫。
- `nft/` 是獨立 mini-site（Jekyll 不套版型、原樣輸出，放進去的檔案會跟著上線），**不要**加 Jekyll front matter。
- `assets/vendor/` 的第三方函式庫**不要**手動修改。

## 內容慣例（文章與圖片）

- 文章放 `_posts/YYYY-MM-DD-slug.md`，`layout: article`；`categories: [technical]`（技術顧問）、`[claude-code]`（AI學習分享）或 `[photography]`（攝影作品）。
- **張貼日期與更新日期分開**（2026-10-13 站主確認）：文章首次發布後，`date` 與檔名日期保留原始張貼日期；修改文字、調整圖片、補充內容、重建或重新部署都不得改成當天日期，也不得藉改日期調整列表排序。需要記錄實質更新時另用 `last_modified_at`，不可取代列表、文章頁及 `datePublished` 使用的原始日期。只有查得原日期有誤時才依可驗證的原始發表紀錄更正；不得把檔案修改時間、Git 提交日或草稿排程直接當成原始張貼日。
- `cover_image` 一律 `.jpg`（PNG 來源先轉 JPEG）；列表卡片會把封面裁成 16:9，選圖／裁圖要預留。
- 新增文章後跑一次 `pwsh -File tools/make-cover-thumbs.ps1`：為每張 .jpg／.jpeg 封面產生同名 `-card.jpg`（640px 寬）給列表卡片用；可重跑、只補缺的。卡片模板「有縮圖就用、沒有就退回原圖」，忘了跑不會壞，只是列表頁變重（2026-09-11 實測 63 張原圖一頁 4MB）。
- **頁面／內文照片原圖 >500KB**（活動照、截圖等）：把路徑加進 `tools/build-oversized-images.py` 的 `SOURCES` 清單後執行 `python -X utf8 tools/build-oversized-images.py`（需 Pillow），會產生 webp／小 jpg 並寫入 `_data/oversized_images.json`；經 `_includes/flickr/source.html` 輸出的圖自動改用小圖。**banner 例外**（文章 `cover_image`、`assets/img/linkedin/`、檔名含 banner、`web3/*-anime`）：2026-10-10 站主決定一律原圖原畫質，腳本內建跳過規則。
- **新文章上線後附社群貼文草稿**（2026-10-18 站主決定）：負責產出並上線文章的 agent，在同一個工作裡一併起草 LinkedIn 與 X 貼文各一則，存到 `docs/social-drafts/YYYY-MM-DD-<slug 或批次名>.md`。為了自動同步，站主於 2026-12-19 確認此目錄刻意在 GitHub 公開。只放可公開的內容，在主 repo 逐檔納入版本控制。Jekyll 仍排除 `docs/`。站主不手動發文，由 Grok bot 讀取這個目錄來發（2026-12-22 站主說明），所以放進來的每一則都當成會被發出去：文章上線後才推草稿，還不能發的不要放進來。撰稿的 agent 只負責寫，不自行代發。草稿裡的網站連結一律帶 `?utm_source=linkedin|x&utm_medium=social&utm_campaign=<文章 slug>&utm_content=<claude|gpt|grok>`，讓 GA4 能比較各平台、各 agent 草稿的成效。文案照品牌手冊與上方 TA 規則；只寫原文有的內容；貼文不標示 AI 創作，只在發布平台明文規定時才標（2026-10-18 站主立場，與站上作品頁不放 AI 揭露一致）。同步自 LinkedIn／X 的文章不用再起草。學習區、主題頁這類頁面不算文章，也不附草稿（2026-12-24 站主：「我目前設定技術專欄的分享才需要發」；當天曾替六張主題全貌圖推了草稿，由站主撤下）。
- **貼文草稿發過就刪**（2026-12-22 站主決定）：每次放新草稿前，先清一次 `docs/social-drafts/`，已經發到 X 的整份刪掉，LinkedIn 版一起刪。判斷依據是草稿自己的 X 連結（slug 和 `utm_content` 都相同）出現在 X 貼文，或出現在 Grok 的 X 週報（rwa repo issue #4）。草稿的狀態行不會更新，不能當依據。三種情況先留著：查不到紀錄；一個檔有好幾則，還沒全部發完；發文日早於草稿日期，發的是改寫前的舊版。
- 同步自 LinkedIn／X 的文章：設 `hero_image: true`；`source_url` 填 LinkedIn（一律 `www.` 子網域）、`source_url_x` 填 X。layout 會自動渲染單／雙來源連結。
- Bootstrap Icons：使用前先確認 glyph class 存在於 vendored CSS（缺字渲染成空方塊——曾是正式站 bug）。
- `hero_image: true` 只在封面是「設計過的 banner」時加；隨手圖或無封面就省略（單篇頁 banner 預設不顯示）。

## 品牌角色形象（banner／封面插畫）

站上技術與 AI 學習文章的 banner，固定由**同一位水手服少女**出鏡（她同時是 78 張塔羅牌組的主角）——這是品牌識別，不是裝飾。

- **參考圖正本（生圖時一律附上）**：`assets/img/brand/swanky-mascot-live-ref.jpg`（擬真版，2026-08-08 站主指定為之後一律使用的形象）、`assets/img/brand/swanky-mascot-anime-ref.jpg`（插畫版，塔羅牌組沿用）。
- **參考圖與素材的上傳授權**（2026-12-22 站主核定，取代 12-18 只限封面兩張圖的版本）：製作本站內容時，對內容有幫助的參考圖與素材都可以傳給 OpenAI 的生圖服務（Codex `image_gen`、OpenAI Platform）當輸入，不必逐張問。這項授權不含發布，也不改變其他規則：`.env` 與任何 secrets 不上傳；人類圖的出生資料留在本機；用 OpenAI Platform 要花 API 額度，仍等站主當次指定。
- **文字描述正本**：`tools/tarot-ai-style-universal.md` §1.2 的 `{{CHARACTER}}` 段（栗棕直髮、齊瀏海、兩條細紅髮帶、藏青水手領白上衣、紅領巾、藏青百褶裙、白過膝襪、棕樂福鞋）。
- **她是成年人**（2026-10-09 站主裁定）：生圖提示詞寫 adult／clearly over 18，不得用 high-school、teen、約 17 歲等字眼；全站文字也不得寫成未成年。
- **不得自行創作或改動角色外觀**（髮色、紅髮帶、水手服配色都是識別特徵）；模型不跨對話記憶臉孔，每次開新對話生圖都要重新附參考圖。
- **CloneX 17152（老師）在插畫裡只有一個樣子**（2026-12-27 站主核定）：不笑的那一版。笑的是帽子上的大齒笑臉，本人不笑；頭髮全部收在白色圓帽裡；黑色羽絨外套上有彩色圓眼圖案，白手套、灰長褲。造型設定讀 `.agents/skills/uniform-clonex-studio/references/profiles/17152.json`，生圖時附 `assets/img/photography/models/digitals/clonex-17152-cartoon.webp`。露出瀏海、帶微笑的寫實版只用在 SWANKY MODELS 名冊與寫真集《七個名字，八種在場》，不當插畫的參考圖。
- 構圖慣例：少女位於畫面一側（多為右側）與主題場景互動，其餘畫面留給該篇的主題視覺；主體都放在中央 16:9 範圍內（列表卡片會裁成 16:9），成品維持生圖原比例、不裁切；無文字浮水印。

## 環境事實（Windows）

- PowerShell 對 git commit 訊息與路徑有 quoting／encoding 問題——**git 操作一律用 POSIX shell**（如 Git Bash）執行。
- 每次重要寫入後，用獨立手段（diff、回讀、grep）確認寫入成功，再往下蓋。絕不敘述沒有實際收到的結果。
- Python 輸出中文一律 `python -X utf8`（預設 cp950 會 UnicodeEncodeError）。Git Bash 的 `/tmp` 是 MSYS 虛擬路徑，原生 Windows 程式看不到——交換檔案用真實 Windows 路徑。
- Ruby 裝在 `C:\Ruby33-x64`。先用裸 `bundle`；shell 找不到時用 `/c/Ruby33-x64/bin/bundle`，wrapper 報 `No such file or directory` 時改用 `'C:/Ruby33-x64/bin/bundle.bat'`（PowerShell 亦同）。不要重裝 Ruby。
- 等待 CI 等長工時避免裸 `sleep`，用輪詢迴圈（until-loop）檢查狀態。

## 既知陷阱（Gotchas）

- **Isotope＋`loading="lazy"`**：Isotope grid 頁面不要加 lazy——版面會塌（Isotope 在圖片尺寸已知前就執行）。
- **Flickr URL**：本地副本命名 `{photo_id}_{secret}_{size}.jpeg`；照片連結 `https://www.flickr.com/photos/swanky-hsiao/{photo_id}/`。
- **`.gstack` / `.playwright-mcp` 產物**：開發工具輸出會觸發 watch 重建、可能弄壞本機樣式，跑一次完整 `jekyll build` 可復原（`_config.yml` 已排除）。
- **Vendored astronomy-engine**：瀏覽器以 classic script 載入 `astronomy.browser.min.js`（全域 `Astronomy`）再載 ES module；Node 測試經 `createRequire()` 載入，因 `assets/vendor/astronomy-engine/package.json` 設 `"type":"commonjs"` 覆寫 repo 根的 `"type":"module"`（後者存在只為讓 Node 把 `assets/js/human-design/*.js` 當 ESM 跑測試）。

## 共用 skills

- 可重用的多步驟程序正本放 `.agents/skills/<name>/SKILL.md`；有哪些 skill、何時用，以該目錄與各檔 frontmatter 的 `description` 為準，這裡不另外列清單。
- `.claude/skills/` 是由 `node tools/sync-agent-skills.mjs` 從正本產生的 Claude 相容鏡像——**兩邊都不要手動編輯鏡像**；改正本後重跑同步。drift 檢查：`node tools/sync-agent-skills.mjs --check`（已納入 `npm test`）。
- Hermes 經使用者層設定的 `skills.external_dirs` 掃描 `.agents/skills/`。

## 跨 agent 原則

- 不得回退、覆蓋或「清理」使用者未提交的變更；動手前先看 `git status`。
- 不讀取 `.env` 與任何 secrets（此為意圖聲明；實際 deny 由各執行器的 permissions／sandbox 強制）。
- repo 不固定 model、provider、API key 或 AI 共同作者署名——這些屬於各使用者／執行器層設定。
- 適配層（`CLAUDE.md` 等）只描述該 agent 如何載入與執行本檔規則，不得另訂衝突的專案規則。
