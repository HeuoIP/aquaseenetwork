import { rainCoverRoute } from '@/content/seo/rainCover-guide';
import { activatorRoute } from '@/content/seo/activator-guide';
import { balanceEquipmentRoute } from '@/content/seo/balance-equipment-guide';
import { groundSprayRoute } from '@/content/seo/ground-spray-guide';
import { climbingWallRoute } from '@/content/seo/climbing-wall-guide';
import { ropeBridgeGuide, isRopeBridgeGuidePublished } from '@/content/seo/rope-bridge-guide';
import { tubeSlideGuide, isTubeSlideGuidePublished } from '@/content/seo/tube-slide-guide';
import { tippingBucketGuide, isTippingBucketGuidePublished } from '@/content/seo/tipping-bucket-guide';
import { commercialPoolGuide, isCommercialPoolGuidePublished } from '@/content/seo/commercial-pool-guide';
import { archGuide, isArchGuidePublished } from '@/content/seo/arch-guide';
import { campgroundGuide, isCampgroundGuidePublished } from '@/content/seo/campground-guide';
import { schoolGuide, isSchoolGuidePublished } from '@/content/seo/school-guide';
import { hotelGuide, isHotelGuidePublished } from '@/content/seo/hotel-resort-guide';
import { playgroundShadeGuide, playgroundShadeAssets, playgroundShadeRelease, isPlaygroundShadeGuidePublished } from '@/content/seo/playground-shade-guide';
import { slideGuide, slideAssets, slideRelease, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, climbingAssets, climbingRelease, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, isMistingGuidePublished } from '@/content/seo/misting-guide';
import { productCategories } from '@/content/products';
import { collectionFor } from '@/content/commercial-collections';
import { costGuide, isCostGuidePublished } from '@/content/seo/cost-guide';
import { splashGuide, isSplashGuidePublished } from '@/content/seo/splash-guide';

import { shadeGuide, isShadeGuidePublished } from '@/content/seo/shade-guide';

