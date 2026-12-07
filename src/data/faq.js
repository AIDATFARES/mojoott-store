export const faqCategories = [
  {
    id: 'basics',
    title: 'About MojoOTT',
    items: [
      { q: 'What is MojoOTT?', a: 'MojoOTT is an IPTV subscription service. Instead of a dish or a cable box, live TV and a video-on-demand library reach your screen over your own internet line. You install a player app, enter the login we send you, and the whole line-up appears. Every common device has its own [setup guide](/installation/).' },
      { q: 'Is the name written MojoOTT or Mojo OTT?', a: 'Both spellings are used by people searching. We write it as one word, MojoOTT, and many visitors type “Mojo OTT”, “MojoOTT IPTV” or “Mojo OTT IPTV”. They all lead to this website and to the same service.' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ VOD movies and series, streaming in 4K and Full HD, with an EPG TV guide. The [channels page](/channels/) shows how everything is organised.' },
      { q: 'Do I need a dish, an antenna or a set-top box?', a: 'No. All you need is a broadband connection, a [supported device](/devices/) and the login we send you.' },
      { q: 'Can I test MojoOTT before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture on your own TV and line.' },
      { q: 'Which countries is the service made for?', a: 'MojoOTT is built for homes in the USA, Canada and Europe, and the line-up carries channels from many other countries too. Living elsewhere? [Ask the team](/contact/) and you will get an honest answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can a plan run?', a: 'Plans last 3, 6 or 12 months, each for 1, 2 or 3 screens. The [pricing page](/pricing/) lists every price next to its cost per month.' },
      { q: 'What counts as a screen?', a: 'A screen is one device playing at a given moment. You may install the app on as many devices as you wish; the plan only limits how many play together.' },
      { q: 'Is a two-screen plan cheaper than two single plans?', a: 'Yes, by 10%. A two-screen plan costs 10% less than buying two one-screen plans of the same length.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually yes. [Contact us](/contact/) with your current plan details and the team will explain how to add a screen or extend.' },
      { q: 'Does my plan renew by itself?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to extend, and the team reminds you on WhatsApp if you ask.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices work?', a: 'Fire TV and Firestick, Android TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone, iPad, Android phones and tablets, Windows PCs and Macs. See the [device list](/devices/).' },
      { q: 'Does MojoOTT have its own app?', a: 'MojoOTT runs inside third-party player apps. The team suggests a player that works well on your model, and the [guide for your device](/installation/) shows the steps.' },
      { q: 'Can I use it away from home?', a: 'Yes. The login works on any internet connection, as long as you stay within the screen limit of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'How do I receive my login?', a: 'After your order is confirmed, the team sends an Xtream Codes login, an M3U link or a MAG portal address, depending on your device, in the WhatsApp chat.' },
      { q: 'Is installation difficult?', a: 'No. Install a player, enter the details and wait for the first load. Each [device guide](/installation/) lists every tap and click, and support can help in the chat.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG is included and shows in players that support it. If it looks empty, refresh the guide from the app settings, then check the [support centre](/support/troubleshooting/).' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or order form](/order/). The team explains the payment options in the chat. The website itself never takes payment.' },
      { q: 'What if it does not work for me?', a: 'If a technical problem stops you watching and the team cannot solve it, the [refund policy](/refund-policy/) offers a 5-day refund window.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How fast should my internet be?', a: 'Plan for about 10 Mbps per screen in Full HD and 25 Mbps or more per screen in 4K. Wired connections are steadier than Wi-Fi. The [buffering guide](/blog/fix-iptv-buffering/) goes through every check.' },
      { q: 'A channel will not load. What should I do?', a: 'Open two other channels to rule out your connection, restart the app, then restart the router. If one channel still fails, tell us its name on [WhatsApp](/contact/).' },
      { q: 'When can I reach support?', a: 'At any hour. People answer WhatsApp messages 24/7 about setup, plans and playback.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. You do not give any card details, and the team sends your test access on WhatsApp.' },
  { q: 'What should I check while testing?', a: 'Try your favourite live channels, the TV guide and the picture quality on your own device and line. Write the channels that matter most to you in the form, and see the [plan guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'Nothing is charged. If you want to continue, pick a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed on the box when the team answers.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit is one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who decides my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) shows a quick estimate of your margin at your own retail price.' },
  { q: 'How do I get panel access?', a: 'Choose a credit pack and send the request on WhatsApp. When payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a walkthrough on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who helps my clients?', a: 'You are their first contact. MojoOTT supports you, the reseller, 24/7 on WhatsApp, and your clients can follow the public [setup guides](/installation/).' },
];
