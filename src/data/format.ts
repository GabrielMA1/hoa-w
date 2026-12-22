import { site } from './site';
import type { Money } from './types';

const money = new Intl.NumberFormat(site.locale, { style: 'currency', currency: site.currency });
const date = new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });

export const formatMoney = (amount: Money) => money.format(amount / 100);
export const formatDate = (iso: string) => date.format(new Date(iso));
export const formatShortDate = (iso: string) => shortDate.format(new Date(iso));
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
