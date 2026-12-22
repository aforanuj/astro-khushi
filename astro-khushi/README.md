# Astro Khushi Soni — React website

A six-page responsive astrology website built with **React 18, Vite, React Router, Three.js, and CSS**. It uses a dark plum / charcoal / copper palette and a real WebGL 3D cosmic world on the homepage.

## Quick start

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

`dist/` is the production-ready output. On hosts with client-side routing, configure all unknown URLs to serve `index.html` (SPA fallback). This applies to Netlify, Vercel, Cloudflare Pages, and most static hosting setups.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: interactive Three.js 3D world, services, philosophy, steps and FAQ |
| `/about` | About Khushi |
| `/reviews` | Reviews landing page (no invented testimonials) |
| `/consultation` | Consultation selection and preference form |
| `/contact` | Contact form and contact info |
| `/feedback` | Star-rating and client feedback form, separate from public reviews |

## Where to make edits

- `src/data/content.js` — brand information, offered services, durations and FAQs.
- `src/styles.css` — theme tokens, responsive design, page and component styling.
- `src/components/CosmicWorld.jsx` — Three.js animated, responsive cosmic planet. Its procedural textures do not need external images.
- `src/pages/*.jsx` — page copy and layouts.
- `src/components/Layout.jsx` — header, footer and navigation.
- `public/favicon.svg` — logo mark.

**Important: This is a React rebuild matching the requested visual style and content structure, not a byte-for-byte conversion of the previously deployed site.**

## Forms and privacy

Booking, contact and feedback are **demo-only**. They validate in the browser and show an in-page confirmation, but **do not send or store information**. Real bookings, customer data, appointment availability, pricing, payments and notifications require a backend/service integration and an appropriate privacy policy.

- Connect a booking provider (for example Calendly, Cal.com, or your own API) for real availability and confirmations.
- Connect a form backend/API or email service for contact inquiries.
- Store client feedback securely and request explicit permission before displaying any review publicly.
- All service categories and durations are examples until approved by Khushi. No review ratings, credentials, birth details or contact information were fabricated.
- Replace the About page's suggested copy and symbolic illustration with Khushi's approved biography and image if desired.

## Performance and accessibility

- The animated Three.js globe reacts gently to pointer motion.
- Respects `prefers-reduced-motion` and supports a CSS fallback when WebGL is unavailable.
- Responsive layouts for desktop, tablet and mobile.
- Semantic landmarks, accessible navigation, button labels, visible form labels and keyboard-friendly controls.

## Deployment

Deploy via Vercel/Netlify/Cloudflare Pages with build command `npm run build` and output directory `dist`.

For Netlify, `_redirects` is provided for SPA routing. For Vercel, `vercel.json` configures rewrites.
