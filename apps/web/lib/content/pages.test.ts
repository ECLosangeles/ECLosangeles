import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  initialDocuments,
  initialPage,
  pageDefaults,
  type PageId,
} from '@eclosangeles/content-schema';
import { getDocumentLibrary } from './documents';
import { getContact, insertContact } from './contact';
import { getHistory, getPage, pageLink, pageMetadata } from './pages';

const fetchPage = vi.hoisted(() => vi.fn());
vi.mock('../sanity/live', () => ({ sanityFetch: fetchPage }));
vi.mock('../sanity/queries', () => ({ PAGE_QUERY: 'page' }));

beforeEach(() => fetchPage.mockReset());

describe('Sanity page editing', () => {
  it.each(Object.keys(pageDefaults) as PageId[])(
    'keeps %s usable before and after publication',
    async (id) => {
      fetchPage.mockResolvedValue({ data: null });
      expect(await getPage(id)).toEqual(pageDefaults[id]);
      fetchPage.mockResolvedValue({
        data: { page: { ...initialPage(id), title: 'Edited title' } },
      });
      expect(await getPage(id)).toEqual({ ...pageDefaults[id], title: 'Edited title' });
      expect(fetchPage).toHaveBeenCalledWith({ query: 'page', params: { id } });
    },
  );

  it('shares edited contact details and creates a working telephone link', async () => {
    fetchPage.mockResolvedValue({
      data: { page: { phone: '(213) 555-0100', street: 'New office', email: 'test@example.org' } },
    });
    const contact = await getContact();
    expect(contact.phoneHref).toBe('tel:+12135550100');
    expect(insertContact('{phone} / {email} / {street}', contact)).toBe(
      '(213) 555-0100 / test@example.org / New office',
    );
    expect((await pageMetadata('contactPage')).description).toContain('New office');
  });

  it('keeps the current history and respects removed milestones and optional links', async () => {
    fetchPage.mockResolvedValue({ data: null });
    expect((await getHistory()).timeline.at(-1)?.body).toContain('Four program areas');
    fetchPage.mockResolvedValue({
      data: { page: { _type: 'aboutPage', paragraphs: ['Updated'] } },
    });
    expect(await getHistory()).toEqual({ paragraphs: ['Updated'], timeline: [] });
    expect((await getPage('aboutPage')).readMoreHref).toBe('');
  });

  it('keeps original PDF links, prioritizes replacements and honors an empty library', async () => {
    fetchPage.mockResolvedValue({ data: null });
    expect((await getDocumentLibrary('annualReportsPage')).documents).toHaveLength(3);
    const url = 'https://cdn.sanity.io/files/b59x306d/production/new.pdf';
    const [first, second] = initialDocuments.bylawsPage;
    fetchPage.mockResolvedValue({
      data: {
        page: {},
        documents: [
          second,
          { ...first, url },
          { title: 'Incomplete' },
          { href: 'javascript:bad', title: 'Invalid' },
        ],
      },
    });
    expect((await getDocumentLibrary('bylawsPage')).documents.map((item) => item.href)).toEqual([
      second!.href,
      url,
    ]);
    fetchPage.mockResolvedValue({ data: { page: {}, documents: null } });
    expect((await getDocumentLibrary('financialsPage')).documents).toEqual([]);
  });

  it('keeps link destinations limited to site paths and HTTPS', () => {
    expect(pageLink('/about')).toBe('/about');
    expect(pageLink('https://example.org/signup')).toBe('https://example.org/signup');
    expect(pageLink('//example.org')).toBe('');
    expect(pageLink('javascript:bad')).toBe('');
  });
});
