import { initialDocuments, type LibraryId } from '@eclosangeles/content-schema';
import { stegaClean } from 'next-sanity';
import { getPage, getPageRecord } from './pages';

export interface DocumentEntry {
  _key: string;
  title: string;
  href: string;
}

export interface DocumentLibrary {
  eyebrow: string;
  title: string;
  openLabel: string;
  emptyMessage: string;
  documents: ReadonlyArray<DocumentEntry>;
}

export async function getDocumentLibrary(id: LibraryId): Promise<DocumentLibrary> {
  const [copy, record] = await Promise.all([getPage(id), getPageRecord(id)]);
  if (!record) return { ...copy, documents: initialDocuments[id] };

  // Keep the nine original PDF URLs working. A new upload takes precedence.
  const documents = (record.documents ?? []).flatMap(({ _key, title, href, url }) => {
    const path = stegaClean(url || href || '');
    if (
      !title ||
      !/^(?:\/documents\/|https:\/\/cdn\.sanity\.io\/files\/)[\w./-]+\.pdf$/i.test(path)
    )
      return [];
    return [{ _key, title, href: path }];
  });
  return { ...copy, documents };
}
