import { DocumentLibraryPage } from '@/components/DocumentLibraryPage';
import { getDocumentLibrary, pageMetadata } from '@/lib/content';

export const generateMetadata = () => pageMetadata('bylawsPage');

export default async function BylawsPage() {
  return <DocumentLibraryPage library={await getDocumentLibrary('bylawsPage')} />;
}
