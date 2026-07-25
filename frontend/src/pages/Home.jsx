import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ProductArt from "../components/ProductArt";
import {
  MindIcon,
  BodyIcon,
  EnergyIcon,
  LotusIcon,
  SprigIcon,
} from "../components/Icons";
import { fetchProducts } from "../lib/api";

const FEATURED_SLUGS = [
  "ashwagandha-root-powder",
  "bhringraj-powder",
  "multani-mitti-powder",
  "bridal-ubtan-mix",
];

const PILLARS = [
  { Icon: MindIcon, title: "Mind", copy: "Supports clarity, focus and emotional wellbeing." },
  { Icon: BodyIcon, title: "Body", copy: "Nourishes the body and supports overall health." },
  { Icon: EnergyIcon, title: "Energy", copy: "Boosts natural energy and reduces daily fatigue." },
];

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    document.title = "Élanor — Wellness. Balance. You.";
    fetchProducts().then((products) => {
      const bySlug = FEATURED_SLUGS.map((slug) =>
        products.find((p) => p.slug === slug)
      ).filter(Boolean);
      setFeatured(bySlug);
    });
  }, []);

  return (
    <div>
      <section className="relative grain overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 text-xs tracked-wide uppercase text-gold mb-6">
              <span className="w-6 h-px bg-gold" /> Brand Identity Guidelines,
              Lived
            </span>
            <h1 className="font-display text-5xl md:text-6xl leading-[1.05] text-sage-deep mb-6">
              Wellness. Balance. You.
            </h1>
            <p className="text-base md:text-lg text-ink/75 leading-relaxed max-w-md mb-8">
              Élanor turns time-tested Indian ingredients into quiet daily
              rituals — clean, plant-based, and made for real, modern lives.
              No miracle claims. No hype. Just honest formulations you can
              trust.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="rounded-full bg-ink text-ivory px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-sage-deep transition-colors duration-300 ease-elanor"
              >
                Shop All Rituals
              </Link>
              <Link
                to="/shop/chai-rituals"
                className="rounded-full border border-ink px-7 py-3.5 text-xs tracked-wide uppercase hover:bg-ink hover:text-ivory transition-colors duration-300 ease-elanor"
              >
                Explore Chai Rituals
              </Link>
            </div>
          </div>
          <div className="relative aspect-square rounded-card overflow-hidden border border-sage-soft/40">
            <ProductArt name="É" category="wellness" className="w-full h-full" />
            <div className="absolute bottom-6 left-6 right-6 bg-ivory/90 backdrop-blur rounded-2xl px-5 py-4 border border-sage-soft/40">
              <p className="font-display italic text-lg text-sage-deep">
                "Rooted in nature. Designed for you."
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {PILLARS.map(({ Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-card bg-beige/60 border border-sage-soft/30 p-8 text-center"
            >
              <Icon className="w-8 h-8 mx-auto mb-4 text-sage-deep" />
              <h3 className="font-display text-2xl text-sage-deep mb-2">
                {title}
              </h3>
              <p className="text-sm text-ink/70 leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          <Link
            to="/shop/wellness"
            className="group relative rounded-card overflow-hidden aspect-[4/3] border border-sage-soft/30"
          >
            <ProductArt name="W" category="wellness" className="w-full h-full" />
            <div className="absolute inset-0 bg-sage-deep/0 group-hover:bg-sage-deep/10 transition-colors" />
            <div className="absolute bottom-5 left-5">
              <h3 className="font-display text-2xl text-ivory drop-shadow">
                Wellness
              </h3>
              <span className="text-xs tracked-wide uppercase text-ivory/90">
                Mind · Body · Energy
              </span>
            </div>
          </Link>
          <Link
            to="/shop/beauty"
            className="group relative rounded-card overflow-hidden aspect-[4/3] border border-sage-soft/30"
          >
            <ProductArt name="B" category="beauty" className="w-full h-full" />
            <div className="absolute inset-0 bg-sage-deep/0 group-hover:bg-sage-deep/10 transition-colors" />
            <div className="absolute bottom-5 left-5">
              <h3 className="font-display text-2xl text-ivory drop-shadow">
                Beauty
              </h3>
              <span className="text-xs tracked-wide uppercase text-ivory/90">
                Face · Hair · Body
              </span>
            </div>
          </Link>
          <Link
            to="/shop/chai-rituals"
            className="group relative rounded-card overflow-hidden aspect-[4/3] bg-chai-black border border-chai-gold/40 flex items-end p-5"
          >
            <SprigIcon className="absolute top-6 right-6 w-8 h-10 text-chai-gold/50" />
            <div>
              <h3 className="font-display text-2xl text-chai-gold">
                Chai Rituals
              </h3>
              <span className="text-xs tracked-wide uppercase text-chai-gold/80">
                Garam pani daalo. Powder daalo.
              </span>
            </div>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-xs tracked-wide uppercase text-gold">
              The Élanor Ritual
            </span>
            <h2 className="font-display text-3xl text-sage-deep mt-2">
              Featured Rituals
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-xs tracked-wide uppercase text-sage-deep hover:text-gold hidden md:block"
          >
            View All →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-beige/50 py-20">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <LotusIcon className="w-10 h-6 mx-auto mb-6 text-gold" />
          <p className="font-display italic text-2xl md:text-3xl text-sage-deep leading-snug">
            "Carefully selected ingredients, backed by science — and a ritual
            you'll actually look forward to."
          </p>
          <p className="mt-6 text-xs tracked-wide uppercase text-sage">
            Élanor Wellness
          </p>
        </div>
      </section>
    </div>
  );
}
