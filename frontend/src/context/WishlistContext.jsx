import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuth } from "./AuthContext";
import { fetchWishlist, addToWishlist, removeFromWishlist } from "../lib/api";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setItems([]);
      setLoaded(false);
      return;
    }
    fetchWishlist(token)
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoaded(true));
  }, [isAuthenticated, token]);

  const slugs = useMemo(() => new Set(items.map((p) => p.slug)), [items]);

  function isWishlisted(slug) {
    return slugs.has(slug);
  }

  async function toggleWishlist(product) {
    if (!isAuthenticated) return;
    if (isWishlisted(product.slug)) {
      setItems((prev) => prev.filter((p) => p.slug !== product.slug));
      await removeFromWishlist(product.slug, token).catch(() => {
        setItems((prev) => [...prev, product]);
      });
    } else {
      setItems((prev) => [...prev, product]);
      await addToWishlist(product.slug, token).catch(() => {
        setItems((prev) => prev.filter((p) => p.slug !== product.slug));
      });
    }
  }

  const value = { items, loaded, isWishlisted, toggleWishlist };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}
