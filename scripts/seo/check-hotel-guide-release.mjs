import { stripCommercialPoolHubAdditions } from './commercial-pool-hub-release-transform.mjs';
import { stripArchHubAdditions } from './arch-hub-release-transform.mjs';
import { stripCampgroundHubAdditions } from './campground-hub-release-transform.mjs';
import { stripSchoolHubAdditions } from './school-hub-release-transform.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(p,'utf8'),hash=b=>createHash('sha256').update(b).digest('hex');
const source=read('src/content/seo/hotel-resort-guide.ts');
const extract=n=>JSON.parse(source.match(new RegExp(`export const ${n} = (\\{[\\s\\S]*?\\}) as const;`))[1]);
const guide=extract('hotelGuide'),embedded=extract('hotelRelease'),release=JSON.parse(read('docs/seo/g12-release.json'));
assert.deepEqual(embedded,release);assert.equal(release.authorizationText,'发布吧');assert.equal(release.reviewPackageDigest,'aed79f6b0a71cefa414b909443540b2e989ee91041cdc0fb5a071860b0b9b6eb');
const archive=release.archivePath,review=JSON.parse(read(`${archive}/review-manifest.json`));assert.equal(review.packageDigest,release.reviewPackageDigest);
assert.equal(guide.bodyMarkdown,read(`${archive}/article.en.md`));assert.equal(guide.sourceSha256,hash(guide.bodyMarkdown));assert.equal(guide.sourceSha256,release.sourceSha256);assert.equal(release.sourceSha256,review.bodySHA256);
const metadata=JSON.parse(read(`${archive}/metadata.json`));assert.equal(guide.seoTitle,metadata.title);assert.equal(guide.metaDescription,metadata.description);assert.equal(guide.path,metadata.path);assert.deepEqual(guide.citations,metadata.citations);
const assets=JSON.parse(source.match(/export const hotelAssets:[^=]+ = (\{[\s\S]*?\});/)[1]);assert.deepEqual(assets,JSON.parse(read(`${archive}/assets.json`)));assert.equal(hash(read(`${archive}/assets.json`)),release.assetsSha256);
assert.deepEqual(Object.keys(assets).sort(),['cover','scene','zoning']);for(const a of Object.values(assets))assert.equal(hash(readFileSync(`public${a.src}`)),a.sha256);assert.equal((guide.bodyMarkdown.match(/^### /gm)||[]).length,9);
const draft=read(`${archive}/page.review.tsx.txt`);assert.equal(hash(draft),release.reviewPageSha256);assert.equal(hash(draft),review.files['src/app/[locale]/buying-guides/hotel-resort-playground-planning/page.tsx']);
const expected=draft
 .replace('hotelAssets as assets }','hotelAssets as assets, hotelRelease, isHotelGuidePublished }')
 .replace('languages: {}',"languages: isHotelGuidePublished() ? { en: url, 'x-default': url } : {}")
 .replace('robots: { index: false, follow: true }','robots: { index: isHotelGuidePublished(), follow: true }')
 .replace("openGraph: { type: 'article', url,","openGraph: { type: 'article', publishedTime: hotelRelease.publishedAt, url,")
 .replace('citation: guide.citations }','citation: guide.citations, datePublished: hotelRelease.publishedAt, dateModified: hotelRelease.publishedAt }')
 .replace('<p className="mt-5 inline-block rounded border border-aqua/40 px-3 py-2 text-sm text-aqua" data-review-status>Review draft V1 · awaiting Victor’s webpage approval · not published</p>','<p className="mt-5 text-sm text-aqua"><time dateTime={hotelRelease.publishedAt}>Published {new Date(hotelRelease.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Shanghai" })}</time></p>');
assert.equal(read('src/app/[locale]/buying-guides/hotel-resort-playground-planning/page.tsx'),expected,'Only declared release-state changes may alter the reviewed page');
const before=read(`${archive}/hub.before.tsx.txt`);assert.equal(hash(before),release.previousHubSha256);
const hubImport="import { hotelGuide, hotelAssets, hotelRelease, isHotelGuidePublished } from '@/content/seo/hotel-resort-guide';\n";
const hubItem="    ...(isHotelGuidePublished() ? [{ id: 'hotel-resort-guide', topic: 'Hotels & Resorts', kind: 'Project Planning Guide', guide: hotelGuide, cover: hotelAssets.cover! }] as const : []),\n";
assert.equal(stripSchoolHubAdditions(stripCampgroundHubAdditions(stripArchHubAdditions(stripCommercialPoolHubAdditions(read('src/app/[locale]/buying-guides/page.tsx'))))),hubImport+before.replace('  const visibleGuides = [\n','  const visibleGuides = [\n'+hubItem).replace("const publishedAt = article.id === 'playground-shade-guide'","const publishedAt = article.id === 'hotel-resort-guide' ? hotelRelease.publishedAt : article.id === 'playground-shade-guide'").replace("['stainless-slide-guide', 'climbing-guide']","['hotel-resort-guide', 'stainless-slide-guide', 'climbing-guide']"),'Only the approved new guide import/card may alter the previous hub');
assert.ok(read(release.decisionRef).includes(release.reviewPackageDigest));assert.ok(Number.isFinite(Date.parse(release.publishedAt)));
console.log('G12 approved edition: exact reviewed body, metadata, selected images, release-state page changes and isolated new hub entry verified.');
