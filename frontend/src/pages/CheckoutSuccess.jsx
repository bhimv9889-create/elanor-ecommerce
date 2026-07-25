import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LotusIcon } from "../components/Icons";

export default function CheckoutSuccess() {
  const [params] = useSearchParams();
  const orderNumber = params.get("order");

  useEffect(() => {
    document.title = "Order Confirmed — Élanor";
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center">
      <LotusIcon className="w-12 h-7 mx-auto mb-6 text-gold" />
      <h1 className="font-display text-4xl text-sage-deep mb-4">Your ritual is on its way.</h1>
      <p className="text-sm text-ink/70 mb-2">Thank you — your order has been placed.</p>
      {orderNumber && (
        <p className="text-xs tracked-wide uppercase text-sage mb-8">
          Order Number: {orderNumber}
        </p>
      )}
      <p className="text-sm text-ink/60 max-w-md mx-auto mb-10">
        We've sent a confirmation to your email. Your order will be processed and shipped
        within 2–4 business days.
      </p>
      <Link
        to="/shop"
        className="inline-block rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
