import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Pricing: Best IPTV Subscription Plans from $35';
const description =
  'MojoOTT pricing for the best IPTV subscription: plans from $35 with 50,000+ channels, 200,000+ VOD, 4K, EPG, free trial and a 5-day refund window.';
const path = '/pricing/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Pricing', path }];
  const from = formatMoney(lowestPlanPrice(1));

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="MojoOTT IPTV plans for 3, 6 or 12 months"
        lead={`Each MojoOTT plan opens the same 50,000+ [live channels](/channels/), 200,000+ VOD movies and series, 4K and Full HD streams, the TV guide, [setup guides](/installation/) and 24/7 WhatsApp support. You only choose the length and the number of screens, starting at ${from}.`}
      />

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Plan cards" title="Three plans, one switch for screens" id="all-title" center>
            Change the number of screens and every card updates. Two screens cost 10% less than two single-screen plans of the same length.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Before you pay" title="Try MojoOTT free, then decide" id="inc-title">
              Tell the team your device and your must-have channels, and trial access arrives on WhatsApp. No card, no obligation.
            </SectionHead>
            <div className="btn-row">
              <Link href="/free-trial/" className="btn btn--primary">Request a free trial <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Ask on WhatsApp</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Selling to your own clients?</h3>
                <p>The <Link href="/reseller/">reseller program</Link> uses credit packs from {formatMoney(resellerConfig.packages[0].price)} instead of retail plans.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Plan and payment questions" id="pfaq-title">
            Need something else? The [full FAQ](/faq/) also covers devices, setup and support. Not sure which plan fits? Read the [plan-choosing guide](/blog/choose-iptv-plan/).
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Still torn between two plans?"
        text="Tell us who watches and on what, and we will suggest the right plan. Or start with a [free trial](/free-trial/)."
        primary={{ href: '/order/', label: 'Open the order form' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
