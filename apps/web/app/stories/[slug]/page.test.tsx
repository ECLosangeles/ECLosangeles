import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it, vi } from 'vitest';
import StoryPage from './page';

const findStory = vi.hoisted(() => vi.fn());
vi.mock('@/lib/content/stories', () => ({ findStoryBySlug: findStory }));
vi.mock('@/lib/content/pages', () => ({ getPage: async () => ({ eyebrow: 'Stories' }) }));

it('renders the editor’s full story when enabled', async () => {
  findStory.mockResolvedValue({
    title: 'Event recap',
    body: [
      {
        _type: 'block',
        _key: 'a',
        style: 'normal',
        children: [{ _type: 'span', _key: 's', text: 'Published text', marks: [] }],
      },
    ],
  });
  const html = renderToStaticMarkup(
    await StoryPage({ params: Promise.resolve({ slug: 'event-recap' }) }),
  );
  expect(html).toContain('<p>Published text</p>');
  expect(html).toContain('href="/stories"');
});

it('returns a 404 when a story has no public body', async () => {
  findStory.mockResolvedValue(null);
  await expect(StoryPage({ params: Promise.resolve({ slug: 'unavailable' }) })).rejects.toThrow(
    /404/,
  );
});
