import { useMemo, useState } from "react";
import ProductCard from "./ProductCard";

export default function ShopGrid({ products, initialQuery = "", isChai = false }) {
  const [sort, setSort] = useState("featured");
  const [tag, setTag] = useState("all");

  const tags = useMemo(() => {
    const set = new Set();
    products.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return ["all", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    let list = products;
    if (tag !== "all") {
      list = list.filter((p) => p.tags.includes(tag));
    }
    list = [...list];
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, sort, tag]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between mb-8">
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t)}
              className={`text-[11px] tracked-wide uppercase rounded-full px-4 py-2 border transition-colors ${
                tag === t
                  ? isChai
                    ? "bg-chai-gold text-chai-black border-chai-gold"
                    : "bg-ink text-ivory border-ink"
                  : isChai
                  ? "border-chai-gold/40 text-chai-gold/70 hover:border-chai-gold"
                  : "border-sage-soft text-ink/70 hover:border-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <label
          className={`flex items-center gap-2 text-[11px] tracked-wide uppercase ${
            isChai ? "text-chai-gold/70" : "text-ink/70"
          }`}
        >
          Sort
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className={`bg-transparent border rounded-full px-3 py-2 outline-none ${
              isChai ? "border-chai-gold/40 text-chai-gold" : "border-sage-soft text-ink"
            }`}
          >
            <option value="featured" className="text-ink">Featured</option>
            <option value="price-asc" className="text-ink">Price: Low to High</option>
            <option value="price-desc" className="text-ink">Price: High to Low</option>
            <option value="rating" className="text-ink">Top Rated</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-24">
          <p
            className={`font-display text-2xl mb-2 ${
              isChai ? "text-chai-gold" : "text-sage-deep"
            }`}
          >
            No rituals found
          </p>
          <p className={`text-sm ${isChai ? "text-chai-gold/60" : "text-ink/60"}`}>
            {initialQuery
              ? `We couldn't find anything for "${initialQuery}". Try another search.`
              : "Try a different filter."}
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
