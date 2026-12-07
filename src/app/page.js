import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'MojoOTT | Best IPTV Subscription & #1 IPTV Service in 4K';
const description =
  'MojoOTT (Mojo OTT): the best IPTV subscription and #1 IPTV service, with 50,000+ channels and 200,000+ VOD movies & series in 4K, free trial, 24/7 support.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: full-width lifestyle photo, soft dark overlay, text on the left */}
      <section className="mj-hero" aria-labelledby="hero-title">
        <div className="mj-hero__photo">
          <Image
            src="/images/hero/mojoott-family-goal-hero.webp"
            alt="A mother and two children cheering a goal together on the sofa while watching a match on TV"
            fill
            sizes="100vw"
            priority
            unoptimized
          />
        </div>
        <div className="container mj-hero__inner">
          <div className="mj-hero__copy hero-enter">
            <p className="mj-hero__pill">{homeFrom ? `4K IPTV · plans from ${homeFrom}` : '4K IPTV'}</p>
            <h1 id="hero-title">
              <span className="gradient-text">MojoOTT</span> IPTV: the #1 IPTV service with 50,000+ channels and 200,000+ VOD in 4K
            </h1>
            <p className="lead">
              Sign in once and <Link href="/channels/">50,000+ live channels</Link> plus 200,000+ VOD movies and series are on screen in 4K and Full HD, with a TV guide to show what is on. MojoOTT works on the <Link href="/devices/">TV, stick or phone you already own</Link>, for homes in the USA, Canada and Europe.
            </p>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary btn--lg">
                See plans and prices <Icon name="arrow" />
              </Link>
              {facts.freeTrial && (
                <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                  Ask for a free trial
                </WhatsAppButton>
              )}
            </div>
            <ul className="mj-hero__points">
              <li><Icon name="spark" /> Up to 4K</li>
              <li><Icon name="screens" /> 1, 2 or 3 screens</li>
              <li><Icon name="chat" /> 24/7 WhatsApp support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Plans: second section on the page */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="Plans & prices" title="Choose your MojoOTT plan" id="plans-title" center>
            Every plan opens the full [channel line-up](/channels/), the VOD library, 4K and Full HD streams, the TV guide and [24/7 support](/support/). The longer the plan, the less each month costs.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facts */}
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

      {/* How it works */}
      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="How it works" title="Three steps to your first channel" id="how-title">
            No engineer, no dish and no box to rent. A [supported device](/devices/) and a home internet line are all it takes.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Movies & series poster strip */}
      <section className="section section--alt" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="VOD library" title="200,000+ movies and series, ready when you are" id="vod-title">
            Browse by genre, season and year, with poster art for every title. Here is a small taste of the artwork inside the MojoOTT library; the [channels page](/channels/) explains how the live side is organised.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* Player screenshots */}
      <section className="section" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Real player screens" title="A look at the MojoOTT player screens" id="gallery-title">
            Unedited captures from a player app: live sport with its schedule, network stations, premium drama and full series. All of it comes with one [MojoOTT plan](/pricing/).
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Want to see these channels on your own screen?</p>
              <p>Compare the <Link href="/pricing/">plans</Link>, check your <Link href="/devices/">device</Link>, or ask whether a channel you follow is included.</p>
            </div>
            <div className="btn-row">
              <Link href="/pricing/" className="btn btn--primary">View plans <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Ask about a channel</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Content sections */}
      <section className="section section--alt" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="What you can watch" title="Sport, movies, news and family TV, neatly sorted" id="cats-title">
            Every kind of programme has its own group, so tonight’s match or the next episode is only a few clicks away.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Devices */}
      <section className="section" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Devices" title="Works on the screens you already have" id="devices-title">
            Mojo OTT runs on [Fire TV Stick](/installation/firestick/), [Samsung](/installation/samsung-tv/) and [LG](/installation/lg-tv/) Smart TVs, [Android TV](/installation/android-tv/), Apple TV, MAG boxes, phones, tablets and computers. Each has a step-by-step guide.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/devices/" className="btn btn--secondary">All supported devices <Icon name="arrow" /></Link>
            <Link href="/installation/" className="btn btn--ghost">Setup guides</Link>
          </div>
        </div>
      </section>

      {/* Reseller teaser */}
      <section className="section section--alt" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">For resellers</span>
              <h2 id="resell-title">Run your own IPTV business with MojoOTT</h2>
              <p className="lead">
                Buy credits in bulk, create client lines from your own panel and set your own retail prices. One credit is one month for one connection, and packs start at {packs[0].credits} credits for {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller program <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Ask for a panel demo</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Your own panel</strong> to create, renew and track client lines</span></li>
              <li><Icon name="coins" /> <span><strong>Credit packs</strong> from {packs[0].credits} to {packs[packs.length - 1].credits} credits</span></li>
              <li><Icon name="calc" /> <span><strong>Profit calculator</strong> on the <Link href="/reseller/">reseller page</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Direct WhatsApp line</strong> to the MojoOTT team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Quick answers before you join" id="faq-title">
              Short answers to what people ask most. The [full FAQ](/faq/) and the [support centre](/support/) go deeper.
            </SectionHead>
            <div className="faq-foot">
              <p>Another question?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Message the team</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Blog */}
      <section className="section section--alt" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="From the blog" title="Read these two guides first" id="blog-title">
            Practical articles from the MojoOTT team, with no jargon. More on the [blog](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your evening line-up is one message away"
        text="Pick a plan today, or [ask for a free trial](/free-trial/) and test the picture on your own TV first."
        primary={{ href: '/pricing/', label: 'View MojoOTT plans' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
