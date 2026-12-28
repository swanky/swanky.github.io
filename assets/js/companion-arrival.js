// Keep first_touch intact. Only known referrals to their intended landing page count.
(() => {
  const routes = [
    ['poteto_club', 'poteto_club', 'all-code-is-slop', '/technical/all-code-is-slop-verification-evidence/'],
    ['poteto_club', 'poteto_club', 'game-feel', '/technical/xqc-ai-livestream/'],
    ['gmf', 'agent_receipt', 'research', '/technical/gmf-studio/'],
    ['marvel_atlas', 'reader_atlas', 'footer', '/readers/atlas/']
  ];
  for (const [key, path] of [
    ['hands_study', '/photography/portrait-style/'],
    ['needle', '/jinpingmei/comic/cast/'],
    ['fan', '/games/plum/'],
    ['pearl', '/jinpingmei/photobook/pan-jinlian-she-sees-it-first/'],
    ['blue', '/photography/learn/'],
    ['line', '/photography/swanky-ji-open-worlds/']
  ]) {
    const slots = ['pearl', 'blue', 'line'].includes(key) ? ['pair_' + key, 'essay_' + key] : [key];
    for (const slot of slots) routes.push(['portrait_style_atlas', 'portrait_dialogue', slot, path]);
  }

  const query = new URLSearchParams(location.search);
  if (query.get('utm_medium') !== 'referral' || !window.gtag) return;
  const entry = routes.find(([source, campaign, slot, path]) =>
    path === location.pathname && source === query.get('utm_source') && campaign === query.get('utm_campaign') &&
    (slot === query.get('utm_content') || (source === 'poteto_club' && 'en_' + slot === query.get('utm_content'))));
  if (!entry) return;
  const params = { companion: entry[0], topic: entry[2] };
  window.gtag('event', 'site_arrival', params);

  if (entry[2] === 'hands_study') {
    // Only the three original works in the exercise, once per page.
    const prints = document.querySelector('#prints');
    const follow = event => {
      const link = event.target.closest('figcaption a[href]');
      if (!event.isTrusted || !link || link.origin !== location.origin) return;
      const work = { '#jinlian': 'needle', '#cast-pan': 'fan', '#chapter-1': 'blind' }[link.hash];
      if (!work) return;
      prints.removeEventListener('click', follow);
      window.gtag('event', 'work_next', { ...params, work });
    };
    prints?.addEventListener('click', follow);
  }
})();
