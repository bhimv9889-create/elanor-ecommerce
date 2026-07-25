import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchMyOrders } from "../lib/api";

export default function Orders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    document.title = "Your Orders — Élanor";
    fetchMyOrders(token)
      .then(setOrders)
      .catch(() => setOrders([]));
  }, [token]);

  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8 py-14">
      <h1 className="font-display text-4xl text-sage-deep mb-10">Your Orders</h1>

      {orders === null ? (
        <p className="text-sm text-ink/60">Loading your orders…</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-display text-2xl text-sage-deep mb-2">No orders yet</p>
          <p className="text-sm text-ink/60 mb-8">Your placed orders will show up here.</p>
          <Link
            to="/shop"
            className="inline-block rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors"
          >
            Shop All Rituals
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <div
              key={order.orderNumber}
              className="bg-white/40 border border-sage-soft/30 rounded-card p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs tracked-wide uppercase text-sage">
                    Order {order.orderNumber}
                  </p>
                  <p className="text-xs text-ink/50 mt-0.5">
                    {new Date(order.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <span className="text-[11px] tracked-wide uppercase rounded-full border border-sage-soft px-3 py-1 text-sage-deep">
                  {order.currentStageLabel}
                </span>
              </div>

              <ul className="space-y-1.5 text-sm mb-4">
                {order.items.map((item) => (
                  <li key={item.slug} className="flex justify-between gap-3 text-ink/80">
                    <span>
                      {item.name} <span className="text-ink/40">× {item.qty}</span>
                    </span>
                    <span>₹{item.price * item.qty}</span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center justify-between pt-4 border-t border-sage-soft/40">
                <span className="font-display text-lg text-ink">Total: ₹{order.total}</span>
                <Link
                  to={`/orders/${order.orderNumber}`}
                  className="text-[11px] tracked-wide uppercase rounded-full border border-ink px-4 py-2 hover:bg-ink hover:text-ivory transition-colors duration-300 ease-elanor"
                >
                  Order Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
