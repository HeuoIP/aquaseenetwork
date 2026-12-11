import type { ProductCategoryDefinition } from '@/content/types';
import images from '@/content/themed-playground-images.json';

export const themePath = '/collections/compact-water-parks';
export const themeSlug = 'compact-water-parks';
export const themeSeoTitle = 'Themed Playgrounds for Parks & Resorts | AQUASEE';
export const themeDescription = 'Explore themed playground concepts for parks and resorts. Compare climbing routes, rope bridges and slides, and use buying guides to plan your project.';
export const archivePath = themePath + '/articles';
export const themeHero = images['bamboo-tower-playground'];
export const themeHomeDetail = images['forest-climbing-court'];
export const themeGallery = [
  images['conch-shell-playground'],
  images['timber-ship-playground'],
  images['crescent-garden-playground'],
  themeHomeDetail,
  images['lantern-grove-playground'],
  images['canyon-commons-playground'],
];

export function themeCard(category: ProductCategoryDefinition): ProductCategoryDefinition {
  if (category.slug !== themeSlug) return category;
  return {
    ...category,
    name: 'Themed Adventure Playgrounds',
    shortName: 'Themed Playgrounds',
    summary: 'Outdoor play spaces built around a story, with climbing, rope crossings and slides.',
    scopeNote: 'Layouts are developed around the landscape, intended ages, shade and optional mist where suitable.',
    image: { src: themeHero.src, alt: themeHero.altEn, kind: 'illustration' },
  };
}
