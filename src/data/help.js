/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'MojoOTT Getting Started: Order, Login Types & First Setup',
    metaDescription: 'MojoOTT getting started: choose a plan, receive your Xtream, M3U or MAG login, install a player and open 50,000+ channels and 200,000+ VOD titles in 4K.',
    intro: 'Everything you need on day one, from choosing a plan to starting the first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Pick your screens and plan length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all you do is press send.',
          'A team member replies in the chat, confirms the price and the way to pay, and then activates your line. This website itself never charges you.',
        ],
      },
      {
        slug: 'what-you-receive',
        title: 'Which login you receive',
        body: [
          'You get one of three login types: an **Xtream Codes** login (server address, username, password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Most current players prefer Xtream Codes because it brings in the groups, the TV guide and the VOD library together. The [plan guide](/blog/choose-iptv-plan/) explains how to pick between them.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Choosing a player app',
        body: [
          'MojoOTT runs inside player apps made by other companies. The best one depends on your device, so the team names a player that works well on your model today.',
          'Once it is installed, follow the [guide for your device](/installation/). The player can sit on many devices; your plan only limits how many play together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Your first sign-in',
        body: [
          'Type the details exactly as sent. Logins are case-sensitive, and a trailing space causes an error. The first sync loads the channel list and the guide, which can take a minute or two.',
          'Afterwards, star the channels you watch daily so they appear at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial works',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with your answers ready to send.',
          'The team sends trial access in the chat. Nothing is charged, and you choose a plan only if you like what you see.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'MojoOTT Troubleshooting: Buffering, Login & TV Guide Fixes',
    metaDescription: 'MojoOTT troubleshooting: fixes for buffering, a rejected login, an empty TV guide, a dead channel or a crashing app, with 24/7 help.',
    intro: 'Quick fixes for the problems we meet most. If none of them works, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a cable instead of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Also check the screen limit of your plan, because a phone or second TV left playing counts too. The [buffering guide](/blog/fix-iptv-buffering/) walks through each check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player rejects the login',
        body: [
          'Retype the details by hand. Watch for capital letters, the digit 0 versus the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send us a photo of it through the [contact page](/contact/). We can check your line and re-send the details.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide is empty',
        body: [
          'Guide data can show up a few minutes after the first sign-in. Look for “Refresh EPG” or “Update guide” in the settings and run it once.',
          'A few players only load the guide with an Xtream Codes login. If you use an M3U link, ask us whether a different login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'One channel will not play',
        body: [
          'Open two or three other channels. If they work, the trouble is limited to that channel, so tell us its exact name and group.',
          'If nothing plays, restart the player and router and follow the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your hardware.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'MojoOTT Billing Help: Renewals, Extra Screens & Refunds',
    metaDescription: 'MojoOTT billing help from the #1 IPTV support team: how renewals, extra screens and the 5-day refund window work. Plans from $35, no automatic renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login private.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew by themselves, because this website keeps no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan details to the [team](/contact/) and they will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault stops you watching and support cannot fix it within 5 days of purchase, you may ask for a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is for your own household. Do not post it online or hand it to people outside your home: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
