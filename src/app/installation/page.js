import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Setup Guides: IPTV on Firestick, Smart TV & MAG';
const description =
  'MojoOTT setup guides for 10 devices: Firestick, Samsung & LG TVs, Apple TV, MAG, phones and PCs, with Xtream, M3U and portal steps. 50,000+ channels.';
const path = '/installation/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Setup guides', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Setup guides"
        title="Set up MojoOTT on your device"
        lead="Choose the device you watch on and follow its guide, from installing a player to starting your first channel. Most setups take a few minutes. If your screen looks different from the steps, the MojoOTT team can talk you through it on WhatsApp at any hour, and the [support centre](/support/) lists the usual errors."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/installation/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} steps · {gd.device.store ? gd.device.store : 'Portal login, no app to install'}</p>
                        <span className="text-link">Open the guide <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Before you start" title="Keep these three things at hand" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Your login</h3>
              <p>It arrives when your plan or trial starts: an Xtream Codes login or an M3U link, or a MAG portal address. The <Link href="/blog/choose-iptv-plan/">plan guide</Link> explains the difference.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>A steady connection</h3>
              <p>
                Keep about 10 Mbps free for each Full HD screen and 25 Mbps or more for 4K. A cable beats Wi-Fi, as the <Link href="/blog/fix-iptv-buffering/">buffering guide</Link> shows.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>A player app</h3>
              <p>When you <Link href="/order/">order</Link> or request a <Link href="/free-trial/">free trial</Link>, we name a player that suits your hardware.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer a guided setup?"
        text="Send your device model through the [contact page](/contact/) and the MojoOTT team will take you through each screen."
        primary={{ href: '/pricing/', label: 'View plans' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Set it up together"
      />
    </>
  );
}
