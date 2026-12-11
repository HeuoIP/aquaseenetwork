import { playgroundShadeGuide, playgroundShadeAssets, playgroundShadeRelease, isPlaygroundShadeGuidePublished } from '@/content/seo/playground-shade-guide';
import { slideGuide, slideAssets, slideRelease, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, climbingAssets, climbingRelease, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, isMistingGuidePublished } from '@/content/seo/misting-guide';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ThemedPlaygroundSection } from '@/components/themed/ThemedPlaygroundSection';
import { themeHero, themeSlug } from '@/content/themed-playgrounds';
import { collectionFor, collectionSlugs } from '@/content/commercial-collections';
import { pageMetadata, SITE_ORIGIN } from '@/lib/metadata';
import { ImageDisclosure } from '@/components/ui/ImageDisclosure';
import { buyingGuides, isBuyingGuidePublished } from '@/content/seo/buying-guides';

import { shadeGuide, isShadeGuidePublished } from '@/content/seo/shade-guide';

type Props = PageProps<'/[locale]/collections/[slug]'>;
export function generateStaticParams() {
  return collectionSlugs.map((slug) => ({ locale: 'en', slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  if (slug === themeSlug && locale === 'en') {
    const path = '/collections/' + slug;
    const title = 'Themed Adventure Playgrounds | AQUASEE';
    const description = 'Outdoor themed playgrounds with climbing, rope crossings, slides and shade. Explore visual references and project planning with AQUASEE.';
    const meta = await pageMetadata({ locale, path, title, description });
    return { ...meta, title: { absolute: title },
      openGraph: { ...meta.openGraph, images: [{ url: SITE_ORIGIN + themeHero.src, width: themeHero.width, height: themeHero.height, alt: themeHero.altEn }] },
    };
  }
  const item = locale === 'en' ? collectionFor(slug) : null;
  if (!item) return { robots: { index: false } };
  return pageMetadata({
    locale: 'en', path: `/collections/${slug}`,
    title: `${item.category.name} | AQUASEE`,
    description: `${item.category.summary} Explore intended settings, selection considerations and concept directions with AQUASEE.`,
  });
}
export default async function CollectionPage({ params }: Props) {
  const { locale, slug } = await params;
  if (slug === themeSlug && locale === 'en') {
    return <ThemedPlaygroundSection />;
  }
  const item = locale === 'en' ? collectionFor(slug) : null;
  if (!item) notFound();
  const path = `/collections/${slug}`;
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'CollectionPage',
    name: `${item.category.name} | AQUASEE`, url: `${SITE_ORIGIN}${path}`,
    description: item.intro,
    isPartOf: { '@type': 'WebSite', name: 'AQUASEE', url: SITE_ORIGIN },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
    <section className="bg-ink pt-[4.5rem] text-paper">
      <div className="shell grid gap-10 py-14 lg:grid-cols-2 lg:items-center lg:py-24">
        <div>
          <p className="eyebrow text-aqua">{item.eyebrow} / {item.category.name}</p>
          <h1 className="mt-6 max-w-2xl font-display text-[clamp(3rem,6vw,6rem)] leading-[1.02] text-on-dark-strong">{item.headline}</h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-on-dark">{item.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="inline-block bg-aqua px-6 py-3 font-medium text-ink" href="/inquiry/business">Discuss a project →</Link>
            <Link className="inline-block border border-white/40 px-6 py-3 text-paper" href="/inquiry/personal">For my pool</Link>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-accent">
          <Image src={item.category.image.src} alt={item.category.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority />
          <ImageDisclosure className="absolute bottom-4 left-4">AI concept visualisation — not a product photograph</ImageDisclosure>
        </div>
      </div>
    </section>
    {item.gallery.length ? <section className="bg-sand py-16 lg:py-20"><div className="shell">
      <p className="eyebrow text-accent">More views of the direction</p>
      <h2 className="mt-4 text-title">Play, form and setting together.</h2>
      <p className="mt-4 max-w-2xl text-body">These AI scene studies show possible visual directions. They do not represent engineered products or completed sites.</p>
      <div className="mt-9 grid gap-5 md:grid-cols-2">
        {item.gallery.map((study) => <figure key={study.src} className="overflow-hidden bg-paper">
          <div className="relative aspect-[16/10] overflow-hidden bg-ink">
            <Image src={study.src} alt={study.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <ImageDisclosure className="absolute bottom-3 left-3">AI concept visualisation</ImageDisclosure>
          </div>
          <figcaption className="p-5 text-sm leading-relaxed text-body">{study.caption}</figcaption>
        </figure>)}
      </div>
    </div></section> : null}
    <section className="bg-paper py-16 lg:py-24"><div className="shell grid gap-12 lg:grid-cols-2">
      <div><p className="eyebrow text-accent">Where it fits</p><h2 className="mt-5 text-title">Designed around the setting.</h2>
        <ul className="mt-7 space-y-4">{item.suitableFor.map((x) => <li className="border-b border-line pb-4 text-lg" key={x}>{x}</li>)}</ul></div>
      <div><p className="eyebrow text-accent">Before a recommendation</p><h2 className="mt-5 text-title">What we need to check.</h2>
        <ul className="mt-7 space-y-4">{item.considerations.map((x) => <li className="border-b border-line pb-4 text-lg" key={x}>{x}</li>)}</ul>
        <p className="mt-7 text-body">Specific models, specifications, availability, compliance and installation scope require confirmation before any offer.</p>
      </div>
    </div></section>
    <section className="bg-sand py-16"><div className="shell">
      <p className="eyebrow text-accent">Design exploration</p>
      <h2 className="mt-4 text-title">Explore the concept collection.</h2>
      <p className="mt-4 max-w-2xl text-body">Visual directions illustrate possible experiences. They are not engineered, approved or available to order.</p>
      <Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href="/concept-collection">View concepts →</Link>
    </div></section>
    {slug === 'pool-shade' && isPlaygroundShadeGuidePublished() ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Procurement Guide</p><h2 className="mt-4 text-title">Plan playground shade around occupied areas and operating hours.</h2><p className="mt-4 max-w-2xl text-body">Compare coverage, shade structures, optional misting and supplier quotation responsibilities for a site-specific brief.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href={playgroundShadeGuide.path}>Read the playground shade planning guide →</Link></div></section> : null}
    {slug === 'compact-water-parks' && isSlideGuidePublished() ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Procurement Guide</p><h2 className="mt-4 text-title">Specify the slide, shade and optional misting scope.</h2><p className="mt-4 max-w-2xl text-body">Compare land playground slide configurations, component documents, site work and operating responsibilities before requesting quotations.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href={slideGuide.path}>Read the stainless steel playground slides guide →</Link></div></section> : null}
    {slug === 'compact-water-parks' && isClimbingGuidePublished() ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Procurement Guide</p><h2 className="mt-4 text-title">Coordinate climbing nets, misting and shade.</h2><p className="mt-4 max-w-2xl text-body">Define the climbing system, shade objectives, optional misting interfaces and quotation responsibilities before comparing proposals.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href={climbingGuide.path}>Read the playground climbing nets guide →</Link></div></section> : null}
    {slug === 'compact-water-parks' && isMistingGuidePublished() ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Procurement Guide</p><h2 className="mt-4 text-title">Plan play, shade and optional mist together.</h2><p className="mt-4 max-w-2xl text-body">Review climate suitability, wet and dry interfaces, water management and proposal scope before commissioning an outdoor play concept.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href={mistingGuide.path}>Read the misting playground planning guide →</Link></div></section> : null}
    {slug === 'pool-shade' && isShadeGuidePublished() ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Buying Guide</p><h2 className="mt-4 text-title">Plan pool shade before you order.</h2><p className="mt-4 max-w-2xl text-body">Prepare your site brief, review support conditions and compare quotation scope.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href={shadeGuide.path}>Read the pool shade installation guide →</Link></div></section> : null}
    {slug === 'pool-slides' && buyingGuides.some(isBuyingGuidePublished) ? <section className="bg-paper py-16"><div className="shell"><p className="eyebrow text-accent">Buying Guide</p><h2 className="mt-4 text-title">How to choose a residential pool slide.</h2><p className="mt-4 max-w-2xl text-body">Compare site conditions, model documentation and the design questions that matter before choosing a slide.</p><Link className="mt-7 inline-block font-medium text-accent underline underline-offset-4" href="/buying-guides/choose-a-pool-slide">Read the residential pool slide guide →</Link></div></section> : null}
  </>;
}
