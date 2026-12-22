export interface Question {
  q: string;
  a: string;
}

export const buyingFaq: Question[] = [
  {
    q: 'Can I buy something today?',
    a: 'Not yet. The store is a preview: every listing is a sample and checkout is switched off. You can search, filter and fill a cart to see how it works.',
  },
  {
    q: 'What do you sell?',
    a: 'Game keys, gift cards, top-ups, in-game items, passes and coaching. A type is listed for a game only when the publisher’s terms allow it.',
  },
  {
    q: 'How will my order arrive?',
    a: 'It depends on the product, and each listing says which applies. Codes come by email, currency and items are added to your own profile, and coaching is booked for a time that suits you.',
  },
  {
    q: 'Who sells the products?',
    a: 'HallOfAccs does. If other sellers join later, their name will appear on every listing they own.',
  },
];

export const rulesFaq: Question[] = [
  {
    q: 'Do you sell game accounts?',
    a: 'Not at the moment. Most publishers do not allow accounts to be sold or transferred, and an account bought that way can be suspended. We would list accounts only for a game whose publisher has authorized it.',
  },
  {
    q: 'Why are there no ROB RUN listings?',
    a: 'Kefir’s rules prohibit selling ROB RUN accounts, items and virtual currency. We have no agreement with Kefir, so the page is there for information only.',
  },
  {
    q: 'Are you affiliated with any publisher?',
    a: 'No. HallOfAccs is independent. Game names belong to their owners and appear only to say which game a page is about.',
  },
  {
    q: 'Will you ever ask for my game password?',
    a: 'No. No product here needs your password. If someone asks for it in our name, do not share it.',
  },
];

export const refundFaq: Question[] = [
  {
    q: 'Can I get a refund?',
    a: 'The draft refund policy covers codes that do not work, orders that do not arrive and coaching you cancel in time. It will be final before checkout opens.',
  },
  {
    q: 'Is my cart saved?',
    a: 'Yes, in this browser only. It is not linked to an account and nobody else can see it.',
  },
];
