import type { HOME_PAGE_QUERY_RESULT } from '../sanity/sanity.types';

/** The current published rates remain the fallback until tiers are configured. */
export interface MembershipTier {
  label: string;
  /** US dollars per year */
  annualDues: number;
}

export const MEMBERSHIP_TIERS: ReadonlyArray<MembershipTier> = [
  { label: 'Regular', annualDues: 120 },
  { label: 'Retired', annualDues: 60 },
];

export function membershipDetails(section: NonNullable<HOME_PAGE_QUERY_RESULT>['membership']) {
  const entries = (section?.tiers ?? []).flatMap(({ label, annualDues }) =>
    label && annualDues && annualDues > 0 ? [{ label, annualDues }] : [],
  );
  const tiers = entries.length ? entries : MEMBERSHIP_TIERS;
  return {
    tiers: tiers.map((tier) => ({ label: tier.label, price: `$${tier.annualDues}` })),
    duesSentence: membershipDuesSentence(tiers),
    cadence: section?.cadence ?? undefined,
    joinLabel: section?.joinLabel ?? undefined,
    badge: section?.badge ?? undefined,
  };
}

/** "Regular memberships are $120/year, retired memberships $60/year." */
export function membershipDuesSentence(
  tiers: ReadonlyArray<MembershipTier> = MEMBERSHIP_TIERS,
): string {
  const parts = tiers.map(
    (tier, index) =>
      `${index === 0 ? tier.label : tier.label.toLowerCase()} memberships ${index === 0 ? 'are ' : ''}$${tier.annualDues}/year`,
  );
  return `${parts.join(', ')}.`;
}
