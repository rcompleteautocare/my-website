// Usage: node scripts/seo-audit.mjs
// Override target: BASE_URL=http://localhost:3000 node scripts/seo-audit.mjs
import * as cheerio from 'cheerio';
import { readFileSync } from 'node:fs';

const BASE_URL = (process.env.BASE_URL || 'https://www.rcompleteautocare.com').replace(/\/$/, '');
// Local production-mode builds intentionally suppress indexing and live integrations.
const LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(new URL(BASE_URL).hostname);
const CANONICAL_HOST = 'https://www.rcompleteautocare.com';

function inventoryAuditPaths() {
  const text = readFileSync(new URL('../data/inventory.ts', import.meta.url), 'utf8');
  const blocks = text.split(/slug:\s*"/).slice(1);
  const paths = ['/inventory'];
  for (const block of blocks) {
    const slug = block.slice(0, block.indexOf('"'));
    const status = (block.match(/status:\s*"([^"]+)"/) || [])[1];
    if (status === 'available' || status === 'reserved') paths.push(`/inventory/${slug}`);
  }
  return paths;
}

const PATHS = [
  '/', '/about', '/contact', '/financing', ...inventoryAuditPaths(),
  '/services/diagnostics', '/services/check-engine-light', '/services/electrical-diagnostics',
  '/services/no-start-diagnostics', '/services/engine-repair', '/services/transmission-repair',
  '/services/brake-repair', '/services/suspension-steering', '/services/oil-change-maintenance',
  '/services/ac-heating-repair', '/services/extended-warranty-repair',
  '/auto-repair-crown-point-in', '/auto-repair-st-john-in', '/auto-repair-schererville-in',
  '/auto-repair-merrillville-in', '/auto-repair-cedar-lake-in',
  '/auto-repair-lowell-in', '/auto-repair-hobart-in',
  '/auto-repair-dyer-in', '/auto-repair-munster-in', '/auto-repair-valparaiso-in',
  '/car-overheating-crown-point-in', '/car-wont-start-crown-point-in',
  '/check-engine-light-flashing-crown-point', '/extended-warranty-auto-repair-crown-point-in',
  '/mechanic-near-me-crown-point',
  '/toyota-repair-crown-point-in', '/chevrolet-repair-crown-point-in', '/ford-repair-crown-point-in',
  '/nissan-repair-crown-point-in', '/subaru-repair-crown-point-in', '/jeep-repair-crown-point-in',
  '/chrysler-repair-crown-point-in', '/dodge-repair-crown-point-in', '/gmc-repair-crown-point-in',
  '/hyundai-repair-crown-point-in', '/kia-repair-crown-point-in', '/bmw-repair-crown-point-in',
  '/mercedes-benz-repair-crown-point-in',
  '/volkswagen-repair-crown-point-in', '/mazda-repair-crown-point-in', '/buick-repair-crown-point-in',
  '/chevrolet-transmission-repair-crown-point-in', '/chevrolet-engine-repair-crown-point-in',
  '/chevrolet-silverado-repair-crown-point-in', '/ford-f-150-repair-crown-point-in',
  '/chevrolet-equinox-repair-crown-point-in', '/ford-explorer-repair-crown-point-in', '/toyota-rav4-repair-crown-point-in',
  '/fleet-services', '/ford-escape-repair-crown-point-in', '/jeep-grand-cherokee-repair-crown-point-in',
  '/book', '/services', '/inspection-checklist', '/transmission-slipping-crown-point-in',
  '/all-makes-repair-crown-point-in',
  '/honda-repair-crown-point-in', '/honda-civic-repair-crown-point-in',
  '/honda-accord-repair-crown-point-in', '/honda-cr-v-repair-crown-point-in',
  '/honda-pilot-repair-crown-point-in', '/honda-odyssey-repair-crown-point-in',
  '/honda-ridgeline-repair-crown-point-in', '/honda-hr-v-repair-crown-point-in',
  '/honda-passport-repair-crown-point-in', '/honda-timing-belt-service-crown-point-in',
  '/honda-transmission-repair-crown-point-in', '/honda-engine-repair-crown-point-in',
  '/honda-check-engine-light-diagnostics-crown-point-in', '/honda-ac-repair-crown-point-in',
  '/honda-brake-repair-crown-point-in',
  '/repair-guides', '/repair-guides/honda-cr-v-turbocharger-problems',
  '/repair-guides/ford-escape-coolant-intrusion', '/repair-guides/chevrolet-equinox-timing-chain-problems',
  '/repair-guides/nissan-rogue-cvt-transmission-problems', '/repair-guides/bmw-oil-leak-repair',
  '/repair-guides/jeep-36-pentastar-tick',
  '/warranty-resources', '/warranty-resources/carshield',
  '/warranty-resources/silverrock', '/warranty-resources/endurance',
  '/warranty-resources/fidelity', '/warranty-resources/zurich',
  '/warranty-resources/american-auto-shield', '/warranty-resources/carchex',
];

// Keep make-specific and warranty pages discoverable from the relevant service.
const SERVICE_LINKS = {
  'engine-repair': ['chevrolet-engine-repair', 'honda-engine-repair'],
  'transmission-repair': ['chevrolet-transmission-repair', 'honda-transmission-repair'],
  'ac-heating-repair': ['honda-ac-repair'],
  'brake-repair': ['honda-brake-repair'],
  'check-engine-light': ['honda-check-engine-light-diagnostics'],
  diagnostics: ['honda-check-engine-light-diagnostics'],
};
const WARRANTY_LINKS = [
  '/extended-warranty-auto-repair-crown-point-in', '/warranty-resources/endurance', '/warranty-resources/zurich',
];

function checkDiscovery($, path, canonical) {
  const issues = [];
  const expected = new URL(path, CANONICAL_HOST).href;
  if ($('link[rel="canonical"]').length !== 1) issues.push('Expected one canonical');
  if (canonical !== expected && !(path === '/' && canonical === CANONICAL_HOST)) issues.push('Canonical mismatch');
  const nodes = [];
  $('script[type="application/ld+json"]').each((_, script) => {
    try {
      JSON.parse($(script).html(), (_, value) => {
        if ([value?.['@type']].flat().includes('WebPage')) nodes.push(value);
        return value;
      });
    } catch { issues.push('Invalid JSON-LD'); }
  });
  if (nodes.length !== 1) issues.push(`Expected one WebPage, found ${nodes.length}`);
  else {
    const page = nodes[0];
    if (page.url !== canonical || page['@id'] !== expected + '#webpage') issues.push('WebPage identity mismatch');
    if (page.about?.['@id'] !== CANONICAL_HOST + '/#business') issues.push('Missing business reference');
    const selectors = page.speakable?.cssSelector;
    if (!Array.isArray(selectors) || !selectors.includes('h1') ||
        ($('.speakable').length && !selectors.includes('.speakable'))) issues.push('Missing speakable selectors');
  }
  const service = path.split('/')[2];
  if (path.startsWith('/services/') && SERVICE_LINKS[service]) {
    const required = SERVICE_LINKS[service].map(slug => `/${slug}-crown-point-in`);
    if (['engine-repair', 'transmission-repair'].includes(service)) required.push(...WARRANTY_LINKS);
    for (const href of required) {
      const links = $('main').find(`a[href="${href}"]`).filter((_, el) =>
        !$(el).closest('[hidden], [aria-hidden="true"], [rel~="nofollow"]').length && !!$(el).text().trim());
      if (!links.length) issues.push(`Missing service link to ${href}`);
    }
  }
  return issues;
}

async function fetchPage(path) {
  const url = `${BASE_URL}${path}`;
  try {
    const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'seo-audit-bot/1.0' } });
    return { ok: res.ok, status: res.status, robotsHeader: res.headers.get('x-robots-tag'), html: await res.text() };
  } catch (e) { return { ok: false, status: 0, url, html: '', error: e.message }; }
}

