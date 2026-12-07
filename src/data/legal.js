import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that reflect how this website works (no customer accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp
 * message). Bracketed placeholders mark details the operator still has to supply.
 * While `legalReviewed` is false every page shows a "draft" notice.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“MojoOTT”, “we”, “us”)` : 'MojoOTT (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what} — to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'MojoOTT Terms of Service: Orders, Screens & Fair Use',
    metaDescription: 'MojoOTT terms of service for the best IPTV subscription: how orders and activation work, screen limits, household use, refunds and support, in plain English.',
    description: 'The rules that apply when you browse this website or take out a MojoOTT plan.',
    sections: [
      { h: '1. Who these terms cover', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. By placing an order you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['MojoOTT provides access to an internet television service. After your order is confirmed we send login details, which you enter in a compatible player app made by another company. We do not make, sell or control those apps.', 'Channels and VOD titles change over time. If one channel is essential to you, ask [the team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not take payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team explains the available payment methods in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens stream at once. You may install the player on more devices, but only that number can play together.', 'A login is for your own household. Sharing it outside the home can lead to suspension without refund.'] },
      { h: '5. Lawful use', p: ['You agree not to use the service unlawfully, not to disrupt it, not to record or resell streams and not to bypass technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are dealt with under the [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service stable, but your experience also depends on things outside our control such as your broadband, your device and third-party apps. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the rights of content owners. The [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, MojoOTT is not liable for indirect or consequential loss linked to using the service. Your statutory consumer rights stay in place.'] },
      { h: '10. Changes', p: ['We may update these terms. The date at the top of the page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms follow the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'MojoOTT Privacy Policy: What We Collect and Why',
    metaDescription: 'MojoOTT privacy policy: no user accounts and no tracking cookies, forms that only open WhatsApp, the subscription data we keep and how to use your data rights.',
    description: 'What this website and the MojoOTT team collect, the reasons, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['The website has no customer accounts and keeps no form entries. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work in your browser and open WhatsApp with a prepared message that you choose whether to send.'] },
      { h: '3. Cookies and storage', p: ['We use no advertising or analytics cookies. The site stores one session flag in your browser so the WhatsApp tip stays closed after you dismiss it. If this changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp chats', p: ['When you write to us on WhatsApp we can see your number, profile name and messages. We use them to answer you, handle your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy applies to how messages are carried.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan and its dates and, for MAG boxes, the device MAC address.'] },
      { h: '6. How long we keep it', p: ['Subscription and support records are kept while they are needed to run the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is shared only with providers needed to run the service, or when the law requires it.'] },
      { h: '8. Your rights', p: [`To view, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['This policy may change. The “last updated” date at the top shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'MojoOTT Refund Policy: 5-Day Technical Refund Window',
    metaDescription: 'MojoOTT refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for a refund. Steps and conditions explained.',
    description: 'When a MojoOTT subscription qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or specific channels before you pay. A [free trial](/free-trial/) on request prevents most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. Support will try to fix it first. If the problem cannot be solved, you may ask for a refund.` : 'If a technical fault stops you using the service after activation, tell the team as soon as possible so they can try to solve it.'] },
      { h: '3. When a refund is not due', p: ['Refunds cover faults on our side that support cannot resolve. They are not normally given for a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try to fix it', p: ['Most problems, such as [login errors](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/fix-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money returns', p: ['Approved refunds go back through the original payment method where possible. The time it takes depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not reduce any rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'MojoOTT DMCA & Copyright Policy: Notices & Counter-Notices',
    metaDescription: 'MojoOTT DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and how repeat infringement is handled.',
    description: 'How rights holders can raise a copyright concern with MojoOTT and how counter-notices are handled.',
    sections: [
      { h: '1. Our approach', p: ['MojoOTT respects the rights of content owners and expects customers to do the same. We review each copyright notice and act on valid ones, which may include removing or disabling access to the material concerned.'] },
      { h: '2. Sending a notice', p: [`Send notices to us on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. A notice should include:`], list: ['A physical or electronic signature of the rights holder or an authorised agent', 'Identification of the copyrighted work you say is infringed', 'Where the material appears, with enough detail for us to find it', 'Your contact details', 'A statement of good-faith belief that the use is not authorised', 'A statement, under penalty of perjury, that the notice is accurate and you are authorised to act'] },
      { h: '3. Counter-notices', p: ['If you believe material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the relevant jurisdiction.'] },
      { h: '4. Repeat infringement', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Names of devices, apps and channels belong to their owners and appear here only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
