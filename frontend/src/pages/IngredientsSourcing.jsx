import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import InfoPageNav from "../components/InfoPageNav";

const CRITERIA = [
  {
    title: "Whole, recognisable ingredients",
    copy: "Every Élanor ingredient starts as a whole plant, root or clay you'd recognise — not an extract you can't pronounce.",
  },
  {
    title: "Small mills, family farms",
    copy: "Sourced from small mills and family farms across India, favouring growers who've worked the same land for generations.",
  },
  {
    title: "Purity tested, batch by batch",
    copy: "Every batch is tested for purity before it's packed — especially for algae- and clay-based ingredients like spirulina and multani mitti.",
  },
  {
    title: "Nothing to hide",
    copy: "No synthetic fillers, no artificial colour, no fragrance masking. Full ingredient lists and usage instructions live on every product page.",
  },
];

export default function IngredientsSourcing() {
  useEffect(() => {
    document.title = "Ingredients & Sourcing — Élanor";
  }, []);

  return (
    <div>
      <PageHero
        eyebrow="Ingredients & Sourcing"
        title="What's in the jar, honestly"
        subtitle="We'd rather tell you exactly where an ingredient came from than dress it up in marketing language."
      />
      <div className="mx-auto max-w-3xl px-5 md:px-8 pb-16 space-y-8">
        <div className="grid sm:grid-cols-2 gap-6">
          {CRITERIA.map((c) => (
            <div
              key={c.title}
              className="rounded-card bg-white/40 border border-sage-soft/30 p-6"
            >
              <h3 className="font-display text-lg text-sage-deep mb-2">{c.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{c.copy}</p>
            </div>
          ))}
        </div>

        <div className="text-sm text-ink/75 leading-relaxed space-y-4">
          <h2 className="font-display text-2xl text-sage-deep">Sustainable, simple packaging</h2>
          <p>
            We keep packaging as simple as the ingredients inside it — plain
            jars and pouches over glossy boxes, and recyclable materials
            wherever a supplier can offer them.
          </p>
          <p>
            Curious about a specific ingredient? Every listing in{" "}
            <Link to="/shop" className="text-sage-deep underline hover:text-gold">
              our shop
            </Link>{" "}
            carries a full breakdown of benefits, usage and ingredients — no
            need to dig through a separate page to find it.
          </p>
        </div>
      </div>
      <InfoPageNav current="/ingredients-sourcing" />
    </div>
  );
}
