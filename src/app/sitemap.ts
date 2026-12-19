import { rainCoverRoute, rainCoverPublishedAt } from '@/content/seo/rainCover-guide';
import { activatorRoute, activatorPublishedAt } from '@/content/seo/activator-guide';
import { balanceEquipmentRoute, balanceEquipmentPublishedAt } from '@/content/seo/balance-equipment-guide';
import { groundSprayRoute, groundSprayPublishedAt } from '@/content/seo/ground-spray-guide';
import { climbingWallRoute, climbingWallPublishedAt } from '@/content/seo/climbing-wall-guide';
import { ropeBridgeGuide, ropeBridgeRelease, isRopeBridgeGuidePublished } from '@/content/seo/rope-bridge-guide';
import { tubeSlideGuide, tubeSlideRelease, isTubeSlideGuidePublished } from '@/content/seo/tube-slide-guide';
import { tippingBucketGuide, tippingBucketRelease, isTippingBucketGuidePublished } from '@/content/seo/tipping-bucket-guide';
import { commercialPoolGuide, commercialPoolRelease, isCommercialPoolGuidePublished } from '@/content/seo/commercial-pool-guide';
import { archGuide, archRelease, isArchGuidePublished } from '@/content/seo/arch-guide';
import { campgroundGuide, campgroundRelease, isCampgroundGuidePublished } from '@/content/seo/campground-guide';
import { schoolGuide, schoolRelease, isSchoolGuidePublished } from '@/content/seo/school-guide';
import { hotelGuide, hotelRelease, isHotelGuidePublished } from '@/content/seo/hotel-resort-guide';
import { playgroundShadeGuide, playgroundShadeAssets, playgroundShadeRelease, isPlaygroundShadeGuidePublished } from '@/content/seo/playground-shade-guide';
import { slideGuide, slideAssets, slideRelease, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, climbingAssets, climbingRelease, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, mistingRelease, isMistingGuidePublished } from '@/content/seo/misting-guide';
import { archiveArticlePath, archiveArticles, archivePageCount, archivePagePath, englishArchiveAlternates, originalArchiveEntry } from '@/content/themed-playground-archive';
import type { MetadataRoute } from 'next';
import { getDictionary } from '@/lib/dictionary';
import { PUBLISHED_LOCALES, localePath, type Locale } from '@/lib/locale';
import { languageAlternates, pathExistsIn } from '@/lib/metadata';
import { catalogUi, productCatalog, productsByCategory, productsByScene, publishedCategories, publishedProducts, publishedScenes } from '@/content/products';
import { canIndexProductCatalog } from '@/content/catalog-index';
import { buyingGuides, guidePublishedAt, isBuyingGuidePublished } from '@/content/seo/buying-guides';
import { costGuide, costGuidePublishedAt, isCostGuidePublished } from '@/content/seo/cost-guide';
import { splashGuide, splashGuideRelease, isSplashGuidePublished } from '@/content/seo/splash-guide';

import { shadeGuide, shadeGuideRelease, isShadeGuidePublished } from '@/content/seo/shade-guide';

/**
 * The sitemap.
 *
 * Two things matter here beyond listing the URLs:
 *
 *  - `lastModified` is the date the content last changed, not the date of the
 *    build. Reporting the build time tells crawlers that every page on the
 *    site changed on every deploy, which is exactly the signal a crawler
 *    learns to ignore.
 *  - each entry carries its hreflang alternates, so the language versions are
 *    discovered as one set of pages rather than as separate sites.
 */
const SITE_UPDATED = '2026-11-14';

