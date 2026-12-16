import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { SITE_ORIGIN } from '@/lib/metadata';
import { balanceEquipmentGuide, balanceEquipmentPublishedAt } from '@/content/seo/balance-equipment-guide';

const title = 'Playground Balance Beams and Stepping Pods';
const description = 'Compare playground balance beams and stepping pods, plan a low-level play route, and check mounting, surfacing and supplier drawings before requesting quotes.';
const url = SITE_ORIGIN + '/buying-guides/playground-balance-equipment';


export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { absolute: title + ' | AQUASEE' },
  description,
  alternates: { canonical: url, languages: { en: url, 'x-default': url } },
  robots: { index: true, follow: true },
  openGraph: { type: 'article', url, title, description, publishedTime: balanceEquipmentPublishedAt },
  twitter: { card: 'summary', title, description },
};

export default async function BalanceEquipmentGuide({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'en') notFound();
  return <>
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'en',
      mainEntityOfPage: url, datePublished: balanceEquipmentPublishedAt, image: SITE_ORIGIN + '/images/g25/bamboo-world-balance-play.webp',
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
        <Image src="/images/g25/bamboo-world-balance-play.webp" width={2352} height={1192} className="h-auto w-full" alt="Bamboo World concept with a line of low timber stepping pods at left and a suspended, wavy balance beam at right." />
        <figcaption className="mt-2 text-sm text-body">
          Bamboo World, HEUO catalogue concept rendering. Low timber stepping pods and a suspended balance beam illustrate two separate play activities.
          {' '}<a href="/images/g25/bamboo-world-balance-play.webp" className="underline">View full-size concept</a>
        </figcaption>
      </figure>
      <article className="max-w-3xl min-w-0 [&_table]:min-w-0 [&_th]:min-w-0 [&_th:first-child]:w-[34%] [&_th]:px-2 [&_td]:px-2 sm:[&_th]:px-4 sm:[&_td]:px-4">
        <GuideMarkdown markdown={balanceEquipmentGuide} />
      </article>
    </section>
  </>;
}
