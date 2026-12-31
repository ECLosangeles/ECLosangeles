import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import BoardPage from './page';

const fetchPage = vi.hoisted(() => vi.fn());
vi.mock('@/lib/sanity/live', () => ({ sanityFetch: fetchPage }));
vi.mock('@/lib/sanity/queries', () => ({ BOARD_PAGE_QUERY: 'board' }));

describe('board profiles', () => {
  it('shows the three supplied profiles until the first publish', async () => {
    fetchPage.mockResolvedValueOnce({ data: null });
    const markup = renderToStaticMarkup(await BoardPage());
    expect(markup).toContain('Hirout Dagnew');
    expect(markup).toContain('Messeret Yilma');
    expect(markup).toContain('Blaynesh Bezabih');
    expect(markup).not.toContain('<img');
  });

  it('respects a published empty list and never restores removed profiles', async () => {
    fetchPage.mockResolvedValueOnce({ data: { title: 'Our board', members: null } });
    expect(renderToStaticMarkup(await BoardPage())).not.toContain('<article');
  });
});
