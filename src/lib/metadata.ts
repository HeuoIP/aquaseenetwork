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
import { playgroundShadeGuide, isPlaygroundShadeGuidePublished } from '@/content/seo/playground-shade-guide';
import { slideGuide, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, isMistingGuidePublished } from '@/content/seo/misting-guide';
import type { Metadata } from 'next';
import { LOCALE_TAGS, PUBLISHED_LOCALES, DEFAULT_LOCALE, localePath, type Locale } from '@/lib/locale';
import { getDictionary } from '@/lib/dictionary';
import type { Dictionary } from '@/content/types';
import { catalogUi, productCatalog, productTranslation, productsByCategory, productsByScene, publishedProducts, publishedCategories, publishedScenes } from '@/content/products';
import type { ProductCategory, ProductSceneSlug } from '@/content/types';
import { canIndexProductCatalog } from '@/content/catalog-index';
import { buyingGuides, guideBySlug, isBuyingGuidePublished } from '@/content/seo/buying-guides';
import { costGuide, isCostGuidePublished } from '@/content/seo/cost-guide';
import { splashGuide, isSplashGuidePublished } from '@/content/seo/splash-guide';
import { shadeGuide, isShadeGuidePublished } from '@/content/seo/shade-guide';
/** Canonical origin. Identical for every language. */
export const SITE_ORIGIN = 'https://www.aquasee.art';

/**
 * Does a path exist in a given language?
 *
 * The standing pages exist in every published language. The insight library
 * does not: a language that has not published an article yet must not have
 * its URL advertised for that article — a hreflang pointing at a page that
 * answers "not found" is worse than no hreflang at all.
 *
 * This is the single place where that rule is decided. The hreflang map, the
 * sitemap and the language switcher all read it, so the three cannot disagree
 * about which language publishes which path.
 */
export function pathExistsIn(dict: Dictionary, path: string): boolean {
  if (path === '/collections/compact-water-parks/articles' || path.startsWith('/collections/compact-water-parks/articles/')) return dict.locale === 'en';
  if (path === '/buying-guides') return dict.locale === 'en' && (buyingGuides.some(isBuyingGuidePublished) || isCostGuidePublished() || isSplashGuidePublished() || isShadeGuidePublished());
  if (path === rainCoverRoute) return dict.locale === 'en';
  if (path === activatorRoute) return dict.locale === 'en';
  if (path === balanceEquipmentRoute) return dict.locale === 'en';
  if (path === groundSprayRoute) return dict.locale === 'en';
  if (path === climbingWallRoute) return dict.locale === 'en';
  if (path === ropeBridgeGuide.path) return dict.locale === 'en' && isRopeBridgeGuidePublished();
  if (path === tubeSlideGuide.path) return dict.locale === 'en' && isTubeSlideGuidePublished();
  if (path === tippingBucketGuide.path) return dict.locale === 'en' && isTippingBucketGuidePublished();
  if (path === commercialPoolGuide.path) return dict.locale === 'en' && isCommercialPoolGuidePublished();
  if (path === archGuide.path) return dict.locale === 'en' && isArchGuidePublished();
  if (path === campgroundGuide.path) return dict.locale === 'en' && isCampgroundGuidePublished();
  if (path === schoolGuide.path) return dict.locale === 'en' && isSchoolGuidePublished();
  if (path === hotelGuide.path) return dict.locale === 'en' && isHotelGuidePublished();
  if (path === playgroundShadeGuide.path) return dict.locale === 'en' && isPlaygroundShadeGuidePublished();
  if (path === slideGuide.path) return dict.locale === 'en' && isSlideGuidePublished();
  if (path === climbingGuide.path) return dict.locale === 'en' && isClimbingGuidePublished();
  if (path === mistingGuide.path) return dict.locale === 'en' && isMistingGuidePublished();
  if (path === costGuide.path) return dict.locale === 'en' && isCostGuidePublished();
  if (path === shadeGuide.path) return dict.locale === 'en' && isShadeGuidePublished();
  if (path === splashGuide.path) return dict.locale === 'en' && isSplashGuidePublished();
  if (path.startsWith('/buying-guides/')) {
    const article = guideBySlug(path.slice('/buying-guides/'.length));
    return dict.locale === 'en' && !!article && isBuyingGuidePublished(article);
  }
  if (path.startsWith('/collections/') || path === '/concept-collection'
    || path.startsWith('/inquiry/') || path === '/dealer-program'
    || path === '/installation-partners') return dict.locale === 'en';
  // The first product catalogue is English-first. Until a localized catalogue
  // is published, no other language may advertise or resolve this route.
  if (path === '/products') return !!dict.products && !!catalogUi(dict.locale);
  if (path === '/products/by-space') return !!dict.products && !!catalogUi(dict.locale) && publishedScenes(dict.locale).length > 0;
  if (path.startsWith('/products/by-space/')) {
    const scene = productCatalog.scenes.find((item) => item.slug === path.slice('/products/by-space/'.length));
    return !!dict.products && !!catalogUi(dict.locale) && !!scene && productsByScene(scene.slug as ProductSceneSlug, dict.locale).length > 0;
  }
  if (path.startsWith('/products/')) {
    if (!dict.products || !catalogUi(dict.locale)) return false;
    const slug = path.slice('/products/'.length);
    const category = productCatalog.categories.find((item) => item.slug === slug);
    if (category) return productsByCategory(category.slug as ProductCategory, dict.locale).length > 0;
    const product = publishedProducts(productCatalog, dict.locale).find((item) => item.slug === slug);
    return !!product && !!productTranslation(product, dict.locale);
  }
  const articles = dict.insights ?? [];
  if (path === '/insights') return articles.length > 0;
  if (path.startsWith('/insights/')) {
    const slug = path.slice('/insights/'.length);
    return articles.some((article) => article.slug === slug);
  }
  return true;
}

