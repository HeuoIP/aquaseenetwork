import records from '@/content/heuo-archives.json';
import { brandedPlaygroundBrief } from '@/content/branded-playground-brief';
import { archivePath } from '@/content/themed-playgrounds';

export const archiveArticles = records.map(record => record.id === brandedPlaygroundBrief.id
  ? { ...record, title: brandedPlaygroundBrief.title }
  : record);
export const archivePageSize = 40;
export const archivePageCount = Math.ceil(archiveArticles.length / archivePageSize);

export function archivePagePath(page: number) {
  return page === 1 ? archivePath : archivePath + '/page-' + page;
}

export function archiveArticlePath(id: string) {
  return archivePath + '/' + id;
}

// These article pairs have identical bodies in both the legacy capture and the English archive.
const duplicateArticles = new Map([
  ['506', '507'],
  ['463', '464'],
  ['430', '431'],
  ['253', '254'],
]);

export function originalArchiveEntry(id: string) {
  return duplicateArticles.get(id);
}

export function englishArchiveAlternates(url: string) {
  return { en: url, 'x-default': url };
}
