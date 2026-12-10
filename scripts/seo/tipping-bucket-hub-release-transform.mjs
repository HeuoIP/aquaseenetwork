import { stripTubeSlideHubAdditions } from './tube-slide-hub-release-transform.mjs';
const guideImport = "import { tippingBucketGuide, tippingBucketAssets, tippingBucketRelease, isTippingBucketGuidePublished } from '@/content/seo/tipping-bucket-guide';\n";
const guideItem = "    ...(isTippingBucketGuidePublished() ? [{ id: 'tipping-bucket-guide', topic: 'Splash Play', kind: 'Buying Guide', guide: tippingBucketGuide, cover: tippingBucketAssets.cover! }] as const : []),\n";
const listStart = "  const visibleGuides = [\n";
const previousDate = "const publishedAt = article.id === 'commercial-pool-guide'";
const nextDate = "const publishedAt = article.id === 'tipping-bucket-guide' ? tippingBucketRelease.publishedAt : article.id === 'commercial-pool-guide'";

export function addTippingBucketHub(text) {
  return guideImport + text.replace(listStart, listStart + guideItem).replace(previousDate, nextDate);
}

export function stripTippingBucketHubAdditions(text) {
  return stripTubeSlideHubAdditions(text).replace(guideImport, '').replace(guideItem, '').replace(nextDate, previousDate);
}
