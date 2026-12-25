---
layout: wiki-entry
wiki: web3
wiki_id: private-key-signature
kind: term
title: 私鑰與簽名
seo_title: 私鑰與簽名是什麼？簽名前要核對什麼
summary: 私鑰是一串只有你知道的秘密資料；用它替一筆轉帳算出來的證明叫簽名，別人不用看到私鑰就能核對。
description: 同意付兩枚幣，金額被改成二十枚還算數嗎？從這筆轉帳分清私鑰、簽名和簽名前要核對的內容。
aliases: [私鑰與簽名, 私鑰, 私鑰簽章, 私钥, 簽名, 數位簽章, 數位簽名, 公開金鑰, 公鑰, private key, public key, digital signature, signing]
category: basics
order: 5
verified: 2026-12-11
permalink: /education/crypto/wiki/private-key-signature/
nav_active: education
needs: 不用任何基礎
takeaways:
  - 拿到私鑰的人就能動用帳戶
  - 核對簽名不需要拿到私鑰
  - 簽名只對應你簽的那份內容
analogy:
  title: 社團印刷品的定稿回條
  text: 社刊送印前，你在寫著書名和冊數的回條上簽字。印刷店如果改了冊數，就得再拿新回條給你確認。數位簽名也把同意和特定內容綁在一起，而且多一道檢查：金額一改，電腦拿原來那份簽名就驗不過。不同的是，手寫簽名靠筆跡認人，數位簽名認的是那把私鑰，誰拿到私鑰誰就簽得出來。
confused:
  - name: 地址
    id: address
    text: 地址讓別人知道要把幣送到哪裡。只知道地址的人無法替你簽名。
  - name: 公開金鑰
    text: 公開金鑰由私鑰算出來，可以公開，別人靠它核對簽名。從公開金鑰推不回私鑰。
  - name: 解鎖密碼
    text: 輸入密碼可以打開錢包程式。私鑰則能對一筆指示簽名，讓其他電腦核對。
related: [identity-and-authorization, eip-3009, agent-wallet-limits]
illus:
  src: /assets/img/web3-wiki/term-private-key-signature.webp
  alt: "AI 生成插畫：實習生史旺姬握著鑰匙造型握柄的金色印章，蓋在玻璃桌上一張發光文件上；戴白色笑臉大帽的老師彎身拿放大鏡細看蓋出的光圈印記。"
  width: 1536
  height: 1024
sources:
  - name: 以太坊官方文件〈Ethereum accounts〉
    url: https://ethereum.org/en/developers/docs/accounts/
    note: 2026-12-11 重新讀取，核對原文：帳戶由一對金鑰（公開、私密）組成；私鑰用來簽署交易與訊息並產生簽名；簽名能證明交易確實由發送者簽署、防止偽造；別人可從簽名還原公開金鑰以確認簽署者；公開金鑰由私鑰產生，從公開金鑰推不回私鑰；「你握有的其實是私鑰，資金一直在以太坊的帳本上」。
  - name: Bitcoin.org〈比特幣如何運作〉
    url: https://bitcoin.org/en/how-it-works
    note: 2026-12-11 重新讀取，核對原文：錢包保存一份稱為私鑰的秘密資料，用來簽署交易；簽名讓交易發出後不會被任何人改動。
  - name: 以太坊官方〈Ethereum wallets〉
    url: https://ethereum.org/en/wallets/
    note: 2026-12-11 重新讀取，核對原文：復原用的單字是還原錢包的唯一方法，要抄下來收好；保管金鑰是使用者自己的責任。
---
## 白話說

簽同意書前，你會先讀這張紙讓你同意什麼。用自己的[錢包]({{ '/education/crypto/wiki/wallet/' | relative_url }})轉帳也有這一步。你按下確認後，錢包用一串保密的資料，也就是「私鑰」，針對這筆指示算出一份「簽名」。

其他電腦拿到指示和簽名，就能核對這筆指示是不是用相應的私鑰簽的。整個過程中，核對的人都不需要看到私鑰。

## 一個例子

你要還同學兩枚幣。假設有人把簽好的轉帳指示從兩枚改成二十枚，原來的簽名拿去核對新金額就會失敗。反過來，如果畫面一開始就寫二十枚，你沒看清楚就簽了，電腦會認得這份簽名，卻猜不到你心裡想的是兩枚。

## 要注意的地方

- 私鑰在誰手上，誰就能簽名動用帳戶。[以太坊]({{ '/education/crypto/wiki/public-chains/' | relative_url }})文件的說法是：你握有的其實是私鑰，幣一直記在帳本上。
- 簽名前先讀收款人和金額。別人看得出是哪把鑰匙簽的，光靠簽名看不出拿著手機的是誰。
- 私鑰弄丟了沒有人能補發，能還原它的那組備份單字也要保密。看到「幫你驗證帳戶」的訊息時，可以先看[為什麼備份單字也能動用錢包]({{ '/education/crypto/learn/wallet-and-exchange/' | relative_url }}#seed)。

## 往深一層

金鑰是一對：私鑰保密，公開金鑰由私鑰算出來，可以給任何人，而且從公開金鑰推不回私鑰。在以太坊上，核對的人能從簽名還原出簽署者的公開金鑰，和帳戶對得上，就知道是這個帳戶簽的。[地址]({{ '/education/crypto/wiki/address/' | relative_url }})又是從公開金鑰算出來的，所以三樣東西一路相連，只有私鑰要藏好。
