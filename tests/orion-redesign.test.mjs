import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { eventLink } from '../src/lib/event-link.mjs';

for (const [name, value, expected] of [
  ['missing registration', undefined, undefined],
  ['placeholder link', '#', undefined],
  ['javascript link', 'javascript:alert(1)', undefined],
  ['external registration', 'https://example.com/form', 'https://example.com/form'],
  ['contact anchor', '#contact', '#contact'],
  ['internal route', '/essay-competition', '/essay-competition'],
  ['scheme-relative link', '//example.com', undefined],
  ['trimmed URL', '  https://example.com  ', 'https://example.com'],
  ['non-string CMS value', 123, undefined],
]) test(name, () => assert.equal(eventLink(value), expected));

test('Noto Sans root font replaces the original two-font setup', () => {
  const s = readFileSync('src/app/layout.tsx', 'utf8');
  assert.match(s, /Noto_Sans/);
  assert.doesNotMatch(s, /Space_Grotesk|\bInter\b/);
});
test('all four public routes use the redesign and retain main landmark', () => {
  for (const route of ['', 'essay-competition/', 'webinar/', 'riset-pulang-kampus/']) {
    const s = readFileSync(`src/app/${route}page.tsx`, 'utf8');
    assert.match(s, /id="main-content"/);
    assert.match(s, /orion-public/);
  }
});
test('all redesigned photo assets are available', () => {
  for (const name of ['hero-orion','card-essay','card-webinar','card-rpk']) {
    assert.ok(existsSync(`public/images/gallery/${name}.webp`));
  }
});
test('each program retains its published section documents and legacy fallback', () => {
  for (const [route, prefix] of [['essay-competition','essay'],['webinar','webinar'],['riset-pulang-kampus','rpk']]) {
    const s = readFileSync(`src/app/${route}/page.tsx`, 'utf8');
    assert.ok(s.includes(`_type == "${prefix}Hero"`));
    assert.ok(s.includes(`_type == "${prefix}"`));
  }
});


