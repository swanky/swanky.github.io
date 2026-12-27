# Design Reference

> On-demand reference for swanky.github.io (Layer 3). `docs/` is excluded from Jekyll, so this file is never published. Linked from `CLAUDE.md`. Read before visual/design work.

## Brand Colors

- Primary gold: `#E5A300`
- Secondary yellow: `#F5C53B`
- Deep gold（內文連結／文字強調的生效色，WCAG AA 5.7:1）: `#8B5E00`；token `--c-gold-deep: #8a5d00`
- Education 子系統輔助藍（僅限 education 家族 badge/callout）: `#4fa6d5`（舊「全站 accent blue」定位已於 2026-07 廢止）
- 金底按鈕文字一律深色 `#111`（2026-07-18 對比決策；白字對金底僅 2.19:1 不合格）

## Design System v2（2026-09-12 全站改版，branch `redesign/2026-09-editorial`）

單一真相源＝`assets/css/style.css` 最末段「Swanky Editorial Design System v2」（token → 基礎 → 外殼 → 按鈕 → 區塊標題 → 卡片 → 首頁 → 閱讀版面 → footer → 動效）。樣板遺留規則刻意保留不刪（多支測試以字串鎖定），系統層以同等或更高特異性在檔尾覆蓋。

- **Token**：色 `--c-gold/--c-gold-2/--c-gold-deep/--c-gold-soft/--c-gold-tint/--c-ink/--c-ink-2/--c-body/--c-muted/--c-line/--c-line-2/--c-paper/--c-paper-2/--c-cream`；字級 `--step--1…--step-6`（流動 clamp）；間距 `--space-2xs…--space-2xl`；圓角 `--r-sm 8/--r-md 12/--r-lg 18/--r-xl 28/--r-pill`；陰影 `--shadow-1/--shadow-2/--shadow-gold`（暖色）；動效 `--ease-out`（支援時為 `linear()` 彈性曲線）、`--dur-1/2/3`；`--header-h 76px`（≤991px 64px）／`--header-h-scrolled 62px`。
- **字體**：顯示字 `--font-display` = Fraunces（拉丁，靜態 500／600／斜 400）＋ Noto Serif TC（中文，**只取靜態 600**：可變字重每片 ~90KB、靜態 ~40KB；Google Fonts 依 unicode-range 切片載入，首頁約 12 片）；內文／UI `--font-sans` = Lato＋系統中文黑體。**只有 h1／h2 與少數顯示元素用襯線**（h3–h6、卡片標題維持無襯線，控制切片數）；全域 `text-wrap: balance`；段落 `text-wrap: pretty`。字型流量：改版前 325KB → 現 841KB（首頁首次載入，之後快取）。**中文不用 italic**（合成斜體），強調改金色螢光筆底線（`.section-eyebrow h2 em`）。
- **外殼**：header 改「墨色玻璃框」——`rgba(35,32,32,.82)`＋backdrop blur、頂端 2px 金色漸層線、白字＋金色滑入底線、下拉白色浮層（圓角 14／暖陰影／透明橋接防 hover 縫隙）、總覽鈕幽靈藥丸、合作洽詢金藥丸；首頁頂端透明、捲動後 62px。**玻璃底（backdrop-filter）放在 `#header::after`，不可放 `#header` 本體**——backdrop-filter 會讓 `position: fixed` 的手機選單抽屜改以 header 為包含區塊。手機選單＝右側暖紙抽屜（`#faf9f7`）＋墨色半透明覆蓋。**導覽列顏色一律寫死色碼**（`tests/mobile-nav-contrast` 真算 cascade，不吃 var()）。footer 改編輯式書尾：logo＋身分一句＋聯絡＋社群＋分區索引；h2 維持 18px（測試鎖定）。
- **按鈕**：行銷藥丸（`.btn-get-started/.btn-color/.btn-cta/.footer-cta`，金底深字→hover 墨底金字＋上浮＋金色陰影；次要描邊）；工具頁 10px 圓角矩形（`assets/css/tools.css`）。兩種以外不再發明。
- **卡片**：`.card/.services .icon-box/.team .member/.explore-card` 同一套表面（白底、`--c-line` 邊、`--r-lg`、`--shadow-1`，hover 上浮 4px＋`--shadow-2`＋金色邊）。
- **首頁「代表成果」（2026-09-25 v2）**：**不用卡片**——站主看過四張白卡格＋兩張等寬大卡的版本後回饋「沒設計感、圖太多讀取慢」（卡片格緊貼下方 Services 卡片格，兩層卡片相疊）。改回 `.works-list/.work-row` 編輯索引列（Fraunces 斜體金序號、襯線標題、金 tint hover）＋每列一張 4:3 小縮圖（`.works-list--thumbs .w-thumb`，桌機 200px／窄容器 110px；東吳列沒有真正的課堂照片，縮圖位改成墨底金字文字磚 `.w-thumb--tile`，不拿別的課的照片冒充——站主 2026-09-25 抓到）；創作區只有一張滿版橫幅（`.wc-banner`：桌機 2.2:1、字疊底部深色漸層；≤767px 圖上字下）＋《金瓶異夢》次要一列（`.wc-row`，縮圖欄 280px 讓縮圖高≈文字塊高，eyebrow 不高出縮圖頂）。圖片 8 組 WebP 由 `tools/build-home-images.py` 產生（三本書封＝Pillow 合成一張，不用 `books.jpg`；2026-09-25 補「認識史旺基」肖像 1:1 與「其他亮點」兩張活動照 16:9，原 jpg 不刪、JSON-LD 仍指原檔）。
- **首頁「合作方式」（2026-09-25）**：白色圓角卡格改編輯式髮絲線欄（style.css §15：`section.services` 帶底 `--c-paper-2`、`.icon-box` 透明底＋上緣 1px `--c-line-2`、序號 Fraunces 斜體金、hover 只換線色與標題色不浮起；`.explore-home-cta` 同步改上下髮絲線）。理由：緊接代表成果索引列的白卡格讓下滑到中段時編輯感中斷（設計 QA F1）；卡片內容、順序、按鈕都沒動，回退＝刪 §15。
- **動效與現代 CSS**：跨文件 View Transitions（`@view-transition{navigation:auto}` 包在 `prefers-reduced-motion: no-preference`；Firefox 未支援自動略過）、文章閱讀進度條（`animation-timeline: scroll(root)` 包 `@supports`）、`@starting-style`、container queries（精選歷程列）、`content-visibility: auto`（team／footer）、Speculation Rules prefetch（Chromium）。全域 `prefers-reduced-motion: reduce` 一鍵停用動畫／轉場。
- **WebGL 絲綢背景** `assets/js/silk.js`：深色帶加 `data-silk="ink|blue|gold"`＋頁面 `use_silk: true`；DPR ≤1.5、內部解析度 0.6、不可見／分頁隱藏即停、reduce-motion 只畫靜態一幀、無 WebGL／`?nogl=1`／context lost 退回 CSS 底色。只用在沒有照片當主角的深色帶（首頁數據帶、技術 hero、explore 倫理區等），每頁最多 1–2 個。
- **頁尾收斂的刻意差異**：服務／行銷型 hub（technical、education、photography、human-design 服務段）以深色帶＋雙按鈕 CTA 收尾；工具／反思型頁（/explore/ 以「有些事，我們選擇不做」倫理區＋免責收尾、/tarot/ 以免責收尾）刻意不加總 CTA——入口已分散在各卡片，且誠實紅線比導流優先。這不是未對齊，審查時勿當缺陷。
- **標題顏色不全域設定**：h1–h6 只設字體不設 color，深色帶標題靠繼承父層文字色；亮色情境（`.section-title`、`.section-eyebrow h2`、`.article-header h1`、卡片標題等）逐一明確給 `--c-ink`。
- **404**：`404.html`（layout page、sitemap:false）——描邊大數字＋六個分區入口＋總覽鈕。

