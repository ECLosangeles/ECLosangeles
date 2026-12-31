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
import { getHomePageContent } from '@/lib/content';

export default async function HomePage() {
  const { hero, statements, programs, values, events, knowYourRights, membership } =
    await getHomePageContent();

  return (
    <>
      <Hero {...hero} />
      <MissionBlock statements={statements} />
      <ProgramGrid
        eyebrow={programs.eyebrow}
        programs={programs.items}
        title={programs.title}
        allLabel={programs.allLabel}
        cardLabel={programs.cardLabel}
      />
      <ValuesStrip names={values.items.map((value) => value.name)} />
      <ValuesBlock eyebrow={values.eyebrow} values={values.items} title={values.title} />
      <EventsRail
        flyers={events.flyers}
        eyebrow={events.eyebrow}
        title={events.title}
        description={events.description}
        allEventsHref={events.href || '/events'}
        allEventsLabel={events.allEventsLabel}
      />
      <KnowYourRights {...knowYourRights} />
      <MembershipBlock
        tiers={membership.tiers}
        badge={membership.badge}
        joinLabel={membership.joinLabel}
        cadence={membership.cadence}
        eyebrow={membership.eyebrow}
        title={membership.title}
        description={membership.description}
        joinHref={membership.href || '/membership'}
      />
    </>
  );
}