/**
 * The paths whose availability differs between languages, and the languages
 * that publish them.
 *
 * The language switcher is a client component and cannot read the content
 * modules, so the server prepares the map and hands it over. Every path in
 * it is subject to the same rule as `pathExistsIn`, so a link is only ever
 * rendered for a language that actually publishes the page it points at.
 */
export async function localeAvailability(): Promise<Record<string, string[]>> {
  const out: Record<string, string[]> = {};
  for (const path of [
    '/', '/about', '/contact', '/concept-collection', '/inquiry/business', '/inquiry/personal',
    '/dealer-program', '/installation-partners',
    '/collections/pool-slides', '/collections/pool-shade',
    '/collections/compact-water-parks', '/collections/splash-play-facilities',
  ]) out[path] = ['en'];
  // Preview routes also exist in English. Keep the switcher away from missing
  // translations while robots and sitemap still wait for publication approval.
  out['/buying-guides'] = ['en'];
  out[rainCoverRoute] = ['en'];
  out[activatorRoute] = ['en'];
  out[balanceEquipmentRoute] = ['en'];
  out[groundSprayRoute] = ['en'];
  out[climbingWallRoute] = ['en'];
  out['/buying-guides/school-playground-design'] = ['en'];
  for (const article of buyingGuides) out[article.guide.path] = ['en'];
  out[costGuide.path] = ['en'];
  out[splashGuide.path] = ['en'];
  out[shadeGuide.path] = ['en'];
  out[mistingGuide.path] = ['en'];
  out[climbingGuide.path] = ['en'];
  out[slideGuide.path] = ['en'];
  out[playgroundShadeGuide.path] = ['en'];
  out[hotelGuide.path] = ['en'];
  for (const locale of PUBLISHED_LOCALES) {
    const dict = await getDictionary(locale);
    if (!dict.products || !catalogUi(locale)) continue;
    const paths = [
      '/products',
      ...(publishedScenes(locale).length ? ['/products/by-space'] : []),
      ...publishedCategories(locale).map((category) => `/products/${category.slug}`),
      ...publishedScenes(locale).map((scene) => `/products/by-space/${scene.slug}`),
      ...publishedProducts(productCatalog, locale).map((product) => `/products/${product.slug}`),
    ];
    for (const path of paths) out[path] = [...(out[path] ?? []), locale];
  }
  for (const locale of PUBLISHED_LOCALES) {
    const dict = await getDictionary(locale);
    const articles = dict.insights ?? [];
    if (articles.length) out['/insights'] = [...(out['/insights'] ?? []), locale];
    for (const article of articles) {
      const key = `/insights/${article.slug}`;
      out[key] = [...(out[key] ?? []), locale];
    }
  }
  return out;
}

