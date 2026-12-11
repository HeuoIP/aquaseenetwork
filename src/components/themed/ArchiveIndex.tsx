import Link from 'next/link';
import { type ReactNode } from 'react';
import { JsonLd } from '@/components/site/JsonLd';
import { SITE_ORIGIN } from '@/lib/metadata';
import { archiveArticlePath, archiveArticles, archivePageCount, archivePagePath, archivePageSize } from '@/content/themed-playground-archive';
import { archivePath, themePath } from '@/content/themed-playgrounds';

export const libraryUrl = archivePath;
const topicUrl = themePath;

export function ArchiveFrame({ heading, intro, children }: { heading: string; intro?: string; children: ReactNode }) {
  return <>
    <section className="bg-ink pt-[4.5rem] text-paper">
      <div className="shell py-12 sm:py-16">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm text-on-dark">
          <Link href={topicUrl}>Themed Adventure Playgrounds</Link><span aria-hidden="true">/</span><Link href={libraryUrl}>Article archive</Link>
        </nav>
        <h1 className="mt-6 max-w-5xl break-words font-display text-[clamp(2.1rem,4.5vw,4.5rem)] leading-tight text-on-dark-strong">{heading}</h1>
        {intro && <p className="mt-5 max-w-3xl leading-loose text-on-dark">{intro}</p>}
      </div>
    </section>
    <section className="bg-paper py-10 sm:py-14"><div className="shell">{children}</div></section>
  </>;
}

export function ArchiveIndex({ page }: { page: number }) {
  const rows = archiveArticles.slice((page - 1) * archivePageSize, page * archivePageSize);
  return <ArchiveFrame heading="Playground Article Archive" intro={'Browse '+archiveArticles.length+' translated archive entries on outdoor play, equipment and site planning.'}>
    <JsonLd data={{
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: page === 1 ? 'Playground Article Archive' : 'Playground Article Archive, Page ' + page,
      url: SITE_ORIGIN + archivePagePath(page),
      inLanguage: 'en',
    }} />
    <nav aria-label="Archive pages" className="mb-6 flex flex-wrap gap-2">
      {Array.from({ length: archivePageCount }, (_, i) => i + 1).map(n => (
        <Link href={archivePagePath(n)} key={n} aria-current={page === n ? 'page' : undefined} aria-label={'Page '+n}
          className={'inline-flex min-h-10 min-w-10 items-center justify-center border border-line px-2 text-sm ' + (page === n ? 'bg-ink text-paper' : 'text-accent')}>
          {n}
        </Link>
      ))}
    </nav>
    <ol className="grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-2" start={(page - 1) * archivePageSize + 1}>
      {rows.map(row => <li className="min-w-0 bg-paper p-5" key={row.id}>
        <Link prefetch={false} href={archiveArticlePath(row.id)} className="block break-words text-lg font-medium leading-relaxed text-ink hover:text-accent">{row.title}</Link>
        {row.date && <p className="mt-2 text-sm text-muted">{row.date.slice(0, 10)}</p>}
      </li>)}
    </ol>
  </ArchiveFrame>;
}
