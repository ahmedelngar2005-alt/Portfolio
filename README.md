# Ahmed M Elngar — Portfolio

Junior Flutter Developer portfolio: StyliQ, Metro App and FitLife shown with
their real app screens (featured project card + project cards + full-screen
showcase), College and Certificates sections, Dark/Light Mode (dark by
default), and English/Arabic with RTL (🌐 EN·AR).

- Live: https://ahmed-m-elngar-portfolio.vercel.app/
- Repo: `azronvexar-del/portfolio`

Plain HTML/CSS/JS — no build step, no framework, no dependencies
(Google Fonts is the only external request).

## Structure

```
index.html            Markup only. Links css/style.css and js/main.js (defer).
                      The one inline script is the tiny early-theme snippet in
                      <head> that applies the saved theme before first paint.
css/
└── style.css         All styles, section-commented. Blocks layer in cascade
                      order (base → restyle → dark/light → sections → hero),
                      so later rules override earlier ones — keep the order.
js/
└── main.js           All JavaScript. Content data sits at the top:
                      I18N (EN/AR strings) and PROJECTS (apps + screens),
                      then the logic (showcase, language, theme, filters,
                      certificate lightbox, intro).
assets/
├── cv/
│   └── Ahmed_Elngar_CV.pdf   CV downloaded by the hero "Download CV" button.
└── images/           Every image as a real file (nothing inlined):
    ├── cert-eg24-flutter.webp
    ├── cert-excel-access.webp
    ├── cert-hady-heikal.webp
    ├── cert-iti-flutter.webp
    ├── cert-office-2019.webp
    ├── cert-orbscope.webp
    ├── depi-logo.webp
    ├── fit-1.webp
    ├── fit-2.webp
    ├── fit-3.webp
    ├── fit-4.webp
    ├── hero-cutout.webp
    ├── iti-logo.webp
    ├── logo.png
    ├── metro-1.webp
    ├── metro-2.webp
    ├── metro-3.webp
    ├── metro-4.webp
    ├── og-share-card.png   Link-preview card (og:image, 1200×630).
    ├── styliq-1.webp
    ├── styliq-2.webp
    ├── styliq-3.webp
    ├── styliq-4.webp
    └── university.webp
README.md             This file.
```

## Run locally

Any static file server works. From the repo root:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly from disk also works, but a local server
matches production paths exactly, so prefer it when checking changes.

## Edit content

- **Text (EN/AR):** `js/main.js`, the `I18N` object at the top. Keys map to
  `data-i18n` / `data-i18n-html` attributes in `index.html`. Always add or
  change a string in **both** `en` and `ar`. Mono `// SECTION` kickers and
  tech terms (Flutter, BLoC…) intentionally stay English in Arabic mode.
- **Projects:** `js/main.js`, the `PROJECTS` array under `I18N`. Order
  matters: `PROJECTS[0]` (StyliQ) is the featured card and uses `steps[0]`
  and `steps[2]` as its two phone shots; `PROJECTS[1]`/`[2]` (Metro,
  FitLife) are the side cards and use `steps[0]`. Each `steps[]` entry is one
  screen in the full-screen showcase (`img`, caption, alt, title, body — all
  EN/AR). Card chips/categories/icons live in `CARD_META` just below the
  data, keyed by project `id`. Screens live in `assets/images/`
  (`styliq-1..4.webp`, `metro-1..4.webp`, `fit-1..4.webp`); to swap a screen,
  replace the file or point `img` at a new one (paths are relative to
  `index.html`).
- **Certificates:** markup in `index.html` under `#credentials` — one
  `.cert-file` card per certificate (`data-cat` = `mobile`/`office` for the
  filter, `data-file` = the file name shown on the card, `--pc` = accent
  color). Certificate images are `assets/images/cert-*.webp`; the lightbox
  reads title/issuer/date/image from the card, so editing the card is enough.
  Certificate titles/dates also have `I18N` keys (`cert1T`, `cert1I`, …) for
  the Arabic versions — keep both in sync.
- **College:** markup in `index.html` under `#education`
  (`assets/images/university.webp`), text via `edu*` I18N keys.
- **Logo / hero:** `assets/images/logo.png` (nav, intro, footer, favicon) and
  `assets/images/hero-cutout.webp` (hero portrait). Replace the files to
  update everywhere at once.
- **Colors / theme:** CSS variables in `css/style.css` (`:root` for light,
  the dark-theme blocks for dark). Dark is the first-visit default; the
  visitor's toggle choice is saved in `localStorage` (`ae-theme`).
- **Layout / sections:** markup in `index.html`, styles in `css/style.css`.
  Section order is Hero → College → Credentials → Projects → How I Build →
  Skills → Experience → Contact.

## Deploy

The Vercel project for this repo auto-deploys on push: pushing to `main` of
`azronvexar-del/portfolio` publishes to
https://ahmed-m-elngar-portfolio.vercel.app/ with no build step
(static site, repo root as output).
