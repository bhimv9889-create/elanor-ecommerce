import { Link } from "react-router-dom";
import ProductArt from "./ProductArt";
import QuantityStepper from "./QuantityStepper";
import WishlistButton from "./WishlistButton";
import { useCart } from "../context/CartContext";

const CATEGORY_LABELS = {
  wellness: "Wellness",
  beauty: "Beauty",
  chai: "Chai Rituals",
};

export default function ProductCard({ product }) {
  const { items, addItem, updateQty } = useCart();
  const cartItem = items.find((i) => i.slug === product.slug);
  const qty = cartItem?.qty || 0;
  const isChai = product.category === "chai";

  return (
    <div
      className={`group flex flex-col rounded-card overflow-hidden border transition-shadow duration-500 ease-elanor ${
        isChai
          ? "bg-chai-black text-chai-gold border-chai-gold/30 hover:shadow-[0_10px_40px_-15px_rgba(194,161,92,0.35)]"
          : "bg-white/40 border-sage-soft/30 hover:shadow-[0_10px_40px_-15px_rgba(60,72,56,0.35)]"
      }`}
    >
      <div className="relative">
        <Link to={`/product/${product.slug}`} className="block">
          <div className="aspect-[4/5] w-full [container-type:size]">
            <ProductArt
              name={product.name}
              category={product.category}
              className="w-full h-full transition-transform duration-700 ease-elanor group-hover:scale-[1.03]"
            />
          </div>
        </Link>
        <WishlistButton
          product={product}
          className="absolute top-3 right-3 bg-ivory/80 backdrop-blur rounded-full p-2"
        />
      </div>
      <div className="p-5 flex flex-col gap-2 flex-1">
        <span
          className={`text-[10px] tracked-wide uppercase ${
            isChai ? "text-chai-gold/70" : "text-sage"
          }`}
        >
          {CATEGORY_LABELS[product.category] || product.category} · {product.weight}
        </span>
        <Link to={`/product/${product.slug}`}>
          <h3
            className={`font-display text-xl leading-snug transition-colors ${
              isChai ? "text-chai-gold hover:text-chai-gold/80" : "text-sage-deep hover:text-gold"
            }`}
          >
            {product.name}
          </h3>
        </Link>
        <p
          className={`text-sm leading-relaxed line-clamp-2 ${
            isChai ? "text-chai-gold/70" : "text-ink/70"
          }`}
        >
          {product.shortDescription}
        </p>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className={`font-display text-lg ${isChai ? "text-chai-gold" : "text-ink"}`}>
            ₹{product.price}
          </span>
          {qty > 0 ? (
            <QuantityStepper
              qty={qty}
              onChange={(next) => updateQty(product.slug, next)}
              label={product.name}
              min={0}
              theme={isChai ? "chai" : ""}
            />
          ) : (
            <button
              onClick={() => addItem(product, 1)}
              className={`text-[11px] tracked-wide uppercase rounded-full border px-4 py-2 transition-colors duration-300 ease-elanor ${
                isChai
                  ? "border-chai-gold text-chai-gold hover:bg-chai-gold hover:text-chai-black"
                  : "border-ink hover:bg-ink hover:text-ivory"
              }`}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