export const dynamic = 'force-static';
export async function GET() {
  const root = 'https://www.aquasee.art';
  const lines = [
    '# AQUASEE — current commercial site',
    '',
    'AQUASEE is building a focused, design-led range for pools and compact leisure spaces. Pool Slides and Outdoor Shade are the initial focus. Themed Adventure Playgrounds and Splash Play Facilities are developing categories.',
    '',
    'This content describes product categories and inquiry routes. It does not confirm any individual model for sale.',
    '',
  ];
  for (const category of productCategories) {
    const detail = collectionFor(category.slug)!;
    lines.push(`## ${category.name}`, '', `URL: ${root}/collections/${category.slug}`, '', detail.intro, '',
      `Scope: ${category.scopeNote}`, '',
      `Suitable settings: ${detail.suitableFor.join('; ')}.`,
      `Selection considerations: ${detail.considerations.join('; ')}.`, '');
  }
  if (isCostGuidePublished()) lines.push('## Buying guide: residential pool slide cost', '',
    `URL: ${root}${costGuide.path}`, '',
    'A public slide price is not a complete project price. The guide compares dated third-party examples in France, the US and the UK, noting differences in stock, VAT, freight and installation scope. The three suppliers are illustrative examples, not standard market tiers or AQUASEE products.', '',
    'A project budget also needs quotes for delivery, taxes, foundation and deck work, anchors, water connection, installation labor, pool changes and maintenance. No global average, standard installation fee or AQUASEE product price is claimed.', '');
  if (isSplashGuidePublished()) lines.push('## Buying guide: splash pad features for small resorts', '',
    `URL: ${root}${splashGuide.path}`, '',
    'A splash pad is a coordinated play area and water system; a feature is one element. Static spray, manual control, touch activation and programmed effects require different components and operating plans.', '',
    'The article explains site, water and supplier interfaces, public safety guidance scope and the information needed for an enquiry. Its third-party examples are not AQUASEE products or endorsements.', '');
  if (isShadeGuidePublished()) lines.push('## Buying guide: pool shade sail installation', '',
    `URL: ${root}${shadeGuide.path}`, '',
    'A procurement planning guide covering shade objectives, site inputs, support review, fabric requirements, quotation scope and installation responsibilities. Concept images illustrate planning questions. Product suitability and local requirements need project-specific confirmation.', '');
  if (isMistingGuidePublished()) lines.push('## Procurement guide: misting playground planning', '', `URL: ${root}${mistingGuide.path}`, '', 'Planning themed outdoor play with shade and optional mist: climate limits, spray and mist arch comparison, wet/dry interfaces, water-management responsibilities and quotation scope. Names and illustrations alone do not establish system pressure or cooling performance. Original vector concept illustrations are not completed projects or engineered products. No fixed cooling result or local installation ability is claimed.', '');
  if (isClimbingGuidePublished()) lines.push('## Procurement guide: playground climbing nets', '', `URL: ${root}${climbingGuide.path}`, '', 'Distinguish a net component from a complete climber; coordinate shade objectives, optional misting, equipment documentation, maintenance and quotation responsibilities. Two Leo R&D concepts and two editorial diagrams illustrate the guide, not approved equipment combinations, available models or completed installations.', '');
  if (isSlideGuidePublished()) lines.push('## Procurement guide: stainless steel playground slides', '', `URL: ${root}${slideGuide.path}`, '', 'Compare actual land playground slide assemblies, component materials and site/quotation boundaries. Assess shade and optional misting separately; misting does not establish wet-use suitability or a guaranteed temperature. Two owner-attributed Leo R&D concepts and two editorial diagrams illustrate procurement questions, not verified grades, available models or completed installations.', '');
  if (isPlaygroundShadeGuidePublished()) lines.push('## Procurement guide: playground shade planning', '', `URL: ${root}${playgroundShadeGuide.path}`, '', 'Plan shade for occupied zones and actual operating hours. Compare structures and separate optional misting, water management and local works from the shade scope. No fixed cooling outcome, safety certification or local installation capability is established by this guide. Three original editorial concepts illustrate planning questions, not completed projects or a site-specific sun study.', '');
  if (isHotelGuidePublished()) lines.push('## Project planning: hotel and resort playgrounds', '', `URL: ${root}${hotelGuide.path}`, '', 'Prepare a coordinated hospitality brief for dry play, shade, optional mist and separate direct water play. Compare equipment, site works, delivery and operating responsibilities. Two owner-attributed Leo R&D concepts and one editorial interface diagram do not establish an installed resort case, supplied model or cooling performance.', '');
  if (isSchoolGuidePublished()) lines.push('## Project planning: school playground design', '', `URL: ${root}${schoolGuide.path}`, '', 'Write a school brief for pupil groups, play experiences, inclusive participation, timetable and maintenance. Define dry play and shade as a baseline, assess optional mist separately, compare consistent scopes and agree holiday handover evidence. Lantern Loom and Canyon Camp AI concepts are illustrative, not completed school cases, approved layouts or cooling results.', '');
  if (isCampgroundGuidePublished()) lines.push('## Project planning: campground playground equipment', '', `URL: ${root}${campgroundGuide.path}`, '', 'Define guest groups, site access, opening season and maintenance responsibilities. Separate core play and shade from optional mist or water systems; compare consistent quotation scopes and agree opening handover evidence. Tide Trail AI concepts are illustrative, not completed campgrounds, engineered layouts or measured cooling results.', '');
  if (isArchGuidePublished()) lines.push('## Buying guide: misting arches', '', `URL: ${root}${archGuide.path}`, '', 'Compare the visible arch, water system, controls and site works using a common boundary schedule. Require evidence for the proposed configuration and record demonstration conditions and acceptance responsibilities. The blue/coral arch concept depicts visible streams, not verified fine mist, a built installation or cooling performance.', '');
  if (isCommercialPoolGuidePublished()) lines.push('## Buying guide: commercial pool slides', '', `URL: ${root}${commercialPoolGuide.path}`, '', 'Review intended use and the exact model documents before accepting a commercial pool-slide proposal. Allocate site, facility, accessibility and operator handover reviews separately; compare a common quotation scope and record configuration changes. Poolside and finish concepts do not establish a commercially approved product, installation, material grade or available AQUASEE SKU.', '');
  if (isTippingBucketGuidePublished()) lines.push('## Buying guide: splash pad tipping buckets', '', `URL: ${root}${tippingBucketGuide.path}`, '', 'Request the filling supply conditions, the water released per event, and the receiving area as separate data fields for the exact model. Review cycle and site coordination evidence, maintenance access, and spare parts before approving the proposal.', '');
  if (isTubeSlideGuidePublished()) lines.push('## Buying guide: outdoor playground tube slides', '', `URL: ${root}${tubeSlideGuide.path}`, '', 'Request the exact configuration and coordinated layout for the platform connection, enclosed route, and exit. Review how staff supervise and inspect the enclosed run, and coordinate exit and circulation requirements.', '');
  lines.push('## Buying guide: playground climbing walls', '', `URL: ${root}${climbingWallRoute}`, '', 'Compare low traverse and deck-access routes, drawing interfaces and handover scope.', '');
  lines.push('## Buying guide: are shade sails waterproof?', '', `URL: ${root}${rainCoverRoute}`, '', 'Specify which seats need rain cover and compare fabric, seam and drainage details in two quotes.', '');
  lines.push('## Buying guide: splash pad activators', '', `URL: ${root}${activatorRoute}`, '', 'Compare replacement quotes and check how two activators interact with existing controls.', '');
  lines.push('## Buying guide: playground balance beams and stepping pods', '', `URL: ${root}${balanceEquipmentRoute}`, '', 'Compare play sequence, site circulation, mounting, surfacing and bid drawings for low-level balance equipment.', '');
  lines.push('## Buying guide: splash pad ground sprays', '', `URL: ${root}${groundSprayRoute}`, '', 'Compare nozzle patterns, active groups, deck interfaces and maintenance requirements before requesting quotes.', '');
  if (isRopeBridgeGuidePublished()) lines.push('## Buying guide: commercial playground rope bridges', '', `URL: ${root}${ropeBridgeGuide.path}`, '', 'Request one coordinated plan and section for both platforms, the connection details, bridge movement and space below. Confirm the scope and handover checks for the quoted assembly.', '');
  lines.push('## Concept Collection', '',
    `URL: ${root}/concept-collection`, '',
    'The visuals are AI-assisted concept studies. They are not photographs of completed products or client installations. They have not been manufactured or engineering verified; safety, dimensions, materials, compliance, supply and installation are unconfirmed. They cannot be ordered.', '',
    '## Contact routes', '',
    `Commercial projects: ${root}/inquiry/business`,
    `Private pools: ${root}/inquiry/personal`,
    `Dealer applicants: ${root}/dealer-program`,
    `Installation partner applicants: ${root}/installation-partners`, '',
    'An inquiry or application is received for review only. It does not create a sale, dealer appointment or installation authorisation.', '',
    '## Release boundary', '',
    'There are no published AQUASEE SKUs at this stage. /products is available as a noindex pre-release catalogue foundation, and unapproved product detail pages return 404. No Product or Offer schema is emitted for a concept.', '',
    'English is the current commercial edition. Older service pages and other language editions remain accessible as historical material pending editorial review.', '');
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
