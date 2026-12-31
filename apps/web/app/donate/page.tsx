import { getContact, getPage, pageMetadata } from '@/lib/content';
import { Eyebrow } from '@eclosangeles/ui';
import { BloomerangWidget } from '@/components/BloomerangWidget';
import styles from './page.module.css';

const DONATION_WIDGET_SRC =
  'https://s3-us-west-2.amazonaws.com/bloomerang-public-cdn/ethiopiancommunitylosangelesecla/.widget-js/37888.js';

export const generateMetadata = () => pageMetadata('donatePage');

export default async function DonatePage() {
  const [page, contact] = await Promise.all([getPage('donatePage'), getContact()]);
  return (
    <main className={styles.main}>
      <div className={styles.inner}>
        <Eyebrow color="var(--fg-cta)">{page.eyebrow}</Eyebrow>
        <h1 className={styles.title}>{page.title}</h1>
        {page.lead && <p className={styles.lead}>{page.lead}</p>}
        <BloomerangWidget
          src={DONATION_WIDGET_SRC}
          email={contact.email}
          fallbackLabel={page.fallbackLabel}
        />
        {page.disclaimer && <p className={styles.disclaimer}>{page.disclaimer}</p>}
      </div>
    </main>
  );
}
