# Charlie's Best Tours PV — Concept Site

A concept/draft website for **Charlie's Best Tours PV**, a Puerto Vallarta tour operator.
Built as static HTML/CSS/JS so it can be previewed instantly (including on GitHub Pages)
and handed off for review/edits.

## What's here

- `index.html` — full single-page site (hero, tours grid, booking calendar modal, gallery, FAQ, contact)
- `css/style.css` — styling (Puerto Vallarta–inspired palette: ocean teal, turquoise, sunset orange, marigold)
- `js/main.js` — tour data, dynamic card rendering, booking calendar/modal logic, gallery lightbox, FAQ accordion
- `media/` — real photos & videos supplied by Charlie for each tour

## Status: draft / concept

Everything is designed to be easy to review and edit before launch:

- **Prices, durations, and descriptions** live in the `TOURS` array at the top of `js/main.js` — edit values there and every card + booking modal updates automatically.
- **Payment links** are placeholders (`https://buy.stripe.com/REPLACE_ME_*`) — swap in real Stripe/PayPal Payment Links per tour.
- **WhatsApp number and email** are already wired to Charlie's real contact info.
- **Sample reviews** are clearly flagged as samples and should be replaced with real guest reviews.
- A dismissible yellow banner at the top of the page reminds viewers this is a draft — delete it (or the `#conceptRibbon` element) before going live.

## Running locally

No build step — just open `index.html` in a browser, or serve the folder with any static server, e.g.:

```
npx http-server . -p 8080
```

## Hosting

This repo is set up to be served directly via **GitHub Pages** from the `main` branch root.
