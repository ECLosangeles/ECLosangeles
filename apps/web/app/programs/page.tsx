import { Eyebrow, ProgramCard } from '@eclosangeles/ui';
import { getPage, pageMetadata, getProgramsContent } from '@/lib/content';
import styles from './page.module.css';

export const generateMetadata = () => pageMetadata('programsPage');

export default async function ProgramsIndexPage() {
  const [programs, page] = await Promise.all([getProgramsContent(), getPage('programsPage')]);

  return (
    <main className={styles.main}>
      <div className={styles.intro}>
        <Eyebrow>{page.eyebrow || programs.eyebrow}</Eyebrow>
        <h1 className={styles.title}>{page.title || programs.title}</h1>
        {page.lead && <p className={styles.lead}>{page.lead}</p>}
      </div>
      <div className={styles.grid}>
        {programs.items.map((p) => (
          <ProgramCard key={p.slug} program={p} cardLabel={page.cardLabel || programs.cardLabel} />
        ))}
      </div>
    </main>
  );
}
