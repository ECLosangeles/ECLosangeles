import type { Program, Value } from '@eclosangeles/content-schema';
import { membershipDetails } from './membership';
import { urlFor } from '../sanity/image';
import { getPrograms } from './programs';
import { HOME_PAGE_QUERY } from '../sanity/queries';
import type { HOME_PAGE_QUERY_RESULT } from '../sanity/sanity.types';
import { sanityFetch } from '../sanity/live';

/**
 * The home page content, read from Sanity.
 *
 * Every string here reaches the page carrying invisible stega metadata, which
 * is what lets the Studio's Presentation tool map rendered text back to the
 * field that produced it. Do not trim, slice, or re-case these values before
 * rendering — that corrupts the metadata and the click-to-edit overlay stops
 * finding the field.
 */
export interface HomePageContent {
  hero: {
    tagline: string;
    title: string;
    titleEmphasis: string;
    lead: string;
    imageSrc?: string;
    imageAlt?: string;
    ctas: ReadonlyArray<{ label: string; href: string }>;
  };
  /** Mission and vision, rotated through by the home page slider */
  statements: ReadonlyArray<{
    eyebrow: string;
    body: string;
    tagline: string;
  }>;
  programs: {
    eyebrow: string;
    title: string;
    allLabel?: string;
    cardLabel?: string;
    items: ReadonlyArray<Program>;
  };
  values: {
    eyebrow: string;
    title: string;
    items: ReadonlyArray<Value>;
  };
  events: {
    eyebrow: string;
    title: string;
    description: string;
    allEventsLabel: string;
    href: string;
    flyers: ReadonlyArray<{ imageSrc: string; imageAlt?: string; href?: string }>;
  };
  knowYourRights: {
    eyebrow?: string;
    title?: string;
    description?: string;
    videos: ReadonlyArray<{ title: string; url: string }>;
  };
  membership: ReturnType<typeof membershipDetails> & {
    eyebrow: string;
    title: string;
    description: string;
    href: string;
  };
}

/** Every CMS field is nullable, and the components want strings. */
const str = (value: string | null | undefined): string => value ?? '';

type CmsHomePage = NonNullable<HOME_PAGE_QUERY_RESULT>;

/**
 * Builds the mission/vision slider.
 *
 * A statement with no body is skipped: an empty slide is worse than one fewer.
 */
function toStatements(page: CmsHomePage): HomePageContent['statements'] {
  return [
    {
      eyebrow: str(page.mission?.eyebrow),
      body: str(page.mission?.statement),
      tagline: str(page.mission?.tagline),
    },
    {
      eyebrow: str(page.visionStatement?.eyebrow),
      body: str(page.visionStatement?.statement),
      tagline: str(page.visionStatement?.tagline),
    },
  ].filter((statement) => statement.body !== '');
}

/**
 * The illustrated disc for each value, by its position in the list of eight.
 * Theme artwork, kept in the repo rather than the CMS.
 */
const VALUE_ICONS: ReadonlyArray<string> = [
  '/brand/values-icons/01-inclusiveness.svg',
  '/brand/values-icons/02-diversity.svg',
  '/brand/values-icons/03-transparency.svg',
  '/brand/values-icons/04-accountability.svg',
  '/brand/values-icons/05-intergenerational-interaction.svg',
  '/brand/values-icons/06-community-responsiveness.svg',
  '/brand/values-icons/07-servant-leadership.svg',
  '/brand/values-icons/08-teamwork.svg',
];

function toValues(page: CmsHomePage): ReadonlyArray<Value> {
  const items = page.values?.items ?? [];

  return items
    .filter((item) => item.name)
    .map((item, index) => {
      // The original artwork stays with its value when an editor drags it.
      const order = item.order ?? index + 1;
      const iconSrc = item.icon?.asset
        ? urlFor(item.icon).width(500).height(524).fit('crop').url()
        : VALUE_ICONS[order - 1];

      return {
        order,
        name: str(item.name),
        description: str(item.description),
        ...(iconSrc ? { iconSrc } : {}),
      };
    });
}

function toFlyers(page: CmsHomePage): HomePageContent['events']['flyers'] {
  const flyers = page.events?.flyers ?? [];

  return flyers
    .filter((flyer) => flyer.image?.url)
    .map((flyer) => ({
      imageSrc: flyer.image!.url!,
      imageAlt: str(flyer.image?.alt),
      ...(flyer.href ? { href: flyer.href } : {}),
    }));
}

