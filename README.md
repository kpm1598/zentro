# Zentro Digital Solutions — Website

Official website of **Zentro Digital Solutions**, Bengaluru — digital products and solutions for local businesses (salons, clinics, shops).

- Website + WhatsApp booking: **₹7,999 one-time**, live in 7 days
- Care plan: **₹999/month** (first month free)
- Contact: **zentro.studio.blr@gmail.com**

## Structure (multi-page static site, no build step)

| File | Page |
|---|---|
| `index.html` | Home |
| `services.html` | Services |
| `work.html` | Work & Concepts |
| `pricing.html` | Pricing |
| `about.html` | About Us (studio & team) |
| `contact.html` | Get My Free Preview (enquiry form) |
| `assets/style.css` | Shared design for every page — edit once, all pages update |
| `assets/app.js` | Shared behaviour: hide-on-scroll nav bar, hamburger menu, carousels, booking demo, enquiry form |
| `assets/images.js` | The 7 site photos, stored once as data URIs (see note below) |

## How to edit

- **Text on a page:** open that page's `.html` file and edit the words. Header, menu and footer markup is repeated in each page file — if you change a nav link, change it in all 6 files.
- **Design/colours/spacing:** edit `assets/style.css` only.
- **Behaviour (nav, menu, carousels):** edit `assets/app.js` only.
- **Photos:** pages use `<img data-img="imgN">`; the real image data lives once in `assets/images.js`. To swap a photo, replace that image's data URI there. (Images are data URIs because this repo is updated through a text-only push — binary image files cannot be uploaded that way. If the team later pushes with normal git, photos can move to real files under `assets/`.)

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish free with GitHub Pages

1. Repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: **main**, folder: **/ (root)** → **Save**
4. After 1–2 minutes the site is live at `https://kpm1598.github.io/zentro/`
