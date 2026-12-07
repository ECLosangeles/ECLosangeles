import {
  EventsRail,
  Hero,
  KnowYourRights,
  MembershipBlock,
  MissionBlock,
  ProgramGrid,
  ValuesBlock,
  ValuesStrip,
} from '@eclosangeles/ui';
import { MEMBERSHIP_CARDS, getHomePageContent } from '@/lib/content';

export default async function HomePage() {
  const { hero, statements, programs, values, events, knowYourRights, membership } =
    await getHomePageContent();

  // Left out on purpose, to match the home page design: the hero's CMS image and
  // welcome chip (the hero frames a fixed photo instead), and the eyebrows over
  // Programs and Values (those run under their headings alone). /about still
  // shows the values eyebrow.
  return (
    <>
      <Hero
        tagline={hero.tagline}
        title={hero.title}
        titleEmphasis={hero.titleEmphasis}
        lead={hero.lead}
        ctas={hero.ctas}
      />
      <MissionBlock statements={statements} />
      <ProgramGrid programs={programs.items} title={programs.title} />
      <ValuesStrip names={values.items.map((value) => value.name)} />
      <ValuesBlock values={values.items} title={values.title} />
      <EventsRail
        flyers={events.flyers}
        eyebrow={events.eyebrow}
        title={events.title}
        description={events.description}
        allEventsHref={events.href || '/events'}
        allEventsLabel={events.allEventsLabel}
      />
      <KnowYourRights videos={knowYourRights.videos} />
      <MembershipBlock
        tiers={MEMBERSHIP_CARDS}
        eyebrow={membership.eyebrow}
        title={membership.title}
        description={membership.description}
        joinHref={membership.href || '/membership'}
      />
    </>
  );
}
