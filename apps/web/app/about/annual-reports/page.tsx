import { DocumentLibraryPage } from '@/components/DocumentLibraryPage';
import { getDocumentLibrary, pageMetadata } from '@/lib/content';

export const generateMetadata = () => pageMetadata('annualReportsPage');

export default async function AnnualReportsPage() {
  return <DocumentLibraryPage library={await getDocumentLibrary('annualReportsPage')} />;
}
