import { stripCommercialPoolHubAdditions } from './commercial-pool-hub-release-transform.mjs';
import { stripArchHubAdditions } from './arch-hub-release-transform.mjs';
import { stripCampgroundHubAdditions } from './campground-hub-release-transform.mjs';
import { addSchoolHub } from './school-hub-release-transform.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(p,'utf8'),hash=b=>createHash('sha256').update(b).digest('hex');
const source=read('src/content/seo/school-guide.ts');
const extract=n=>JSON.parse(source.match(new RegExp(`export const ${n} = (\\{[\\s\\S]*?\\}) as const;`))[1]);
const guide=extract('schoolGuide'),embedded=extract('schoolRelease'),release=JSON.parse(read('docs/seo/g13-release.json'));
assert.deepEqual(embedded,release);assert.equal(release.authorizationText,'上线吧');assert.equal(release.reviewPackageDigest,'02c051a13aae5550b9addcda01af678e725d6a1fb683043fc3b2b4a8ba58e8a4');
const archive=release.archivePath,review=JSON.parse(read(`${archive}/review-manifest.json`));assert.equal(review.packageDigest,release.reviewPackageDigest);
assert.equal(guide.bodyMarkdown,read(`${archive}/article.en.md`));assert.equal(guide.sourceSha256,hash(guide.bodyMarkdown));assert.equal(guide.sourceSha256,release.sourceSha256);assert.equal(release.sourceSha256,review.bodySHA256);
const metadata=JSON.parse(read(`${archive}/metadata.json`));assert.equal(guide.seoTitle,metadata.title);assert.equal(guide.metaDescription,metadata.description);assert.equal(guide.path,metadata.path);assert.deepEqual(guide.citations,metadata.citations);
const assets=JSON.parse(source.match(/export const schoolAssets:[^=]+ = (\{[\s\S]*?\});/)[1]);assert.deepEqual(assets,JSON.parse(read(`${archive}/assets.json`)));assert.equal(hash(read(`${archive}/assets.json`)),release.assetsSha256);
assert.deepEqual(Object.keys(assets).sort(),['cover','scene']);for(const a of Object.values(assets))assert.equal(hash(readFileSync(`public${a.src}`)),a.sha256);assert.equal((guide.bodyMarkdown.match(/^### /gm)||[]).length,9);
const draft=read(`${archive}/page.review.tsx.txt`);assert.equal(hash(draft),release.reviewPageSha256);assert.equal(hash(draft),review.files['src/app/[locale]/buying-guides/school-playground-design/page.tsx']);
const expected=draft
 .replace('schoolAssets as assets }','schoolAssets as assets, schoolRelease, isSchoolGuidePublished }')
 .replace('languages: {}',"languages: isSchoolGuidePublished() ? { en: url, 'x-default': url } : {}")
 .replace('robots: { index: false, follow: true }','robots: { index: isSchoolGuidePublished(), follow: true }')
 .replace("openGraph: { type: 'article', url,","openGraph: { type: 'article', publishedTime: schoolRelease.publishedAt, url,")
 .replace('citation: guide.citations }','citation: guide.citations, datePublished: schoolRelease.publishedAt, dateModified: schoolRelease.publishedAt }')
 .replace('<p className="mt-5 inline-block rounded border border-aqua/40 px-3 py-2 text-sm text-aqua" data-review-status>Review draft V2 · awaiting Victor’s webpage approval · not published</p>','<p className="mt-5 text-sm text-aqua"><time dateTime={schoolRelease.publishedAt}>Published {new Date(schoolRelease.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Shanghai" })}</time></p>');
assert.equal(read('src/app/[locale]/buying-guides/school-playground-design/page.tsx'),expected,'Only declared release-state changes may alter the reviewed page');
const before=read(`${archive}/hub.before.tsx.txt`);assert.equal(hash(before),release.previousHubSha256);
assert.equal(stripCampgroundHubAdditions(stripArchHubAdditions(stripCommercialPoolHubAdditions(read('src/app/[locale]/buying-guides/page.tsx')))),addSchoolHub(before),'Only the declared G13 import, card and publication-date case may alter the previous hub');
assert.ok(read(release.decisionRef).includes(release.reviewPackageDigest));assert.ok(Number.isFinite(Date.parse(release.publishedAt)));
console.log('G13 V2 approved edition: exact reviewed body, two selected library image bytes, metadata, release-state page and isolated hub additions match.');