/**
 * The hreflang map for one logical path.
 *
 * Only languages that actually publish the path are advertised. The
 * `x-default` fallback always points at the English URL.
 */
export async function languageAlternates(path: string): Promise<Record<string, string>> {
  if (path === '/buying-guides' || path.startsWith('/buying-guides/')) {
    if (path === rainCoverRoute) return { en: path, 'x-default': path };
    if (path === activatorRoute) return { en: path, 'x-default': path };
    if (path === balanceEquipmentRoute) return { en: path, 'x-default': path };
    if (path === groundSprayRoute) return { en: path, 'x-default': path };
    if (path === climbingWallRoute) return { en: path, 'x-default': path };
    if (path === ropeBridgeGuide.path) return isRopeBridgeGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === tubeSlideGuide.path) return isTubeSlideGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === tippingBucketGuide.path) return isTippingBucketGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === commercialPoolGuide.path) return isCommercialPoolGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === archGuide.path) return isArchGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === campgroundGuide.path) return isCampgroundGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === schoolGuide.path) return isSchoolGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === hotelGuide.path) return isHotelGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === playgroundShadeGuide.path) return isPlaygroundShadeGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === slideGuide.path) return isSlideGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === climbingGuide.path) return isClimbingGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === mistingGuide.path) return isMistingGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === costGuide.path) return isCostGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === shadeGuide.path) return isShadeGuidePublished() ? { en: path, 'x-default': path } : {};
    if (path === splashGuide.path) return isSplashGuidePublished() ? { en: path, 'x-default': path } : {};
    const article = path === '/buying-guides' ? null : guideBySlug(path.slice('/buying-guides/'.length));
    return (path === '/buying-guides' ? buyingGuides.some(isBuyingGuidePublished) || isCostGuidePublished() || isSplashGuidePublished() || isShadeGuidePublished() : !!article && isBuyingGuidePublished(article))
      ? { en: path, 'x-default': path } : {};
  }
  // An accessible but noindex pre-release catalogue must not be advertised
  // through hreflang as an indexable search landing page.
  if ((path === '/products' || path.startsWith('/products/'))
    && !canIndexProductCatalog()) return {};
  if (path === '/' || path === '/about' || path === '/contact' || path.startsWith('/collections/') || path === '/concept-collection'
    || path.startsWith('/inquiry/') || path === '/dealer-program' || path === '/installation-partners') {
    return { en: path, 'x-default': path };
  }
  return {};
}

/**
 * Page metadata with correct canonical URL and hreflang alternates.
 *
 * The canonical URL always points at the public address of the page in its own
 * language: English keeps the root path, other languages carry their prefix.
 */
export async function pageMetadata({
  locale,
  path,
  title,
  description,
  type = 'website',
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: 'website' | 'article';
}): Promise<Metadata> {
  const canonical = `${SITE_ORIGIN}${localePath(locale, path)}`;
  const commercialPath = path === '/' || path === '/about' || path === '/contact' || path.startsWith('/collections/')
    || path === '/concept-collection' || path.startsWith('/inquiry/')
    || path === '/dealer-program' || path === '/installation-partners';
  const historical = locale !== 'en' || !commercialPath;
  const languages: Record<string, string> = {};
  for (const [tag, href] of Object.entries(await languageAlternates(path))) {
    languages[tag] = `${SITE_ORIGIN}${href}`;
  }

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title,
    description,
    robots: { index: !historical && (path === '/products' || path.startsWith('/products/') ? canIndexProductCatalog() : true), follow: true },
    alternates: { canonical, languages },
    openGraph: {
      type,
      siteName: 'AQUASEE',
      title,
      description,
      url: canonical,
      locale: LOCALE_TAGS[locale].replace('-', '_'),
      images: [
        {
          url: `${SITE_ORIGIN}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: 'AQUASEE — design-led water products for pools and leisure spaces.',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