## Theme Families（2026-07-18 追認）

- **Base 亮色編輯**：暖白 `#faf9f7`＋金；首頁、explore、文章與 hub 頁。外殼（header／footer）自 2026-09 起為墨色 `#232020`＋金，內容區維持亮色。
- **Photography 作者頁深色 noir**（刻意）：`--photo-ink #10100f` × `--photo-paper #f3efe6` 交替＋金。
- **技術顧問線：先看地形，再決定走哪條路**（2026-12-26 起，`survey.css`）：技術顧問首頁、AI Agent 導入、Web3 技術顧問、給企業、洽詢五頁共用。深色段是夜 `#07111f`，亮色段是暖白 `#fffdf9` 和米 `#f7f1e3`，鋪淡淡的等高線（`contour.svg`）；AI 藍（深底 `#5b9bff`、亮底 `#1f5fd0`）、Web3 金（深底 `#ffc93d`、亮底小字 `#8a5d00`）沿用原本的雙軌強調色。首屏的山是即時算出來的（`terrain.js`），**每一座山、每一個路口都對應頁面上的一件事**，不放純裝飾的 3D。三個做法可以給其他服務頁沿用：**首屏先問「你卡在哪」，答案直接亮出要走的路**；**捲到哪一題，鏡頭走到哪個路口**（AI 四題、Web3 六題，答案會改變地形或讓路轉出去）；**結論可以帶去洽詢表單**，訪客不用重打。版面用「左欄標題黏住、右欄細線列」，不疊卡片格。必備的退路：減少動態時鏡頭直接切換、沒有 WebGL2 時改用平面等高線加路線、沒有 JavaScript 時題目與例子照樣讀得到。插畫是 17152 與史旺姬，抽出來的去背人物站在即時地形前面。
- **專欄列表與系列頁沿用同一片夜色**（2026-12-26 起，`column.css`，疊在 `survey.css` 上）：技術專欄列表是「夜裡的城市」，一棟樓是一個主題、一扇亮著的窗是一篇文章；Agentic Engineering 系列是「上山的路」，41 篇排成一條之字形山路，捲到哪一篇就走到哪一站。圖上的每一扇窗、每一盞燈都對得到一篇真的文章，不放裝飾用的假窗。下面一定有一份完整清單，不靠 3D 也找得到每一篇；清單預設大圖卡片，可以切換成列表。
- **媒體報導：一張正在印的紙**（2026-12-26 起，`press.css`）：米色報紙 `#f3ead7`、墨 `#1c1916`，年份是超大襯線數字，底下偏移一層金色，像套印沒對準；深藍鋼滾筒加黃銅反字黏在畫面底部。照片原比例、不裁切，剛印出來時依青、洋紅、黃、黑疊色。不仿造任何一家媒體的版面或標誌。
- **其他技術頁的深藍**（2026-07-18 追認，`technical.css`）：白底＋深藍 hero `#07111f`；AI 用藍 `#176bff`、Web3 用金。目前還有 AI 視覺製作、AI 影片、RWA 兩頁在用。
- **Education 暖紙**：`--edu-paper #FFFDF9`／`--edu-cream #FAF5EA`＋金＋子系統藍。大廳與企業培訓頁（2026-12-25 起，`edu-hall.css`）：首屏是滿版插畫，一條發光的線從插畫裡流出來，依序經過每一段；每區一個識別色（`_data/edu_zone.yml` 的 `c`／`ink`）。
- **模特兒鏡頭表現課兩頁**（`/education/modeling/` 和案例頁，front matter `skin: lens`，`edu-lens.css`，2026-12-25）：讀者是想當模特兒的年輕女性和她的家長，所以骨架、導覽、段落節奏和教育區其他頁相同，材質另立一套。紙 `#fcf7f2`、杏 `#f5e8df`、墨 `#2a2022`、夜 `#17110f`，識別色是選片用的紅蠟筆 `#e0432d`（小字用 `#a8321b`）；窗光與葉影照在紙上、底片與印樣、手畫的紅線代替發光的線；洽詢鈕仍是金色藥丸。**規則**：只用真的照片（學員照須有同意公開，其他用站主作品），不用生圖，也不放 17152 與史旺姬；紅筆只疊在照片上面，照片不裁、不變形、不改人，頁面要寫明；任何互動都不打開訪客的鏡頭，並在旁邊說清楚；安全與同意（不是試鏡、照片不自動公開、未滿 18 歲、合作人才庫）要在報價之前講完。
- **Cyber Tarot Lab 深色霓虹**（刻意）：`#050914`＋青 `#66E5FF`；僅 hub 家族（/tarot/、lab、decks×3）。
- **自我探索工具頁**：亮色暖金；**按鈕語言＝圓角矩形（統一 10px）＋必有 hover**——與行銷頁的藥丸（50px/999px）並立為兩種正式按鈕語言（2026-07-18 D1 決策）：行銷/導流用藥丸、工具/功能操作用 10px 圓角矩形。
- **人類圖首頁（2026-12-26 起，`hd-home.css`；站主看過並排比較後核可）**：首屏改成夜色觀星台，滿版場景插畫（史旺姬）前面浮著一座照訪客輸入即時重算的星盤，表單是米白卡片；排盤結果與讀圖回到亮色、用線條不用卡片；報告方案是深夜場景，17152 托著示範報告的真實內頁。三個可以給其他工具頁沿用的做法：**還沒按按鈕就先算給訪客看**、**說明旁邊固定一張圖、講到哪亮到哪**、**付費內容先讓人看到成品再看價格**。場景 ≥1200px 才和表單左右並排，以下改上下排（中間寬度並排會切到人物的臉）。
- **觀星台家族（2026-12-26 第二批，`observatory.css`；站主看過並排比較後核可）**：自我探索首頁、八字、紫微和人類圖首頁是同一座觀星台，換時刻、換儀器：首頁是傍晚的天球儀（17152 與史旺姬），八字是午夜的節氣圓盤，紫微是深夜的十二宮星盤。每一座儀器都照訪客的輸入算，不放裝飾性的假資料。沿用上面三個做法，再加三條：**首頁填一次，生日跟著進每個工具**；**讀盤段把每個名詞接上「這張盤：」的答案**；**資料不夠就說不夠**（不確定時辰時，人類圖和紫微寫明要有時間，儀器變淡，不拿正午硬算給答案）。畫布上的漢字用自己的子集字型 `observatory-serif.woff2`，加新字要先補字型。這一家的新工具頁直接載 `observatory.css`，不要再複製一份。
- **SWANKY MODELS 虛擬模特兒經紀子站**（/photography/models/，2026-09-24）：紙本 lookbook 調性——暖紙 `#f6f4ef`＋炭墨 `#111110`＋髮絲線，Fraunces 大字標；金色只作 hover 與細節。**子站接管外殼**（`_layouts/models.html`，不掛全站 header／footer，比照金瓶梅子站先例；回退＝七頁 front matter 改回 `layout: home`）。**可點元素刻意不用藥丸也不用實心按鈕**：一律「常規字重＋墨色底線」的文字連結，洽詢入口是一行大字宋體底線連結（`.sm-biglink`）——六輪獨立設計評審一致認為藥丸與實心矩形在這套髮絲線幾何裡都像外來元件；屬子站主題家族的例外，不外溢到其他頁。**2026-09-25 v9 減法**：首頁不再翻黑、不再有索引表——結構只剩報頭字標→三聯幅名冊照→一行導言→每位一本的滿版跨頁（既有核准書圖）→大字洽詢→colophon；宣言引文移到洽詢頁當紙底 blockquote（`.sm-quote`）。**名冊照（`_includes/models/digital.html`）是三張「同棚、同窗光、同 85mm、同底片調色」的站姿四分之三身像**（2:3 原生，本地 webp 三檔），刻意不做經紀公司 polaroid（站主 08-12 否決過「直立正面半身、只換背景色」的同質配方）：一致性來自環境與光，差異只在各人的一個安靜動作。 **2026-09-25 下午（v10–v14，三位 fable 評審取中位數收斂出的規則）**：名冊分兩組（寫真模特兒 3 欄大圖／鏈上角色 7 欄小圖）皆內縮版心、圖在上名字在下、無表格線；只有旗艦寫真集一張滿版出血，其餘全內縮；三個區塊標題同一種襯線 t2、無計數；五級字階（字標／t2／t3／t4／t5）；字標全站一種 cut（Fraunces 600），首頁 nav 不重複字標；宣言句用大字、AI 免責用小字（三位評審共識「主張先於免責」，免責仍在導言、頁尾與 alt）；連結只有一種語法（襯線＋細底線），書名即連結不另放「翻閱整本」；手機名冊橫滑（站主定案）並在標題旁標「可橫滑」；可切換形象用文字分頁鈕 `.sm-switch__tab`（不用藥丸）；含第三方 IP 的角色用 † 註腳而非第三行。**教訓**：全站 `h2{margin:0}` 會蓋掉 `.sm-shell` 的置中，子站標題要寫 `.sm-page h2.xxx`；全站 `main{margin-top:76px}` 是給固定 header 的，子站要歸零；YAML 值含「 #」要加引號。
- **寫真集閱讀頁**（36 冊《神話未完成》、單冊寫真集、NFT 角色寫真集，2026-12-27）：封面照片原比例滿版開場，書名壓在照片下緣，往下捲書名淡出、照片完整露出；直幅與方形封面放右半邊、一個畫面高。說明之後是整本縮圖（`contact-sheet.html`），從任何一章、任何一張開始讀。橫幅照片每四張有一張撐滿螢幕。書末下一冊先看到封面。照片一律不裁切。書名預設在左下，人物站左邊的封面列在 `_data/photobook_hero.yml`，書名改放右下。書名和大標用 `_includes/photography/clauses.html` 依標點分段折行，標點不會單獨掉到下一行。系列入口與《制服．女孩》同一套做法。
- nft/ 為 legacy 獨立 mini-site，不納入品牌系統。