test('Sanity Studio is mounted at admin and legacy studio paths redirect', () => {
  assert.ok(existsSync('src/app/admin/[[...tool]]/page.tsx'));
  assert.ok(!existsSync('src/app/studio/[[...tool]]/page.tsx'));
  assert.match(readFileSync('sanity.config.ts', 'utf8'), /basePath: ['"]\/admin['"]/);
  const config = readFileSync('next.config.ts', 'utf8');
  assert.match(
  config,
  /source:\s*["']\/studio\/:path\*["']\s*,\s*destination:\s*["']\/admin\/:path\*["']\s*,\s*permanent:\s*true/
)
  assert.ok(readFileSync('src/components/ScrollToTop.tsx', 'utf8').includes('pathname.startsWith("/admin/")'));
});
test('home and essay use the same Sanity judges query and component', () => {
  const home = readFileSync('src/app/page.tsx', 'utf8');
  const essay = readFileSync('src/app/essay-competition/page.tsx', 'utf8');
  const query = readFileSync('src/lib/essay-judges-query.ts', 'utf8');
  for (const page of [home, essay]) {
    assert.ok(page.includes('"judges": ${essayJudgesQuery}'));
    assert.ok(page.includes('<EssayJudges data='));
  }
  assert.ok(query.includes('*[_type == "essayJudges"][0]'));
  assert.ok(query.includes('*[_type == "essay"][0].judges'));
  assert.ok(home.indexOf('<EssayJudges') < home.indexOf('<WebinarSpeakers'));
});
test('homepage hero uses illustration and homepage speakers share webinar source', () => {
  const hero = readFileSync('src/components/Hero.tsx', 'utf8');
  const home = readFileSync('src/app/page.tsx', 'utf8');
  const query = readFileSync('src/lib/webinar-speakers-query.ts', 'utf8');
  assert.match(hero, /hero-illustration/);
  assert.doesNotMatch(hero, /hero-orion\.webp/);
  assert.ok(home.includes('webinarSpeakersQuery'));
  const webinar = readFileSync('src/app/webinar/page.tsx', 'utf8');
  assert.ok(webinar.includes('webinarSpeakersQuery'));
  for (const page of [home, webinar]) assert.ok(page.includes('<WebinarSpeakers data='));
  assert.match(hero, /orion-campus-hero/);
  assert.doesNotMatch(hero, /hero-panel/);
  assert.ok(query.includes('*[_type == "speakers"][0]'));
  assert.ok(query.includes('*[_type == "webinar"][0].speakers'));
});

test('program posters use natural aspect ratio without a fill canvas', () => {
  for (const component of ['essay/EssayHero','webinar/WebinarHero','rpk/RPKHero']) {
    const s = readFileSync(`src/components/${component}.tsx`, 'utf8');
    assert.ok(s.includes('orion-poster-image'));
    assert.doesNotMatch(s, /^\s+fill\s*$/m);
  }
  assert.match(readFileSync('src/app/globals.css','utf8'), /orion-public \.orion-poster-frame \{[^}]*aspect-ratio:auto/);
});
test('homepage judges navigation and program registration CTA', () => {
  assert.ok(readFileSync('src/components/Navbar.tsx','utf8').includes('["Juri", "judges"]'));
  const nav = readFileSync('src/components/program/ProgramNavbar.tsx','utf8');
  assert.ok(nav.includes('Daftar Sekarang'));
  assert.doesNotMatch(nav, /Hubungi panitia/);
  assert.ok(nav.includes('disabled'));
});
test('timeline cards stretch within grid rows', () => {
  assert.match(readFileSync('src/components/Timeline.tsx','utf8'), /orion-timeline-card/);
  assert.match(readFileSync('src/app/globals.css','utf8'), /\.orion-timeline-card \{ flex:1/);
});

test('campus galaxy hero uses responsive local illustration and real HTML actions', () => {
  const hero = readFileSync('src/components/Hero.tsx','utf8');
  const css = readFileSync('src/app/globals.css','utf8');
  assert.ok(existsSync('public/images/illustrations/orion-campus.svg'));
  assert.match(hero, /<h1 id="orion-title">ORION/);
  assert.ok(hero.includes('href="#timeline"'));
  assert.ok(hero.includes('href="#events"'));
  assert.match(css, /orion-campus-hero \.campus-landscape/);
});

import { registrationUrl } from '../src/lib/registration-url.mjs';
test('registration accepts only external HTTP(S) URLs', () => {
  assert.equal(registrationUrl('https://forms.gle/example'), 'https://forms.gle/example');
  for (const value of [undefined, '', '#contact', '/register', 'javascript:alert(1)', 'https://user:pass@example.com']) assert.equal(registrationUrl(value), undefined);
});
test('all programs share one canonical registration field and CTA', () => {
  for (const [route, folder, name, field] of [['essay-competition','essay','Essay','essayRegistrationLink'],['webinar','webinar','Webinar','webinarRegistrationLink'],['riset-pulang-kampus','rpk','RPK','rpkRegistrationLink']]) {
    const page = readFileSync(`src/app/${route}/page.tsx`, 'utf8');
    assert.ok(page.includes(field));
    assert.match(page, /registrationUrl\(data\?\.registrationLink\)/);
    assert.match(page, /buttonLink: registrationLink/);
    assert.match(page, /ctaLink=\{\w+\?\.hero\?\.registrationLink\}/);
    const cta = readFileSync(`src/components/${folder}/${name}CTA.tsx`, 'utf8');
    assert.match(cta, /const buttonLabel = "Daftar Sekarang"/);
    assert.doesNotMatch(cta, /#contact|Hubungi Panitia/);
    assert.match(readFileSync(`src/components/${folder}/${name}Hero.tsx`, 'utf8'), /program-campus-landscape/);
    assert.ok(existsSync(`public/images/illustrations/${folder}-campus.svg`));
  }
});
test('homepage navigation and scroll cues point to real section anchors', () => {
  const hero = readFileSync('src/components/Hero.tsx','utf8');
  assert.match(hero, /Explore Program/);
  assert.match(hero, /Lihat Timeline/);
  assert.match(hero, /campus-mouse/);
  assert.doesNotMatch(hero, /Kompetisi esai untuk SMA/);
  assert.match(readFileSync('src/components/Navbar.tsx','utf8'), /"Timeline", "timeline"/);
  assert.doesNotMatch(readFileSync('src/components/program/ProgramNavbar.tsx','utf8'), /#judges/);
});

test('program sky extends across the hero without changing homepage styles', () => {
  const css = readFileSync('src/app/globals.css','utf8');
  for (const theme of ['essay','webinar','rpk']) {
    assert.match(css, new RegExp(`\\.orion-${theme} \\.orion-program-hero \\{ --sky-top:`));
  }
  assert.match(css, /\.orion-public \.orion-program-hero::before \{[^}]*inset:0;[^}]*pointer-events:none;[^}]*program-sky\.svg/s);
  assert.ok(existsSync('public/images/illustrations/program-sky.svg'));
});

test('compact footer retains six accessible social links and joins tagline', () => {
  const footer = readFileSync('src/components/Footer.tsx','utf8');
  assert.match(footer,/aria-label=\{label\}/);
  assert.match(footer,/\[taglineLine1, taglineLine2\]\.filter\(Boolean\)\.join\(" "\)/);
  assert.doesNotMatch(footer,/<span>\{label\}<\/span>/);
  assert.equal((footer.match(/href: "https:\/\//g) || []).length,6);
});
test('both navbars render the existing dynamic edition badge', () => {
  for (const path of ['src/components/Navbar.tsx','src/components/program/ProgramNavbar.tsx']) assert.match(readFileSync(path,'utf8'), /className="orion-edition">\{version\}/);
  assert.match(readFileSync('src/sanity/schemaTypes/siteSettings.ts','utf8'), /name: "version"/);
});
