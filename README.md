# Élanor — Ayurvedic Wellness & Beauty E-Commerce

A full-stack e-commerce site for **Élanor**, a luxury Ayurvedic wellness and
beauty brand — a plain **React (Vite)** single-page frontend calling a
standalone **Express + SQLite** backend API. The design follows Élanor's
brand guidelines (ivory/sage/gold palette, Cormorant Garamond + Outfit type,
thin-line botanical motifs) and its brand research (INR pricing in the
₹149–599 core / ₹800+ gifting band, calm no-hype voice, bilingual Chai
Rituals sub-line).

## Architecture

This is a **monorepo with two independent, separately-run projects**:

- **`frontend/`** — a Vite + React 18 SPA (client-side routing via
  `react-router-dom`, styling via Tailwind CSS). Talks to the backend only
  over HTTP (`fetch`), never touches the database directly.
- **`backend/`** — a standalone Express API server with a file-based SQLite
  database (`better-sqlite3`). Owns all product and order data.

They run as two separate processes on two separate ports (frontend on
`5173`, backend on `4000`) and can be deployed independently.

## What's included

- **Homepage** — hero, Mind/Body/Energy pillars, category navigation,
  featured products, brand voice section.
- **Catalog** — `/shop` (all products, search), `/shop/wellness`,
  `/shop/beauty`, `/shop/chai-rituals` — with tag filters and sorting.
- **Product pages** — `/product/:slug` with full description, benefits,
  usage, ingredients, related products, and add-to-cart.
- **Cart** — `/cart`, persisted in `localStorage`, quantity edit/remove,
  free-shipping threshold at ₹599.
- **Checkout** — `/checkout` with a validated customer/address form that
  posts to the backend's `/api/orders`; `/checkout/success` confirms the
  order number.
- **Order confirmation email + SMS** — placing an order sends a confirmation
  email (Nodemailer/SMTP) and text message (Twilio) to the customer. Both
  fall back to logging the message to the backend console if their env vars
  aren't configured, so checkout works out of the box.
- **Search** — header search bar → `/shop?q=...`.
- **API** — `GET /api/products` (list/search/category), `GET
  /api/products/:slug`, `POST /api/orders`, `GET /api/orders/:orderNumber`.
- **Database** — SQLite (`better-sqlite3`), schema + seed script populate
  `backend/elanor.db` from `backend/data/products.js` (31 products: 15
  Wellness, 15 Beauty, 1 Chai Rituals).
- **Responsive design** — mobile nav, responsive grids, tap-friendly
  controls, down to small phone widths.

Product photography isn't available in this environment, so each product
uses an on-brand illustrated placeholder (ivory/sage or Chai Black field,
thin-line sprig motif, initial in Cormorant) rather than a stock photo —
swap in real photography by replacing `frontend/src/components/ProductArt.jsx`
with an `<img>` pointing at your asset kit.

## Tech stack

| Layer     | Choice                                   |
|-----------|-------------------------------------------|
| Frontend  | React 18 + Vite, `react-router-dom` for routing |
| Styling   | Tailwind CSS (brand tokens in `frontend/tailwind.config.js`) |
| Backend   | Express (Node.js)                          |
| Database  | SQLite via `better-sqlite3` (file: `backend/elanor.db`) |
| Cart      | React Context + `localStorage` (client-side) |
| Fonts     | Cormorant Garamond (display) + Outfit (text/UI), via Google Fonts |

## Getting started

### 1. Install dependencies (both projects)

```bash
npm run install:all
```

Or individually: `cd backend && npm install`, then `cd ../frontend && npm install`.

### 2. Seed the database

Creates `backend/elanor.db` and populates it from `backend/data/products.js`.
Safe to re-run — it upserts by product slug.

```bash
npm run seed
```

### 3. Run in development

Starts both the backend (port 4000) and frontend (port 5173) together:

```bash
npm run dev
```

Or run them separately in two terminals:

```bash
npm run dev --prefix backend    # http://localhost:4000
npm run dev --prefix frontend   # http://localhost:5173
```

Visit **http://localhost:5173**.

### 4. Production build

```bash
npm run build              # builds frontend/dist via Vite
npm run start --prefix backend   # serves the API (frontend/dist can be
                                  # deployed to any static host, e.g. Vercel,
                                  # Netlify, or served behind a reverse proxy)
```

## Environment configuration

- `frontend/.env.example` → copy to `frontend/.env` — sets `VITE_API_URL`
  (defaults to `http://localhost:4000`).
- `backend/.env.example` → copy to `backend/.env` — sets `PORT` (defaults
  to `4000`).

No environment variables are required to run the site as-is.

## Project structure

