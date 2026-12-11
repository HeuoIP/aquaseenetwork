import Image from 'next/image';
import Link from 'next/link';
import portfolio from '@/content/themed-playground-portfolio.json';
import { PlaygroundWatermark } from '@/components/themed/PlaygroundWatermark';
import { JsonLd } from '@/components/site/JsonLd';
import { archivePath, themeGallery, themeHero, themePath } from '@/content/themed-playgrounds';
import { slideGuide, isSlideGuidePublished } from '@/content/seo/stainless-slide-guide';
import { climbingGuide, isClimbingGuidePublished } from '@/content/seo/climbing-guide';
import { mistingGuide, isMistingGuidePublished } from '@/content/seo/misting-guide';
import { SITE_ORIGIN } from '@/lib/metadata';

const copy = {
  en: {
    title: 'Themed Adventure Playgrounds',
    intro: 'Build an outdoor playground around a story children can explore. Climb a tower, cross a rope bridge, slide back to the ground or discover a quieter route through the landscape.',
    gallery: 'Playground themes',
    planning: 'What to agree before designing',
    points: ['The story, intended ages and the places children can enter, cross and leave.',
      'How the play route fits existing trees, slopes, entrances and caregiver sightlines.',
      'Shade where users gather, with optional mist where climate and site operation support it.'],
    action: 'Discuss your playground project',
    library: 'Playground article archive',
    libraryIntro: 'Explore archived articles on outdoor play, planning, equipment and maintenance.',
    libraryAction: 'Browse the English archive',
  },
};

export function ThemedPlaygroundSection() {
  const t = copy.en;
  const hero = themeHero;
  const url = SITE_ORIGIN + themePath;
  const guides = [
    { visible: isSlideGuidePublished(), href: slideGuide.path, label: 'Stainless steel playground slides' },
    { visible: isClimbingGuidePublished(), href: climbingGuide.path, label: 'Playground climbing nets' },
    { visible: isMistingGuidePublished(), href: mistingGuide.path, label: 'Misting playground planning' },
  ].filter(guide => guide.visible);
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: t.title, description: t.intro, url, inLanguage: 'en' }} />
    <section className="bg-ink pt-[4.5rem] text-paper">
      <div className="shell grid items-center gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-20">
        <div>
          <p className="eyebrow text-aqua">Cool Playgrounds</p>
          <h1 className="mt-6 font-display text-[clamp(2.8rem,5.25vw,5.75rem)] leading-[1.04] text-on-dark-strong">{t.title}</h1>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-on-dark">{t.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link className="inline-block bg-aqua px-5 py-3 font-medium text-ink" href="/inquiry/business">{t.action} →</Link>
          </div>
        </div>
        <figure className="relative min-w-0 overflow-hidden bg-sand">
          <Image src={hero.src} alt={hero.altEn} width={hero.width} height={hero.height} priority sizes="(min-width: 1024px) 55vw, 100vw" className="block h-auto w-full" />
          <PlaygroundWatermark />
          <figcaption className="bg-sand px-4 py-2 text-xs leading-relaxed text-body">{hero.title} · {hero.disclosure}</figcaption>
        </figure>
      </div>
    </section>
    <section className="bg-paper py-12 sm:py-16">
      <div className="shell">
        <h2 className="text-title">{t.gallery}</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {themeGallery.map(img => <figure className="min-w-0 overflow-hidden border border-line" key={img.src}>
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Image src={img.src} alt={img.altEn} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={'trimTopInGallery' in img && img.trimTopInGallery ? 'origin-bottom scale-[1.18] object-cover' : 'object-cover'} />
              <PlaygroundWatermark />
            </div>
            <figcaption className="space-y-1 p-4 leading-relaxed text-body">
              <p className="font-semibold text-ink">{img.title}</p>
              <p className="text-sm">{img.captionEn}</p>
              <p className="text-xs text-muted">{img.disclosure}</p>
            </figcaption>
          </figure>)}
        </div>
      </div>
    </section>
    <section className="bg-paper pb-14" aria-labelledby="playground-portfolio">
      <div className="shell">
        <h2 id="playground-portfolio" className="text-title">Playground design archive</h2>
        <p className="mt-3 max-w-prose text-body">Open a project to see more views from the original catalogue.</p>
        <div className="mt-6 divide-y divide-line border-y border-line">
          {portfolio.map(group => <details key={group.title}>
            <summary className="cursor-pointer px-2 py-4 font-medium text-ink hover:text-accent">
              {group.title} <span className="ml-2 text-sm font-normal text-muted">{group.images.length} views</span>
            </summary>
            <div className="grid gap-5 pb-6 sm:grid-cols-2 xl:grid-cols-3">
              {group.images.map(img => <figure className="min-w-0 overflow-hidden border border-line" key={img.src}>
                <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                  <Image src={img.src} alt={img.altEn} fill loading="lazy"
                    sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={'trimTopInGallery' in img && img.trimTopInGallery ? 'origin-bottom scale-[1.18] object-cover' : 'object-contain'} />
                  <PlaygroundWatermark />
                </div>
                <figcaption className="space-y-1 p-3 text-sm leading-relaxed text-body">
                  <p className="font-medium text-ink">{img.captionEn}</p>
                  <p className="text-xs text-muted">{img.disclosure}</p>
                </figcaption>
              </figure>)}
            </div>
          </details>)}
        </div>
      </div>
    </section>
    <section className="bg-sand py-12 sm:py-16">
      <div className="shell grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-title">{t.planning}</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-body">
            {t.points.map(point => <li key={point}>{point}</li>)}
          </ol>
        </div>
        <div className="border-l-2 border-accent bg-paper p-6">
          <h2 className="text-2xl text-ink">{t.library}</h2>
          <p className="mt-3 leading-relaxed text-body">{t.libraryIntro}</p>
          <Link className="mt-5 inline-block text-accent underline underline-offset-4" href={archivePath}>{t.libraryAction} →</Link>
        </div>
      </div>
    </section>
    {guides.length > 0 && <section className="bg-paper py-12 sm:py-16">
      <div className="shell">
        <h2 className="text-title">Procurement guides</h2>
        <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
          {guides.map(guide => <li key={guide.href}>
            <Link className="text-accent underline underline-offset-4" href={guide.href}>{guide.label}</Link>
          </li>)}
        </ul>
      </div>
    </section>}
  </>;
}