const STATIC_ROUTES = [
  { path: '/', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/collections/pool-slides', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/collections/pool-shade', priority: 0.9, changeFrequency: 'monthly' as const },
  { path: '/collections/compact-water-parks', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/collections/splash-play-facilities', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/concept-collection', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/inquiry/business', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/inquiry/personal', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/dealer-program', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/installation-partners', priority: 0.7, changeFrequency: 'monthly' as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://www.aquasee.art';
  const entries: MetadataRoute.Sitemap = [];
  const catalogIndexable = canIndexProductCatalog();

  for (const locale of PUBLISHED_LOCALES) {
    if (locale !== 'en') continue;
    const dict = await getDictionary(locale);

    for (const route of STATIC_ROUTES) {
      // A route this language does not publish — the insight library, until
      // it is translated — is not listed. The same rule decides the hreflang
      // alternates and the index directive on the page itself.
      if (!pathExistsIn(dict, route.path)) continue;
      entries.push({
        url: `${base}${localePath(locale as Locale, route.path)}`,
        lastModified: new Date(SITE_UPDATED),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: { languages: toAbsolute(await languageAlternates(route.path)) },
      });
    }

    const publishedGuides = buyingGuides.filter(isBuyingGuidePublished);
    if (publishedGuides.length || isCostGuidePublished() || isSplashGuidePublished() || isShadeGuidePublished()) {
      const newest = [rainCoverPublishedAt, activatorPublishedAt, balanceEquipmentPublishedAt, groundSprayPublishedAt, climbingWallPublishedAt, ...(isRopeBridgeGuidePublished() ? [ropeBridgeRelease.publishedAt] : []), ...(isTubeSlideGuidePublished() ? [tubeSlideRelease.publishedAt] : []), ...(isTippingBucketGuidePublished() ? [tippingBucketRelease.publishedAt] : []), ...(isCommercialPoolGuidePublished() ? [commercialPoolRelease.publishedAt] : []), ...(isArchGuidePublished() ? [archRelease.publishedAt] : []), ...(isCampgroundGuidePublished() ? [campgroundRelease.publishedAt] : []), ...(isSchoolGuidePublished() ? [schoolRelease.publishedAt] : []), ...(isHotelGuidePublished() ? [hotelRelease.publishedAt] : []), ...publishedGuides.map((article) => guidePublishedAt(article)!), ...(isCostGuidePublished() ? [costGuidePublishedAt()!] : []), ...(isSplashGuidePublished() ? [splashGuideRelease.publishedAt] : []), ...(isShadeGuidePublished() ? [shadeGuideRelease.publishedAt] : []), ...(isMistingGuidePublished() ? [mistingRelease.modifiedAt] : [])].sort().at(-1)!;
      entries.push({ url: `${base}/buying-guides`, lastModified: new Date(newest), changeFrequency: 'monthly', priority: 0.7,
        alternates: { languages: toAbsolute(await languageAlternates('/buying-guides')) } });
      for (const article of publishedGuides) entries.push({
        url: `${base}${article.guide.path}`, lastModified: new Date(guidePublishedAt(article)!), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(article.guide.path)) },
      });
      if (isCostGuidePublished()) entries.push({
        url: `${base}${costGuide.path}`, lastModified: new Date(costGuidePublishedAt()!), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(costGuide.path)) },
      });
      entries.push({
        url: `${base}${climbingWallRoute}`, lastModified: new Date(climbingWallPublishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(climbingWallRoute)) },
      });
      entries.push({
        url: `${base}${rainCoverRoute}`, lastModified: new Date(rainCoverPublishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(rainCoverRoute)) },
      });
      entries.push({
        url: `${base}${activatorRoute}`, lastModified: new Date(activatorPublishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(activatorRoute)) },
      });
      entries.push({
        url: `${base}${balanceEquipmentRoute}`, lastModified: new Date(balanceEquipmentPublishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(balanceEquipmentRoute)) },
      });
      entries.push({
        url: `${base}${groundSprayRoute}`, lastModified: new Date(groundSprayPublishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(groundSprayRoute)) },
      });
      if (isRopeBridgeGuidePublished()) entries.push({
        url: `${base}${ropeBridgeGuide.path}`, lastModified: new Date(ropeBridgeRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(ropeBridgeGuide.path)) },
      });
      if (isTubeSlideGuidePublished()) entries.push({
        url: `${base}${tubeSlideGuide.path}`, lastModified: new Date(tubeSlideRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(tubeSlideGuide.path)) },
      });
      if (isTippingBucketGuidePublished()) entries.push({
        url: `${base}${tippingBucketGuide.path}`, lastModified: new Date(tippingBucketRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(tippingBucketGuide.path)) },
      });
      if (isCommercialPoolGuidePublished()) entries.push({
        url: `${base}${commercialPoolGuide.path}`, lastModified: new Date(commercialPoolRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(commercialPoolGuide.path)) },
      });
      if (isArchGuidePublished()) entries.push({
        url: `${base}${archGuide.path}`, lastModified: new Date(archRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(archGuide.path)) },
      });
      if (isCampgroundGuidePublished()) entries.push({
        url: `${base}${campgroundGuide.path}`, lastModified: new Date(campgroundRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(campgroundGuide.path)) },
      });
      if (isSchoolGuidePublished()) entries.push({
        url: `${base}${schoolGuide.path}`, lastModified: new Date(schoolRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(schoolGuide.path)) },
      });
      if (isHotelGuidePublished()) entries.push({
        url: `${base}${hotelGuide.path}`, lastModified: new Date(hotelRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(hotelGuide.path)) },
      });
      if (isPlaygroundShadeGuidePublished()) entries.push({
        url: `${base}${playgroundShadeGuide.path}`, lastModified: new Date(playgroundShadeRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(playgroundShadeGuide.path)) },
      });
      if (isSlideGuidePublished()) entries.push({
        url: `${base}${slideGuide.path}`, lastModified: new Date(slideRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(slideGuide.path)) },
      });
      if (isClimbingGuidePublished()) entries.push({
        url: `${base}${climbingGuide.path}`, lastModified: new Date(climbingRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(climbingGuide.path)) },
      });
      if (isMistingGuidePublished()) entries.push({
        url: `${base}${mistingGuide.path}`, lastModified: new Date(mistingRelease.modifiedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(mistingGuide.path)) },
      });
      if (isShadeGuidePublished()) entries.push({
        url: `${base}${shadeGuide.path}`, lastModified: new Date(shadeGuideRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(shadeGuide.path)) },
      });
      if (isSplashGuidePublished()) entries.push({
        url: `${base}${splashGuide.path}`, lastModified: new Date(splashGuideRelease.publishedAt), changeFrequency: 'monthly', priority: 0.8,
        alternates: { languages: toAbsolute(await languageAlternates(splashGuide.path)) },
      });
    }

    if (catalogIndexable && pathExistsIn(dict, '/products')) {
      entries.push({
        url: `${base}${localePath(locale, '/products')}`,
        lastModified: new Date(SITE_UPDATED),
        changeFrequency: 'weekly',
        priority: 1,
        alternates: { languages: toAbsolute(await languageAlternates('/products')) },
      });
    }

    if (catalogIndexable && dict.products && catalogUi(locale)) {
      const productRoutes = [
        ...publishedCategories(locale).map((category) => ({
          path: `/products/${category.slug}`,
          products: productsByCategory(category.slug, locale),
        })),
        ...publishedScenes(locale).map((scene) => ({
          path: `/products/by-space/${scene.slug}`,
          products: productsByScene(scene.slug, locale),
        })),
        ...publishedProducts(productCatalog, locale).map((product) => ({
          path: `/products/${product.slug}`,
          products: [product],
        })),
      ];
      if (publishedScenes(locale).length) {
        productRoutes.push({ path: '/products/by-space', products: publishedProducts(productCatalog, locale) });
      }
      for (const route of productRoutes) {
        entries.push({
          url: `${base}${localePath(locale, route.path)}`,
          lastModified: new Date(route.products.map((item) => item.updatedAt!).sort().at(-1)!),
          changeFrequency: 'monthly',
          priority: 0.8,
          alternates: { languages: toAbsolute(await languageAlternates(route.path)) },
        });
      }
    }

  }

  const archiveRoutes = [
    ...Array.from({ length: archivePageCount }, (_, index) => archivePagePath(index + 1)),
    ...archiveArticles.filter(article => !originalArchiveEntry(article.id)).map(article => archiveArticlePath(article.id)),
  ];
  for (const path of archiveRoutes) {
    const url = base + path;
    entries.push({ url, alternates: { languages: englishArchiveAlternates(url) } });
  }

  return entries;
}

function toAbsolute(map: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [tag, path] of Object.entries(map)) out[tag] = `https://www.aquasee.art${path}`;
  return out;
}
