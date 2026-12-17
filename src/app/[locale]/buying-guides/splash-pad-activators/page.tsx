import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { GuideMarkdown } from '@/components/seo/GuideMarkdown';
import { JsonLd } from '@/components/site/JsonLd';
import { SITE_ORIGIN } from '@/lib/metadata';
import { guideHeadings } from '@/lib/guide-markdown';
import { activatorGuide, activatorPublishedAt } from '@/content/seo/activator-guide';

const title = 'Splash Pad Activators';
const description = 'Check splash pad activator compatibility, compare replacement quotes and test how two zones respond before you sign off on the controls.';
const url = SITE_ORIGIN + '/buying-guides/splash-pad-activators';
const seoTitle = title + ' for Existing Controllers | AQUASEE';
const headings = guideHeadings(activatorGuide).filter(h => h.level === 2);
const labels = ['Controller compatibility', 'Bid comparison', 'Two-zone test', 'Buyer questions', 'Quote request'];

export const dynamicParams = false;
export function generateStaticParams() { return [{ locale: 'en' }]; }
export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN), title: { absolute: seoTitle }, description,
  alternates: { canonical: url, languages: { en: url, 'x-default': url } }, robots: { index: true, follow: true },
  openGraph: { type: 'article', url, title: seoTitle, description, publishedTime: activatorPublishedAt },
  twitter: { card: 'summary', title: seoTitle, description },
};

export default async function ActivatorGuide({ params }: { params: Promise<{ locale: string }> }) {
  if ((await params).locale !== 'en') notFound();
  return <div id="activator-review">
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'Article', headline: title, description, inLanguage: 'en',
      mainEntityOfPage: url, datePublished: activatorPublishedAt, author: { '@type': 'Organization', name: 'AQUASEE', url: SITE_ORIGIN + '/about' }
    }} />
    <JsonLd data={{
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN },
        { '@type': 'ListItem', position: 2, name: 'Buying Guides', item: SITE_ORIGIN + '/buying-guides' },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ]
    }} />
    <header className="bg-ink pt-[4.5rem] text-paper">
      <div className="shell grid items-center gap-7 py-10 sm:py-16 lg:grid-cols-[1.85fr_1fr]">
        <div>
          <div className="flex flex-wrap gap-3 font-mono text-xs uppercase tracking-widest text-aqua"><Link className="underline underline-offset-4" href="/buying-guides">Buying Guides</Link> / Splash Play</div>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,5.5vw,5rem)] leading-tight text-on-dark-strong">{title}</h1>
          <p className="mt-3 max-w-xl text-lg leading-relaxed text-on-dark">{description}</p>
          <p className="mt-6 text-sm text-on-dark">Prepared by Nora for AQUASEE with AI assistance.</p>
        </div>
        <nav aria-label="On this page" className="border-t border-aqua">
          {headings.map((h,i)=><a key={h.id} href={'#'+h.id} className="flex gap-5 border-b border-white/20 py-3 text-sm hover:text-aqua"><span className="font-mono text-aqua">0{i+1}</span>{labels[i]}</a>)}
        </nav>
      </div>
    </header>
    <div className="shell grid items-start gap-10 py-12 lg:grid-cols-[1.85fr_1fr] lg:py-16">
      <article className="min-w-0 max-w-3xl [overflow-wrap:anywhere] [&_table]:min-w-0 [&_th]:min-w-0 [&_th:first-child]:w-[30%] [&_th]:px-2 [&_td]:px-2 sm:[&_th]:px-4 sm:[&_td]:px-4 [&_ol]:bg-accent-tint [&_ol]:p-6 [&_ol]:pl-10 [&_ol]:text-ink [&_h2]:scroll-mt-28">
        <GuideMarkdown markdown={activatorGuide} />
      </article>
      <aside className="border-t-2 border-accent bg-sand p-6 lg:sticky lg:top-28">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">Site checklist</p>
        <p className="mt-4 font-display text-3xl text-ink">Before you ask for a price</p>
        <p className="mt-3 text-sm text-body">Tick the records you have on hand. Checks last until you reload this page.</p>
        {['Post model and label photo', 'Controller model and input list', 'Plan showing each spray zone', 'Expected response to a second touch'].map(item =>
          <label key={item} className="flex cursor-pointer items-center gap-3 border-b border-line-2 py-4 text-sm text-ink"><input type="checkbox" className="size-5 shrink-0 accent-accent" />{item}</label>)}
        <a className="mt-5 inline-block font-medium text-accent underline underline-offset-4" href={'#'+headings[4].id}>Review the quote request</a>
      </aside>
    </div>
  </div>;
}
