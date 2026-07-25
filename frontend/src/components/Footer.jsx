import { Link } from "react-router-dom";
import { LotusIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="bg-sage-deep text-ivory mt-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-16">
        <div className="flex justify-center mb-10">
          <LotusIcon className="w-10 h-6 text-gold" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm">
          <div>
            <h3 className="font-display text-xl mb-4">Élanor</h3>
            <p className="text-ivory/70 leading-relaxed">
              Wellness. Balance. You. Clean, plant-based rituals rooted in
              tradition, made for modern lives.
            </p>
          </div>
          <div>
            <h4 className="tracked-wide uppercase text-xs text-gold-soft mb-4">
              Shop
            </h4>
            <ul className="space-y-2 text-ivory/80">
              <li>
                <Link to="/shop/wellness" className="hover:text-gold">
                  Wellness
                </Link>
              </li>
              <li>
                <Link to="/shop/beauty" className="hover:text-gold">
                  Beauty
                </Link>
              </li>
              <li>
                <Link to="/shop/chai-rituals" className="hover:text-gold">
                  Chai Rituals
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-gold">
                  All Rituals
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="tracked-wide uppercase text-xs text-gold-soft mb-4">
              Élanor
            </h4>
            <ul className="space-y-2 text-ivory/80">
              <li>
                <Link to="/our-story" className="hover:text-gold">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/ingredients-sourcing" className="hover:text-gold">
                  Ingredients &amp; Sourcing
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-gold">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="tracked-wide uppercase text-xs text-gold-soft mb-4">
              Ritual Notes
            </h4>
            <p className="text-ivory/70 leading-relaxed">
              We describe rituals and benefits — never cures. Every product
              page carries full ingredients and usage, honestly stated.
            </p>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-ivory/15 flex flex-col md:flex-row justify-between gap-3 text-xs tracked-wide uppercase text-ivory/50">
          <span>© 2026 Élanor Wellness</span>
          <span>Wellness · Balance · You.</span>
        </div>
      </div>
    </footer>
  );
}