function analyze(html, path, robotsHeader) {
  const $ = cheerio.load(html);
  const title = ($('head title').first().text() || '').trim();
  const description = ($('meta[name="description"]').attr('content') || '').trim();
  const robots = [robotsHeader, ...$('meta[name]').toArray()
    .filter(el => /^(robots|googlebot|bingbot|oai-searchbot|perplexitybot|claude-searchbot)$/i.test($(el).attr('name')))
    .map(el => $(el).attr('content'))].filter(Boolean).join(', ');
  const canonical = ($('link[rel="canonical"]').attr('href') || '').trim();
  const h1Count = $('h1').length;
  const discovery = checkDiscovery($, path, canonical);
  if (LOCAL) {
    if (!/noindex/i.test(robotsHeader || '')) discovery.push('Local indexing protection missing');
  } else if (/noindex|nofollow|nosnippet|max-snippet:\s*0\b|\bnone\b/i.test(robots)) {
    discovery.push(`Indexing or snippet restriction: ${robots}`);
  }
  // Ads tag detection.
  //
  // The previous check asserted a <link rel="preload"> for gtag.js. That tag is
  // an artifact of <Script strategy="afterInteractive"> — not evidence that
  // tracking works. It vanishes the moment the loading strategy changes even
  // though the tag is still correctly configured. gtag.js is now injected on
  // first interaction (components/GtagLoader.tsx), so neither the script tag
  // nor the inline bootstrap is server-rendered at all.
  //
  // What IS present under every loading strategy is the Ads tag id itself: it
  // is passed as a prop to the <SiteTracking> client component and therefore
  // serialized into the RSC flight payload embedded in the HTML. If the tag is
  // genuinely unconfigured, the id is absent and both checks still fail.
  const hasAdsTagId = /AW-[0-9]{6,}/.test(html);
  const gtagScript = hasAdsTagId
    || $('script[src*="googletagmanager.com/gtag/js?id="]').length > 0
    || $('link[rel="preload"][href*="googletagmanager.com/gtag/js?id="]').length > 0;
  const gtagConfig = hasAdsTagId
    || $('script').filter((_, el) => ($(el).html() || '').includes("gtag('config'")).length > 0;
  $('script, style, noscript, nav, header, footer, svg').remove();
  const bodyText = $('body').text().replace(/\s+/g, ' ').trim().toLowerCase();
  return { title, description, robots, canonical, h1Count, discovery, bodyText, gtagScript, gtagConfig };
}

