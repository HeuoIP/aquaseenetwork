import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { campgroundGuide as guide, campgroundAssets as assets, campgroundRelease, isCampgroundGuidePublished } from '@/content/seo/campground-guide';
import { guideHeadings, guideParts } from '@/lib/guide-markdown';
import { SITE_ORIGIN } from '@/lib/metadata';
import { breadcrumbLd } from '@/lib/jsonld';

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }
const url = `${SITE_ORIGIN}${guide.path}`;

export async function generateMetadata({ params }: PageProps<'/[locale]/buying-guides/campground-playground-planning'>): Promise<Metadata> {
  if ((await params).locale !== 'en') notFound();
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: { absolute: guide.seoTitle }, description: guide.metaDescription,
    authors: [{ name: 'AQUASEE', url: `${SITE_ORIGIN}/about` }], keywords: [],
    alternates: { canonical: url, languages: isCampgroundGuidePublished() ? { en: url, 'x-default': url } : {} },
    robots: { index: isCampgroundGuidePublished(), follow: true },
    openGraph: { type: 'article', publishedTime: campgroundRelease.publishedAt, url, title: guide.seoTitle, description: guide.metaDescription,
      images: assets.cover ? [{ url: `${SITE_ORIGIN}${assets.cover.src}`, width: assets.cover.width, height: assets.cover.height, alt: assets.cover.alt }] : [] },
    twitter: { card: 'summary_large_image', title: guide.seoTitle, description: guide.metaDescription, images: assets.cover ? [`${SITE_ORIGIN}${assets.cover.src}`] : [] },
  };
}

export default async function CampgroundGuidePage({ params }: PageProps<'/[locale]/buying-guides/campground-playground-planning'>) {
  if ((await params).locale !== 'en') notFound();
  const { introduction, sections } = guideParts(guide.bodyMarkdown);
  const headings = guideHeadings(sections).filter(h => h.level === 2);
  const parts = sections.split(/(?=^## )/m).filter(Boolean);
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: guide.title, description: guide.metaDescription, inLanguage: 'en', breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'Article', '@id': `${url}#article`, headline: guide.title, description: guide.metaDescription, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'en', ...(assets.cover ? { image: `${SITE_ORIGIN}${assets.cover.src}` } : {}), author: { '@type': 'Organization', name: 'AQUASEE', url: `${SITE_ORIGIN}/about` }, publisher: { '@type': 'Organization', name: 'AQUASEE', url: SITE_ORIGIN }, citation: guide.citations, datePublished: campgroundRelease.publishedAt, dateModified: campgroundRelease.publishedAt },
    { ...breadcrumbLd([{ name: 'Home', url: SITE_ORIGIN }, { name: 'Buying Guides', url: `${SITE_ORIGIN}/buying-guides` }, { name: guide.title, url }]), '@id': `${url}#breadcrumb` },
  ] };
  return <>
    <section className="bg-ink pt-[4.5rem] text-paper"><div className="shell py-10 sm:py-12 lg:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-on-dark"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/buying-guides">Buying Guides</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-paper">Campground playground planning</span></nav>
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-aqua">Campgrounds / Outdoor Play Planning</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.3rem,4.4vw,4.5rem)] leading-[1.08] text-on-dark-strong">{guide.title}</h1>
      <div className="mt-9 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
        {assets.cover && <figure className="min-w-0" data-primary-visual>
          <Image src={assets.cover.src} alt={assets.cover.alt} width={assets.cover.width} height={assets.cover.height} priority sizes="(min-width: 1280px) 650px, (min-width: 1024px) 55vw, 100vw" className="mx-auto h-auto w-auto max-w-full max-h-[38rem] rounded-sm" />
          <figcaption className="mt-3 text-sm leading-relaxed text-on-dark"><strong className="text-aqua">{assets.cover.disclosure}</strong> {assets.cover.caption}</figcaption>
        </figure>}
        <div>
          <div className="[&_p]:mb-5 [&_p]:text-base [&_p]:leading-[1.75] [&_p]:text-on-dark [&_a]:text-aqua [&_strong]:text-on-dark-strong"><GuideMarkdown markdown={introduction} /></div>
          <p className="mt-6 text-sm leading-relaxed text-on-dark">Prepared by Nora, AQUASEE website and SEO/GEO role, with AI assistance. Editorial research checked <time dateTime="2026-12-05">5 December 2026</time>.</p>
          <p className="mt-5 text-sm text-aqua"><time dateTime={campgroundRelease.publishedAt}>Published {new Date(campgroundRelease.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Shanghai" })}</time></p>
        </div>
      </div>
    </div></section>
    <section className="bg-paper py-12 sm:py-16 lg:py-20"><div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
      <aside className="lg:order-last"><nav aria-label="On this page" className="lg:sticky lg:top-24"><p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">On this page</p><ol className="mt-4 space-y-2 text-sm">{headings.map(h => <li key={h.id}><a className="block py-1 text-body hover:text-accent" href={`#${h.id}`}>{h.title}</a></li>)}</ol><Link href="/inquiry/business" className="mt-8 inline-block rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper">Discuss your campground brief →</Link></nav></aside>
      <article className="min-w-0 max-w-[48rem]" aria-label={guide.title}>{parts.map(part => <div key={part.split('\n')[0]}>
        <GuideMarkdown markdown={part} />
        {part.startsWith('## How can operators compare quotations') && assets.comparison && <GuideFigure asset={assets.comparison} />}
        {part.startsWith('## When should optional misting') && assets.scene && <GuideFigure asset={assets.scene} />}
      </div>)}</article>
    </div></section>
    <JsonLd data={graph} />
  </>;
}

type GuideAsset = { src: string; width: number; height: number; alt: string; caption: string; disclosure: string; textEquivalent: string };
function GuideFigure({ asset, cover = false }: { asset: GuideAsset; cover?: boolean }) {
  return <figure className={cover ? 'bg-sand' : 'my-12 border border-line bg-sand p-3 sm:p-4'}><div className={cover ? 'shell py-8 sm:py-10' : ''}>
    <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} priority={cover} sizes={cover ? '(min-width: 1280px) 1180px, 100vw' : '(min-width: 1024px) 768px, 100vw'} className="mx-auto h-auto w-auto max-w-full max-h-[44rem]" />
    <figcaption className="mt-3 text-sm leading-relaxed text-body"><strong className="block text-ink">{asset.disclosure}</strong>{asset.caption}
      {!cover && <><p className="mt-3">{asset.textEquivalent}</p><a href={asset.src} target="_blank" rel="noopener noreferrer" className="mt-2 block text-accent underline underline-offset-4">Open full-size visual</a></>}
    </figcaption>
  </div></figure>;
}
