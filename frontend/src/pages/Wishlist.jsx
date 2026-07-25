import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const { items, loaded } = useWishlist();

  useEffect(() => {
    document.title = "Your Wish List — Élanor";
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
      <h1 className="font-display text-4xl text-sage-deep mb-10">Your Wish List</h1>

      {!loaded ? (
        <p className="text-sm text-ink/60">Loading your wish list…</p>
      ) : items.length === 0 ? (
        <div className="text-center py-16">
          <p className="font-display text-2xl text-sage-deep mb-2">Your wish list is empty</p>
          <p className="text-sm text-ink/60 mb-8">
            Tap the heart on any ritual to save it here for later.
          </p>
          <Link
            to="/shop"
            className="inline-block rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors"
          >
            Shop All Rituals
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
