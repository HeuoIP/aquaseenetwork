import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { ropeBridgeGuide as guide, ropeBridgeAssets as assets, ropeBridgeRelease, isRopeBridgeGuidePublished, type RopeBridgeAsset } from '@/content/seo/rope-bridge-guide';
import { guideHeadings, guideParts } from '@/lib/guide-markdown';
import { SITE_ORIGIN } from '@/lib/metadata';
import { breadcrumbLd } from '@/lib/jsonld';

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }
const url = `${SITE_ORIGIN}${guide.path}`;

export async function generateMetadata({ params }: PageProps<'/[locale]/buying-guides/playground-rope-bridges'>): Promise<Metadata> {
  if ((await params).locale !== 'en') notFound();
  const editorialImage = assets.cover ?? assets.comparison;
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: { absolute: guide.seoTitle }, description: guide.metaDescription,
    authors: [{ name: 'AQUASEE', url: `${SITE_ORIGIN}/about` }], keywords: [],
    alternates: { canonical: url, languages: isRopeBridgeGuidePublished() ? { en: url, 'x-default': url } : {} },
    robots: { index: isRopeBridgeGuidePublished(), follow: true },
    openGraph: { type: 'article', publishedTime: ropeBridgeRelease.publishedAt, url, title: guide.seoTitle, description: guide.metaDescription,
      images: editorialImage ? [{ url: `${SITE_ORIGIN}${editorialImage.src}`, width: editorialImage.width, height: editorialImage.height, alt: editorialImage.alt }] : [] },
    twitter: { card: 'summary_large_image', title: guide.seoTitle, description: guide.metaDescription, images: editorialImage ? [`${SITE_ORIGIN}${editorialImage.src}`] : [] },
  };
}

export default async function RopeBridgeGuidePage({ params }: PageProps<'/[locale]/buying-guides/playground-rope-bridges'>) {
  if ((await params).locale !== 'en') notFound();
  const { introduction, sections } = guideParts(guide.bodyMarkdown);
  const headings = guideHeadings(sections).filter(h => h.level === 2);
  const parts = sections.split(/(?=^## )/m).filter(Boolean);
  const editorialImage = assets.cover ?? assets.comparison;
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: guide.title, description: guide.metaDescription, inLanguage: 'en', breadcrumb: { '@id': `${url}#breadcrumb` }, mainEntity: { '@id': `${url}#article` } },
    { '@type': 'Article', '@id': `${url}#article`, headline: guide.title, description: guide.metaDescription, mainEntityOfPage: { '@id': `${url}#webpage` }, inLanguage: 'en', ...(editorialImage ? { image: `${SITE_ORIGIN}${editorialImage.src}` } : {}), author: { '@type': 'Organization', name: 'AQUASEE', url: `${SITE_ORIGIN}/about` }, publisher: { '@type': 'Organization', name: 'AQUASEE', url: SITE_ORIGIN }, citation: guide.citations, datePublished: ropeBridgeRelease.publishedAt, dateModified: ropeBridgeRelease.publishedAt },
    { ...breadcrumbLd([{ name: 'Home', url: SITE_ORIGIN }, { name: 'Buying Guides', url: `${SITE_ORIGIN}/buying-guides` }, { name: guide.title, url }]), '@id': `${url}#breadcrumb` },
  ] };
  return <>
    <section className="bg-ink pt-[4.5rem] text-paper"><div className="shell py-10 sm:py-12 lg:py-14">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-on-dark"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/buying-guides">Buying Guides</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-paper">Playground rope bridges</span></nav>
      <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-aqua">Cool Playgrounds / Rope Play</p>
      <h1 className="mt-4 max-w-5xl font-display text-[clamp(2.3rem,4.4vw,4.5rem)] leading-[1.08] text-on-dark-strong">{guide.title}</h1>
      <div className={assets.cover ? "mt-9 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12" : "mt-9 max-w-2xl"}>
        {assets.cover && <figure className="min-w-0" data-primary-visual>
          <Image src={assets.cover.src} alt={assets.cover.alt} width={assets.cover.width} height={assets.cover.height} priority sizes="(min-width: 1280px) 650px, (min-width: 1024px) 55vw, 100vw" className="mx-auto h-auto w-auto max-w-full max-h-[38rem] rounded-sm" />
          <figcaption className="mt-3 text-sm leading-relaxed text-on-dark"><strong className="text-aqua">{assets.cover.disclosure}</strong> {assets.cover.caption}</figcaption>
        </figure>}
        <div>
          <div className="[&_p]:mb-5 [&_p]:text-base [&_p]:leading-[1.75] [&_p]:text-on-dark [&_a]:text-aqua [&_strong]:text-on-dark-strong"><GuideMarkdown markdown={introduction} /></div>
          <p className="mt-6 text-sm leading-relaxed text-on-dark">Prepared by Nora, AQUASEE website and SEO/GEO role, with AI assistance. Editorial research checked <time dateTime="2026-12-11">11 December 2026</time>.</p>
          <p className="mt-5 text-sm text-aqua"><time dateTime={ropeBridgeRelease.publishedAt}>Published {new Date(ropeBridgeRelease.publishedAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Shanghai" })}</time></p>
        </div>
      </div>
    </div></section>
    <section className="bg-paper py-12 sm:py-16 lg:py-20"><div className="shell grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
      <aside className="lg:order-last"><nav aria-label="On this page" className="lg:sticky lg:top-24"><p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">On this page</p><ol className="mt-4 space-y-2 text-sm">{headings.map(h => <li key={h.id}><a className="block py-1 text-body hover:text-accent" href={`#${h.id}`}>{h.title}</a></li>)}</ol><Link href="/inquiry/business" className="mt-8 inline-block rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper">Discuss your rope bridge brief →</Link></nav></aside>
      <article className="min-w-0 max-w-[48rem]" aria-label={guide.title}>{parts.map(part => {
        const heading = part.split('\n')[0];
        const tableStart = heading === '## What should the drawings show at both ends of the bridge?'
          ? part.indexOf('\n\n|')
          : -1;
        if (!assets.comparison || tableStart < 0) {
          return <div key={heading}><GuideMarkdown markdown={part} /></div>;
        }
        return <div key={heading}>
          <GuideMarkdown markdown={part.slice(0, tableStart)} />
          <GuideFigure asset={assets.comparison} />
          <GuideMarkdown markdown={part.slice(tableStart).trimStart()} />
        </div>;
      })}</article>
    </div></section>
    <JsonLd data={graph} />
  </>;
}

function GuideFigure({ asset }: { asset: RopeBridgeAsset }) {
  return (
    <figure className="my-10 overflow-hidden rounded-sm border border-line bg-paper" data-editorial-visual>
      <Image
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        sizes="(min-width: 1024px) 768px, 100vw"
        className="block h-auto w-full"
      />
      <figcaption className="border-t border-line px-4 py-5 text-sm leading-relaxed text-body sm:px-6 sm:py-6">
        <strong className="block font-medium text-ink">{asset.disclosure}</strong>
        <p className="mt-1">{asset.caption}</p>
        {asset.checkpoints && (
          <dl className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-3">
            {asset.checkpoints.map(({ label, detail }) => (
              <div key={label}>
                <dt className="font-semibold text-ink">{label}</dt>
                <dd className="mt-1">{detail}</dd>
              </div>
            ))}
          </dl>
        )}
        <a href={asset.src} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-accent underline underline-offset-4">
          Open full-size visual
        </a>
      </figcaption>
    </figure>
  );
}
