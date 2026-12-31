import { expect, it, vi } from 'vitest';
import { getHomePageContent, getMembershipDetails } from './home';

const fetchPage = vi.hoisted(() => vi.fn());
vi.mock('../sanity/live', () => ({ sanityFetch: fetchPage }));
vi.mock('../sanity/queries', () => ({ HOME_PAGE_QUERY: 'home' }));
vi.mock('./programs', () => ({ getPrograms: async () => [] }));

it('retains the existing rates and design when optional fields are empty', async () => {
  fetchPage.mockResolvedValue({ data: {} });
  const home = await getHomePageContent();
  expect(home.hero.imageSrc).toBeUndefined();
  expect(home.membership.tiers.map(({ price }) => price)).toEqual(['$120', '$60']);
});

it('uses CMS photo, headings and dues without changing the payment form', async () => {
  fetchPage.mockResolvedValue({
    data: {
      hero: {
        photo: {
          asset: { _ref: 'image-0123456789abcdef0123456789abcdef01234567-1800x1200-jpg' },
          alt: 'Group portrait',
        },
      },
      programs: { showEyebrow: true, eyebrow: 'What we do' },
      knowYourRights: { title: 'Resources' },
      membership: { tiers: [{ label: 'Regular', annualDues: 150 }] },
    },
  });
  const home = await getHomePageContent();
  expect(home.hero.imageSrc).toContain('cdn.sanity.io');
  expect(home.hero.imageAlt).toBe('Group portrait');
  expect(home.programs.eyebrow).toBe('What we do');
  expect(home.knowYourRights.title).toBe('Resources');
  expect(home.membership.tiers).toEqual([{ label: 'Regular', price: '$150' }]);
  expect((await getMembershipDetails()).tiers).toEqual(home.membership.tiers);
});
