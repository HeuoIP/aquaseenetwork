const guideImport = "import { ropeBridgeGuide, ropeBridgeAssets, ropeBridgeRelease, isRopeBridgeGuidePublished } from '@/content/seo/rope-bridge-guide';\n";
const guideItem = "    ...(isRopeBridgeGuidePublished() ? [{ id: 'rope-bridge-guide', topic: 'Cool Playgrounds', kind: 'Buying Guide', guide: ropeBridgeGuide, cover: ropeBridgeAssets.comparison! }] as const : []),\n";
const listStart = "  const visibleGuides = [\n";
const previousDate = "const publishedAt = article.id === 'tube-slide-guide'";
const nextDate = "const publishedAt = article.id === 'rope-bridge-guide' ? ropeBridgeRelease.publishedAt : article.id === 'tube-slide-guide'";

export function addRopeBridgeHub(text) {
  return guideImport + text.replace(listStart, listStart + guideItem).replace(previousDate, nextDate);
}

export function stripRopeBridgeHubAdditions(text) {
  return stripClimbingWallHubAddition(text).replace(guideImport, '').replace(guideItem, '').replace(nextDate, previousDate);
}

export function stripClimbingWallHubAddition(text) {
  return stripGroundSprayHubAddition(text).replace("import { climbingWallRoute } from '@/content/seo/climbing-wall-guide';\n", '').replace("      {topic === 'Cool Playgrounds' && (\n      <p className=\"mb-6\"><Link className=\"text-accent underline underline-offset-4\" href={climbingWallRoute}>Playground Climbing Walls: Buyer’s Guide</Link></p>\n      )}\n", '');
}

function stripGroundSprayHubAddition(text) {
  return stripBalanceEquipmentHubAddition(text).replace("import { groundSprayRoute } from '@/content/seo/ground-spray-guide';\n", '').replace("      { label: 'Compare splash pad ground sprays', href: groundSprayRoute, ready: true },\n", '');
}

function stripBalanceEquipmentHubAddition(text) {
  return stripActivatorHubAddition(text).replace("import { balanceEquipmentRoute } from '@/content/seo/balance-equipment-guide';\n", '').replace("      { label: 'Compare balance beams and stepping pods', href: balanceEquipmentRoute, ready: true },\n", '');
}

function stripActivatorHubAddition(text) {
  return stripRainCoverHubAddition(text).replace("import { activatorRoute } from '@/content/seo/activator-guide';\n", '').replace("      { label: 'Check splash pad activator compatibility', href: activatorRoute, ready: true },\n", '');
}

function stripRainCoverHubAddition(text) {
  return text.replace("import { rainCoverRoute } from '@/content/seo/rainCover-guide';\n", '').replace("      { label: 'Are shade sails waterproof?', href: rainCoverRoute, ready: true },\n", '');
}
