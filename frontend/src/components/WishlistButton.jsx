import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { HeartIcon } from "./Icons";

export default function WishlistButton({ product, className = "" }) {
  const { isAuthenticated } = useAuth();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const saved = isAuthenticated && isWishlisted(product.slug);

  function handleClick(e) {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate("/login", { state: { from: location.pathname + location.search } });
      return;
    }
    toggleWishlist(product);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
      className={`transition-colors ${saved ? "text-red-500" : "text-ink/40 hover:text-red-500"} ${className}`}
    >
      <HeartIcon className="w-5 h-5" filled={saved} />
    </button>
  );
}
