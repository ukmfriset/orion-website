import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { SITE_URL, routes, pageMetadata, pageGraph, serializeJsonLd } from '../src/lib/seo.ts';

for (const key of Object.keys(routes)) {
  test(`SEO metadata and graph: ${key}`, () => {
    const meta = pageMetadata(key, '7.0');
    const url = SITE_URL + routes[key].path;
    assert.match(meta.title, /ORION 7\.0/);
    assert.equal(meta.alternates.canonical, url);
    assert.equal(meta.openGraph.url, url);
    assert.equal(meta.twitter.card, 'summary_large_image');
    const graph = pageGraph(key, '7.0')['@graph'];
    assert.ok(graph.some(x => x['@type'] === 'WebPage' && x.url === url));
    assert.equal(graph.some(x => x['@type'] === 'BreadcrumbList'), key !== 'home');
    const path = key === 'home' ? 'src/app/page.tsx' : `src/app${routes[key].path}/page.tsx`;
    const source = readFileSync(path, 'utf8');
    assert.ok(source.includes(`pageMetadata("${key}", settings?.version)`));
    assert.ok(source.includes(`<JsonLd route="${key}"`));
  });
}
test('SEO avoids fabricated dates and escapes script delimiters', () => {
  assert.equal(pageGraph('essay')['@graph'].some(x => x['@type'] === 'Event'), false);
  assert.ok(!serializeJsonLd({ value: '</script>' }).includes('<'));
  assert.deepEqual(JSON.parse(serializeJsonLd({ value: '</script>' })), { value: '</script>' });
});
test('Sitemap, robots, admin noindex and social image exist', () => {
  assert.equal(Object.keys(routes).length, 4);
  assert.match(readFileSync('src/app/sitemap.ts','utf8'), /Object\.values\(routes\)/);
  assert.match(readFileSync('src/app/robots.ts','utf8'), /sitemap\.xml/);
  assert.match(readFileSync('src/app/admin/[[...tool]]/page.tsx','utf8'), /index:\s*false/);
  assert.ok(existsSync('public/images/seo/orion.jpg'));
});