function shingles(text, n = 5) {
  const words = text.split(/\s+/).filter(Boolean);
  const set = new Set();
  for (let i = 0; i <= words.length - n; i++) set.add(words.slice(i, i + n).join(' '));
  return set;
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const s of a) if (b.has(s)) inter++;
  return inter / (a.size + b.size - inter);
}

function scorePage(a) {
  const issues = [...a.discovery]; let score = 100 - 10 * issues.length;
  if (!a.title) { issues.push('Missing <title>'); score -= 25; }
  else if (a.title.length < 15) { issues.push(`Title short (${a.title.length} chars)`); score -= 10; }
  else if (a.title.length > 60) { issues.push(`Title long (${a.title.length} chars)`); score -= 5; }
  if (!a.description) { issues.push('Missing meta description'); score -= 25; }
  else if (a.description.length < 60) { issues.push(`Description short (${a.description.length} chars)`); score -= 10; }
  else if (a.description.length > 160) { issues.push(`Description long (${a.description.length} chars)`); score -= 5; }
  if (!a.canonical) { issues.push('Missing canonical'); score -= 15; }
  else if (!a.canonical.startsWith(CANONICAL_HOST)) { issues.push(`Canonical not on www: ${a.canonical}`); score -= 15; }
  if (a.h1Count === 0) { issues.push('No <h1>'); score -= 10; }
  else if (a.h1Count > 1) { issues.push(`${a.h1Count} <h1> tags (should be 1)`); score -= 5; }
  if (!LOCAL && !a.gtagScript) { issues.push('Missing gtag.js script'); score -= 10; }
  if (!LOCAL && !a.gtagConfig) { issues.push('Missing gtag config on page'); score -= 10; }
  if (LOCAL && (a.gtagScript || a.gtagConfig)) issues.push('Unexpected local Ads configuration');
  return { score: Math.max(0, score), issues };
}

