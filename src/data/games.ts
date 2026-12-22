import type { Game } from './types';

const image = (name: string) => `assets/games/${name}.webp`;

export const games: Game[] = [
  {
    slug: 'harrow-vale',
    name: 'Harrow Vale',
    genre: 'Survival',
    tagline: 'Winter is nine days out and the cabin has no door.',
    description:
      'A co-operative survival game set in a cold forest valley. Build a homestead, trade with neighbours and get through the winter.',
    image: image('harrow-vale'),
    status: 'open',
    sample: true,
  },
  {
    slug: 'redline-meridian',
    name: 'Redline Meridian',
    genre: 'Racing',
    tagline: 'One road, coast to coast, no pit lane.',
    description:
      'Long-distance street racing across an open desert highway. Tune your car between stages and race other drivers online.',
    image: image('redline-meridian'),
    status: 'open',
    sample: true,
  },
  {
    slug: 'saltwake',
    name: 'Saltwake',
    genre: 'Naval adventure',
    tagline: 'Four crew, one ship, bad charts.',
    description:
      'Crew a ship with friends, chart unmapped islands and bring cargo home through storms and rival crews.',
    image: image('saltwake'),
    status: 'open',
    sample: true,
  },
  {
    slug: 'kestrel-division',
    name: 'Kestrel Division',
    genre: 'Tactical shooter',
    tagline: 'Scout first. Shoot second.',
    description:
      'Five-on-five rounds where every squad flies its own drone. Read the rooftops, share what you see and hold the block.',
    image: image('kestrel-division'),
    status: 'open',
    sample: true,
  },
  {
    slug: 'ninth-lantern',
    name: 'Ninth Lantern',
    genre: 'Action RPG',
    tagline: 'Eight are lit. Someone has to climb.',
    description:
      'Climb a mountain temple one stair at a time. Precise melee combat, branching builds and bosses that remember you.',
    image: image('ninth-lantern'),
    status: 'open',
    sample: true,
  },
  {
    slug: 'rob-run',
    name: 'ROB RUN',
    genre: 'Crime sandbox',
    tagline: 'Information only. No listings.',
    description:
      'A multiplayer crime sandbox for Windows by Kefir, where players take the side of the police or the criminals.',
    image: image('rob-run'),
    status: 'closed',
    sample: false,
    publisher: 'Kefir',
    notice:
      'Kefir’s rules prohibit selling ROB RUN accounts, in-game items and virtual currency, so we don’t list any. That changes only if Kefir authorizes it.',
  },
];
