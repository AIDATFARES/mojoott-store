import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Features: 50,000+ Channels, 200,000+ VOD, 4K & EPG';
const description =
  'MojoOTT features of the best IPTV subscription: 50,000+ channels and 200,000+ VOD in 4K & Full HD, a TV guide, three login types and 24/7 support.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels with a guide you can read at a glance',
    text: 'Channels are sorted into groups by type and country, each showing its logo and the programme on air. Jump from sport to news to entertainment, and keep your favourites at the top of the list.',
    points: ['50,000+ live channels', 'Now and next in the TV guide', 'Favourites and recent channels in most apps'],
    image: '/images/player/mj-abc-morning-show.webp',
    alt: 'MojoOTT player with network stations listed by city, a morning show playing and the guide timeline underneath',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD library',
    title: '200,000+ VOD movies and series for the nights live TV can wait',
    text: 'Movies and series have their own shelves with poster art and ratings. Episodes are sorted by season, and most players resume at the minute you stopped.',
    points: ['Movies and complete series', 'Poster art, rating and synopsis', 'Resume where you left off in most apps'],
    image: '/images/player/mj-netflix-4k-series.webp',
    alt: 'MojoOTT 4K series section showing rows of poster tiles with year and rating',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Many screens',
    title: 'One login for the TV, the laptop and the phone',
    text: 'Put the player on every device in the house. The plan sets how many stream together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate setup guide for each device'],
    image: '/images/sections/mj-device-row.webp',
    alt: 'Illustration of a TV, a laptop, a phone and a streaming stick all running MojoOTT',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What MojoOTT gives you, feature by feature"
        lead="MojoOTT combines live TV, a VOD library, a TV guide and a choice of login types in one subscription. This page shows what each feature means in daily use, so you know what to expect before you compare [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="At a glance" title="Eight features in every MojoOTT plan" id="all-features-title">
            All of them come with every [plan](/pricing/), whatever its length or number of screens.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to sign in with one subscription" id="login-title">
            We send the login that suits your device. The [plan guide](/blog/choose-iptv-plan/) compares them in more depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. The app can fetch groups, the guide and the VOD library on its own, which is why most modern players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that nearly every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and linked to the box’s MAC address. The <Link href="/installation/mag/">MAG guide</Link> shows where to type it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See every feature on your own TV"
        text="Ask for a [free trial](/free-trial/) or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Choose my plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Get a free trial"
      />
    </>
  );
}
