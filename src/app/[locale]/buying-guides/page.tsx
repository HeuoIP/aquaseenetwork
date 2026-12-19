import { rainCoverRoute } from '@/content/seo/rainCover-guide';
import { activatorRoute } from '@/content/seo/activator-guide';
import { balanceEquipmentRoute } from '@/content/seo/balance-equipment-guide';
import { groundSprayRoute } from '@/content/seo/ground-spray-guide';
import { climbingWallRoute } from '@/content/seo/climbing-wall-guide';
import { ropeBridgeGuide, ropeBridgeAssets, ropeBridgeRelease, isRopeBridgeGuidePublished } from '@/content/seo/rope-bridge-guide';
import { tubeSlideGuide, tubeSlideAssets, tubeSlideRelease, isTubeSlideGuidePublished } from '@/content/seo/tube-slide-guide';
import { tippingBucketGuide, tippingBucketAssets, tippingBucketRelease, isTippingBucketGuidePublished } from '@/content/seo/tipping-bucket-guide';
import { commercialPoolGuide, commercialPoolAssets, commercialPoolRelease, isCommercialPoolGuidePublished } from '@/content/seo/commercial-pool-guide';
import { archGuide, archAssets, archRelease, isArchGuidePublished } from '@/content/seo/arch-guide';
import { campgroundGuide, campgroundAssets, campgroundRelease, isCampgroundGuidePublished } from '@/content/seo/campground-guide';
import { schoolGuide, schoolAssets, schoolRelease, isSchoolGuidePublished } from '@/content/seo/school-guide';
import { hotelGuide, hotelAssets, hotelRelease, isHotelGuidePublished } from '@/content/seo/hotel-resort-guide';
import { JsonLd } from '@/components/site/JsonLd';
import { playgroundShadeGuide, playgroundShadeAssets, playgroundShadeRelease, isPlaygroundShadeGuidePublished } from '@/content/seo/playground-shade-guide';
import { slideGuide, slideAssets, slideRelease, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, climbingAssets, climbingRelease, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, mistingAssets, mistingRelease, isMistingGuidePublished } from '@/content/seo/misting-guide';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { buyingGuides, guidePublishedAt, isBuyingGuidePublished } from '@/content/seo/buying-guides';
import { costGuide, costGuideAssets, costGuidePublishedAt, isCostGuidePublished } from '@/content/seo/cost-guide';
import { splashGuide, splashGuideCover, splashGuideRelease, isSplashGuidePublished } from '@/content/seo/splash-guide';
import { ImageDisclosure } from '@/components/ui/ImageDisclosure';
import { SITE_ORIGIN } from '@/lib/metadata';

import { shadeGuide, shadeGuideAssets, shadeGuideRelease, isShadeGuidePublished } from '@/content/seo/shade-guide';

const path = '/buying-guides';
const url = `${SITE_ORIGIN}${path}`;

export function generateStaticParams() { return [{ locale: 'en' }]; }

export async function generateMetadata({ params }: PageProps<'/[locale]/buying-guides'>): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== 'en') notFound();
  const published = buyingGuides.some(isBuyingGuidePublished);
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: { absolute: 'Buying Guides | AQUASEE' },
    description: 'Compare water play, playground misting, shade coverage, climbing and slide decisions. Use buyer questions to prepare a clear project brief.',
    alternates: { canonical: url, languages: published ? { en: url, 'x-default': url } : {} },
    robots: { index: published, follow: true },
    openGraph: { type: 'website', url, title: 'Buying Guides | AQUASEE', description: 'Buyer questions for water play, misting, shade, climbing and slides.', images: [{ url: `${SITE_ORIGIN}${buyingGuides[0].cover.src}`, width: 1672, height: 941, alt: buyingGuides[0].cover.alt }] },
  };
}

