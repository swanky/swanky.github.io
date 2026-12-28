// Keep first_touch intact. Only known referrals to their intended landing page count.
(() => {
  const route = document.currentScript?.dataset;
  if (!route?.topics || route.path !== location.pathname || !window.gtag) return;
  const query = new URLSearchParams(location.search);
  if (query.get('utm_medium') !== 'referral' || route.source !== query.get('utm_source') ||
      route.campaign !== query.get('utm_campaign')) return;
  const content = query.get('utm_content');
  const topic = route.topics.split(',').find(slot =>
    slot === content || (route.englishAlias === 'true' && 'en_' + slot === content));
  if (!topic) return;
  const params = { companion: route.source, topic };
  window.gtag('event', 'site_arrival', params);

  if (topic === 'hands_study') {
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
