import { stripTippingBucketHubAdditions } from './tipping-bucket-hub-release-transform.mjs';
export const commercialPoolHubImport = "import { commercialPoolGuide, commercialPoolAssets, commercialPoolRelease, isCommercialPoolGuidePublished } from '@/content/seo/commercial-pool-guide';\n";
export const commercialPoolHubItem = "    ...(isCommercialPoolGuidePublished() ? [{ id: 'commercial-pool-guide', topic: 'Pool Slides & Water Play', kind: 'Buying Guide', guide: commercialPoolGuide, cover: commercialPoolAssets.cover! }] as const : []),\n";
export const commercialPoolDateBefore = "const publishedAt = article.id === 'arch-guide'";
export const commercialPoolDateAfter = "const publishedAt = article.id === 'commercial-pool-guide' ? commercialPoolRelease.publishedAt : article.id === 'arch-guide'";
export function stripCommercialPoolHubAdditions(text) { return stripTippingBucketHubAdditions(text).replace(commercialPoolHubImport, "").replace(commercialPoolHubItem, "").replace(commercialPoolDateAfter, commercialPoolDateBefore); }
export function addCommercialPoolHub(text) { return commercialPoolHubImport + text.replace("  const visibleGuides = [\n", "  const visibleGuides = [\n" + commercialPoolHubItem).replace(commercialPoolDateBefore, commercialPoolDateAfter); }
