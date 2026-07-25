import { useEffect } from "react";
import PageHero from "../components/PageHero";
import InfoPageNav from "../components/InfoPageNav";
import { MindIcon, BodyIcon, EnergyIcon } from "../components/Icons";

const PILLARS = [
  { Icon: MindIcon, title: "Mind", copy: "Supports clarity, focus and emotional wellbeing." },
  { Icon: BodyIcon, title: "Body", copy: "Nourishes the body and supports overall health." },
  { Icon: EnergyIcon, title: "Energy", copy: "Boosts natural energy and reduces daily fatigue." },
];

export default function OurStory() {
  useEffect(() => {
    document.title = "Our Story — Élanor";
  }, []);

  return (
    <div>
      <PageHero
        eyebrow="Our Story"
        title="Wellness. Balance. You."
        subtitle="Élanor started with a simple frustration: wellness shelves full of loud claims, and almost nothing that felt honest."
      />
      <div className="mx-auto max-w-3xl px-5 md:px-8 pb-16 space-y-6 text-sm text-ink/75 leading-relaxed">
        <p>
          Long before "wellness" was a category, our grandmothers already knew
          this — ashwagandha for calm, amla for hair and skin, multani mitti
          for a Sunday reset, henna for colour that costs nothing but time.
          Élanor exists to bring those same, time-tested ingredients into
          clearly labelled, honestly described, modern packaging.
        </p>
        <p>
          No miracle claims. No invented Sanskrit. No before-and-after photos.
          Just what's actually in the jar, where it came from, and what it's
          reasonably good for — stated plainly, on every single product page.
        </p>

        <div className="grid sm:grid-cols-3 gap-6 py-4">
          {PILLARS.map(({ Icon, title, copy }) => (
            <div
              key={title}
              className="rounded-card bg-beige/60 border border-sage-soft/30 p-6 text-center"
            >
              <Icon className="w-7 h-7 mx-auto mb-3 text-sage-deep" />
              <h3 className="font-display text-xl text-sage-deep mb-1">{title}</h3>
              <p className="text-xs text-ink/70 leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl text-sage-deep pt-4">Our Promise</h2>
        <ul className="space-y-2">
          <li className="flex gap-2">
            <span className="text-gold">—</span>
            <span>Honest ingredient lists — nothing hidden behind "proprietary blend."</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gold">—</span>
            <span>No synthetic fillers, and no fragrance masking what's actually inside.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gold">—</span>
            <span>A disclaimer on every product page: we describe rituals and benefits, never cures.</span>
          </li>
          <li className="flex gap-2">
            <span className="text-gold">—</span>
            <span>A ritual you'll actually look forward to — not one more chore on a wellness checklist.</span>
          </li>
        </ul>
      </div>
      <InfoPageNav current="/our-story" />
    </div>
  );
}
