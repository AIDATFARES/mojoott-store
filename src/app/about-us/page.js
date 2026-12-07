import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT About Us: Team Behind a #1 IPTV Subscription';
const description =
  'MojoOTT (Mojo OTT) is the best IPTV subscription for the USA, Canada & Europe: 50,000+ channels, 200,000+ VOD in 4K, free trial and 24/7 support.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, setup guides and [policies](/terms-of-service/) are public, so you can decide with the facts in front of you.' },
  { icon: 'devices', title: 'Your own hardware', text: 'MojoOTT runs on the [devices already at home](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'One guide per device', text: 'Each [setup guide](/installation/) covers a single device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Answers from people', text: 'Your message reaches a team member who looks at your actual setup. Start from the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About MojoOTT"
        lead="MojoOTT (also written Mojo OTT) is a [4K IPTV service](/features/) for people who want live TV, sport and movies on their own schedule, without a cable contract, a satellite dish or any technical background."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/mj-world-map.webp" alt="Illustration of a globe connecting the USA, Canada and Europe" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              MojoOTT delivers live channels and a VOD library over your home internet, in up to 4K. Add a player to a <Link href="/devices/">device you already own</Link>, enter the login we send, and the line-up shows up grouped by type and country.
            </p>
            <h2>Why we built it this way</h2>
            <p>
              Households rarely share one screen any more. The match runs in the lounge, a series plays on a tablet and the news is on a phone, often at once. So the plans are <Link href="/pricing/">easy to read</Link>, a <Link href="/free-trial/">free trial</Link> comes before any payment, and help never assumes you know what an M3U link is.
            </p>
            <p>
              A note on the name: it is written MojoOTT, one word, but plenty of people type Mojo OTT, MojoOTT IPTV or Mojo OTT IPTV. All of them lead here.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="MojoOTT in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Our approach" title="Four ideas we work by" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            MojoOTT serves viewers in the USA, Canada and Europe, with national and local channels from those regions plus packages from the rest of the world. Looking for something specific? Open the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A place for resellers</h2>
          <p>
            Independent sellers can offer MojoOTT to their own customers through the <Link href="/reseller/">reseller program</Link>, with a personal panel and credit packs priced by us and retail prices set by them.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            We publish a <Link href="/dmca/">copyright policy</Link> and act on valid notices from rights holders.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Prefer to talk to a person first?" text="Message the MojoOTT team on WhatsApp before you buy. Many answers are also in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
