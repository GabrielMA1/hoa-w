export const site = {
  name: 'HallOfAccs',
  domain: 'hallofaccs.com',
  currency: 'USD',
  locale: 'en-US',
  /** Set once an inbox exists; contact pages switch to a mail link. */
  contactEmail: null as string | null,
  policyDraftDate: '2026-12-22',
} as const;

/** Game artwork is stored at three widths. Must match the preload tags written at build time. */
export const gameImageWidths = [640, 960, 1600] as const;
export const gameImageFile = (src: string, width: number) => (width === 1600 ? src : src.replace(/\.webp$/, `-${width}.webp`));
export const gameImageSet = (src: string) =>
  src.startsWith('assets/games/') ? gameImageWidths.map((w) => `${asset(gameImageFile(src, w))} ${w}w`).join(', ') : undefined;

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
