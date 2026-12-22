import { bestOffer, getProduct } from './catalog';
import type { CategoryId, Customer, Order, OrderStatus, Promotion } from './types';

/** Invented records for the account and admin demonstrations. */

export const sampleCustomers: Customer[] = [
  { id: 'c1', name: 'Mara Lindqvist', email: 'mara@example.com', joinedAt: '2026-08-14', status: 'active' },
  { id: 'c2', name: 'Teo Okafor', email: 'teo@example.com', joinedAt: '2026-09-02', status: 'active' },
  { id: 'c3', name: 'Ines Carvalho', email: 'ines@example.com', joinedAt: '2026-09-21', status: 'active' },
  { id: 'c4', name: 'Jun Watanabe', email: 'jun@example.com', joinedAt: '2026-10-05', status: 'active' },
  { id: 'c5', name: 'Petra Novak', email: 'petra@example.com', joinedAt: '2026-10-30', status: 'blocked' },
  { id: 'c6', name: 'Sam Whitford', email: 'sam@example.com', joinedAt: '2026-11-18', status: 'active' },
];

const statusEvent: Record<OrderStatus, string | null> = {
  processing: null,
  delivered: 'Delivered',
  refunded: 'Refunded in full',
  cancelled: 'Cancelled before payment',
};

function order(id: string, customerId: string, placedAt: string, status: OrderStatus, items: [string, number][]): Order {
  const last = statusEvent[status];
  return {
    id,
    customerId,
    placedAt,
    status,
    lines: items.flatMap(([slug, quantity]) => {
      const p = getProduct(slug);
      return p ? [{ productSlug: slug, name: p.name, unitPrice: bestOffer(p).price, quantity }] : [];
    }),
    events: [
      { at: placedAt, label: 'Order received' },
      ...(status === 'cancelled' ? [] : [{ at: placedAt, label: 'Payment confirmed' }]),
      ...(last ? [{ at: placedAt, label: last }] : []),
    ],
  };
}

export const sampleOrders: Order[] = [
  order('S-1048', 'c1', '2026-12-20', 'processing', [['kestrel-division-coaching-hour', 1]]),
  order('S-1047', 'c4', '2026-12-20', 'processing', [['saltwake-800-doubloons', 2]]),
  order('S-1046', 'c2', '2026-12-19', 'delivered', [['ninth-lantern-standard-key', 1], ['ninth-lantern-pilgrim-pass', 1]]),
  order('S-1045', 'c6', '2026-12-18', 'delivered', [['redline-meridian-deluxe-key', 1]]),
  order('S-1044', 'c3', '2026-12-17', 'refunded', [['redline-meridian-gift-card-20', 1]]),
  order('S-1043', 'c1', '2026-12-12', 'delivered', [['saltwake-captains-key', 4]]),
  order('S-1042', 'c5', '2026-12-10', 'cancelled', [['ninth-lantern-gift-card-50', 2]]),
  order('S-1041', 'c4', '2026-12-08', 'delivered', [['harrow-vale-1200-marks', 3]]),
  order('S-1040', 'c1', '2026-11-29', 'delivered', [['harrow-vale-standard-key', 1], ['harrow-vale-homestead-bundle', 1]]),
];

export const orderTotal = (o: Order) => o.lines.reduce((n, l) => n + l.unitPrice * l.quantity, 0);

export const samplePromotions: Promotion[] = [
  { id: 'p1', code: 'WINTER10', kind: 'percent', value: 10, startsAt: '2026-12-01', endsAt: '2027-01-05', active: true },
  { id: 'p2', code: 'CREW5', kind: 'amount', value: 500, startsAt: '2026-11-10', endsAt: '2026-12-31', active: true },
  { id: 'p3', code: 'AUTUMN15', kind: 'percent', value: 15, startsAt: '2026-10-01', endsAt: '2026-10-31', active: false },
];

export interface DayPoint {
  date: string;
  revenue: number;
  orders: number;
}

/** Thirty days ending 21 December 2026, generated from a fixed formula. */
export const sampleDays: DayPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(Date.UTC(2026, 10, 22 + i));
  const weekend = [0, 5, 6].includes(date.getUTCDay()) ? 1.45 : 1;
  const wobble = 1 + 0.18 * Math.sin(i * 1.9) + 0.09 * Math.cos(i * 4.3);
  const orders = Math.round((9 + i * 0.32) * weekend * wobble);
  return { date: date.toISOString().slice(0, 10), orders, revenue: Math.round(orders * (1960 + 240 * Math.sin(i * 2.7))) };
});

const shares: [CategoryId, number][] = [
  ['keys', 0.41],
  ['top-ups', 0.23],
  ['gift-cards', 0.14],
  ['passes', 0.1],
  ['items', 0.07],
  ['coaching', 0.05],
];
const revenue = sampleDays.reduce((n, d) => n + d.revenue, 0);

/** The same thirty days split by category. Sums to the daily total. */
export const sampleCategorySales = shares.map(([categoryId, share], i) => ({
  categoryId,
  revenue: i > 0 ? Math.round(revenue * share) : revenue - shares.slice(1).reduce((n, [, part]) => n + Math.round(revenue * part), 0),
}));
