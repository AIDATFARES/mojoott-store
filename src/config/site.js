/**
 * MojoOTT: central business configuration.
 * Every claim the website makes about the business is read from this file (or ./pricing.js).
 * `null` means "not confirmed yet": the UI hides the value instead of guessing.
 */

export const site = {
  name: 'MojoOTT',
  shortName: 'MojoOTT',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Mojo OTT', 'MojoOTT IPTV', 'Mojo OTT IPTV', 'mojoott.store'],
  contentUpdated: '2026-12-07',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.mojoott.store',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live TV, sport and box sets over your own internet line.',
  description:
    'MojoOTT (also Mojo OTT) is a best-value IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, 4K, EPG, a free trial and 24/7 WhatsApp support.',
  ogImage: '/og/mojoott-share.png',
  themeColor: '#0e7c66',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: 'Hi MojoOTT, can you tell me which IPTV plan suits my home?',
  header: 'Hello MojoOTT, I have a quick question before I order.',
  support: 'Hello MojoOTT, I need a hand with my setup.',
  help: (topic) => `Hello MojoOTT, I read "${topic}" in the support centre but it did not fix my problem.`,
  installation: (device) => `Hello MojoOTT, I am installing on my ${device} and would like some help.`,
  plan: (planLabel, devices) =>
    `Hi MojoOTT, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What happens next?`,
  planPrice: (planLabel, devices, price) =>
    `Hi MojoOTT, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What happens next?`,
  channels: 'Hello MojoOTT, is a channel I watch part of your line-up?',
  category: (name) => `Hello MojoOTT, please tell me more about your ${name} section.`,
  freeTrial: 'Hello MojoOTT, I would like a free trial to test the service.',
  reseller: (credits, price) =>
    credits
      ? `Hello MojoOTT, I want to know more about the ${credits}-credit reseller pack (${price}).`
      : 'Hello MojoOTT, please send me the details of your reseller program.',
  resellerDemo: 'Hello MojoOTT, could I see the reseller panel before I buy credits?',
  footer: 'Hello MojoOTT, I have a question for the team.',
};
