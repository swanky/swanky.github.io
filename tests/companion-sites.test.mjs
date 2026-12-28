import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const arrivals = read('assets/js/companion-arrival.js');

const sites = JSON.parse(read('_data/companion_sites.json'));
const publicSites = ['gmf', 'portrait', 'poteto', 'marvel'].map(id => sites[id]);

test('公開專站的網址與布林開關完整，回站頁只有一組來源', () => {
  assert.deepEqual(Object.keys(sites).sort(), ['enabled', 'gmf', 'marvel', 'portrait', 'poteto']);
  assert.equal(typeof sites.enabled, 'boolean');
  const seen = new Set();
  for (const site of publicSites) {
    assert.equal(typeof site.enabled, 'boolean');
    assert.match(site.home, /^https:\/\/[a-z0-9.-]+\.chatgpt\.site\/$/);
    assert.match(site.source, /^[a-z_]+$/);
    assert.match(site.campaign, /^[a-z_]+$/);
    for (const [path, topics] of Object.entries(site.landings)) {
      assert.ok(!seen.has(path) && path.startsWith('/') && path.endsWith('/'), path);
      seen.add(path);
      assert.ok(topics.length && topics.length === new Set(topics).size);
      for (const topic of topics) assert.match(topic, /^[a-z0-9_-]+$/);
    }
  }
  assert.equal(seen.size, 10);
});

function visit(pathname, source, campaign, content, medium = 'referral') {
  const calls = [];
  const search = '?' + new URLSearchParams({
    utm_source: source, utm_medium: medium, utm_campaign: campaign, utm_content: content
  });
  const site = publicSites.find(s => s.landings[pathname]);
  const currentScript = site && { dataset: {
    path: pathname, source: site.source, campaign: site.campaign,
    topics: site.landings[pathname].join(','), englishAlias: String(site.english_alias)
  } };
  runInNewContext(arrivals, {
    URLSearchParams, location: { pathname, search },
    window: { gtag: (kind, name, params) => calls.push([kind, name, params.companion, params.topic]) },
    document: { currentScript, querySelector: () => null }
  });
  return calls;
}

test('專站回訪只送指定落點和題目，兩種語言歸在同一題', () => {
  const cases = [
    ['/technical/gmf-studio/', 'gmf', 'agent_receipt', 'research'],
    ['/readers/atlas/', 'marvel_atlas', 'reader_atlas', 'footer'],
    ['/photography/portrait-style/', 'portrait_style_atlas', 'portrait_dialogue', 'hands_study'],
    ['/technical/all-code-is-slop-verification-evidence/', 'poteto_club', 'poteto_club', 'all-code-is-slop'],
    ['/technical/xqc-ai-livestream/', 'poteto_club', 'poteto_club', 'game-feel']
  ];
  for (const [path, key] of [
    ['/jinpingmei/comic/cast/', 'needle'], ['/games/plum/', 'fan'],
    ['/jinpingmei/photobook/pan-jinlian-she-sees-it-first/', 'pearl'],
    ['/photography/learn/', 'blue'], ['/photography/swanky-ji-open-worlds/', 'line']
  ]) {
    for (const prefix of ['needle', 'fan'].includes(key) ? [''] : ['essay_', 'pair_']) {
      cases.push([path, 'portrait_style_atlas', 'portrait_dialogue', prefix + key]);
    }
  }
  assert.equal(publicSites.flatMap(s => Object.values(s.landings).flat()).length, cases.length);
  for (const [path, site, campaign, slot] of cases) {
    const expected = [['event', 'site_arrival', site, slot]];
    assert.deepEqual(visit(path, site, campaign, slot), expected);
    if (site === 'poteto_club') assert.deepEqual(visit(path, site, campaign, 'en_' + slot), expected);
    else assert.deepEqual(visit(path, site, campaign, 'en_' + slot), []);
    assert.deepEqual(visit(path, 'unknown', campaign, slot), []);
    assert.deepEqual(visit('/contact/', site, campaign, slot), []);
    assert.deepEqual(visit(path, site, campaign, slot, 'social'), []);
    assert.deepEqual(visit(path, site, campaign, 'free text'), []);
    assert.deepEqual(visit(path, site, 'other', slot), []);
  }
});

test('文章、下載與本機收藏維持本站落點，不依賴專站', () => {
  const picks = JSON.parse(read('_data/atlas_picks.json'));
  for (const id of ['gmf-studio', 'portrait-style', 'lauren-tan']) {
    assert.ok(picks.find(p => p.id === id).url.startsWith('/'));
  }
  for (const file of ['llms.txt', '_posts/2026-11-15-all-code-is-slop-verification-evidence.md',
    '_posts/2026-12-14-xqc-ai-livestream.md', '_posts/2026-12-19-gmf-studio.md',
    'assets/technical/gmf-studio/quotes.csv', 'assets/js/gmf-studio.js']) {
    assert.doesNotMatch(read(file), /chatgpt\.site|site\.data\.companion_sites/, file);
  }
});
