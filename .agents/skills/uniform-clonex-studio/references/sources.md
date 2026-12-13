# 身分資料的使用順序

查核日為 2026-12-13。[團員頁](https://swanky.github.io/nft/uniform-clonex/)和[成員資料](https://swanky.github.io/nft/assets/data/ucx.json)將展示編號放在 `id`，鏈上編號放在 `token`。例如「Token 9245」和「CloneX #15755」都是 Bunny。數字沒有標籤時核對兩欄，若有歧義才詢問。不得用展示編號直接查合約。

1. [cast.json](cast.json) 記錄來源與每個檔案的 SHA-256。五張 `assets/展示編號-Token.png` 是原始 2000 × 2000 PNG。以 Ethereum 合約的 `tokenURI(token)` 為起點，依序查兩份 Arweave manifest。從 `https://arweave.net/raw/NGdLvqHyCPyfGzcODgHhOjenXajH--m6mpkp1JLY8M0` 的 `paths[token].id` 取得 metadata_tx，打開對應交易確認 name、attributes、image，再從 `https://arweave.net/raw/QddY408AEWEvW4CiS-JZMYloIggTVBT96UTdvgGpIEk` 的 `paths[token+".png"].id` 取得 image_tx。網關失效時可換網關讀同一交易，核對雜湊。日常生圖直接用本機檔。執行 `python -X utf8 -B scripts/studio.py check` 檢查素材。
2. 臉型、眼睛、膚質、髮束和配件以原始頭像為準。角色職務、身高、場景設定、下半身與鞋履依[站上世界觀](https://swanky.github.io/nft/uniform-clonex/lore/)與站上延伸圖。五張 `assets/展示編號-body.webp` 為 UCX 生成的 800 × 1200 造型圖，只補服裝和比例。頭像背景、頭像裁切與原始固定視角均可改變。
3. `profiles/<id>.json` 的 lock 是預設身分，wardrobe 和 body 規定標準穿著與全身細節。vary 說明可調範圍，reject 和 check 供驗收。個案換裝只能另存於該次 brief，保留頭飾、首飾與其他辨識物。涉及改動身分時先釐清授權範圍。資料不合時把差異記入個案，不從新圖反推設定。
4. #15162 的手腕和手肘有原設定的細接縫，露出時要貼合輪廓。不得延伸到肩頸、其他角色或長出球形外殼。#15755 的瓷裂是表面紋理。#17152 的球耳是帽飾。
5. 本套素材供站主的 UCX 創作。保留來源與非官方身分。公開轉發、商用及對外發送原檔需另依當次授權處理。