export default async function BuyingGuidesPage({ params }: PageProps<'/[locale]/buying-guides'>) {
  const { locale } = await params;
  if (locale !== 'en') notFound();
  const anyPublished = buyingGuides.some(isBuyingGuidePublished);
  const visibleGuides = [
    ...(isRopeBridgeGuidePublished() ? [{ id: 'rope-bridge-guide', topic: 'Cool Playgrounds', kind: 'Buying Guide', guide: ropeBridgeGuide, cover: ropeBridgeAssets.comparison! }] as const : []),
    ...(isTubeSlideGuidePublished() ? [{ id: 'tube-slide-guide', topic: 'Cool Playgrounds', kind: 'Buying Guide', guide: tubeSlideGuide, cover: tubeSlideAssets.comparison! }] as const : []),
    ...(isTippingBucketGuidePublished() ? [{ id: 'tipping-bucket-guide', topic: 'Splash Play', kind: 'Buying Guide', guide: tippingBucketGuide, cover: tippingBucketAssets.cover! }] as const : []),
    ...(isCommercialPoolGuidePublished() ? [{ id: 'commercial-pool-guide', topic: 'Pool Slides & Water Play', kind: 'Buying Guide', guide: commercialPoolGuide, cover: commercialPoolAssets.cover! }] as const : []),
    ...(isArchGuidePublished() ? [{ id: 'arch-guide', topic: 'Mist & Cooling', kind: 'Buying Guide', guide: archGuide, cover: archAssets.cover! }] as const : []),
    ...(isCampgroundGuidePublished() ? [{ id: 'campground-guide', topic: 'Campgrounds & RV Parks', kind: 'Project Planning Guide', guide: campgroundGuide, cover: campgroundAssets.cover! }] as const : []),
    ...(isSchoolGuidePublished() ? [{ id: 'school-guide', topic: 'Schools', kind: 'Project Planning Guide', guide: schoolGuide, cover: schoolAssets.cover! }] as const : []),
    ...(isHotelGuidePublished() ? [{ id: 'hotel-resort-guide', topic: 'Hotels & Resorts', kind: 'Project Planning Guide', guide: hotelGuide, cover: hotelAssets.cover! }] as const : []),
    ...(isPlaygroundShadeGuidePublished() ? [{ id: 'playground-shade-guide', topic: 'Outdoor Shade', kind: 'Procurement Guide', guide: playgroundShadeGuide, cover: playgroundShadeAssets.cover }] as const : []),
    ...(isSlideGuidePublished() ? [{ id: 'stainless-slide-guide', topic: 'Cool Playgrounds', kind: 'Procurement Guide', guide: slideGuide, cover: slideAssets.cover }] as const : []),
    ...(isClimbingGuidePublished() ? [{ id: 'climbing-guide', topic: 'Cool Playgrounds', kind: 'Procurement Guide', guide: climbingGuide, cover: climbingAssets.cover }] as const : []),
    ...(anyPublished ? buyingGuides.filter(isBuyingGuidePublished) : buyingGuides),
    ...(isCostGuidePublished() ? [{ id: 'pool-slide-cost-v21', topic: 'Pool Slides', kind: 'Buying Guide', guide: costGuide, cover: costGuideAssets.cover }] as const : []),
    ...(isShadeGuidePublished() ? [{ id: 'shade-guide', topic: 'Pool Shade', kind: 'Buying Guide', guide: shadeGuide, cover: shadeGuideAssets.cover }] as const : []),
    ...(isSplashGuidePublished() ? [{ id: 'splash-guide', topic: 'Splash Play', kind: 'Buying Guide', guide: splashGuide, cover: splashGuideCover }] as const : []),
    ...(isMistingGuidePublished() ? [{ id: 'misting-guide', topic: 'Cool Playgrounds', kind: 'Procurement Guide', guide: mistingGuide, cover: mistingAssets.cover }] as const : []),
  ];
  const topics = [...new Set(visibleGuides.map((article) => article.topic))];
  const pathways = [
    { id: 'water-and-mist', question: 'Do you need direct water play or a misting system?', answer: 'Define the intended activity first. Direct splash play and optional misting need separate water, site and operating briefs.', links: [
      { label: 'Choose splash-pad features', href: splashGuide.path, ready: isSplashGuidePublished() },
      { label: 'Compare splash pad ground sprays', href: groundSprayRoute, ready: true },
      { label: 'Check splash pad activator compatibility', href: activatorRoute, ready: true },
      { label: 'Plan a misting playground', href: mistingGuide.path, ready: isMistingGuidePublished() },
    ] },
    { id: 'shade-coverage', question: 'Which occupied areas need shade?', answer: 'Check coverage at actual operating times, including play, waiting and rest areas. Assess optional misting as a separate part of the brief.', links: [
      { label: 'Plan playground shade coverage', href: playgroundShadeGuide.path, ready: isPlaygroundShadeGuidePublished() },
      { label: 'Review pool-shade installation inputs', href: shadeGuide.path, ready: isShadeGuidePublished() },
      { label: 'Are shade sails waterproof?', href: rainCoverRoute, ready: true },
    ] },
    { id: 'play-equipment', question: 'What should your climbing or slide specification cover?', answer: 'Identify the complete play assembly and its site interfaces. Compare documented components, intended use and maintenance responsibilities.', links: [
      { label: 'Specify climbing and rope play', href: climbingGuide.path, ready: isClimbingGuidePublished() },
      { label: 'Compare land playground slide options', href: slideGuide.path, ready: isSlideGuidePublished() },
      { label: 'Compare balance beams and stepping pods', href: balanceEquipmentRoute, ready: true },
    ] },
    { id: 'quotation-scope', question: 'What belongs in a comparable project quotation?', answer: 'Separate equipment, site works and long-term ownership. Start with the relevant guide, then share your site information for a scoped discussion.', links: [
      { label: 'Understand pool-slide cost scope', href: costGuide.path, ready: isCostGuidePublished() },
      { label: 'Discuss your project brief', href: '/inquiry/business', ready: true },
    ] },
  ].map(p => ({ ...p, links: p.links.filter(link => link.ready) })).filter(p => p.links.length > 0);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', '@id': `${url}#webpage`, url, name: 'AQUASEE Buying Guides', description: 'Buyer questions and published guides for water play, misting, shade, climbing and slides.', inLanguage: 'en', mainEntity: { '@id': `${url}#guides` } },
    { '@type': 'ItemList', '@id': `${url}#guides`, name: 'Published AQUASEE buying guides', numberOfItems: visibleGuides.length, itemListElement: visibleGuides.map((article, i) => ({ '@type': 'ListItem', position: i + 1, name: article.guide.title, url: `${SITE_ORIGIN}${article.guide.path}` })) },
  ] };

  return <>
    <section className="bg-ink pt-[4.5rem] text-paper"><div className="shell py-16 sm:py-20 lg:py-24">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua">Insights / Buying Guides</p>
      <h1 className="mt-6 max-w-4xl font-display text-[clamp(3rem,6vw,5.5rem)] leading-[1.02] text-on-dark-strong">Better questions before you choose.</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-on-dark">Start with the decision you need to make: water play, misting, shade coverage, climbing, slides or quotation scope. These guides distinguish concept ideas from the equipment and site documents needed for a procurement decision.</p>
    </div></section>
    <section aria-labelledby="planning-pathways" className="border-b border-line bg-sand py-14 sm:py-20"><div className="shell">
      <p className="eyebrow text-accent">Plan your next decision</p>
      <h2 id="planning-pathways" className="mt-4 max-w-3xl text-title">Which question should your project answer first?</h2>
      <p className="mt-5 max-w-3xl text-body">Use the pathways below to find the relevant guide. Shade, water systems and play equipment should be coordinated while retaining their own scope and acceptance questions.</p>
      <div className="mt-9 grid gap-5 md:grid-cols-2">{pathways.map(p => <article key={p.id} id={p.id} className="border border-line bg-paper p-6 sm:p-8">
        <h3 className="font-display text-2xl leading-tight text-ink">{p.question}</h3>
        <p className="mt-4 text-body">{p.answer}</p>
        <ul className="mt-6 space-y-3">{p.links.map(link => <li key={link.href}><Link href={link.href} className="text-sm font-medium text-accent underline underline-offset-4">{link.label} →</Link></li>)}</ul>
      </article>)}</div>
    </div></section>
    <section className="bg-paper py-16 sm:py-20 lg:py-24"><div className="shell space-y-16">
      {topics.map((topic) => <div key={topic}>
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div><p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{topic}</p><h2 className="mt-3 text-title">Buying Guides</h2></div>
        {!anyPublished && <p className="max-w-md text-sm leading-relaxed text-body">This guide is in editorial review. More topics will appear only after their content is approved.</p>}
      </div>
      {topic === 'Cool Playgrounds' && (
      <p className="mb-6"><Link className="text-accent underline underline-offset-4" href={climbingWallRoute}>Playground Climbing Walls: Buyer’s Guide</Link></p>
      )}
      <div className="grid max-w-4xl gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {visibleGuides.filter((article) => article.topic === topic).map((article) => {
          const publishedAt = article.id === 'rope-bridge-guide' ? ropeBridgeRelease.publishedAt : article.id === 'tube-slide-guide' ? tubeSlideRelease.publishedAt : article.id === 'tipping-bucket-guide' ? tippingBucketRelease.publishedAt : article.id === 'commercial-pool-guide' ? commercialPoolRelease.publishedAt : article.id === 'arch-guide' ? archRelease.publishedAt : article.id === 'campground-guide' ? campgroundRelease.publishedAt : article.id === 'school-guide' ? schoolRelease.publishedAt : article.id === 'hotel-resort-guide' ? hotelRelease.publishedAt : article.id === 'playground-shade-guide' ? playgroundShadeRelease.publishedAt : article.id === 'stainless-slide-guide' ? slideRelease.publishedAt : article.id === 'climbing-guide' ? climbingRelease.publishedAt : article.id === 'misting-guide' ? mistingRelease.publishedAt : article.id === 'pool-slide-cost-v21' ? costGuidePublishedAt() : article.id === 'splash-guide' ? splashGuideRelease.publishedAt : article.id === 'shade-guide' ? shadeGuideRelease.publishedAt : guidePublishedAt(article);
          return <article key={article.id} className="group overflow-hidden border border-line bg-paper">
            <Link href={article.guide.path} className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
              <div className="relative aspect-[16/9] overflow-hidden bg-sand"><Image src={article.cover.src} alt={article.cover.alt} width={1672} height={941} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /><ImageDisclosure className="absolute bottom-3 left-3">{['hotel-resort-guide', 'stainless-slide-guide', 'climbing-guide'].includes(article.id) ? 'AQUASEE R&D concept — Leo' : ['playground-shade-guide', 'misting-guide'].includes(article.id) ? 'Original vector concept' : 'AI concept visualization'}</ImageDisclosure></div>
              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{article.topic} / {article.kind}</p>
                <h3 className="mt-4 font-display text-3xl leading-tight text-ink">{article.guide.title}</h3>
                <p className="mt-4 text-base leading-relaxed text-body">{article.guide.metaDescription}</p>
                <p className="mt-6 text-sm text-muted">{publishedAt ? <time dateTime={publishedAt}>Published {new Date(publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</time> : 'Publication pending · Editorial preview'}</p>
                <span className="mt-5 inline-block font-medium text-accent underline underline-offset-4">Read the guide →</span>
              </div>
            </Link>
          </article>;
        })}
      </div>
      </div>)}
    </div></section>
    <JsonLd data={graph} />
  </>;
}
