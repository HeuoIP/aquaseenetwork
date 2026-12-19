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
import { costGuide, isCostGuidePublished } from '@/content/seo/cost-guide';
import { splashGuide, isSplashGuidePublished } from '@/content/seo/splash-guide';

import { shadeGuide, isShadeGuidePublished } from '@/content/seo/shade-guide';

export const dynamic = 'force-static';
export async function GET() {
  const root = 'https://www.aquasee.art';
  const lines = [
    '# AQUASEE',
    '',
    '> Design-led water products for pools and leisure spaces.',
    '',
    'AQUASEE selects and develops a focused range of pool slides, sail-shaped pool shade and compact water-play products for private pools, boutique hospitality and smaller leisure venues. Specific product models, specifications and supply claims are published only after verification.',
    '',
    `Website: ${root}`,
    'Contact: victor@aquasee.art',
    'Current commercial edition: English. Historical pages in other languages have not yet been updated for this range.',
    '',
    '## Category guides',
    '',
    ...productCategories.map((item) => `- [${item.name}](${root}/collections/${item.slug}) — ${item.summary}`),
    ...(isCostGuidePublished() ? ['', '## Buying guides', '', `- [${costGuide.title}](${root}${costGuide.path}) — Dated third-party price examples and a checklist of project costs. No AQUASEE price or project total is claimed.`] : []),
    ...(isSplashGuidePublished() ? ['', `- [${splashGuide.title}](${root}${splashGuide.path}) — How small venues can plan water-play interactions, systems and site responsibilities. No AQUASEE SKU or completed project is claimed.`] : []),
    '',
    ...(isShadeGuidePublished() ? [`- [${shadeGuide.title}](${root}${shadeGuide.path}) — Pool shade site planning, support review and quotation checklist.`, ''] : []),
    ...(isMistingGuidePublished() ? [`- [${mistingGuide.title}](${root}${mistingGuide.path}) — Climate, shade, water and procurement responsibilities for outdoor play with optional mist.`, ''] : []),
    ...(isClimbingGuidePublished() ? [`- [${climbingGuide.title}](${root}${climbingGuide.path}) — Climbing system selection, shade timing, optional misting interfaces and quotation scope. R&D concept imagery is illustrative.`, ''] : []),
    ...(isSlideGuidePublished() ? [`- [${slideGuide.title}](${root}${slideGuide.path}) — Land playground slide configuration, shade, optional misting, materials and quotation responsibilities. R&D illustrations do not verify materials or available models.`, ''] : []),
    ...(isPlaygroundShadeGuidePublished() ? [`- [${playgroundShadeGuide.title}](${root}${playgroundShadeGuide.path}) — Playground shade coverage, structure comparisons, optional misting and quotation scope. Original editorial concepts are not site-specific engineering or completed projects.`, ''] : []),
    ...(isHotelGuidePublished() ? [`- [${hotelGuide.title}](${root}${hotelGuide.path}) — A hotel/resort outdoor-play brief coordinating activities, shade, optional mist, access, operations and quotation responsibilities. Leo R&D concepts are illustrative.`, ''] : []),
    ...(isSchoolGuidePublished() ? [`- [${schoolGuide.title}](${root}${schoolGuide.path}) — A school procurement brief for pupil groups, inclusive participation, timetable, shade, optional mist, comparable proposals and holiday acceptance. AI concepts are illustrative.`, ''] : []),
    ...(isCampgroundGuidePublished() ? [`- [${campgroundGuide.title}](${root}${campgroundGuide.path}) — Campground procurement planning for play, shade, optional mist, seasonal responsibilities, quotations and opening handover. AI concepts are illustrative.`, ''] : []),
    ...(isArchGuidePublished() ? [`- [${archGuide.title}](${root}${archGuide.path}) — Feature-level misting-arch procurement: effect definitions, complete-system boundaries, configuration evidence and witnessed acceptance. Shared-library concept is illustrative.`, ''] : []),
    ...(isCommercialPoolGuidePublished() ? [`- [${commercialPoolGuide.title}](${root}${commercialPoolGuide.path}) — Commercial pool-slide procurement: intended-use evidence, model documents, site interfaces, facility review and operator handover. Shared-library concepts are illustrative.`, ''] : []),
    ...(isTippingBucketGuidePublished() ? [`- [${tippingBucketGuide.title}](${root}${tippingBucketGuide.path}) — Compare filling supply, water released per event, the receiving area, and operator handover for splash pad tipping buckets.`, ''] : []),
    ...(isTubeSlideGuidePublished() ? [`- [${tubeSlideGuide.title}](${root}${tubeSlideGuide.path}) — Compare the entry platform, enclosure inspection and exit layout of an outdoor playground tube slide.`, ''] : []),
    `- [Playground Climbing Walls: Buyer’s Guide](${root}${climbingWallRoute}) — Compare low traverse and deck-access climbing walls before requesting quotes.`,
    `- [Are Shade Sails Waterproof?](${root}${rainCoverRoute}) — Compare shade cloth and waterproof sails for pool seating, including seams and runoff.`,
    `- [Splash Pad Activators](${root}${activatorRoute}) — Check controller compatibility, compare bids and test two spray zones.`,
    `- [Playground Balance Beams and Stepping Pods](${root}${balanceEquipmentRoute}) — Compare low play routes, mounting, surfacing and bid drawings.`,
    `- [Splash Pad Ground Sprays: Buyer’s Guide](${root}${groundSprayRoute}) — Compare nozzle patterns, pressure, flow and deck interfaces.`,
    ...(isRopeBridgeGuidePublished() ? [`- [${ropeBridgeGuide.title}](${root}${ropeBridgeGuide.path}) — Compare a rope crossing’s platform connections, span, movement and space below.`, ''] : []),
    '## Concept Collection',
    '',
    `- [Concept Collection](${root}/concept-collection) — AI-assisted visual studies. Not manufactured, engineering verified, approved for safety, confirmed for supply or available to order.`,
    '',
    '## Enquiries and applications',
    '',
    `- [Commercial project](${root}/inquiry/business)`,
    `- [Private pool](${root}/inquiry/personal)`,
    `- [Dealer application](${root}/dealer-program)`,
    `- [Installation partner application](${root}/installation-partners)`,
    '',
    '## Publication status',
    '',
    'No individual AQUASEE product SKU is currently published. The /products catalogue is a noindex pre-release page. Do not infer product prices, specifications, certifications, warranties, stock, delivery times, dealer terms or installation authorisation from category or concept pages.',
    '',
    `Full machine-readable summary: ${root}/llms-full.txt`,
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
