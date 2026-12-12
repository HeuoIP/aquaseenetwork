import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { SITE_ORIGIN } from '@/lib/metadata';
import { climbingWallGuide as guide, climbingWallPublishedAt } from '@/content/seo/climbing-wall-guide';

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }

const title = 'Playground Climbing Walls: Buyer’s Guide';
const description = 'Compare outdoor playground traverse walls and deck-access panels. Ask bidders for drawings, surfacing interfaces and a clear handover scope.';
const url = SITE_ORIGIN + '/buying-guides/playground-climbing-walls';

const images = [
  {
    "src": "/images/g22/climbing-wall-traverse-v13.webp",
    "width": 1672,
    "height": 941,
    "alt": "AI-assisted concept of a low outdoor traverse wall with visible hand and foot holds and ground-level access at both ends.",
    "caption": "AQUASEE AI-assisted concept of a low traverse wall with ground-level entry and exit."
  },
  {
    "src": "/images/g22/climbing-wall-deck-v13.webp",
    "width": 1672,
    "height": 941,
    "alt": "AI-assisted concept of a climbing wall rising from ground to a guarded play deck, with a separate stair route back to ground.",
    "caption": "AQUASEE AI-assisted concept of a climbing wall leading to a raised deck, with a separate staircase back to ground level."
  }
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { absolute: title + ' | AQUASEE' },
  description,
  alternates: { canonical: url, languages: { en: url, 'x-default': url } },
  robots: { index: true, follow: true },
  openGraph: { type: 'article', url, title, description, publishedTime: climbingWallPublishedAt, images: [{ url: images[0].src, width: images[0].width, height: images[0].height, alt: images[0].alt }] },
  twitter: { card: 'summary_large_image', title, description, images: [images[0].src] },
};

type Props = { params: Promise<{ locale: string }> };

export default async function ClimbingWallGuide({ params }: Props) {
  if ((await params).locale !== 'en') notFound();
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'en',
      mainEntityOfPage: url, datePublished: climbingWallPublishedAt, author: { '@type': 'Organization', name: 'AQUASEE', url: SITE_ORIGIN + '/about' } }} />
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
        <p className="mt-4 text-sm text-on-dark">Prepared by Nora, AQUASEE website and SEO/GEO, with AI assistance.</p>
      </div>
    </header>
    <section className="shell py-10 sm:py-14">
      <div className="mb-10 grid max-w-6xl gap-6 sm:grid-cols-2">
        {images.map((image) => (
          <figure key={image.src}>
            <Image src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" />
            <figcaption className="mt-2 text-sm text-body">{image.caption}</figcaption>
          </figure>
        ))}
      </div>
      <article className="max-w-3xl min-w-0"><GuideMarkdown markdown={guide} /></article>
    </section>
  </>;
}

