export const site = {
  name: 'HallOfAccs',
  domain: 'hallofaccs.com',
  currency: 'USD',
  locale: 'en-US',
  /** Set once an inbox exists; contact pages switch to a mail link. */
  contactEmail: null as string | null,
  policyDraftDate: '2026-12-22',
} as const;

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
