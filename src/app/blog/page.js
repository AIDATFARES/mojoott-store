import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Blog: How to Choose an IPTV Plan & Stop Buffering';
const description =
  'MojoOTT blog on the best IPTV subscription: two in-depth guides on choosing an IPTV plan and on stopping buffering, with 4K speed tips.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Blog', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Blog"
        title="The MojoOTT blog: two guides for smarter IPTV viewing"
        lead="Long, practical reads from the Mojo OTT team: how to choose the right plan and how to end buffering for good. Short answers are in the [support centre](/support/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Want a topic covered?" text="Tell the MojoOTT team what you would like to read through the [contact page](/contact/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
