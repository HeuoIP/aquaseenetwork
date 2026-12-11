import { stripRopeBridgeHubAdditions } from './rope-bridge-hub-release-transform.mjs';
const guideImport = "import { tubeSlideGuide, tubeSlideAssets, tubeSlideRelease, isTubeSlideGuidePublished } from '@/content/seo/tube-slide-guide';\n";
const guideItem = "    ...(isTubeSlideGuidePublished() ? [{ id: 'tube-slide-guide', topic: 'Cool Playgrounds', kind: 'Buying Guide', guide: tubeSlideGuide, cover: tubeSlideAssets.comparison! }] as const : []),\n";
const listStart = "  const visibleGuides = [\n";
const previousDate = "const publishedAt = article.id === 'tipping-bucket-guide'";
const nextDate = "const publishedAt = article.id === 'tube-slide-guide' ? tubeSlideRelease.publishedAt : article.id === 'tipping-bucket-guide'";

export function addTubeSlideHub(text) {
  return guideImport + text.replace(listStart, listStart + guideItem).replace(previousDate, nextDate);
}

export function stripTubeSlideHubAdditions(text) {
  return stripRopeBridgeHubAdditions(text).replace(guideImport, '').replace(guideItem, '').replace(nextDate, previousDate);
}
