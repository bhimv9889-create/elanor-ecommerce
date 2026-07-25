import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { CartIcon, SearchIcon, MenuIcon, CloseIcon, MonogramIcon } from "./Icons";
import ConfirmDialog from "./ConfirmDialog";

const NAV_LINKS = [
  { to: "/shop", label: "All Rituals" },
  { to: "/shop/wellness", label: "Wellness" },
  { to: "/shop/beauty", label: "Beauty" },
  { to: "/shop/chai-rituals", label: "Chai Rituals" },
];

const ACCOUNT_LINKS = [
  { to: "/account", label: "Your Account" },
  { to: "/orders", label: "Your Orders" },
  { to: "/wishlist", label: "Your Wish List" },
];

export default function Navbar() {
  const { count } = useCart();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
    setMenuOpen(false);
  }

  function confirmLogout() {
    logout();
    setLogoutConfirmOpen(false);
    setMenuOpen(false);
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-sage-soft/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="Élanor home"
          >
            <MonogramIcon className="w-8 h-8 text-gold" />
            <span className="font-display text-2xl tracking-wide text-sage-deep">
              ÉLANOR
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-9 text-xs tracked-wide uppercase text-ink">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div
                className="relative hidden md:block"
                onMouseEnter={() => setAccountMenuOpen(true)}
                onMouseLeave={() => setAccountMenuOpen(false)}
              >
                <button
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  className="text-xs tracked-wide uppercase hover:text-gold transition-colors"
                >
                  Hi, {user.name.split(" ")[0]}
                </button>
                {accountMenuOpen && (
                  <div className="absolute right-0 top-full pt-2 w-48">
                    <div className="rounded-card bg-ivory border border-sage-soft/40 shadow-lg py-2">
                      {ACCOUNT_LINKS.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={() => setAccountMenuOpen(false)}
                          className="block px-4 py-2.5 text-xs tracked-wide uppercase text-ink hover:bg-beige/60 hover:text-gold transition-colors"
                        >
                          {link.label}
                        </Link>
                      ))}
                      <button
                        onClick={() => {
                          setAccountMenuOpen(false);
                          setLogoutConfirmOpen(true);
                        }}
                        className="block w-full text-left px-4 py-2.5 mt-1 pt-3 border-t border-sage-soft/30 text-xs tracked-wide uppercase text-ink hover:bg-beige/60 hover:text-gold transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="hidden md:block text-xs tracked-wide uppercase hover:text-gold transition-colors"
              >
                Login
              </Link>
            )}
            <button
              aria-label="Search"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 hover:text-gold transition-colors"
            >
              <SearchIcon className="w-5 h-5" />
            </button>
            <Link
              to="/cart"
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative p-2 hover:text-gold transition-colors"
            >
              <CartIcon className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-sage-deep text-ivory text-[10px] leading-none rounded-full w-4 h-4 flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
            <button
              aria-label="Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="p-2 md:hidden hover:text-gold transition-colors"
            >
              {menuOpen ? (
                <CloseIcon className="w-5 h-5" />
              ) : (
                <MenuIcon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-5 pt-4 border-t border-sage-soft/30 animate-search-in">
            <form
              onSubmit={handleSearch}
              className="flex items-center gap-2 bg-white/70 border border-sage-soft/50 rounded-full pl-5 pr-2 py-2 shadow-sm transition-shadow duration-300 ease-elanor focus-within:border-gold focus-within:shadow-md"
            >
              <SearchIcon className="w-4 h-4 text-sage shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rituals — ashwagandha, ubtan, henna…"
                className="flex-1 bg-transparent outline-none text-sm placeholder:text-ink/40 py-1"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-ink text-ivory text-[11px] tracked-wide uppercase px-5 py-2 hover:bg-sage-deep transition-colors duration-300 ease-elanor"
              >
                Search
              </button>
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setSearchOpen(false)}
                className="shrink-0 p-1.5 text-ink/40 hover:text-ink transition-colors"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {menuOpen && (
          <nav className="md:hidden pb-6 flex flex-col gap-4 text-sm tracked-wide uppercase text-ink border-t border-sage-soft/30 pt-4">
            {NAV_LINKS.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <span className="text-ink/40 normal-case tracking-normal text-xs">
                  Hi, {user.name.split(" ")[0]}
                </span>
                {ACCOUNT_LINKS.map((link) => (
                  <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </Link>
                ))}
                <button onClick={() => setLogoutConfirmOpen(true)} className="text-left">
                  Sign Out
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                Login
              </Link>
            )}
          </nav>
        )}
      </div>

      <ConfirmDialog
        open={logoutConfirmOpen}
        title="Log out?"
        message="You'll need to log in again to check out."
        confirmLabel="Log Out"
        cancelLabel="Stay Logged In"
        onConfirm={confirmLogout}
        onCancel={() => setLogoutConfirmOpen(false)}
      />
    </header>
  );
}
