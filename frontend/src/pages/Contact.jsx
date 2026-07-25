import { useEffect } from "react";
import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import InfoPageNav from "../components/InfoPageNav";

const QUICK_LINKS = [
  { to: "/shipping-returns", label: "Where's my order?" },
  { to: "/shipping-returns", label: "How do returns work?" },
  { to: "/ingredients-sourcing", label: "What's in a specific product?" },
];

export default function Contact() {
  useEffect(() => {
    document.title = "Contact — Élanor";
  }, []);

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="We're happy to help"
        subtitle="Most questions are answered faster in our help topics below — but reach out directly any time."
      />
      <div className="mx-auto max-w-3xl px-5 md:px-8 pb-16 space-y-10">
        <div className="grid sm:grid-cols-2 gap-6">
          <div className="rounded-card bg-white/40 border border-sage-soft/30 p-6">
            <h2 className="font-display text-lg text-sage-deep mb-3">Get in touch</h2>
            <ul className="text-sm text-ink/75 space-y-2">
              <li>
                <span className="text-ink/50">Email:</span> hello@elanor.example
              </li>
              <li>
                <span className="text-ink/50">Hours:</span> Mon–Sat, 10am–6pm IST
              </li>
              <li>
                <span className="text-ink/50">Based in:</span> India
              </li>
            </ul>
          </div>
          <div className="rounded-card bg-beige/60 border border-sage-soft/30 p-6">
            <h2 className="font-display text-lg text-sage-deep mb-3">Common questions</h2>
            <ul className="text-sm space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sage-deep underline hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="text-xs text-ink/40 italic">
          This is a demo storefront — the details above are illustrative, and
          no messages sent here are actually monitored.
        </p>
      </div>
      <InfoPageNav current="/contact" />
    </div>
  );
}
