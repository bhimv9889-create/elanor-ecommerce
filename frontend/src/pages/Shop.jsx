import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ShopGrid from "../components/ShopGrid";
import { fetchProducts } from "../lib/api";

const CATEGORY_META = {
  wellness: {
    title: "Wellness Rituals",
    eyebrow: "Mind · Body · Energy",
    copy: "Daily herbal supplements for clarity, strength and steady energy — clean, plant-based, and made for real, modern lives.",
  },
  beauty: {
    title: "Beauty Rituals",
    eyebrow: "Face · Hair · Body",
    copy: "Traditional powders and scrubs for face, hair and body — the DIY rituals your grandmother trusted, in modern, honest packaging.",
  },
  "chai-rituals": {
    title: "Chai Rituals",
    eyebrow: "Garam Pani Daalo. Powder Daalo.",
    copy: "Our tradition-rooted sub-line — Chai Black and gold, dense spice illustration, and a bilingual voice no other premium brand dares to use.",
  },
};

export default function Shop() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const [products, setProducts] = useState([]);

  const meta = category ? CATEGORY_META[category] : null;
  const isChai = category === "chai-rituals";

  useEffect(() => {
    fetchProducts({ category, q }).then(setProducts);
  }, [category, q]);

  useEffect(() => {
    document.title = q
      ? `Results for "${q}" — Élanor`
      : meta
      ? `${meta.title} — Élanor`
      : "Shop All Rituals — Élanor";
  }, [q, meta]);

  const heading = q ? `Results for "${q}"` : meta ? meta.title : "All Rituals";
  const eyebrow = q ? "Search Results" : meta ? meta.eyebrow : "The Full Range";
  const copy = q
    ? ""
    : meta
    ? meta.copy
    : "Every ritual, in one place — Wellness, Beauty and Chai Rituals. Clean ingredients, honestly described.";

  return (
    <div className={isChai ? "bg-chai-black text-chai-gold min-h-[60vh]" : ""}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14">
        <div className="mb-10">
          <span
            className={`text-xs tracked-wide uppercase ${
              isChai ? "text-chai-gold/80" : "text-gold"
            }`}
          >
            {eyebrow}
          </span>
          <h1
            className={`font-display text-4xl mt-2 ${
              isChai ? "text-chai-gold" : "text-sage-deep"
            }`}
          >
            {heading}
          </h1>
          {copy && (
            <p
              className={`text-sm mt-3 max-w-xl ${
                isChai ? "text-chai-gold/70" : "text-ink/70"
              }`}
            >
              {copy}
            </p>
          )}
        </div>
        <ShopGrid products={products} initialQuery={q} isChai={isChai} />
      </div>
    </div>
  );
}
