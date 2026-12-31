import type { Metadata } from 'next';
import Image from 'next/image';
import { initialBoard } from '@eclosangeles/content-schema';
import { urlFor } from '@/lib/sanity/image';
import { sanityFetch } from '@/lib/sanity/live';
import { BOARD_PAGE_QUERY } from '@/lib/sanity/queries';
import type { BOARD_PAGE_QUERY_RESULT } from '@/lib/sanity/sanity.types';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Our board',
  description: 'Meet the board and leadership of Ethiopian Community Los Angeles.',
};

export default async function BoardPage() {
  const { data }: { data: BOARD_PAGE_QUERY_RESULT } = await sanityFetch({
    query: BOARD_PAGE_QUERY,
  });
  // An editor clearing the list must never bring back the starter profiles.
  const members = data ? (data.members ?? []) : initialBoard.members;

  return (
    <main className={styles.main}>
      <h1 className={styles.title}>{data?.title || initialBoard.title}</h1>
      {data?.intro && <p className={styles.intro}>{data.intro}</p>}
      <div className={styles.grid}>
        {members.map((member) => {
          if (!member.name) return null;
          const photo = 'photo' in member ? member.photo : null;
          return (
            <article key={member._key} className={styles.card}>
              {photo?.asset ? (
                <Image
                  className={styles.portrait}
                  src={urlFor(photo).width(400).height(400).fit('crop').url()}
                  alt=""
                  width={136}
                  height={136}
                />
              ) : (
                <div className={styles.portrait} aria-hidden="true">
                  {member.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((part) => part[0])
                    .join('')}
                </div>
              )}
              <h2 className={styles.name}>{member.name}</h2>
              <p className={styles.role}>{member.role}</p>
              {member.bio && <p className={styles.bio}>{member.bio}</p>}
            </article>
          );
        })}
      </div>
    </main>
  );
}
