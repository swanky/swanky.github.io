(() => {
  'use strict';

  // Widget 1: Three seconds on X vs twelve years in POTETO CLUB
  const MICROSCOPE_DATA = {
    'white-heart': {
      feed: {
        badge: '在 X 上滑過（約 3 秒）',
        meta: '2026-12-25 17:34 UTC · 只有三個英文字加一顆白心',
        quote: 'Merry Christmas everyone!! 🤍',
        body: '滑過去按一顆愛心，三秒後就被下一則貼文淹沒。下星期根本不會想起這句話，也不會想到不同時區的人看到它的時候，已經是不同一天。',
        linkText: '去看這篇互動明信片原本長怎樣 ↗',
        linkPath: 'columns/white-heart/'
      },
      club: {
        badge: '在 POTETO CLUB 裡展開',
        meta: '一張手寫 SVG 航空明信片 ＋ 一道跨時區截稿小測驗',
        quote: '倫敦 12/25 17:34 ↔ 台北 12/26 01:34；達卡 12/25 23:34 ↔ 仰光 12/26 00:04',
        body: '同樣一秒送出的祝福，換成孟加拉達卡跟緬甸仰光，兩座城市只差 30 分鐘，卻剛好站在午夜兩側。頁尾還接了一道題：如果官網只寫「優惠到 1 月 4 日」卻沒寫時區，台北讀者能不能直接當成 1 月 5 日早上？答案是不能——因為截稿時間得看對方以哪個時區結算。',
        linkText: '打開《一顆白心，兩個日期》玩玩看 ↗',
        linkPath: 'columns/white-heart/'
      }
    },
    'two-letters': {
      feed: {
        badge: '在 X 上滑過（約 3 秒）',
        meta: '四句互虧，間隔最長 26 秒',
        quote: '「you should rewrite that code」→「You / Yot / Bot」→「i meant you specifically」→「yes m\'lord」',
        body: '看一眼笑出來，覺得兩個工程師很會接梗，接著繼續滑時間軸。五分鐘後大概只記得「好像有人叫誰重寫程式」。',
        linkText: '去看站上把這四句話做成什麼 ↗',
        linkPath: 'columns/two-letters/'
      },
      club: {
        badge: '在 POTETO CLUB 裡展開',
        meta: '三顆鍵帽點擊互動 ＋ 「收到兩封確認信，算訂到幾張票？」檢驗題',
        quote: '把 You 改成 Bot，只要敲兩下鍵盤；把責任推給機器，也只要一瞬間。',
        body: 'Lauren 寫完「you should rewrite that code」，同事 Evan Bacon 回了 You / Yot / Bot，約 26 秒後被抓回來。這四句拌嘴被做成三顆點兩下會變字的鍵帽，下面再接驗證直覺題：系統回你兩封確認信，不代表你手上有兩張票，得回去查售票系統留了幾筆有效票。',
        linkText: '打開《他只改了兩個字母》試按鍵帽 ↗',
        linkPath: 'columns/two-letters/'
      }
    },
    'three-dogs': {
      feed: {
        badge: '在 X 上滑過（約 3 秒）',
        meta: '一場 4.5 小時遊戲開發直播裡的其中一秒',
        quote: '2026-12-15 直播 02:56:58：一隻小狗安安靜靜窩在 Lauren 腿上',
        body: '沒跟到直播的人根本不知道有這一幕；跟到的人過兩天想翻出來給朋友看，得在四個半小時的回放裡大海撈針。',
        linkText: '去看站上怎麼跨十二年找到三隻狗 ↗',
        linkPath: 'columns/dog-card/'
      },
      club: {
        badge: '在 POTETO CLUB 裡展開',
        meta: '從 2026 倒追 2017 再追回 2014 的十二年線索',
        quote: '2026 直播 02:56:58 → 2017 骨架教學搜尋詞 puppy → 2014 Ember 教學元件 dog-card',
        body: '先照她「發散草圖」的發文做五種找狗介面，再照她「重做一百次找到核心」的發文刪成第六版——只留一個直達連結。回頭翻她十二年前的舊部落格 no.lol，發現她在 2014 年寫的範例元件就叫 dog-card，2017 年搜尋框預設字就是 puppy。演算法不會替你把這三點連起來，座標系會。',
        linkText: '打開《找狗狗，找到 2014 年》看原始出處 ↗',
        linkPath: 'columns/dog-card/'
      }
    }
  };

  function resolveUrl(base, path) {
    if (!base) return path;
    return base.replace(/\/?$/, '/') + path.replace(/^\//, '');
  }

  function initMicroscope() {
    const root = document.getElementById('pc-microscope');
    if (!root) return;
    const base = root.dataset.potetoHome || '';

    let currentStory = 'white-heart';
    let currentMode = 'feed';

    const storyBtns = root.querySelectorAll('[data-story]');
    const modeBtns = root.querySelectorAll('[data-mode]');
    const card = root.querySelector('[data-pc-card]');
    const badge = root.querySelector('[data-pc-badge]');
    const meta = root.querySelector('[data-pc-meta]');
    const quote = root.querySelector('[data-pc-quote]');
    const body = root.querySelector('[data-pc-body]');
    const link = root.querySelector('[data-pc-link]');

    function render() {
      const data = MICROSCOPE_DATA[currentStory][currentMode];
      storyBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.story === currentStory));
      });
      modeBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === currentMode));
      });
      card.className = 'pc-card ' + (currentMode === 'feed' ? 'pc-card--feed' : 'pc-card--club');
      badge.className = 'pc-badge ' + (currentMode === 'feed' ? 'pc-badge--feed' : 'pc-badge--club');
      badge.textContent = data.badge;
      meta.textContent = data.meta;
      quote.textContent = data.quote;
      body.textContent = data.body;
      link.textContent = data.linkText;
      link.href = resolveUrl(base, data.linkPath);
    }

    storyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentStory = btn.dataset.story;
        render();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.mode;
        render();
      });
    });

    render();
  }

  // Widget 2: Fan-site linter (mirrors POTETO CLUB lab-engine.js + live self-audit case)
  const LINTER_CASES = {
    'fork': {
      bad: {
        badge: '規則攔下：不能把分岔算成原創',
        meta: '測試項目：作品索引 · poteto/react',
        quote: '收錄：Lauren Tan 原創開源專案「react」',
        body: '追星最常犯的錯就是灌水：看到偶像的 GitHub 上有某個超大專案，就順手寫進「代表作」清單，讓作品數字看起來更驚人。',
        ruleCode: 'fork-not-original',
        ruleText: 'lab-engine.js 檢查紀錄的 fork 屬性：只要 repo 是分岔副本，就禁止貼上「原創作品」標籤。POTETO CLUB 全站 87 個專案裡有 27 個是 fork，預設全部收起，不拿去撐門面。',
        linkText: '去 POTETO 實驗室看這條規則 ↗',
        linkPath: 'labs/'
      },
      good: {
        badge: '通過檢查：誠實標成 fork 並預設收起',
        meta: '修正後寫法 · 維持 141 筆公開索引的準確度',
        quote: '收錄：poteto/react（標記為 fork，預設不列入主作品精選）',
        body: '原創歸原創，分岔歸分岔。讀者真的想看她的學習或貢獻軌跡，可以自己切開「顯示 fork」來看，不用被灌水過的數字誤導。',
        ruleCode: 'PASS',
        ruleText: '不靠 27 個分岔充數，留下的 60 個自建專案反而更有說服力。',
        linkText: '去來源與方法頁看分類標準 ↗',
        linkPath: 'sources/'
      }
    },
    'event-date': {
      bad: {
        badge: '規則攔下：活動日不等於公告日',
        meta: '測試項目：時間軸 · React Miami 2027',
        quote: '發表日期：2027-04-29（直接抄活動舉辦日）',
        body: '寫時間軸時，常會把未來某場大會的舉辦日當成文章或公告的「發表日期」，結果站上出現一條還沒發生的歷史紀錄。',
        ruleCode: 'date-is-event',
        ruleText: 'lab-engine.js 會把發表日期與事件日期比對：如果是預告性質的活動，不能把活動那天混成已經發布的日期。',
        linkText: '去看站上的 React Miami 2027 條目 ↗',
        linkPath: 'works/react-miami-2027/'
      },
      good: {
        badge: '通過檢查：公告日與活動日分開記',
        meta: '修正後寫法 · 未來事件歸入獨立的「接下來」欄位',
        quote: '活動日期：2027-04-29 至 04-30（標示為已公布預告，與過往作品分開）',
        body: '把「哪天公布」跟「哪天開講」拆開記，讀者掃一眼時間軸，就知道哪些已經發生、哪些還在前面等著。',
        ruleCode: 'PASS',
        ruleText: '這跟寫技術文件的版本號一樣：日期弄混了，整個時間軸就失去參考價值。',
        linkText: '去 POTETO 實驗室看全部 6 條規則 ↗',
        linkPath: 'labs/'
      }
    },
    'self-report': {
      bad: {
        badge: '規則攔下：本人說法不等於本站實測',
        meta: '測試項目：證據等級 · 3,000 個 PR',
        quote: '證據來源：site_test（本站實測確認她寫超過 3,000 個 PR）',
        body: '偶像本人在公開貼文或演講裡提到的數字，很容易被粉絲站順手寫成「已驗證事實」，彷彿站主真的進過對方公司內網重數過一遍。',
        ruleCode: 'evidence-downgrade',
        ruleText: 'lab-engine.js 規定：凡是沒有公開倉庫可以重算的數字，禁止標成 site_test（本站實測），必須老實標成 self_reported（本人公開說法）並附上出處連結。',
        linkText: '去 POTETO 實驗室試跑這條規則 ↗',
        linkPath: 'labs/'
      },
      good: {
        badge: '通過檢查：清楚區分「本人說」與「我驗過」',
        meta: '修正後寫法 · 保留原話，不誇大查證程度',
        quote: '證據來源：self_reported（依本人公開說法，並附原始連結供查核）',
        body: '承認自己沒辦法進別人的私有倉庫重算，一點也不丟臉。真正丟臉的是把聽來的數字包裝成自己測出來的。',
        ruleCode: 'PASS',
        ruleText: '同一套原則也用在 3D 水景文章裡：測試環境沒有 WebGPU，就在文內直說「沒在實機上驗過即時 60 fps」。',
        linkText: '去看《Grok 5 怎麼做出這片海？》的限制聲明 ↗',
        linkPath: 'columns/potetolang/'
      }
    },
    'live-crack': {
      bad: {
        badge: '2027-01-01 現場抓包：我自己站上的日期裂縫',
        meta: '實測對象：POTETO CLUB 正式站三個位置的時間戳記',
        quote: '首頁快照寫 2027-01-01 08:06，但舊動態 JSON 停在 2026-12-12、來源頁頁尾寫 2026.12.11',
        body: '這不是假設題，是我 2027-01-01 寫這篇文章時，自己開程式把 POTETO CLUB 從頭到尾掃一遍抓出來的真實破綻。站裡同一天上線的頁面，竟留著三個對不起來的核對日期。',
        ruleCode: 'self-audit-20270101',
        ruleText: '嘴上寫著《早上八點，Lauren 的新貼文真的上線了嗎？》強調要核對日期，結果自己的舊版動態檔跟來源頁頁尾沒跟著同步。這是手動＋靜態快照站最真實的維護裂縫。',
        linkText: '去看《早上八點，Lauren 的新貼文真的上線了嗎？》 ↗',
        linkPath: 'columns/did-it-publish/'
      },
      good: {
        badge: '補破綻做法：把查核日期攤開，不假裝即時同步',
        meta: '對症修法 · 寫清楚每一份資料最後核對到哪一天',
        quote: '分工寫死：要看三分鐘前的新貼文請直接開 X；進站只看標明核對日期的整理檔',
        body: '第一步是把這個裂縫老實寫進文章裡，不假裝本站全自動即時更新；第二步是在站內每一份資料檔明確顯示各自的最後查核時間，讓讀者一眼看出哪份是最新的、哪份停在舊版。',
        ruleCode: 'HONEST-TIMESTAMP',
        ruleText: '誠實露出舊日期，比硬掛一個「即時同步」的假綠燈可靠得多。這剛好也是我從 Lauren 身上學到的一課。',
        linkText: '去看來源與方法頁目前的日期標示 ↗',
        linkPath: 'sources/'
      }
    }
  };

  function initLinter() {
    const root = document.getElementById('pc-linter');
    if (!root) return;
    const base = root.dataset.potetoHome || '';

    let currentCase = 'fork';
    let currentMode = 'bad';

    const caseBtns = root.querySelectorAll('[data-case]');
    const modeBtns = root.querySelectorAll('[data-mode]');
    const card = root.querySelector('[data-pc-card]');
    const badge = root.querySelector('[data-pc-badge]');
    const meta = root.querySelector('[data-pc-meta]');
    const quote = root.querySelector('[data-pc-quote]');
    const body = root.querySelector('[data-pc-body]');
    const ruleCode = root.querySelector('[data-pc-rule-code]');
    const ruleText = root.querySelector('[data-pc-rule-text]');
    const link = root.querySelector('[data-pc-link]');

    function render() {
      const data = LINTER_CASES[currentCase][currentMode];
      caseBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.case === currentCase));
      });
      modeBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.mode === currentMode));
      });
      card.className = 'pc-card ' + (currentMode === 'bad' ? 'pc-card--bad' : 'pc-card--good');
      badge.className = 'pc-badge ' + (currentMode === 'bad' ? 'pc-badge--bad' : 'pc-badge--good');
      badge.textContent = data.badge;
      meta.textContent = data.meta;
      quote.textContent = data.quote;
      body.textContent = data.body;
      ruleCode.textContent = data.ruleCode;
      ruleText.textContent = data.ruleText;
      link.textContent = data.linkText;
      link.href = resolveUrl(base, data.linkPath);
    }

    caseBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentCase = btn.dataset.case;
        render();
      });
    });

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.mode;
        render();
      });
    });

    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMicroscope();
    initLinter();
  });
})();
