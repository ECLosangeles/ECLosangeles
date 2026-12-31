import { defineQuery } from 'next-sanity';

/**
 * The home page document.
 *
 * Loaded by its fixed id rather than `*[_type == "homePage"][0]`. The dataset
 * still holds retired documents of the same type (see `studio-eclosangeles/legacy/`),
 * and an unanchored query could serve one of those at random.
 *
 * Images resolve to a URL and dimensions here so pages don't each rebuild the
 * same asset plumbing; `asset->` follows the reference to the asset document.
 */
export const HOME_PAGE_QUERY = defineQuery(`
  *[_type == "homePage" && _id == "homePage"][0]{
    hero{
      tagline,
      title,
      titleEmphasis,
      lead,
      ctas[]{label, href},
      photo{alt, asset, crop, hotspot}
    },
    mission{eyebrow, statement, tagline},
    visionStatement{eyebrow, statement, tagline},
    programs{eyebrow, showEyebrow, title, allLabel, cardLabel},
    values{
      eyebrow,
      showEyebrow,
      title,
      items[]{order, name, description, icon{asset, crop, hotspot}}
    },
    events{
      eyebrow,
      title,
      description,
      allEventsLabel,
      href,
      flyers[]{
        href,
        image{
          alt,
          "url": asset->url,
          "width": asset->metadata.dimensions.width,
          "height": asset->metadata.dimensions.height
        }
      }
    },
    knowYourRights{
      eyebrow,
      title,
      description,
      videos[]{title, url}
    },
    membership{eyebrow, title, description, href, joinLabel, badge, cadence, tiers[]{label, annualDues}}
  }
`);

/** Programs, in display order. Used by the nav, the home grid and /programs. */
export const PROGRAMS_QUERY = defineQuery(`
  *[_type == "program" && defined(slug.current)] | order(order asc){
    "slug": slug.current,
    title,
    order,
    tone,
    summary,
    // The raw image (asset reference, crop and hotspot) rather than a URL, so
    // the card can ask the CDN for a crop centred on the editor's hotspot.
    image{alt, asset, crop, hotspot},
    body,
    helpsWith,
    whatToBring,
    walkInClinic{schedule, address, bookingUrl},
    useHomeVideos,
    videos[]{title, url}
  }
`);

/** A single program's detail page. */
export const PROGRAM_QUERY = defineQuery(`
  *[_type == "program" && slug.current == $slug][0]{
    "slug": slug.current,
    title,
    tone,
    summary,
    image{alt, asset, crop, hotspot},
    body,
    helpsWith,
    whatToBring,
    walkInClinic{schedule, address, bookingUrl},
    useHomeVideos,
    videos[]{title, url}
  }
`);

export const BOARD_PAGE_QUERY = defineQuery(`
  *[_type == "boardPage" && _id == "boardPage"][0]{
    title, intro, members[]{_key, name, role, bio, photo{asset, crop, hotspot}}
  }
`);

export const MEDIA_GALLERY_QUERY = defineQuery(`
  *[_type == "mediaGallery" && _id == "mediaGallery"][0]{
    title, intro, videosTitle, videosIntro, videos[]{_key, title, url}
  }
`);

// All four original albums predate the required year field and belong to 2022.
// publishedAt was only a sort key, including a placeholder date for the marathon.
export const GALLERY_YEARS_QUERY = defineQuery(`
  *[_type == "eventGallery"]{"year": coalesce(year, 2022), "slug": slug.current}
`);

export const EVENT_GALLERIES_QUERY = defineQuery(`
  *[_type == "eventGallery"] | order(publishedAt desc){
    "year": coalesce(year, 2022),
    "photos": images[].asset._ref,
    "cover": cover.asset._ref
  }
`);

export const EVENT_GALLERY_QUERY = defineQuery(`
  *[_type == "eventGallery" && (coalesce(year, 2022) == $year || slug.current == $slug)]
    | order(publishedAt desc){
    title,
    date,
    description,
    images[]{
      _key,
      alt,
      caption,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height,
      "lqip": asset->metadata.lqip
    }
  }
`);

/**
 * Slugs only, for `generateStaticParams`. Enumerating routes does not need the
 * whole document, and this runs at build time for every route.
 */
export const PROGRAM_SLUGS_QUERY = defineQuery(`
  *[_type == "program" && defined(slug.current)].slug.current
`);

export const STORIES_QUERY = defineQuery(`
  *[_type == "story" && defined(slug.current)] | order(publishedAt desc){
    "slug": slug.current,
    title,
    excerpt,
    "hasBody": showFullStory == true && count(body) > 0,
    publishedAt,
    authorName
  }
`);

export const STORY_QUERY = defineQuery(`
  *[_type == "story" && slug.current == $slug && showFullStory == true && count(body) > 0][0]{
    title, excerpt, authorName, publishedAt, body,
    coverImage{asset, crop, hotspot, alt}
  }
`);

// Each singleton uses its type as the document id. Keep the original source
// paths for Presentation and resolve the uploaded PDF URLs in the same read.
export const PAGE_QUERY = defineQuery(`
  *[_type == $id && _id == $id][0]{
    "page": @,
    "documents": documents[]{_key, title, href, "url": file.asset->url}
  }
`);
