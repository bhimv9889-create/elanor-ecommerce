import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { fetchOrderByNumber, fetchProductBySlug } from "../lib/api";
import { paymentMethodLabel } from "../lib/paymentLabels";
import ProductArt from "../components/ProductArt";
import OrderTracker from "../components/OrderTracker";
import NotFound from "./NotFound";

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function OrderDetails() {
  const { orderNumber } = useParams();
  const { token } = useAuth();
  const { addItem } = useCart();
  const [order, setOrder] = useState(null);
  const [products, setProducts] = useState({});
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchOrderByNumber(orderNumber, token)
      .then(async (data) => {
        setOrder(data);
        document.title = `Order ${data.orderNumber} — Élanor`;
        const entries = await Promise.all(
          data.items.map((item) =>
            fetchProductBySlug(item.slug)
              .then((p) => [item.slug, p])
              .catch(() => [item.slug, null])
          )
        );
        setProducts(Object.fromEntries(entries));
      })
      .catch(() => setNotFound(true));
  }, [orderNumber, token]);

  if (notFound) return <NotFound />;
  if (!order) return null;

  function buyAgain(item) {
    const product = products[item.slug];
    addItem(
      {
        slug: item.slug,
        name: item.name,
        price: item.price,
        category: product?.category || "wellness",
        weight: product?.weight || "",
      },
      1
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 md:px-8 py-14">
      <nav className="text-xs tracked-wide uppercase text-ink/50 mb-8 flex flex-wrap gap-2 items-center">
        <Link to="/account" className="hover:text-gold">
          Your Account
        </Link>
        <span>/</span>
        <Link to="/orders" className="hover:text-gold">
          Your Orders
        </Link>
        <span>/</span>
        <span className="text-ink">Order Details</span>
      </nav>

      <h1 className="font-display text-4xl text-sage-deep mb-3">Order Details</h1>
      <p className="text-sm text-ink/60 mb-10">
        Order placed {formatDate(order.createdAt)} · Order number {order.orderNumber}
      </p>

      <div className="bg-white/40 border border-sage-soft/30 rounded-card p-6 md:p-8 mb-10">
        <h2 className="text-xs tracked-wide uppercase text-sage mb-6">
          {order.currentStageLabel}
        </h2>
        <OrderTracker steps={order.trackingSteps} />
      </div>

      <div className="grid sm:grid-cols-3 gap-6 mb-10 bg-beige/50 rounded-card p-6">
        <div>
          <h2 className="text-xs tracked-wide uppercase text-sage mb-2">Ship To</h2>
          <p className="text-sm text-ink/80 leading-relaxed">
            {order.customerName}
            <br />
            {order.addressLine1}
            {order.addressLine2 ? `, ${order.addressLine2}` : ""}
            <br />
            {order.city}, {order.state} {order.pincode}
          </p>
        </div>
        <div>
          <h2 className="text-xs tracked-wide uppercase text-sage mb-2">Payment Method</h2>
          <p className="text-sm text-ink/80">{paymentMethodLabel(order.paymentMethod)}</p>
        </div>
        <div>
          <h2 className="text-xs tracked-wide uppercase text-sage mb-2">Order Summary</h2>
          <div className="text-sm text-ink/80 space-y-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{order.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>{order.shipping === 0 ? "Free" : `₹${order.shipping}`}</span>
            </div>
            <div className="flex justify-between font-display text-base text-ink pt-1 mt-1 border-t border-sage-soft/40">
              <span>Total</span>
              <span>₹{order.total}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {order.items.map((item) => {
          const product = products[item.slug];
          return (
            <div
              key={item.slug}
              className="flex flex-col sm:flex-row gap-4 bg-white/40 border border-sage-soft/30 rounded-card p-5"
            >
              <Link to={`/product/${item.slug}`} className="w-20 h-20 shrink-0 rounded-xl overflow-hidden">
                <ProductArt
                  name={item.name}
                  category={product?.category || "wellness"}
                  className="w-full h-full"
                />
              </Link>
              <div className="flex-1">
                <Link
                  to={`/product/${item.slug}`}
                  className="font-display text-lg text-sage-deep hover:text-gold"
                >
                  {item.name}
                </Link>
                <p className="text-sm text-ink/60 mt-1">
                  Qty: {item.qty} · ₹{item.price} each
                </p>
                <p className="font-display text-base text-ink mt-1">₹{item.price * item.qty}</p>
              </div>
              <div className="flex sm:flex-col gap-2 sm:w-40 shrink-0">
                <button
                  onClick={() => buyAgain(item)}
                  className="flex-1 rounded-full bg-ink text-ivory px-4 py-2.5 text-[11px] tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor"
                >
                  Buy It Again
                </button>
                <Link
                  to={`/product/${item.slug}`}
                  className="flex-1 text-center rounded-full border border-sage-soft px-4 py-2.5 text-[11px] tracked-wide uppercase hover:border-ink transition-colors"
                >
                  View Item
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