function toHomePageContent(page: CmsHomePage, programs: ReadonlyArray<Program>): HomePageContent {
  return {
    hero: {
      tagline: str(page.hero?.tagline),
      title: str(page.hero?.title),
      titleEmphasis: str(page.hero?.titleEmphasis),
      lead: str(page.hero?.lead),
      ...(page.hero?.photo?.asset
        ? {
            imageSrc: urlFor(page.hero.photo).width(1266).height(842).fit('crop').url(),
            imageAlt: str(page.hero.photo.alt),
          }
        : {}),
      ctas: (page.hero?.ctas ?? [])
        .filter((cta) => cta.label && cta.href)
        .map((cta) => ({ label: cta.label!, href: cta.href! })),
    },
    statements: toStatements(page),
    programs: {
      eyebrow: page.programs?.showEyebrow ? str(page.programs.eyebrow) : '',
      title: str(page.programs?.title),
      allLabel: page.programs?.allLabel ?? undefined,
      cardLabel: page.programs?.cardLabel ?? undefined,
      items: programs,
    },
    values: {
      eyebrow: page.values?.showEyebrow ? str(page.values.eyebrow) : '',
      title: str(page.values?.title),
      items: toValues(page),
    },
    events: {
      eyebrow: str(page.events?.eyebrow),
      title: str(page.events?.title),
      description: str(page.events?.description),
      allEventsLabel: str(page.events?.allEventsLabel),
      href: str(page.events?.href),
      flyers: toFlyers(page),
    },
    knowYourRights: {
      title: page.knowYourRights?.title ?? undefined,
      eyebrow: page.knowYourRights?.eyebrow ?? undefined,
      description: page.knowYourRights?.description ?? undefined,
      videos: (page.knowYourRights?.videos ?? [])
        .filter((video) => video.title && video.url)
        .map((video) => ({ title: video.title!, url: video.url! })),
    },
    membership: {
      ...membershipDetails(page.membership),
      eyebrow: str(page.membership?.eyebrow),
      title: str(page.membership?.title),
      description: str(page.membership?.description),
      href: str(page.membership?.href),
    },
  };
}

/**
 * Loads the home page. Throws if the document is missing, rather than rendering
 * a silently empty page — a blank home page in production is worse than a loud
 * build failure. Run `npm run migrate:homepage` in the Studio if this fires.
 */
export async function getHomePageContent(): Promise<HomePageContent> {
  const [{ data }, programs] = await Promise.all([
    sanityFetch({ query: HOME_PAGE_QUERY }),
    getPrograms(),
  ]);

  if (!data) {
    throw new Error(
      'No "homePage" document found in Sanity. Run `npm run migrate:homepage` in studio-eclosangeles.',
    );
  }

  return toHomePageContent(data, programs);
}

export async function getMembershipDetails(metadataOnly = false) {
  const { data }: { data: HOME_PAGE_QUERY_RESULT } = await sanityFetch({
    query: HOME_PAGE_QUERY,
    ...(metadataOnly ? { stega: false } : {}),
  });
  return {
    ...membershipDetails(data?.membership ?? null),
    title: data?.membership?.title ?? undefined,
    eyebrow: data?.membership?.eyebrow ?? undefined,
    description: data?.membership?.description ?? undefined,
  };
}

export interface AboutContent {
  mission: string;
  vision: string;
  values: HomePageContent['values'];
}

/**
 * The mission, vision and values for /about.
 *
 * Read from the home page document on purpose: these are ECLA's official
 * statements, and keeping one copy in the CMS is what stops the two pages
 * drifting apart. Edit them under Home Page in the Studio.
 */
export async function getAboutContent(): Promise<AboutContent> {
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY });

  if (!data) {
    throw new Error(
      'No "homePage" document found in Sanity. Run `npm run migrate:homepage` in studio-eclosangeles.',
    );
  }

  return {
    mission: str(data.mission?.statement),
    vision: str(data.visionStatement?.statement),
    values: {
      eyebrow: str(data.values?.eyebrow),
      title: str(data.values?.title),
      items: toValues(data),
    },
  };
}

/** The programs section heading plus its cards, for the /programs index. */
export async function getProgramsContent(): Promise<HomePageContent['programs']> {
  const [{ data }, programs] = await Promise.all([
    sanityFetch({ query: HOME_PAGE_QUERY }),
    getPrograms(),
  ]);

  return {
    eyebrow: str(data?.programs?.eyebrow),
    title: str(data?.programs?.title),
    cardLabel: data?.programs?.cardLabel ?? undefined,
    items: programs,
  };
}
