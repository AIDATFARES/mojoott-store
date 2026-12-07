import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { formatMoney } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT IPTV Reseller Panel: Credit Packs from $399';
const description =
  'MojoOTT reseller program: credit packs from $399, a personal panel and your own retail prices. Resell the best IPTV subscription with 24/7 support.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Add client lines', text: 'Create a client in a few clicks, choose the length and screens, and pass on the login.' },
  { icon: 'clock', title: 'Renew early', text: 'Extend running lines before they end, so a client never loses a channel.' },
  { icon: 'doc', title: 'All login types', text: 'Issue Xtream Codes, an M3U link or a MAG portal, whichever the client’s device needs.' },
  { icon: 'coins', title: 'Balance at a glance', text: 'See how many credits remain and what a new line will cost before you open it.' },
  { icon: 'gift', title: 'Test lines', text: 'Let a prospect try before paying, just as MojoOTT does for its own customers.' },
  { icon: 'chat', title: 'Support behind you', text: 'Write to the MojoOTT team on WhatsApp 24/7 for anything the panel does not answer.' },
];

const creditTable = [
  { months: 3, label: '3 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '12 months' },
];

const startSteps = [
  { title: 'Ask for a demo', text: 'See the panel working and ask your questions before spending anything.' },
  { title: 'Choose a pack', text: 'Pick a credit pack below and send the request on WhatsApp.' },
  { title: 'Get your panel login', text: 'We confirm payment and send your reseller access.' },
  { title: 'Open the first line', text: 'Create a client line, hand over the details and point your client to the free setup guides.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller program', path }];
  const packs = resellerConfig.packages;
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller program"
        title="Sell MojoOTT as a reseller"
        lead="Resellers get a personal panel and a credit balance. You open and renew client lines and set your own prices. Your clients get the same 50,000+ channels, 4K streams and [setup guides](/installation/) as direct customers, under your name."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">View credit packs <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="From credits to client lines" id="how-title">
            {resellerConfig.creditMeaning}. Credits leave your balance when you open or renew a line, so you know your cost before every sale.
          </SectionHead>
          <div className="grid grid--3">
            {creditTable.map((r) => (
              <div key={r.months} className="card">
                <h3>{r.label} line</h3>
                <ul className="check-list">
                  {[1, 2, 3].map((n) => <li key={n}><Icon name="check" /> <span><strong>{r.months * n} credits</strong> for {n} screen{n > 1 ? 's' : ''}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit packs" title="Choose your starting balance" id="packs-title">
            The bigger the pack, the lower the price per credit. Every pack is confirmed and paid in the WhatsApp chat.
          </SectionHead>
          <PackPicker />
          </div>
      </section>

      <section className="section" id="calculator" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Profit calculator" title="Estimate your profit" id="calc-title">
            Type how many one-screen clients you expect and the monthly price you plan to charge. The numbers change as you type.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Your panel" title="What the panel lets you do" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Getting started" title="Four steps from demo to first client" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Your clients can use the public <Link href="/installation/">setup guides</Link> and the <Link href="/support/">support centre</Link> for free. Buying only for your own home? The <Link href="/pricing/">standard plans</Link> suit you better.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller FAQ" title="Reseller questions" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Start selling MojoOTT"
        text="Ask for a demo or buy your first credit pack on WhatsApp. We reply day and night."
        primary={{ href: '#packs', label: 'Pick a credit pack' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Chat with the reseller team"
      />
    </>
  );
}
