import { Link } from "react-router-dom";

// Cross-links between the informational pages, the way Amazon/Flipkart
// surface related help topics at the bottom of policy/about pages.
const INFO_PAGES = [
  { to: "/our-story", label: "Our Story" },
  { to: "/ingredients-sourcing", label: "Ingredients & Sourcing" },
  { to: "/shipping-returns", label: "Shipping & Returns" },
  { to: "/contact", label: "Contact" },
];

export default function InfoPageNav({ current }) {
  const links = INFO_PAGES.filter((p) => p.to !== current);

  return (
    <nav className="mx-auto max-w-3xl px-5 md:px-8 py-10 mt-8 border-t border-sage-soft/30">
      <p className="text-xs tracked-wide uppercase text-sage mb-4">More About Élanor</p>
      <div className="flex flex-wrap gap-3">
        {links.map((p) => (
          <Link
            key={p.to}
            to={p.to}
            className="text-[11px] tracked-wide uppercase rounded-full border border-sage-soft px-4 py-2 text-ink/70 hover:border-ink hover:text-ink transition-colors"
          >
            {p.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
