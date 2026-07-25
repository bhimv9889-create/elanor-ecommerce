import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Account() {
  const { user } = useAuth();

  useEffect(() => {
    document.title = "Your Account — Élanor";
  }, []);

  return (
    <div className="mx-auto max-w-2xl px-5 md:px-8 py-14">
      <h1 className="font-display text-4xl text-sage-deep mb-10">Your Account</h1>

      <div className="bg-white/40 border border-sage-soft/30 rounded-card p-7 space-y-5">
        <div>
          <span className="text-xs tracked-wide uppercase text-sage">Full Name</span>
          <p className="text-sm text-ink mt-1">{user.name}</p>
        </div>
        <div>
          <span className="text-xs tracked-wide uppercase text-sage">Email</span>
          <p className="text-sm text-ink mt-1">{user.email}</p>
        </div>
        {user.phone && (
          <div>
            <span className="text-xs tracked-wide uppercase text-sage">Phone</span>
            <p className="text-sm text-ink mt-1">{user.phone}</p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mt-8">
        <Link
          to="/orders"
          className="rounded-full border border-ink px-6 py-3 text-xs tracked-wide uppercase hover:bg-ink hover:text-ivory transition-colors duration-300 ease-elanor"
        >
          Your Orders
        </Link>
        <Link
          to="/wishlist"
          className="rounded-full border border-ink px-6 py-3 text-xs tracked-wide uppercase hover:bg-ink hover:text-ivory transition-colors duration-300 ease-elanor"
        >
          Your Wish List
        </Link>
        <Link
          to="/forgot-password"
          className="rounded-full border border-sage-soft px-6 py-3 text-xs tracked-wide uppercase hover:border-ink transition-colors"
        >
          Change Password
        </Link>
      </div>
    </div>
  );
}
