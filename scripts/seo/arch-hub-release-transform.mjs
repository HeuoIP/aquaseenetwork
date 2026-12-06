export const archHubImport = "import { archGuide, archAssets, archRelease, isArchGuidePublished } from '@/content/seo/arch-guide';\n";
export const archHubItem = "    ...(isArchGuidePublished() ? [{ id: 'arch-guide', topic: 'Mist & Cooling', kind: 'Buying Guide', guide: archGuide, cover: archAssets.cover! }] as const : []),\n";
export const archDateBefore = "const publishedAt = article.id === 'campground-guide'";
export const archDateAfter = "const publishedAt = article.id === 'arch-guide' ? archRelease.publishedAt : article.id === 'campground-guide'";
export function stripArchHubAdditions(text) { return text.replace(archHubImport, "").replace(archHubItem, "").replace(archDateAfter, archDateBefore); }
export function addArchHub(text) { return archHubImport + text.replace("  const visibleGuides = [\n", "  const visibleGuides = [\n" + archHubItem).replace(archDateBefore, archDateAfter); }