(async () => {
  console.log(`\n🔎 Auditing ${PATHS.length} pages on ${BASE_URL}\n`);
  if (LOCAL) console.log('Local build checks require noindex and disabled Google Ads.');
  const results = [];
  for (const path of PATHS) {
    process.stdout.write(`  ${path.padEnd(52)} `);
    const r = await fetchPage(path);
    if (!r.ok) { console.log(`❌ ${r.status || 'ERR'} ${r.error || ''}`); results.push({ path, ok: false, status: r.status }); continue; }
    const a = analyze(r.html, path, r.robotsHeader);
    const s = scorePage(a);
    results.push({ path, ok: true, status: r.status, ...a, ...s });
    console.log(`${r.status}  ${s.score}/100`);
  }

  const titleMap = new Map(), descMap = new Map();
  for (const r of results) {
    if (r.title) titleMap.set(r.title, [...(titleMap.get(r.title) || []), r.path]);
    if (r.description) descMap.set(r.description, [...(descMap.get(r.description) || []), r.path]);
  }
  const dupTitles = [...titleMap.entries()].filter(([, v]) => v.length > 1);
  const dupDescs = [...descMap.entries()].filter(([, v]) => v.length > 1);

  const cmp = results.filter(r => r.bodyText);
  const shMap = new Map(cmp.map(r => [r.path, shingles(r.bodyText)]));
  const pairs = [];
  for (let i = 0; i < cmp.length; i++)
    for (let j = i + 1; j < cmp.length; j++) {
      const sim = jaccard(shMap.get(cmp[i].path), shMap.get(cmp[j].path));
      if (sim > 0.4) pairs.push({ a: cmp[i].path, b: cmp[j].path, sim });
    }
  pairs.sort((x, y) => y.sim - x.sim);

  console.log('\n════════════════ PER-PAGE SCORECARD ════════════════');
  for (const r of results) {
    if (!r.ok) { console.log(`\n${r.path}  [FETCH FAILED: ${r.status}]`); continue; }
    console.log(`\n${r.path}  [${r.score}/100]`);
    console.log(`  title:       ${r.title || '(missing)'} (${r.title?.length || 0})`);
    console.log(`  description: ${(r.description || '(missing)').slice(0, 110)}${r.description?.length > 110 ? '…' : ''} (${r.description?.length || 0})`);
    console.log(`  robots:      ${r.robots || '(none)'}`);
    console.log(`  canonical:   ${r.canonical || '(missing)'}`);
    console.log(`  h1 count:    ${r.h1Count}`);
    r.issues?.forEach(i => console.log(`  ⚠ ${i}`));
  }

  console.log('\n════════════════ UNIQUENESS ════════════════');
  if (!dupTitles.length) console.log('✅ All titles unique'); else dupTitles.forEach(([t, ps]) => console.log(`❌ Duplicate title "${t}" on: ${ps.join(', ')}`));
    if (!dupDescs.length) console.log('✅ All descriptions unique'); else dupDescs.forEach(([desc, ps]) => console.log(`❌ Duplicate description "${desc}" on: ${ps.join(', ')}`));

  console.log('\n════════════════ BODY-COPY SIMILARITY (all public pages) ════════════════');
  if (!pairs.length) console.log('✅ No page pair over 40% similarity');
  else pairs.forEach(p => console.log(`${(p.sim * 100).toFixed(1)}%  ${p.a}  ↔  ${p.b}`));

  const scored = results.filter(r => r.ok);
  const avg = scored.reduce((s, r) => s + r.score, 0) / (scored.length || 1);
  const failed = results.filter(r => !r.ok).length;
  console.log(`\n════════════════ SUMMARY ════════════════`);
  console.log(`Avg score:       ${avg.toFixed(1)}/100`);
  console.log(`Pages audited:   ${scored.length}/${results.length}`);
  console.log(`Failed to fetch: ${failed}`);
  const invalid = scored.some(r => r.issues.length);
  // Treat the existing 40% threshold as an editorial regression check.
  process.exitCode = failed || invalid || pairs.length || dupTitles.length || dupDescs.length ? 1 : 0;
})();
