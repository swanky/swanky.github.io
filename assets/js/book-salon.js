// 保留每組對讀的網址。沒有 JavaScript 時，三組全文依次排列。
(() => {
  const scenes = document.getElementById('scenes');
  if (scenes) {
    const picks = [...scenes.querySelectorAll('[data-sc-pick]')];
    const pages = picks.map(el => document.getElementById(el.hash.slice(1)));
    function turn(initial) {
      const selection = picks.findIndex(el => el.hash === location.hash);
      if (selection < 0 && !initial) return;
      const index = Math.max(0, selection);
      pages.forEach((page, i) => {
        page.hidden = index !== i;
        if (index === i) picks[i].setAttribute('aria-current', 'location');
        else picks[i].removeAttribute('aria-current');
      });
      if (selection >= 0) {
        scenes.scrollIntoView({ block: 'start' });
        if (!initial) pages[index].focus({ preventScroll: true });
      }
    }
    turn(true);
    window.addEventListener('hashchange', () => turn(false));
    for (const page of pages) {
      // 讀者要核對上下文時才取原文。同一回的兩段共用一次請求。
      const context = document.createElement('button');
      context.type = 'button';
      context.textContent = '展開兩段原文';
      context.setAttribute('aria-expanded', 'false');
      page.querySelector('.sc-foot').prepend(context);
      context.addEventListener('click', async () => {
        const expanded = context.getAttribute('aria-expanded') === 'true';
        const quotes = [...page.querySelectorAll('blockquote')];
        const status = page.querySelector('[role=status]');
        if (!expanded && !page.querySelector('.sc-context')) {
          const requests = new Map();
          context.disabled = true;
          status.textContent = '正在找原段…';
          try {
            const fragments = await Promise.all(quotes.map(async quote => {
              const url = new URL(quote.cite);
              if (url.origin !== location.origin) throw Error();
              if (!requests.has(url.pathname)) {
                requests.set(url.pathname, fetch(url.pathname).then(async res => {
                  if (!res.ok) throw Error();
                  const template = document.createElement('template');
                  template.innerHTML = await res.text();
                  return template.content.getElementById('chapter-body');
                }));
              }
              const body = await requests.get(url.pathname);
              const p = body.querySelector('p[id="' + url.hash.slice(1) + '"]');
              p.querySelectorAll('br').forEach(br => br.replaceWith('\n'));
              const text = p.textContent;
              const start = text.indexOf(quote.textContent);
              if (start < 0) throw Error();
              const mark = document.createElement('mark');
              mark.textContent = quote.textContent;
              const block = document.createElement('div');
              block.className = 'sc-context';
              block.append(text.slice(0, start), mark, text.slice(start + mark.textContent.length));
              return block;
            }));
            quotes.forEach((quote, i) => quote.after(fragments[i]));
            status.textContent = '';
          } catch {
            status.textContent = '無法展開，請點上方的「讀原段」。';
            return;
          } finally { context.disabled = false; }
        }
        for (const quote of quotes) {
          quote.hidden = !expanded;
          quote.nextElementSibling.hidden = expanded;
        }
        context.setAttribute('aria-expanded', String(!expanded));
        context.textContent = expanded ? '展開兩段原文' : '只看引句';
        page.querySelector('h3').scrollIntoView({ block: 'start' });
      });
      const share = page.querySelector('[data-sc-share]');
      share.hidden = false;
      share.addEventListener('click', async () => {
        const url = document.querySelector('link[rel="canonical"]').href + '#' + page.id;
        const title = page.querySelector('h3').textContent;
        const notice = page.querySelector('[role=status]');
        const field = page.querySelector('input');
        if (navigator.share) {
          try { await navigator.share({ title, url }); return; }
          catch (error) { if (error.name === 'AbortError') return; }
        }
        try {
          await navigator.clipboard.writeText(url);
          notice.textContent = '已複製網址';
        } catch {
          field.hidden = false;
          field.value = url;
          field.select();
          notice.textContent = '請複製下方網址';
        }
      });
    }
  }

  const last = document.querySelector('[data-last-read]');
  if (!last) return;
  // 僅接受這本書實際存在的章回路徑，不拿裝置裡的字串當任意連結。
  const editions = JSON.parse(document.getElementById('library-paths').textContent);
  function refresh() {
    const rows = [];
    for (const [key, title, routes] of editions) {
      let pos;
      try { pos = JSON.parse(localStorage.getItem(key)); } catch { continue; }
      if (!pos || !routes.includes(pos.url)) continue;
      const a = document.createElement('a');
      a.href = pos.url + '#continue';
      const mark = /^p-\d{3}-(\d{4})$/.exec(pos.paragraph?.id);
      const where = mark && pos.pct > .02 ? '・第 ' + Number(mark[1]) + ' 段附近' : '';
      a.textContent = '《' + title + '》' + (pos.edition ? pos.edition + '・' : '') + pos.label + where + ' →';
      rows.push({ time: Number(pos.t) || 0, a });
    }
    last.hidden = rows.length === 0;
    last.querySelector('div').replaceChildren(...rows.sort((a, b) => b.time - a.time).map(r => r.a));
  }
  refresh();
  window.addEventListener('pageshow', refresh);
  window.addEventListener('storage', refresh);
})();
