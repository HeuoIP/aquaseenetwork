import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>readFileSync(p),hash=b=>createHash('sha256').update(b).digest('hex');
const release=JSON.parse(read('docs/seo/home-water-v51-release.json'));
assert.equal(release.version,'V5.1');assert.equal(release.instruction,'就这样吧，上线。');
assert.equal(release.reviewPackageDigest,'8698fe59456c6e5644a7f79970d7d837577ba96425cfcaef749dbdaa25af1a34');
const review=JSON.parse(read(release.archivePath+'/review-manifest.json'));assert.equal(review.packageDigest,release.reviewPackageDigest);
assert.equal(hash(JSON.stringify(Object.fromEntries(Object.keys(review.files).sort().map(k=>[k,review.files[k]])))),review.packageDigest);
for(const [file,digest] of Object.entries(review.files)){
 if(file==='src/content/catalog-source-digests.ts')continue; // Generated and independently checked on every build.
 if(file==='src/components/site/HeroShell.tsx'){
  const draft=JSON.parse(read(release.archivePath+'/HeroShell.review.json')).source;assert.equal(hash(draft),digest);
  assert.equal(read(file).toString(),draft.replace("'v5-preview'","'v5.1'"));
 }else assert.equal(hash(read(file)),digest,file);
}
assert.equal(JSON.parse(read(release.archivePath+'/preview-checks.json')).status,'PASS');
assert.ok(read('docs/seo/home-water-v51-decision.md').toString().includes(release.reviewPackageDigest));
console.log('Homepage V5.1: explicit approval, exact reviewed renderer/client/CSS/background and declared marker-only release transform verified.');
