import { ComingSoonPage } from '@/components/ComingSoonPage';
import { getContact, insertContact, getPage, pageMetadata, pageLink } from '@/lib/content';

export const generateMetadata = () => pageMetadata('volunteerPage');

export default async function VolunteerPage() {
  const [page, contact] = await Promise.all([getPage('volunteerPage'), getContact()]);
  return (
    <ComingSoonPage
      eyebrow={page.eyebrow}
      title={page.title}
      lead={page.lead}
      note={insertContact(page.note, contact)}
      actionLabel={page.actionLabel}
      actionHref={pageLink(page.actionHref)}
    />
  );
}
