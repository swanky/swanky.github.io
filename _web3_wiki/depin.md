---
layout: wiki-entry
wiki: web3
wiki_id: depin
kind: term
title: DePIN（去中心化實體基礎設施網路）
kt: DePIN｜（去中心化｜實體基礎設施網路）
summary: 不靠一家大公司出錢蓋，改用網路上的點數當獎勵，請各地的人自己裝設備，一起拼出無線網路這類實體服務。
description: 從一間店在牆上裝無線基地台的例子，認識 DePIN 怎麼用代幣獎勵請大家出設備，以及獎勵的價格為什麼沒有保證。
aliases: [DePIN, DePINs, 去中心化實體基礎設施網路, 去中心化實體基礎設施, 去中心化物理基礎設施網路, Decentralized Physical Infrastructure Networks, Decentralized Physical Infrastructure Network, Depin, DEPIN, Helium, HNT]
category: basics
order: 22
verified: 2026-12-11
permalink: /education/crypto/wiki/depin/
nav_active: education
needs: 先知道代幣是帳本上的數位單位
takeaways:
  - 設備由各地的人自己出
  - 用代幣獎勵提供服務的人
  - 獎勵的價格沒有人保證
analogy:
  title: 園遊會各班自己搭棚
  text: 主辦單位沒有預算自己搭棚子，改請各班帶帳篷到指定位置搭起來，有在營業的攤位就發集點點數。場地就這樣由很多班一起拼出來，點數照貢獻發，這是兩者相像的地方。不像的是，園遊會點數能換什麼由主辦說了算；DePIN 發的代幣在市場上換得到多少錢會漲跌，沒有人保證。
confused:
  - name: 挖礦
    id: bitcoin-value-and-mining
    text: 比特幣挖礦是電腦比賽算題，贏的記帳並領獎勵。DePIN 的獎勵看的是你有沒有提供實體服務，例如訊號範圍。
  - name: 現實世界資產
    id: rwa
    text: 現實世界資產是把帳本外本來就有的東西，例如黃金，記成鏈上的憑證。DePIN 是用獎勵請人把新的設備裝起來、提供服務。
related: [bitcoin-value-and-mining, web2-web3-five-questions, l1-l2-private-chains]
sources:
  - name: "Ballandies 等，A Taxonomy for Blockchain-based Decentralized Physical Infrastructure Networks (DePIN)（arXiv:2309.16707）"
    url: https://arxiv.org/abs/2309.16707
    note: 2026-12-11 讀取摘要頁並下載全文。核對 DePIN 指運用代幣獎勵、智能合約、去中心化與參與式治理，在全球部署感測器、儲存、無線網路等真實設備的網路；參與者受獎勵去放置或使用實體設備；文中以 Helium 的 LoRaWAN 熱點當例子。
  - name: Helium 官方文件
    url: https://docs.helium.com/
    note: 2026-12-11 讀取。核對 Helium 網路支撐一個給物聯網裝置的 LoRaWAN 網路與一個給手機分流的 Wi-Fi 網路、名為 Hotspot 的無線閘道由 Helium 社群經營、Hotspot 擁有者因提供訊號範圍與處理流量獲得 HNT 代幣。同日另開 docs.helium.com/tokens/hnt-token（HNT 是 Helium 網路的原生加密貨幣，2023-04-18 移到 Solana）與 docs.helium.com/tokens/data-credit（網路使用費以 Data Credit 支付，一枚 HNT 換得多少 Data Credit 會隨 HNT 的美元價格變動）。
  - name: Helium 官網
    url: https://www.helium.com/
    note: 2026-12-11 讀取。核對 Wi-Fi 基地台由一群個人與商家自行架設、以 HNT 獎勵。
---
## 白話說

手機要有訊號，通常靠電信公司出錢蓋基地台。DePIN（Decentralized Physical Infrastructure Networks，去中心化實體基礎設施網路）換了一種做法：設備由各地的人或店家自己買、自己裝，誰提供了服務，就照規則發[代幣]({{ '/education/crypto/wiki/token/' | relative_url }})給誰。

研究論文把它描述成一種用代幣獎勵，在世界各地部署真實設備的網路，設備可以是感測器、儲存空間或無線網路。

## 一個例子

Helium 是論文舉的例子之一。照 Helium 的官方文件，它有兩個無線網路：一個給感測器這類小裝置連線，一個用 Wi-Fi 替手機分擔流量。

假設一間早餐店在牆上裝了一台 Helium 的熱點，也就是一種小型無線基地台。附近的裝置透過它連上網，店家就因為提供訊號範圍、處理流量，收到一種叫 HNT 的代幣。

## 要注意的地方

- 獎勵是代幣，不是固定金額。Helium 文件寫，HNT 換成網路使用額度時，換得多少會隨 HNT 的美元價格變動。獎勵將來值多少錢，沒有人保證。
- 設備要自己花錢買、自己維護。收到的代幣能不能抵掉這些花費，事前無法確定。
- 「去中心化」講的是設備由很多人提供。規則由誰訂、怎麼改，要看各網路自己的安排。
