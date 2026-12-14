import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { SITE_ORIGIN } from '@/lib/metadata';
import { groundSprayGuide, groundSprayPublishedAt } from '@/content/seo/ground-spray-guide';

const title = 'Splash Pad Ground Sprays: Buyer’s Guide';
const description = 'Compare splash pad ground spray nozzles, operating flow and pressure, deck fittings and service access before requesting quotes.';
const url = SITE_ORIGIN + '/buying-guides/splash-pad-ground-sprays';

const image = {"url": "/images/g24/ground-spray-catalogue-concept.webp", "alt": "AQUASEE catalogue concept with short vertical jets rising from round fittings in the splash pad deck.", "width": 1672, "height": 941};

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { absolute: title + ' | AQUASEE' },
  description,
  alternates: { canonical: url, languages: { en: url, 'x-default': url } },
  robots: { index: true, follow: true },
  openGraph: { type: 'article', url, title, description, publishedTime: groundSprayPublishedAt, images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
};

export default async function GroundSprayGuide({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'en') notFound();
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'en',
      mainEntityOfPage: url, datePublished: groundSprayPublishedAt, image: SITE_ORIGIN + image.url,
      author: { '@type': 'Organization', name: 'AQUASEE', url: SITE_ORIGIN + '/about' },
    }} />
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
        { '@type': 'ListItem', position: 2, name: 'Buying Guides', item: SITE_ORIGIN + '/buying-guides' },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    }} />
    <header className="bg-ink pt-[4.5rem] text-paper">
      <div className="shell py-12 sm:py-16">
        <Link className="text-aqua underline" href="/buying-guides">Buying Guides</Link>
        <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-tight text-on-dark-strong">{title}</h1>
        <p className="mt-5 max-w-prose leading-relaxed text-on-dark">{description}</p>
        <p className="mt-4 text-sm text-on-dark">Prepared by Nora for AQUASEE with AI assistance.</p>
      </div>
    </header>
    <section className="shell py-10 sm:py-14">
      <figure className="mb-10 max-w-4xl">
        <Image src={image.url} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" />
        <figcaption className="mt-2 text-sm text-body">AQUASEE catalogue concept. The vertical jets rise from separate fittings in the centre of the deck. The cloud features behind them use elevated outlets.</figcaption>
      </figure>
      <article className="max-w-3xl min-w-0"><GuideMarkdown markdown={groundSprayGuide} /></article>
    </section>
  </>;
}
