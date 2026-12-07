/**
 * Annual membership dues — the one copy the site reads.
 *
 * Shown as price cards on the home and membership pages, and in the membership
 * page's search description. The first tier is the highlighted one.
 */
export interface MembershipTier {
  label: string;
  /** US dollars per year */
  annualDues: number;
}

export const MEMBERSHIP_TIERS: ReadonlyArray<MembershipTier> = [
  { label: 'Regular', annualDues: 120 },
  { label: 'Retired', annualDues: 60 },
];

/** The tiers as the price cards display them. */
export const MEMBERSHIP_CARDS = MEMBERSHIP_TIERS.map((tier) => ({
  label: tier.label,
  price: `$${tier.annualDues}`,
}));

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
