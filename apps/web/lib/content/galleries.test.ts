import { describe, expect, it, vi } from 'vitest';
import { galleryImages, groupAlbums } from './galleries';

vi.mock('../sanity/live', () => ({}));
vi.mock('../sanity/fetchStatic', () => ({}));
vi.mock('../sanity/queries', () => ({}));

describe('year galleries', () => {
  it('sorts newest first and counts each image only once within a year', () => {
    expect(
      groupAlbums([
        { year: 2022, photos: ['a', 'b', 'b'], cover: 'first' },
        { year: 2024, photos: null, cover: null },
        { year: 2022, photos: ['b', 'c', null], cover: 'second' },
      ]),
    ).toEqual([
      { year: 2024, imageCount: 0, covers: [] },
      { year: 2022, imageCount: 3, covers: ['first', 'second'] },
    ]);
  });

  it('combines albums, keeps captions and skips broken assets', () => {
    const album = { title: 'Picnic', date: null, description: null };
    const image = {
      _key: 'a',
      url: 'first',
      alt: null,
      caption: 'Lunch',
      width: 10,
      height: 15,
      lqip: null,
    };
    const photos = galleryImages([
      { ...album, images: [image, { ...image, url: null }] },
      { ...album, images: [image, { ...image, url: 'second', alt: 'Group photo' }] },
    ]);
    expect(photos).toMatchObject([
      { src: 'first', alt: 'Picnic', caption: 'Lunch' },
      { src: 'second', alt: 'Group photo' },
    ]);
  });
});
