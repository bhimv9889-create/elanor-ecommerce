import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductArt from "../components/ProductArt";
import QuantityStepper from "../components/QuantityStepper";
import { shippingFor } from "../lib/pricing";

export default function Cart() {
  const { items, updateQty, removeItem, subtotal, hydrated } = useCart();
  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  useEffect(() => {
    document.title = "Your Cart — Élanor";
  }, []);

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl text-sage-deep mb-3">Your cart is empty</h1>
        <p className="text-sm text-ink/60 mb-8">No rituals in your cart yet. Let's find you one.</p>
        <Link
          to="/shop"
          className="inline-block rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors"
        >
          Shop All Rituals
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 md:px-8 py-14">
      <h1 className="font-display text-4xl text-sage-deep mb-10">Your Cart</h1>

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2 space-y-5">
          {items.map((item) => (
            <div key={item.slug} className="flex gap-4 bg-white/40 border border-sage-soft/30 rounded-card p-4">
              <Link to={`/product/${item.slug}`} className="w-20 h-20 shrink-0 rounded-xl overflow-hidden">
                <ProductArt name={item.name} category={item.category} className="w-full h-full" />
              </Link>
              <div className="flex-1 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="flex-1">
                  <Link to={`/product/${item.slug}`}>
                    <h3 className="font-display text-lg text-sage-deep hover:text-gold">{item.name}</h3>
                  </Link>
                  <p className="text-xs text-ink/50 tracked-wide uppercase">{item.weight}</p>
                </div>
                <QuantityStepper
                  qty={item.qty}
                  onChange={(qty) => updateQty(item.slug, qty)}
                  label={item.name}
                />
                <span className="w-20 text-right font-display text-lg">₹{item.price * item.qty}</span>
                <button
                  aria-label={`Remove ${item.name} from cart`}
                  onClick={() => removeItem(item.slug)}
                  className="text-xs tracked-wide uppercase text-ink/40 hover:text-ink"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-beige/50 rounded-card p-7 h-fit">
          <h2 className="font-display text-xl text-sage-deep mb-5">Order Summary</h2>
          <div className="space-y-3 text-sm text-ink/80">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-sage-deep/70">Free shipping on orders above ₹599.</p>
            )}
          </div>
          <div className="flex justify-between mt-5 pt-5 border-t border-sage-soft/40 font-display text-lg text-ink">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 block text-center rounded-full bg-ink text-ivory px-6 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor"
          >
            Proceed to Checkout
          </Link>
          <Link
            to="/shop"
            className="mt-3 block text-center text-xs tracked-wide uppercase text-sage-deep hover:text-gold"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
