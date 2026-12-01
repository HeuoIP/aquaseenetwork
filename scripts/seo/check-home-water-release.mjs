import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
const approval=JSON.parse(readFileSync('docs/seo/home-water-v41-authorization.json','utf8'));
assert.equal(approval.version,'V4.1');assert.equal(approval.instruction,'就这样吧，上线。');
const assets=JSON.parse(readFileSync('docs/seo/home-water-v41-assets.json','utf8'));
for(const [path,sha] of Object.entries(assets))assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),sha,path);
console.log('Home water V4.1: explicit approval and all self-hosted runtime/image bytes match.');
