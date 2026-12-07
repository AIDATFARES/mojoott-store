import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Contact: 24/7 WhatsApp Support & Free Trial Help';
const description =
  'MojoOTT contact for best IPTV subscription support: chat with a real person 24/7 on WhatsApp about a free trial, channels, setup or plans.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'Reply times', text: `Someone is online ${facts.supportHours || 'as often as we can'}, including weekends and public holidays.` },
  { icon: 'search', title: 'Want an answer sooner?', text: 'Many fixes are already written up in the support centre and the FAQ.', href: '/support/', cta: 'Search the help articles' },
  { icon: 'doc', title: 'What to send us', text: 'The model of your device, the player app you use and a photo of any error message. With those three, one reply is usually enough.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Talk to the MojoOTT team"
        lead="WhatsApp is the fastest way to reach MojoOTT at any hour. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Chat on WhatsApp</h2>
              <p>You do not need the form. Just open a chat and write.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