```
elanor-ecommerce/
├── frontend/                       # React (Vite) SPA
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── main.jsx                # Router + CartProvider + StrictMode
│       ├── App.jsx                 # Route table
│       ├── index.css               # Brand tokens, grain texture, focus states
│       ├── components/
│       │   ├── Layout.jsx          # Navbar + Outlet + Footer
│       │   ├── Navbar.jsx, Footer.jsx
│       │   ├── ProductCard.jsx, ShopGrid.jsx
│       │   ├── ProductArt.jsx      # On-brand illustrated product placeholder
│       │   ├── RelatedProducts.jsx
│       │   ├── QuantityStepper.jsx # Shared qty +/- control (product page + cart)
│       │   ├── FormField.jsx       # Shared labeled input (checkout)
│       │   └── Icons.jsx           # Thin-line brand icon set
│       ├── context/
│       │   └── CartContext.jsx     # Cart state + localStorage persistence
│       ├── lib/
│       │   ├── api.js              # fetch wrapper around the backend API
│       │   └── pricing.js          # Shared shipping/subtotal math
│       └── pages/
│           ├── Home.jsx, Shop.jsx, ProductDetail.jsx
│           ├── Cart.jsx, Checkout.jsx, CheckoutSuccess.jsx
│           └── NotFound.jsx
├── backend/                        # Express API
│   ├── server.js                   # App entry — mounts routers, CORS, JSON body parsing
│   ├── routes/
│   │   ├── products.js             # GET / (list/search/category), GET /:slug
│   │   └── orders.js               # POST /, GET /:orderNumber
│   ├── lib/
│   │   ├── db.js                   # SQLite connection + schema
│   │   ├── seed.js                 # Seed script (npm run seed)
│   │   └── products.js             # Data-access helpers
│   ├── data/
│   │   └── products.js             # Seed data: 31 products across 3 categories
│   └── package.json
├── package.json                     # Root convenience scripts (install:all, dev, seed)
└── README.md
```

## Database schema

**products**
| column            | type    |
|-------------------|---------|
| id                | INTEGER PK |
| slug              | TEXT UNIQUE |
| name              | TEXT |
| category          | TEXT (`wellness` \| `beauty` \| `chai`) |
| price             | INTEGER (₹) |
| weight, form      | TEXT |
| rating            | REAL |
| review_count      | INTEGER |
| tagline           | TEXT |
| short_description | TEXT |
| description       | TEXT |
| benefits          | TEXT (JSON array) |
| usage             | TEXT |
| ingredients       | TEXT |
| tags              | TEXT (JSON array: `mind`, `body`, `energy`, `natural`, `gifting`) |

**orders**
| column          | type |
|-----------------|------|
| id              | INTEGER PK AUTOINCREMENT |
| order_number    | TEXT UNIQUE (e.g. `ELN-135598ABCD`) |
| customer_name, email, phone | TEXT |
| address_line1, address_line2, city, state, pincode | TEXT |
| items           | TEXT (JSON array of `{slug, name, price, qty}`) |
| subtotal, shipping, total | INTEGER (₹) |
| payment_method  | TEXT (`cod` \| `upi` \| `card`) |
| status          | TEXT (default `placed`) |
| created_at      | TEXT (UTC timestamp) |

## Notes on the checkout flow

- Checkout is a **demo flow**: no real payment gateway is wired up. The
  `paymentMethod` field is stored, and the form clearly states no real
  payment is processed.
- To add real payments, integrate Razorpay or Stripe inside
  `frontend/src/pages/Checkout.jsx`'s `handleSubmit`, and add the
  corresponding secret keys to `backend/.env`.
- Shipping is free above ₹599 subtotal and ₹49 otherwise, matching the
  brand's middle-premium positioning (see `frontend/src/lib/pricing.js`).
- On a successful order, `backend/routes/orders.js` calls
  `backend/lib/mailer.js` (order confirmation email) and
  `backend/lib/sms.js` (order confirmation SMS) concurrently. Neither
  failing blocks the order response — failures are logged to the console
  instead. See `backend/.env.example` for the SMTP and Twilio variables
  each one needs; without them, both simply log what they would have sent.

## Deploying

- **Frontend**: `npm run build --prefix frontend` produces a static
  `frontend/dist` bundle deployable to any static host (Vercel, Netlify,
  Cloudflare Pages, etc.). Set `VITE_API_URL` at build time to point at your
  deployed backend.
- **Backend**: deploys to any Node host (Render, Railway, Fly.io, a VM).
  Run `npm run seed --prefix backend` once after first deploy to populate
  `elanor.db`. On platforms with ephemeral filesystems, swap SQLite for a
  hosted database (Postgres via Neon/Supabase, Turso for SQLite-at-the-edge,
  etc.) — `backend/lib/db.js` and `backend/lib/products.js` are the only
  files you'd need to adapt.
- Remember to set CORS origins appropriately in `backend/server.js` for
  production (currently open via `cors()` with defaults, fine for local dev).

## Brand fidelity notes

- Colors, type, spacing and motifs are pulled directly from Élanor's brand
  guidelines (Cormorant Garamond + Outfit, ivory/sage/gold, 22px card radii,
  thin 1.25pt-equivalent line icons, gold hairline dividers, 4–5% grain
  overlay).
- Copy follows the brand's voice rules: short sentences, ritual language,
  zero hype, no medical/cure claims, and a disclaimer on every product page.
- Chai Rituals correctly inverts to Chai Black + Chai Gold with no sage, per
  the sub-line spec.