## 標竿頁（2026-12-26 站主選定）

站主選前四頁當同類頁面的比對對象；人類圖首頁是他看過並排比較、核可上線後，補進來當工具頁的參考。做同類型的頁面，先打開對應的標竿頁，成品至少要一樣好。

| 頁面類型 | 標竿 | 網址 |
|---|---|---|
| 專欄文章 | 〈Boris 的 12 個做法〉 | `/technical/boris-claude-code-12-habits/` |
| 分區首頁 | 教育訓練首頁 | `/education/` |
| 主題教學頁 | 軟體測試與驗證全貌 | `/education/software-engineering/testing/` |
| 攝影頁 | 攝影首頁 | `/photography/` |
| 工具頁 | 人類圖首頁（2026-12-26 加入） | `/human-design/` |

- **標竿是及格線，不是限制。** 站主同日說：「不用擋新樣式，未來模型如果有更好的樣式建議也很好」。有更好的做法就做成看得到的樣品，和標竿頁並排給他挑；他選了新的，就改這張表。
- 系列與列表頁還沒有標竿。
- 作品型子站本來就可以各有各的樣子：職場塔羅與 Cyber Tarot Lab、AI 影片系列、三個宇宙、模特兒課、SWANKY MODELS、古典小說書架、金瓶梅與漫畫、紅樓夢、`/nft/`、Uniform CloneX、Plum 遊戲。

