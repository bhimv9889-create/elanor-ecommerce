import { Link } from "react-router-dom";
import ProductArt from "./ProductArt";
import { LotusIcon } from "./Icons";

export default function RelatedProducts({ products, isChai = false }) {
  if (!products?.length) return null;

  return (
    <div className="mt-24">
      <div className="flex items-center gap-3 mb-8">
        <LotusIcon className={`w-8 h-5 ${isChai ? "text-chai-gold" : "text-gold"}`} />
        <h2
          className={`font-display text-2xl ${
            isChai ? "text-chai-gold" : "text-sage-deep"
          }`}
        >
          You May Also Ritual With
        </h2>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {products.map((p) => (
          <Link
            key={p.slug}
            to={`/product/${p.slug}`}
            className="block rounded-card overflow-hidden border border-sage-soft/30 bg-white/40"
          >
            <div className="aspect-square">
              <ProductArt name={p.name} category={p.category} className="w-full h-full" />
            </div>
            <div className="p-4">
              <h3 className="font-display text-lg text-sage-deep">{p.name}</h3>
              <p className="text-sm text-ink/60">₹{p.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
