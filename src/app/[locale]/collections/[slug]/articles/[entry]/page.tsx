import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArchiveFrame, ArchiveIndex, libraryUrl } from '@/components/themed/ArchiveIndex';
import { archiveArticlePath, archiveArticles, archivePageCount, archivePagePath, archivePageSize, englishArchiveAlternates, originalArchiveEntry } from '@/content/themed-playground-archive';
import { JsonLd } from '@/components/site/JsonLd';
import archiveSeo from '@/content/heuo-archive-seo.json';
import { brandedPlaygroundBrief } from '@/content/branded-playground-brief';
import { themePath, themeSlug } from '@/content/themed-playgrounds';
import { SITE_ORIGIN } from '@/lib/metadata';

export const dynamicParams = false;

type Props = PageProps<'/[locale]/collections/[slug]/articles/[entry]'>;
const seoById: Record<string, { title: string; description: string }> = archiveSeo;
const rowsById = new Map(archiveArticles.map(article => [article.id, article]));

function articleFields(id: string) {
  return id === brandedPlaygroundBrief.id ? brandedPlaygroundBrief : seoById[id];
}

export function generateStaticParams() {
  const pages = Array.from({ length: archivePageCount - 1 }, (_, index) => 'page-' + (index + 2));
  return [...archiveArticles.map(article => article.id), ...pages].map(entry => ({ locale: 'en', slug: themeSlug, entry }));
}

function showEntry(locale: string, slug: string, entry: string) {
  if (locale !== 'en' || slug !== themeSlug) notFound();
  if (/^page-[0-9]+$/.test(entry)) {
    const number = Number(entry.slice(5));
    if (number > 1 && number <= archivePageCount) return { kind: 'index', page: number } as const;
  }
  const article = rowsById.get(entry);
  if (article) return { kind: 'article', article } as const;
  notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug, entry } = await params;
  const current = showEntry(locale, slug, entry);
  const fields = current.kind === 'article' ? articleFields(current.article.id) : {
    title: 'Playground Article Archive, Page ' + current.page,
    description: 'Browse page ' + current.page + ' of the translated AQUASEE playground archive.',
  };
  const title = fields.title + ' | AQUASEE';
  const url = SITE_ORIGIN + libraryUrl + '/' + entry;
  const duplicate = current.kind === 'article' && Boolean(originalArchiveEntry(current.article.id));
  const image = {
    url: SITE_ORIGIN + '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'AQUASEE',
  };
  return {
    title: { absolute: title },
    description: fields.description,
    keywords: [],
    alternates: { canonical: url, languages: duplicate ? {} : englishArchiveAlternates(url) },
    robots: { index: !duplicate, follow: true },
    openGraph: {
      type: current.kind === 'article' ? 'article' : 'website',
      siteName: 'AQUASEE',
      locale: 'en',
      url,
      title,
      description: fields.description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: fields.description,
      images: [image.url],
    },
  };
}

export default async function ArchiveEntry({ params }: Props) {
  const { locale, slug, entry } = await params;
  const item = showEntry(locale, slug, entry);
  if (item.kind === 'index') return <ArchiveIndex page={item.page} />;
  const { article } = item;
  const revisedBrief = article.id === brandedPlaygroundBrief.id;
  const canonical = SITE_ORIGIN + libraryUrl + '/' + article.id;
  const breadcrumbs = [
    { name: 'Themed Adventure Playgrounds', item: SITE_ORIGIN + themePath },
    { name: 'Article archive', item: SITE_ORIGIN + libraryUrl },
    { name: article.title, item: canonical },
  ];
  const linkIndex = Math.floor(archiveArticles.findIndex(x => x.id === entry) / archivePageSize) + 1;
  const originalId = originalArchiveEntry(article.id);
  const originalDate = article.date.slice(0, 10);
  const note = revisedBrief ? `Adapted from a HEUO archive article published ${originalDate}`
    : article.date ? 'Archive translation · ' + originalDate : 'Archive translation';
  return <ArchiveFrame heading={article.title} intro={note}>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: article.title,
          description: articleFields(article.id).description,
          inLanguage: 'en',
          mainEntityOfPage: canonical,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: breadcrumbs.map((crumb, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            ...crumb,
          })),
        },
      ],
    }} />
    <article className="max-w-3xl">
      {originalId && <p className="mb-6 text-body">This is a duplicate in the historical archive. <Link className="text-accent underline underline-offset-4" href={archiveArticlePath(originalId)}>Read the primary entry</Link>.</p>}
      {revisedBrief ? (
        <>
          <p className="mb-7 leading-loose text-body">{brandedPlaygroundBrief.introduction}</p>
          {brandedPlaygroundBrief.questions.map(({ title, answer }) => (
            <section key={title} className="mb-7">
              <h2 className="font-display text-2xl text-ink">{title}</h2>
              <p className="mt-2 leading-loose text-body">{answer}</p>
            </section>
          ))}
          <p className="mb-7 leading-loose text-body">
            <Link className="text-accent underline underline-offset-4" href={themePath}>See the themed playground concepts</Link>
            {' or '}
            <Link className="text-accent underline underline-offset-4" href="/inquiry/business">share your project brief</Link>.
          </p>
        </>
      ) : article.paragraphs.map((text, index) => <p className="mb-5 whitespace-pre-wrap break-words leading-loose text-body" key={index}>{text}</p>)}
      {article.id === '46' && <p className="mb-5 text-body"><a className="text-accent underline underline-offset-4" href="https://www.sport.gov.cn/n315/n20001395/c24894661/content.html">Official plan and source notice</a></p>}
      {article.tags.length > 0 && <section aria-label="Translated archive keywords" className="mt-12 border-t border-line pt-5">
        <h2 className="text-sm font-semibold text-ink">Translated archive keywords</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {article.tags.map(tag => <li className="max-w-full break-words rounded-sm bg-sand px-2 py-1 text-sm text-body" key={tag}>{tag}</li>)}
        </ul>
      </section>}
      {!revisedBrief && <p className="mt-8 max-w-prose text-sm leading-relaxed text-muted">This English translation reflects the original publication period. Confirm specifications, prices, project scope and applicable requirements for your current project.</p>}
      <Link className="mt-6 inline-block text-accent underline underline-offset-4" href={archivePagePath(linkIndex)}>Back to the article archive</Link>
    </article>
  </ArchiveFrame>;
}
