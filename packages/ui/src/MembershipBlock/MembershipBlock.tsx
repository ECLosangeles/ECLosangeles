import { Eyebrow } from '../Eyebrow';
import { MemberCard } from '../MemberCard';
import styles from './MembershipBlock.module.css';

export interface MembershipTierCard {
  label: string;
  /** Display price, e.g. "$120" */
  price: string;
}

export interface MembershipBlockProps {
  /**
   * The dues cards, first one highlighted. Passed in rather than built in, so
   * the site keeps a single copy of the prices.
   */
  tiers: ReadonlyArray<MembershipTierCard>;
  title?: string;
  eyebrow?: string;
  description?: string;
  joinHref?: string;
  joinLabel?: string;
  badge?: string;
  cadence?: string;
  /** Set false where the page already shows the signup form, so the cards
   *  don't offer a button that links back to the page you are on. */
  showJoinCta?: boolean;
  /** Set false to drop the "Most popular" badge from the primary card. */
  showRecommendedTag?: boolean;
}

export function MembershipBlock({
  tiers,
  title = 'Join us. The community runs on its members.',
  eyebrow = 'Membership',
  description = 'Members vote on board elections, get a say in priorities, and help fund every program ECLA runs.',
  joinHref = '/membership',
  joinLabel,
  badge = 'Most popular',
  cadence = '/ per year',
  showJoinCta = true,
  showRecommendedTag = true,
}: MembershipBlockProps) {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <header className={styles.header}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.description}>{description}</p>
        </header>
        <div className={styles.grid}>
          {tiers.map((tier, index) => (
            <MemberCard
              key={tier.label}
              label={tier.label}
              price={tier.price}
              cadence={cadence}
              joinLabel={joinLabel}
              primary={index === 0}
              joinHref={showJoinCta ? joinHref : undefined}
              recommendedLabel={index === 0 && showRecommendedTag ? badge : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
