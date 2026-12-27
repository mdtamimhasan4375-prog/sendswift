# SendSwift — Remittance / Money Transfer

Website #132 in the professional websites pipeline. Original fictional brand:
send money from 12 corridors (USD, GBP, EUR, AED, SAR, QAR, KWD, MYR, SGD,
AUD, CAD, JPY) home to Bangladesh.

## Pages
- `index.html` — hero rate calculator with promo codes, bank comparison,
  corridor route visual, delivery methods, reviews, security, app promo
- `send.html` — 4-step send flow (amount/method → recipient with conditional
  bank/wallet/pickup/home fields → sender + purpose → review & pay) ending in
  a success screen with an `SS-2026-XXXXXX` reference
- `rates.html` — 12 corridors, search, region/method filter, sort by
  rate/fee/speed/favourites, favourite corridors, rate alerts
- `track.html` — tracking by reference with a 5-stage timeline
- `locations.html` — 16 payout points across Bangladesh, search/filter,
  saved locations
- `dashboard.html` — transfer history (repeat / receipt / cancel with refund
  note), recipient address book CRUD, SwiftPoints tiers, rate alerts
- `about.html`, `faq.html`, `help.html`, `contact.html`
- `login.html`, `signup.html`, `forgot.html` (6-digit reset code)

## Front-end behaviour
Static HTML/CSS/JS, GitHub Pages compatible, phone-responsive, dark/light
theme. Accounts, transfers, recipients, alerts, favourites and newsletter
sign-ups persist in `localStorage`. Passwords are stored only as salted
hashes; card details are validated in the form and never stored. Promo codes:
`SWIFT0` (first transfer fee-free), `FAMILY50`, `EID25`. Transfer status
advances over time (received → verified → sent → out for payout → delivered).

Design: bright emerald-teal + warm coral on cream, rounded cards — distinct
from the recent dark/indigo sites. Photography: 16 free-license Pexels photos
in `images/` (see `images/SOURCES.md`), no hotlinking.
