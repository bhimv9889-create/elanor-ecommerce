import { useEffect } from "react";
import PageHero from "../components/PageHero";
import InfoPageNav from "../components/InfoPageNav";
import { FREE_SHIPPING_THRESHOLD, SHIPPING_FEE } from "../lib/pricing";

function Section({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-2xl text-sage-deep">{title}</h2>
      <div className="text-sm text-ink/75 leading-relaxed space-y-3">{children}</div>
    </section>
  );
}

export default function ShippingReturns() {
  useEffect(() => {
    document.title = "Shipping & Returns — Élanor";
  }, []);

  return (
    <div>
      <PageHero
        eyebrow="Shipping & Returns"
        title="Getting your ritual to you"
        subtitle="The plain-language version of our shipping, returns and refund policy."
      />
      <div className="mx-auto max-w-3xl px-5 md:px-8 pb-16 space-y-10">
        <Section title="Shipping">
          <p>
            Free shipping on orders of ₹{FREE_SHIPPING_THRESHOLD} or more. Below
            that, a flat ₹{SHIPPING_FEE} shipping fee applies at checkout.
          </p>
          <p>
            Orders are processed and shipped within 2–4 business days. Once
            dispatched, standard delivery typically takes another 3–7 business
            days depending on your location.
          </p>
        </Section>

        <Section title="Returns & Replacements">
          <p>
            Because our wellness and beauty products are consumables, opened
            items can't be accepted back for hygiene and safety reasons.
          </p>
          <p>
            Unopened products in their original packaging can be returned
            within 7 days of delivery. If an item arrives damaged or incorrect,
            contact us within 48 hours of delivery with a photo, and we'll
            arrange a free replacement.
          </p>
        </Section>

        <Section title="Refunds">
          <p>
            Approved refunds are processed within 5–7 business days to your
            original payment method. Cash-on-delivery orders are refunded as
            store credit.
          </p>
        </Section>
      </div>
      <InfoPageNav current="/shipping-returns" />
    </div>
  );
}