## 站主看完改版後定下來的做法（2026-12-27）

- **標題裡的關鍵詞換一個顏色**：每個標題最多一處，挑讀者最該記住的那幾個字。亮底用該區的深色（技術線 `--t`、觀星台 `#a56900`），深底用亮金。
- **左邊標題、右邊清單的版面，左邊標題下面要放圖**，不能留一整塊空白。圖要跟那一段講的事有關。
- **清單的圖要大**：電腦版一列的圖至少占四成寬（約 400px），不要用小縮圖配一長行字。適用系列頁、最新文章、影片清單、Wiki 入口。
- **公開演講要一眼看得出是影片**：大張 YouTube 卡，有播放鈕、YouTube 標誌、年份和場合；上面放一張滿版的舞台照。
- **換掉圖之前先想清楚**：拿掉一張制服主題的舊圖，要補一張同樣有畫面的，不能只留字。舊圖好看又對得上內容就留著。
- **深綠（像 `#12372f` 這種）只給比特幣讀本用**。其他區用自己的顏色；代表「通過、正確」的綠、圖解裡分類用的綠不受限。這是配色習慣，不做成自動檢查（站主 2026-12-26：「不用擋新樣式」）。

## 版面結構規範（2026-07-22 立，源於站主抓到的審查盲點）

