export type PolicyId = 'privacy' | 'terms' | 'refunds' | 'rules';

export interface Policy {
  title: string;
  intro: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
}

export const policies: Record<PolicyId, Policy> = {
  privacy: {
    title: 'Privacy policy',
    intro: 'What this site stores about you today, and what is still to be decided before accounts and payments open.',
    sections: [
      {
        heading: 'What the preview stores',
        body: ['Your cart is saved in your own browser, using local storage. It holds product names and quantities, not personal details, and it is never sent to us.', 'The forms on this site do not send or save what you type.'],
      },
      {
        heading: 'Hosting',
        body: ['The site is hosted on GitHub Pages. GitHub may log technical information such as your IP address when you load a page, under its own privacy statement.'],
      },
      { heading: 'Cookies and tracking', body: ['The preview sets no cookies and uses no analytics or advertising trackers.'] },
      {
        heading: 'To be completed before launch',
        body: ['The final policy will need to cover:'],
        list: ['Who is responsible for your data and how to reach them', 'What is collected for accounts, orders and payments, and why', 'How long it is kept and who it is shared with', 'Your rights, and how to use them where you live'],
      },
    ],
  },
  terms: {
    title: 'Terms of service',
    intro: 'An outline of the terms that will apply once the store opens. It is not a contract yet.',
    sections: [
      { heading: 'Using the preview', body: ['You may browse the site freely. Listings, prices and stock are samples and are not offers to sell.'] },
      { heading: 'Buying', body: ['When checkout opens, this section will explain when an order becomes a contract, which currencies and payment methods are accepted, and who the seller is for each order.'] },
      { heading: 'Your responsibilities', body: ['You will be expected to:'], list: ['Give accurate details for delivery', 'Follow the terms of the game you are buying for', 'Keep codes and account details private'] },
      { heading: 'Game publishers', body: ['HallOfAccs is independent of the publishers whose games appear here. Game names and trademarks belong to their owners.'] },
      { heading: 'To be completed before launch', body: ['The final terms will need to cover:'], list: ['The legal name and address of the business', 'Governing law and how disputes are handled', 'Age requirements', 'Limits of liability, checked by a lawyer'] },
    ],
  },
  refunds: {
    title: 'Refund policy',
    intro: 'The approach we are planning. Your legal rights will depend on where you live, and the final policy will say so.',
    sections: [
      { heading: 'When a refund is planned to apply', body: ['We intend to cover these cases:'], list: ['A code does not work and cannot be replaced', 'An order does not arrive', 'The product is materially different from its listing', 'You cancel a coaching session in good time'] },
      { heading: 'When it may not', body: ['Codes that have been revealed or redeemed, and currency that has been spent, usually cannot be returned. The listing will say so before you pay.'] },
      { heading: 'How to ask', body: ['Requests will go through your order page once accounts are open.'] },
      { heading: 'To be completed before launch', body: ['The final policy will need to cover:'], list: ['Time limits for each product type', 'How quickly refunds are paid, and to which method', 'Withdrawal rights for digital content in each region'] },
    ],
  },
  rules: {
    title: 'Marketplace rules',
    intro: 'What can be listed, what cannot, and how that is decided.',
    sections: [
      { heading: 'The basic rule', body: ['A product can be listed only if the game’s publisher allows it to be sold this way. If the terms are unclear, it is not listed until they are.'] },
      {
        heading: 'What is not listed',
        body: ['These stay off the marketplace unless the publisher has given explicit authorization:'],
        list: ['Game accounts', 'In-game currency or items the publisher does not allow to be resold', 'Services that need your login', 'Cheats, exploits or modified clients', 'Codes with an unknown or unlawful source'],
      },
      { heading: 'ROB RUN', body: ['Kefir’s published rules prohibit selling ROB RUN accounts, items and virtual currency. There are no ROB RUN listings, and none will be added without authorization from Kefir.'] },
      { heading: 'Honest listings', body: ['Each listing must state the seller, platform, region and delivery method. Ratings, sales counts and badges are shown only when they come from real orders.'] },
      { heading: 'Independent sellers', body: ['Only HallOfAccs lists products at present. If other sellers are admitted, the requirements for them will be added here first.'] },
    ],
  },
};
