import { DocumentLibraryPage } from '@/components/DocumentLibraryPage';
import { getDocumentLibrary, pageMetadata } from '@/lib/content';

export const generateMetadata = () => pageMetadata('financialsPage');

export default async function FinancialsPage() {
  return <DocumentLibraryPage library={await getDocumentLibrary('financialsPage')} />;
}