跨頁「版面用滿感」由兩個結構指標決定，與色調無關，日後設計審查必須把它列為跨頁比對維度（2026-07 審查只比了元件層與色調層，漏掉此維度）：

- **Hub／登陸頁 hero 撐屏**：`min-height: max(640px, 85svh)`＋`display:flex; align-items:center`（tarot decks 家族 680px 地板）；≤767px 一律退回 `min-height:auto`。先例：`.edu-hero`、`.explore-hero`、`.ct-section--hero`、`.tech-hero`、`.photo-author-hero`。
- **深色滿版節奏帶**：每個 hub 頁至少 1 段深色滿版 section 製造明暗節奏。用色按家族 token：Base `#232020`（--c-ink）、Education `#26231f`、Technical `#07111f`、Tarot `#050914`、nft `#0a1024`（2026-09-02 起 /nft/ 首頁與 UCX 頁共用 ucx.css 的 `--ink`；舊 `#13111C` 僅剩 /nft/oursong/ 的模板頁）。深色帶上金字一律亮金 `#E5A300`（深金 `#8a5d00` 僅限亮底）；次要文字 `rgba(255,255,255,.72)` 起跳。
- **工具頁例外（硬約束）**：輸入表單／工具主體必須在 1440×900 與 390×844 首屏內——工具頁 hero 不加 min-height，改用「亮色漸層＋細點陣質感層」＋頁尾 `.tool-cta-dark`（#232020）深色帶補節奏。人類圖首頁用滿版夜色場景，一樣守住這條：表單和送出鈕都在首屏內；自我探索首頁、八字、紫微也一樣。
- **Listing 頁輕量身分帶**：320–420px 深底帶（`.tech-listing-band`），不撐滿屏。

## Content & Tone Guidelines

已移到 `docs/brand-book.md`（2026-10-09 站主核定為全站標準）：語氣、受眾、各類頁面及格線都以品牌手冊為準。本檔只管視覺系統。

## Design Context

**Audiences**: Photography clients, tech/corporate partners, photography fans, media/press.

**Brand**: 親切 × 多才多藝 — Genuine · Multifaceted · Distinguished. Award-winning photographer (TIME Magazine, PX3, IPA) + senior tech leader at a major telecom (PhD NTNU, blockchain). Warm and accomplished, not cold and corporate.

**Aesthetic**: Editorial magazine warmth — light mode, gold (#E5A300) as signature accent, photography as hero. Avoid cold tech-startup feel or generic Bootstrap look.

**Principles**: Lead with craft. One coherent identity. Gold used with intention. Vary section treatments for editorial rhythm. Commit fully to zh-TW.
