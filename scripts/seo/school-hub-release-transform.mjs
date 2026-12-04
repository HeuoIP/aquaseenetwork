export const schoolHubImport = "import { schoolGuide, schoolAssets, schoolRelease, isSchoolGuidePublished } from '@/content/seo/school-guide';\n";
export const schoolHubItem = "    ...(isSchoolGuidePublished() ? [{ id: 'school-guide', topic: 'Schools', kind: 'Project Planning Guide', guide: schoolGuide, cover: schoolAssets.cover! }] as const : []),\n";
export const schoolDateBefore = "const publishedAt = article.id === 'hotel-resort-guide'";
export const schoolDateAfter = "const publishedAt = article.id === 'school-guide' ? schoolRelease.publishedAt : article.id === 'hotel-resort-guide'";
export function stripSchoolHubAdditions(text) { return text.replace(schoolHubImport, "").replace(schoolHubItem, "").replace(schoolDateAfter, schoolDateBefore); }
export function addSchoolHub(text) { return schoolHubImport + text.replace("  const visibleGuides = [\n", "  const visibleGuides = [\n" + schoolHubItem).replace(schoolDateBefore, schoolDateAfter); }
