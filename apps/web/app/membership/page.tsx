import type { Metadata } from 'next';
import { Eyebrow, MembershipBlock } from '@eclosangeles/ui';
import { BloomerangWidget } from '@/components/BloomerangWidget';
import { getMembershipDetails, getPage, pageMetadata, getContact } from '@/lib/content';
import styles from './page.module.css';

const MEMBERSHIP_WIDGET_SRC =
  'https://s3-us-west-2.amazonaws.com/bloomerang-public-cdn/ethiopiancommunitylosangelesecla/.widget-js/34817.js';

export async function generateMetadata(): Promise<Metadata> {
  const [metadata, { duesSentence }] = await Promise.all([
    pageMetadata('membershipPage'),
    getMembershipDetails(true),
  ]);
  return { ...metadata, description: `${metadata.description} ${duesSentence}` };
}

export default async function MembershipPage() {
  const [page, contact, membership] = await Promise.all([
    getPage('membershipPage'),
    getContact(),
    getMembershipDetails(),
  ]);
  return (
    <>
      <main className={styles.intro}>
        <div className={styles.introInner}>
          <Eyebrow>{page.eyebrow}</Eyebrow>
          <h1 className={styles.title}>{page.title}</h1>
          {page.lead && <p className={styles.lead}>{page.lead}</p>}
          <BloomerangWidget
            src={MEMBERSHIP_WIDGET_SRC}
            email={contact.email}
            fallbackLabel={page.fallbackLabel}
          />
        </div>
      </main>
      {/* The signup form is right above, so these cards are a price summary
          rather than another call to action. */}
      <MembershipBlock
        tiers={membership.tiers}
        cadence={membership.cadence}
        title={membership.title}
        eyebrow={membership.eyebrow}
        description={membership.description}
        showJoinCta={false}
        showRecommendedTag={false}
      />
    </>
  );
}
