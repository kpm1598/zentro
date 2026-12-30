# ZENTRO — Digital Solutions Studio Website

Premium marketing website for **ZENTRO**, a Bengaluru-based digital solutions
studio helping local businesses grow through professional websites, WhatsApp
business integration and smart automation.

**Tagline:** Your Business. Digitally Better.

## Tech stack

- React + Vite
- react-router-dom (9 pages + custom 404)
- Clean custom CSS (no framework) — design tokens in `src/styles/global.css`
- Google Fonts: Manrope (headings) + DM Sans (body)
- No paid APIs, no database, no login system

## Pages

| Page | Route |
| --- | --- |
| Home | `/` |
| Services | `/services` |
| Solutions | `/solutions` |
| Our Work | `/work` |
| About | `/about` |
| Contact | `/contact` |
| FAQ | `/faq` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms` |

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build     # outputs to dist/
npm run preview   # preview the production build locally
```

## Deploy free on Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository and use these settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. `public/_redirects` is included so client-side routes
   (e.g. `/services`) work correctly on refresh/direct visit.

## ⚙️ Edit contact details (one file)

All business details live in **`src/config/site.js`**:

```js
export const site = {
  whatsappNumber: '', // e.g. '919876543210' — digits only, with country code
  email: '',
  instagramUrl: '',
  linkedinUrl: '',
  address: '',
  domain: '', // e.g. 'https://zentro.example' — enables canonical/OG URLs
};
```

- Leave a field empty until the real detail is ready — the site handles
  empty fields gracefully (e.g. WhatsApp buttons route to `/contact`
  instead of a broken link, social links stay hidden).
- Once `whatsappNumber` is set, every WhatsApp button and the contact
  form's "Open WhatsApp & Send" button activate automatically.
- Once `domain` is set, also update the URLs in `public/sitemap.xml`
  to absolute URLs.

## Content honesty rules (keep these)

- No fake clients, logos, ratings, statistics or testimonials.
- Work page projects are **concept projects** and are labelled as such.
- Testimonials section stays hidden until genuine, permissioned
  testimonials exist.
- Team members are shown by role until real names/photos are added.
- The contact form never claims an enquiry was delivered — it prepares
  a message for the visitor to copy or send via WhatsApp.

## Project structure

```
src/
  components/   Navbar, Footer, Buttons, Cards, HeroVisual, Icon, useSeo
  pages/        Home, Services, Solutions, Work, About, Contact, Faq,
                Legal (Privacy + Terms), NotFound
  data/         services.js, projects.js, navigation.js
  config/       site.js  ← edit contact details here
  styles/       global.css (design system)
  App.jsx       routes
  main.jsx      entry point
public/
  favicon.svg, robots.txt, sitemap.xml, _redirects (Cloudflare SPA fallback)
```

## SEO

- Unique title + meta description per page (updated on route change)
- Semantic HTML, heading hierarchy, image alt text, lazy-loaded images
- Open Graph tags + JSON-LD LocalBusiness (verified info only)
- `robots.txt` + `sitemap.xml` in `public/`
