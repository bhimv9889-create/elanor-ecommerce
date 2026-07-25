import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { createOrder } from "../lib/api";
import { shippingFor } from "../lib/pricing";
import FormField from "../components/FormField";
import PaymentMethodSelector from "../components/PaymentMethodSelector";

function initialForm(user) {
  return {
    customerName: user?.name || "",
    email: user?.email || "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "cod",
    upiApp: "googlepay",
    upiId: "",
  };
}

function validate(form) {
  const e = {};
  if (!form.customerName.trim()) e.customerName = "Required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email";
  if (!/^[0-9]{10}$/.test(form.phone.replace(/\D/g, "")))
    e.phone = "Enter a 10-digit phone number";
  if (!form.addressLine1.trim()) e.addressLine1 = "Required";
  if (!form.city.trim()) e.city = "Required";
  if (!form.state.trim()) e.state = "Required";
  if (!/^[0-9]{6}$/.test(form.pincode.trim())) e.pincode = "Enter a 6-digit pincode";
  if (form.paymentMethod === "upi" && form.upiApp === "other" && !/^[\w.-]+@[\w.-]+$/.test(form.upiId.trim())) {
    e.upiId = "Enter a valid UPI ID (e.g. name@bank)";
  }
  return e;
}

export default function Checkout() {
  const { token, user } = useAuth();
  const { items, subtotal, clearCart, hydrated } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => initialForm(user));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const shipping = shippingFor(subtotal);
  const total = subtotal + shipping;

  useEffect(() => {
    document.title = "Checkout — Élanor";
  }, []);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    if (items.length === 0) {
      setServerError("Your cart is empty.");
      return;
    }

    setSubmitting(true);
    try {
      const data = await createOrder(
        {
          ...form,
          items: items.map((i) => ({ slug: i.slug, name: i.name, price: i.price, qty: i.qty })),
        },
        token
      );
      clearCart();
      navigate(`/checkout/success?order=${encodeURIComponent(data.orderNumber)}`);
    } catch (err) {
      setServerError(err.message || "Could not reach the server. Please try again.");
      setSubmitting(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-display text-3xl text-sage-deep mb-3">Your cart is empty</h1>
        <p className="text-sm text-ink/60 mb-8">Add a ritual to your cart before checking out.</p>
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
      <h1 className="font-display text-4xl text-sage-deep mb-10">Checkout</h1>

      <div className="grid md:grid-cols-3 gap-12">
        <form onSubmit={handleSubmit} className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-xs tracked-wide uppercase text-sage mb-4">Contact Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField label="Full Name" value={form.customerName} onChange={(v) => update("customerName", v)} error={errors.customerName} />
              <FormField label="Phone" value={form.phone} onChange={(v) => update("phone", v)} error={errors.phone} type="tel" />
              <FormField label="Email" value={form.email} onChange={(v) => update("email", v)} error={errors.email} type="email" className="sm:col-span-2" />
            </div>
          </section>

          <section>
            <h2 className="text-xs tracked-wide uppercase text-sage mb-4">Shipping Address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <FormField label="Address Line 1" value={form.addressLine1} onChange={(v) => update("addressLine1", v)} error={errors.addressLine1} className="sm:col-span-2" />
              <FormField label="Address Line 2 (optional)" value={form.addressLine2} onChange={(v) => update("addressLine2", v)} className="sm:col-span-2" />
              <FormField label="City" value={form.city} onChange={(v) => update("city", v)} error={errors.city} />
              <FormField label="State" value={form.state} onChange={(v) => update("state", v)} error={errors.state} />
              <FormField label="Pincode" value={form.pincode} onChange={(v) => update("pincode", v)} error={errors.pincode} />
            </div>
          </section>

          <PaymentMethodSelector form={form} onChange={update} error={errors.upiId} />

          {serverError && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-full bg-ink text-ivory px-6 py-4 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor disabled:opacity-60"
          >
            {submitting ? "Placing Order…" : `Place Order — ₹${total}`}
          </button>
        </form>

        <div className="bg-beige/50 rounded-card p-7 h-fit">
          <h2 className="font-display text-xl text-sage-deep mb-5">Order Summary</h2>
          <ul className="space-y-3 text-sm mb-5">
            {items.map((item) => (
              <li key={item.slug} className="flex justify-between gap-3">
                <span className="text-ink/80">
                  {item.name} <span className="text-ink/40">× {item.qty}</span>
                </span>
                <span>₹{item.price * item.qty}</span>
              </li>
            ))}
          </ul>
          <div className="space-y-2 text-sm text-ink/80 pt-4 border-t border-sage-soft/40">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
            </div>
          </div>
          <div className="flex justify-between mt-4 pt-4 border-t border-sage-soft/40 font-display text-lg">
            <span>Total</span>
            <span>₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
