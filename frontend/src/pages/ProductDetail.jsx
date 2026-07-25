import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import ProductArt from "../components/ProductArt";
import QuantityStepper from "../components/QuantityStepper";
import RelatedProducts from "../components/RelatedProducts";
import WishlistButton from "../components/WishlistButton";
import { BENEFIT_ICONS } from "../components/Icons";
import { useCart } from "../context/CartContext";
import { fetchProductBySlug, fetchProducts } from "../lib/api";
import NotFound from "./NotFound";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setQty(1);
    setNotFound(false);
    fetchProductBySlug(slug)
      .then((p) => {
        setProduct(p);
        document.title = `${p.name} — Élanor`;
        return fetchProducts({ category: p.category });
      })
      .then((categoryProducts) => {
        setRelated(categoryProducts.filter((p) => p.slug !== slug).slice(0, 4));
      })
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) return <NotFound />;
  if (!product) return null;

  const isChai = product.category === "chai";

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  function handleBuyNow() {
    addItem(product, qty);
    navigate("/cart");
  }

  return (
    <div className={isChai ? "bg-chai-black text-chai-gold" : ""}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-12">
        <nav className="text-xs tracked-wide uppercase text-ink/50 mb-8 flex gap-2 items-center">
          <Link to="/shop" className={isChai ? "text-chai-gold/60" : ""}>
            Shop
          </Link>
          <span>/</span>
          <Link
            to={`/shop/${product.category === "chai" ? "chai-rituals" : product.category}`}
            className={isChai ? "text-chai-gold/60" : ""}
          >
            {product.category === "chai" ? "Chai Rituals" : product.category}
          </Link>
          <span>/</span>
          <span className={isChai ? "text-chai-gold" : "text-ink"}>{product.name}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="aspect-square rounded-card overflow-hidden border border-sage-soft/30">
            <ProductArt name={product.name} category={product.category} className="w-full h-full" />
          </div>

          <div>
            <span className={`text-xs tracked-wide uppercase ${isChai ? "text-chai-gold/70" : "text-gold"}`}>
              {product.weight} · {product.form}
            </span>
            <div className="flex items-center justify-between gap-3 mt-3 mb-2">
              <h1 className={`font-display text-4xl ${isChai ? "text-chai-gold" : "text-sage-deep"}`}>
                {product.name}
              </h1>
              <WishlistButton product={product} className="shrink-0" />
            </div>
            <p className={`font-display italic text-lg mb-5 ${isChai ? "text-chai-gold/80" : "text-sage"}`}>
              {product.tagline}
            </p>

            <div className="flex items-center gap-3 mb-6">
              <span className={`text-2xl font-display ${isChai ? "text-chai-gold" : "text-ink"}`}>
                ₹{product.price}
              </span>
              <span className={`text-xs ${isChai ? "text-chai-gold/60" : "text-ink/50"}`}>
                inclusive of all taxes
              </span>
            </div>

            <p className={`text-sm leading-relaxed mb-8 ${isChai ? "text-chai-gold/80" : "text-ink/75"}`}>
              {product.description}
            </p>

            <div className="flex flex-wrap gap-6 mb-8">
              {product.tags.map((tag) => {
                const Icon = BENEFIT_ICONS[tag];
                if (!Icon) return null;
                return (
                  <div key={tag} className="flex items-center gap-2">
                    <Icon className={`w-5 h-5 ${isChai ? "text-chai-gold" : "text-sage-deep"}`} />
                    <span className="text-[11px] tracked-wide uppercase capitalize">{tag}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-4 mb-4">
              <QuantityStepper qty={qty} onChange={setQty} label={product.name} theme={isChai ? "chai" : ""} />
              <button
                onClick={handleAdd}
                className={`flex-1 rounded-full px-6 py-3 text-xs tracked-wide uppercase transition-colors duration-300 ease-elanor ${
                  isChai
                    ? "bg-chai-gold text-chai-black hover:opacity-90"
                    : "bg-ink text-ivory hover:bg-sage-deep"
                }`}
              >
                {added ? "Added ✓" : "Add to Cart"}
              </button>
            </div>
            <button
              onClick={handleBuyNow}
              className={`w-full rounded-full border px-6 py-3 text-xs tracked-wide uppercase transition-colors duration-300 ease-elanor ${
                isChai
                  ? "border-chai-gold text-chai-gold hover:bg-chai-gold hover:text-chai-black"
                  : "border-ink hover:bg-ink hover:text-ivory"
              }`}
            >
              Buy Now
            </button>

            <div className="mt-10">
              <h2 className={`text-xs tracked-wide uppercase mb-3 ${isChai ? "text-chai-gold/70" : "text-sage"}`}>
                Benefits
              </h2>
              <ul className="space-y-2 text-sm">
                {product.benefits.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className={isChai ? "text-chai-gold" : "text-gold"}>—</span>
                    <span className={isChai ? "text-chai-gold/85" : "text-ink/80"}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h2 className={`text-xs tracked-wide uppercase mb-3 ${isChai ? "text-chai-gold/70" : "text-sage"}`}>
                How to Use
              </h2>
              <p className={`text-sm leading-relaxed ${isChai ? "text-chai-gold/85" : "text-ink/80"}`}>
                {product.usage}
              </p>
            </div>

            <div className="mt-8">
              <h2 className={`text-xs tracked-wide uppercase mb-3 ${isChai ? "text-chai-gold/70" : "text-sage"}`}>
                Ingredients
              </h2>
              <p className={`text-sm leading-relaxed ${isChai ? "text-chai-gold/85" : "text-ink/80"}`}>
                {product.ingredients}
              </p>
            </div>

            <p className={`mt-8 text-xs italic ${isChai ? "text-chai-gold/50" : "text-ink/40"}`}>
              Élanor describes rituals and benefits; we never make medical claims or promises of cures.
            </p>
          </div>
        </div>

        <RelatedProducts products={related} isChai={isChai} />
      </div>
    </div>
  );
}
