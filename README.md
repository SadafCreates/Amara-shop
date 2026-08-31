# AMARA — React Shopping Site

A clean, animated, modern e-commerce front end for a personal brand, built with
React, React Router, Tailwind CSS, and Framer Motion.

## What's included

- **Home page** — editorial hero, category tiles, featured/new-arrivals grid,
  brand story band, bestsellers, newsletter signup.
- **Shop page** — full catalog with category filter and price sorting
  (`/shop`, `/shop?category=Apparel`).
- **Product detail page** — image gallery, size + quantity selectors,
  **Add to Bag** and **Buy Now**, details/care accordion, related products.
- **Cart** — slide-in drawer (available on every page) plus a full `/cart`
  page, both backed by the same shared cart state and persisted to
  `localStorage`.
- **Checkout** — shipping/payment form (demo only, no real payment
  processing) with an order summary and confirmation screen.
- **About page** — brand story.
- Sticky nav with an announcement marquee, mobile menu, and toast
  notifications on add-to-cart.
- Motion throughout: staggered card reveals, hero entrance, drawer slide,
  image crossfades — respects `prefers-reduced-motion`.

## Design system

- **Colors:** ink `#16241C`, paper `#F6F1E7`, paper2 `#EFE7D8`, moss
  `#566246`, brass `#B8924F` (see `tailwind.config.js`).
- **Type:** Fraunces (display serif) + Work Sans (body), loaded via Google
  Fonts in `index.html`.
- All product data lives in `src/data/products.js` — edit names, prices,
  images, sizes, and descriptions there. Product photos are Unsplash
  placeholders; swap in your own images (any URL or local file in `public/`).

## Run it locally

```bash
npm install
npm run dev       # starts a local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Requires Node.js 18+.

## Deploying to GitHub Pages

This project is pre-configured to deploy to `https://YOUR_USERNAME.github.io/Amara-shop/`
(repo name: **Amara-shop**). It's set up two ways:

1. **Base path** (`vite.config.js`) and **router basename** (`src/main.jsx`)
   are both set to `/Amara-shop`, so assets and routes resolve correctly once
   the site lives under a repo subpath instead of a domain root.
2. **`public/404.html`** + a small script in `index.html` implement the
   [spa-github-pages](https://github.com/rafgraph/spa-github-pages) redirect
   trick — GitHub Pages has no server, so it can't route `/shop` or
   `/product/p1` on refresh by itself. This redirects unmatched paths through
   `404.html` and back into the app with the URL intact, so deep links and
   refreshes work normally.

### Steps to publish

1. Create the GitHub repo and name it **exactly** `Amara-shop` (case
   matters — it must match the path used in `vite.config.js` and
   `main.jsx`). If you want a different name, update `base` in
   `vite.config.js` and `basename` in `src/main.jsx` to match, and update
   `segmentCount`/comment in `public/404.html` if the name has more than one
   `/` in it (it won't, for a normal repo name).
2. Push this project to that repo's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/Amara-shop.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source**,
   select **GitHub Actions**. (Not "Deploy from a branch" — the included
   workflow handles the build itself.)
4. Push to `main` (or re-run the workflow from the **Actions** tab). The
   included workflow at `.github/workflows/deploy.yml` builds the project and
   publishes `dist/` automatically on every push.
5. Your site will be live at `https://YOUR_USERNAME.github.io/Amara-shop/`.

If you ever rename the repo, remember to update `base` in `vite.config.js`
and `basename` in `main.jsx` to match, or the site will go blank/404 again.

## Next steps for a real launch

- Swap placeholder product images/copy in `src/data/products.js` for your
  real catalog.
- Wire the checkout form to a real payment processor (e.g. Stripe) and order
  backend — it currently just simulates a successful order.
- Connect the newsletter form to an email provider.
- Add real product photography and update `og:image`/meta tags for social
  sharing.
