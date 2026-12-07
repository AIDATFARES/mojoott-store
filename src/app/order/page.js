import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'MojoOTT Order Form: Choose Your IPTV Plan, Screens & Device';
const description =
  'MojoOTT order form for the best IPTV subscription: pick 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. 4K and EPG included.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Place your MojoOTT order"
        lead="Choose a plan, the number of screens and your device, and the form writes a WhatsApp message for you. A team member then confirms the total, the payment and the activation in the chat. Want to compare first? See [all prices](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
