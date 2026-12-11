import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArchiveIndex, libraryUrl } from '@/components/themed/ArchiveIndex';
import { englishArchiveAlternates } from '@/content/themed-playground-archive';
import { themeSlug } from '@/content/themed-playgrounds';
import { SITE_ORIGIN } from '@/lib/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: 'en', slug: themeSlug }];
}

export const metadata: Metadata = {
  title: { absolute: 'Playground Article Archive | AQUASEE' },
  description: 'Browse translated archive articles on themed playgrounds, outdoor playground equipment and site operation.',
  keywords: [],
  alternates: { canonical: SITE_ORIGIN + libraryUrl, languages: englishArchiveAlternates(SITE_ORIGIN + libraryUrl) },
  robots: { index: true, follow: true },
};

export default async function ArchiveHome({ params }: PageProps<'/[locale]/collections/[slug]/articles'>) {
  const { locale, slug } = await params;
  if (locale !== 'en' || slug !== themeSlug) notFound();
  return <ArchiveIndex page={1} />;
}
