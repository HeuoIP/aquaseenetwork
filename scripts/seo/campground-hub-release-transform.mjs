export const campgroundHubImport = "import { campgroundGuide, campgroundAssets, campgroundRelease, isCampgroundGuidePublished } from '@/content/seo/campground-guide';\n";
export const campgroundHubItem = "    ...(isCampgroundGuidePublished() ? [{ id: 'campground-guide', topic: 'Campgrounds & RV Parks', kind: 'Project Planning Guide', guide: campgroundGuide, cover: campgroundAssets.cover! }] as const : []),\n";
export const campgroundDateBefore = "const publishedAt = article.id === 'school-guide'";
export const campgroundDateAfter = "const publishedAt = article.id === 'campground-guide' ? campgroundRelease.publishedAt : article.id === 'school-guide'";
export function stripCampgroundHubAdditions(text) { return text.replace(campgroundHubImport, "").replace(campgroundHubItem, "").replace(campgroundDateAfter, campgroundDateBefore); }
export function addCampgroundHub(text) { return campgroundHubImport + text.replace("  const visibleGuides = [\n", "  const visibleGuides = [\n" + campgroundHubItem).replace(campgroundDateBefore, campgroundDateAfter); }
