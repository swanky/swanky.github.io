# 軟體工程學習區的封面、首圖和頭像

站主 2026-12-24：「整區新加入的圖示我覺得看不出有我個人品牌的風格，其他區都有我的CloneX 17152與史旺姬，有辦法用程式繪製而不是用codex來生圖嗎?」

做法：**人物不重畫**，從站上已經核可的插畫去背；場景、道具和光線用程式畫成 SVG，再用無頭瀏覽器截圖。不用生圖服務，也不花額度，改一個字或一個顏色就能重跑。

## 檔案

| 檔案 | 做什麼 |
|---|---|
| `scenes.py` | 每一張圖的場景，一個函式一張。最後一行是名單和底色 |
| `draw.py` | 色票、貼人物（`fig`）、基本形狀、截圖 |
| `build.py` | 畫封面、首圖、頭像，寫進 `assets/img/` |
| `og.py` | 分享圖（1200×630）和「學 AI」區的入口圖。文字讀 `_data`，人物用 `build.py` 的輸出 |
| `cutout.py`、`figs.json` | 從插畫切出新的人物。平常用不到 |
| `fig/` | 已經切好的 24 個人物和機器人。`17-`＝CloneX 17152（史旺基的化身），`sj-`＝史旺姬，`bot-`＝機器人，`s1`＝兩個人同一張 |

## 怎麼跑

```
python -m venv 虛擬環境資料夾
虛擬環境資料夾/Scripts/python -m pip install pillow numpy opencv-python-headless
npx playwright install chromium-headless-shell

python tools/se-covers/build.py --to 預覽資料夾 testing l6   # 先輸出到別的地方看
python tools/se-covers/build.py testing l6                   # 確定了再寫進網站
python tools/se-covers/og.py testing evidence course         # 名稱、副標或人物改過，分享圖也要重做
```

改主題或課的名稱：封面上的書名是網頁文字，改 `_data/se_topics/index.yml`、`_data/after_ai/page.yml` 就好，不用重畫；分享圖的文字是畫進去的，要重跑 `og.py`。

## 輸出到哪裡

| 檔名 | 用在哪裡 |
|---|---|
| `se-topic/cover-<主題>.webp`、`cover-<主題>-480.webp` | 軟體工程首頁的書封 |
| `se-topic/fig-<主題>.webp` | 主題頁頁首、課程頁首（去背） |
| `after-ai/fig-<課>.webp`、`fig-<課>-s.webp` | 八課的頁首、總覽的全貌圖（去背） |
| `after-ai/belt-ai.webp`、`belt-self.webp` | 總覽的輸送帶、第 8 課的談設計 |
| `after-ai/avatar-17152.webp`、`avatar-ji.webp` | 課裡「她問、他答」的頭像 |
| `se-topic/og-*.jpg`、`after-ai/og*.jpg` | 分享到社群時的圖 |
| `after-ai/course.webp` | 「學 AI」區的入口圖 |

## 規則

- **每張圖兩個人都要在**：17152 是帶路的人，史旺姬是動手學的人。頭像和機器人這種小零件例外。
- **人物只准縮放、微微轉動、用道具擋住下半身**。不改臉、頭髮、帽子、衣服，也不左右翻轉：帽子和外套左右不一樣，翻過來就不是他了。
- 史旺姬是成年人。圖片說明寫「史旺姬」和「史旺基的化身」，兩個名字不要寫反。
- 道具要是那個主題或那一課真的在教的東西，例如第 4 課的決策表、第 6 課照不到的那一角。不要只放好看的裝飾。
- 封面上半部會淡掉，留給書名。人物的頭頂放在 y＝372 以下。
- 桌面和地板在去背版要改畫成有邊的一塊（函式的參數有值就是去背版），不然會被切平。
- **做完一定要打開圖看**：手指和帽子邊緣乾不乾淨、手有沒有對到道具、有沒有東西擋住臉。再看首頁、頁首和 390px 手機。

## 要一個新姿勢

1. 先找站上的插畫：`assets/img/ai-learn/`、`assets/img/se-learn/`、`assets/img/education/`。背景越素越好切。
2. 在 `figs.json` 加一筆：`src` 圖檔、`box` 裁切範圍、`pos` 點在人身上、`neg` 點在不要的東西上。手上拿的東西要不要留，也是用點來選。
3. 下載三個模型（合計約 550 MB，不進版本庫），放同一個資料夾，用環境變數 `SE_COVER_MODELS` 指過去：[isnet-general-use.onnx](https://github.com/danielgatis/rembg/releases/download/v0.0.0/isnet-general-use.onnx)、[sam_vit_b_01ec64.encoder.onnx](https://github.com/danielgatis/rembg/releases/download/v0.0.0/sam_vit_b_01ec64.encoder.onnx)、[sam_vit_b_01ec64.decoder.quant.onnx](https://github.com/danielgatis/rembg/releases/download/v0.0.0/sam_vit_b_01ec64.decoder.quant.onnx)。另外要裝 `onnxruntime`。
4. `python tools/se-covers/cutout.py 名字`，打開 `fig/名字.webp` 放大看邊緣。切壞的地方用 `sub`（去掉）、`add`（補上）、`iso`（旁邊是素底，直接信模型）的多邊形修。

站上沒有合適的姿勢，就換一個道具來配現有的姿勢。真的要新姿勢，才用 `codex-image` 附參考圖生一張，再回來切。

## 驗過什麼

2026-12-24：用這一套重畫 47 張，和上線的圖逐張比對，最低 37.5 dB；分享圖四張完全相同；`cutout.py sj-l3` 重切的結果和 `fig/` 裡的一樣。
