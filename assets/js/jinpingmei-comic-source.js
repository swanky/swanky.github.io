(() => {
  'use strict';
  const entry = document.getElementById('comic-entry');
  const chapter = Number(entry.dataset.chapter);
  const data = window.comicChapters?.[chapter];
  if (!data?.pages?.length) return;
  const root = entry.href;
  function panelLink(page, panel) {
    const url = new URL(root);
    url.searchParams.set('panel', panel);
    url.hash = 'ch' + chapter + '-p' + page;
    return url.href;
  }
  const params = new URLSearchParams(location.search);
  const pageNo = Number(params.get('comicPage'));
  const panelNo = Number(params.get('panel'));
  const page = data.pages[pageNo - 1];
  const panel = page?.panels?.[panelNo - 1];
  const hashId = location.hash.slice(1);
  const originPanel = panel && ((panel.source || page.source) === hashId || panel.extraSource === hashId);
  const jumpBack = document.getElementById('return-origin');
  if (originPanel) {
    jumpBack.href = panelLink(pageNo, panelNo);
    jumpBack.textContent = '回到第 ' + pageNo + ' 頁第 ' + panelNo + ' 格漫畫';
    jumpBack.hidden = false;
  }
  const linked = new Set();
  for (const [pi, page] of data.pages.entries()) {
    for (const [fi, frame] of page.panels.entries()) {
      for (const id of [frame.source || page.source, frame.extraSource]) {
        if (!id || linked.has(id)) continue;
        const paragraph = document.getElementById(id);
        if (!paragraph) continue;
        linked.add(id);
        const link = document.createElement('a');
        if (originPanel && id === hashId) {
          link.href = jumpBack.href;
          link.textContent = jumpBack.textContent;
        } else {
          link.href = panelLink(pi + 1, fi + 1);
          link.textContent = '讀這段漫畫';
        }
        link.className = 'jpm-comic-paragraph';
        paragraph.after(link);
      }
    }
  }
})();
