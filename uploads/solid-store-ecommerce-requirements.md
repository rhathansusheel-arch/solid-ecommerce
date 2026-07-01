# Solid Store — full e-commerce build spec
*Upload this file into Claude Design. It covers everything needed for a real, functioning digital-products store — not just the look.*

This complements the earlier design package (`01-brand-and-design-system.md` through `04-products-and-pricing.md`). Those files cover **how it looks**. This file covers **what it needs to actually work** as a store that takes money and delivers files.

---

## 1. The core decision: platform + payment stack

A digital-products store needs four things working together: a storefront, a payment processor, file delivery, and order records. You don't need to build all four from scratch.

### Recommended stack

| Layer | Tool | Why |
|---|---|---|
| **Storefront** | Framer or Webflow | Matches the design system already built; no separate dev hosting needed |
| **Checkout + delivery** | Lemon Squeezy or Gumroad | Handles Stripe payments, instant download links, licence keys, tax/VAT automatically — embeds directly into Framer/Webflow |
| **Email delivery** | Built into Lemon Squeezy/Gumroad | Sends the receipt + download link automatically |
| **Analytics** | Plausible or GA4 | Track conversion, not just traffic |

### Why not build a custom backend
For a catalogue this size (10–20 digital products), a custom backend is months of unnecessary work. Lemon Squeezy/Gumroad already solve: PCI-compliant payments, automatic tax calculation by country, fraud protection, instant file delivery, licence key generation, and refund handling. Revisit a custom build only if the catalogue grows past ~50 SKUs or you need subscriptions/seats.

### If a custom build is required instead
Stripe (Checkout + Payment Links) for payments, a small serverless function (Vercel/Cloudflare Workers) to generate signed download URLs on successful payment, and a lightweight database (Supabase/Postgres) for orders and licences. Only choose this path if you specifically need a fully white-labelled checkout with no third-party branding.

---

## 2. Every page the store needs

Beyond the homepage already designed, a *fully functioning* store needs these pages:

| Page | Purpose | Must include |
|---|---|---|
| **Home / catalogue** | Already designed | — |
| **Product detail** (×1 template, reused per product) | Convert browsers into buyers | Gallery, price, what's included, specs, reviews, related products — see section 4 |
| **Cart** (drawer or page) | Hold selections before checkout | Line items, quantity/remove, subtotal, promo code field |
| **Checkout** | Take payment | Email, payment method, billing country (for tax), order summary, terms checkbox |
| **Order confirmation / success** | Deliver the goods | Download buttons, "we've emailed this too," related-product upsell |
| **Account / order history** *(optional but recommended)* | Re-download after the fact | Email-based login (magic link), list of past purchases with re-download links |
| **Licence terms** | Legal clarity on usage rights | See section 6 |
| **Refund policy** | Legal + trust | See section 6 |
| **FAQ** | Pre-empt support tickets | Delivery, refunds, licence, file formats, "can I use this for a client?" |
| **Contact / support** | Catch what FAQ doesn't | Simple form or email link — already exists on main Solid site, can link out |
| **404 page** | Don't dead-end a visitor | On-brand, links back to catalogue |

---

## 3. Product data model

Every product needs a consistent set of fields — this is what actually populates the cards, filters, and detail pages. Hand this structure to whoever builds the catalogue (or to Claude Design as the schema behind each product card).

```
Product
├─ id (unique slug, e.g. "startup-pitch-dark")
├─ name
├─ category (pitch-deck | website-kit | ui-elements | bundle)
├─ short_description (1 line, shown on card)
├─ long_description (3–5 lines, shown on product page)
├─ price (current, in INR)
├─ compare_at_price (optional — the "was" price)
├─ formats[] (e.g. ["Figma", "Framer", "PPT"])
├─ file_size
├─ what's_included[] (bullet list — exact contents)
├─ preview_images[] (min 3, real screenshots — not icons)
├─ preview_video (optional — short loop, builds trust)
├─ licence_type (personal | commercial | extended)
├─ tags[] (for filtering — e.g. "startup", "dark", "framer")
├─ is_new (boolean — drives the "New" badge)
├─ is_bundle_item (boolean)
├─ rating_avg
├─ review_count
├─ last_updated (date — buyers want to know it's maintained)
└─ download_url (the actual deliverable, gated behind payment)
```

**Why this matters:** designing every product page by hand doesn't scale past 5 products. Build the page template once against this schema, and every new product just fills in the fields.

---

## 4. Product detail page — full requirements

This is the page that actually closes the sale. It needs more than the card does.

**Above the fold:**
- Breadcrumb (Store / Category / Product name)
- Gallery: minimum 3 real screenshots, ideally a short looping preview video. This is the single biggest lever for digital-goods conversion — buyers can't touch the product, so they need to *see* it thoroughly.
- Title, category tag, rating stars + review count
- Price (with compare-at price struck through, if applicable)
- Format badges (Figma / Framer / PPT — whatever applies)
- Primary CTA: **Add to cart** + secondary **Buy now** (skips cart, goes straight to checkout)
- Licence type, shown plainly (e.g. "Commercial licence included")
- Instant-delivery reassurance line

**Below the fold:**
- "What's included" — exact bullet list (slide count, page count, file types — be literal)
- Full preview (embedded carousel, or slide-by-slide if a deck)
- Specs table: format, software required, dimensions, licence, last updated, file size
- Reviews section: average rating, distribution, individual written reviews
- Related products: 3 cards from the same category
- Reuse: trust bar + footer from the homepage, for consistency

---

## 5. Cart, checkout & order flow

### Cart
- Slide-in drawer (not a separate page) — keeps momentum, doesn't lose the browsing context
- Line items with thumbnail, name, price, remove (×) — no quantity selector needed for most digital goods (one licence = one copy), unless team/seat licences are offered
- Subtotal, promo code input, **Checkout** button
- Empty state: friendly, not blank — "Nothing here yet. Browse the store →"

### Checkout
Keep this to one screen. Digital goods don't need shipping address, so don't ask for one.
- Email (delivery goes here — make this unmissable)
- Payment method (card, UPI, wallets — Lemon Squeezy/Gumroad handle this natively for Indian buyers)
- Billing country (drives tax/VAT calculation automatically)
- GSTIN field (optional, for Indian business buyers who need a GST invoice)
- Order summary (collapsed by default, expandable)
- Terms + licence checkbox (required before payment)
- Trust marks near the payment button: secure payment badge, "instant delivery" reminder

### Order confirmation
- Large, unmissable download button(s) — one per product purchased
- "We've also emailed this to [email]" — second safety net for delivery
- Order number + receipt
- Licence key, if applicable, displayed clearly with a copy button
- A single, soft upsell: "Since you bought X, you might want Y" or the bundle if they didn't buy it
- Never end on a dead page — always route back to the store or to support

---

## 6. Legal & policy pages — non-negotiable for a real store

These aren't optional extras. A store taking real payments needs all of them, and they need real content, not lorem ipsum.

| Page | Must answer |
|---|---|
| **Licence terms** | What can a buyer do with the file? Personal use only, or commercial/client work? Can they resell or redistribute the template itself? Is there a usage limit (one project vs. unlimited)? |
| **Refund policy** | Are digital goods refundable at all? (Common practice: no refunds once downloaded, but a short grace window before download is opened.) State this plainly — ambiguity here causes chargebacks. |
| **Terms of use** | Standard e-commerce terms — can likely extend Solid's existing `/terms` page |
| **Privacy policy** | Can extend Solid's existing `/privacy` page — but add a line covering payment data (clarify Stripe/Lemon Squeezy processes it, Solid doesn't store card details) |
| **Tax/invoice info** | If selling to Indian businesses, mention GST invoice availability |

**Recommendation:** since thesolidcorp.com already has Privacy Policy and Terms of Use pages, extend those rather than writing from scratch — link to them from the store footer and add a store-specific addendum for licensing and refunds.

---

## 7. Trust & conversion essentials

Digital goods have a unique trust problem: the buyer can't hold the product before paying. These elements directly address that.

- **Real screenshots everywhere** — never ship with icon placeholders in production. This is the single highest-leverage change for conversion.
- **Reviews with real names/roles** — "Rahul K., Freelance designer, Hyderabad" converts better than star counts alone
- **Visible licence clarity** — buyers hesitate when they're unsure if they can use something on client work
- **Instant delivery messaging repeated** — on the card, the product page, and at checkout. Repetition removes doubt.
- **A real support channel** — even a single "Questions? Email us" link reduces cart abandonment measurably
- **Secure payment badges** at checkout (Stripe/Lemon Squeezy provide these)
- **An update promise** — "free updates, forever" already exists in your trust bar; make sure it's actually true operationally (someone needs to own re-uploading new versions)

---

## 8. Technical & operational checklist

Things that don't show up in a Figma file but break a launch if skipped.

- [ ] **Domain/subdomain decided** — `store.thesolidcorp.com` recommended over a separate domain, for SEO and trust transfer from the main site
- [ ] **Mobile checkout tested end-to-end** — a large share of digital-goods buyers are on mobile
- [ ] **File hosting for deliverables** — where do the actual ZIPs/PDFs/Figma links live? (Lemon Squeezy/Gumroad host this natively)
- [ ] **Licence key generation**, if offering extended/commercial tiers differently priced
- [ ] **Abandoned cart email** — even one automated reminder recovers meaningful revenue
- [ ] **Inventory isn't really inventory** — digital goods don't run out, but mark a product "retiring" if you plan to deprecate a kit (e.g. an old Framer version)
- [ ] **Analytics events wired up**: view product, add to cart, begin checkout, purchase — minimum funnel to know where people drop off
- [ ] **Currency** — default to INR; decide whether to auto-convert for international buyers or keep INR-only (Lemon Squeezy can auto-localise)
- [ ] **Customer support routing** — who answers a "my download link doesn't work" email, and how fast?
- [ ] **GST registration status** — confirms whether GST needs to be charged/itemised on Indian sales

---

## 9. Launch-readiness summary

A store is "fully functioning" when all four of these are true simultaneously — design alone only covers the first:

1. **Looks like Solid** — covered by the existing design system and component files
2. **Takes payment safely** — Stripe via Lemon Squeezy/Gumroad, PCI compliance handled by the processor
3. **Delivers the file reliably** — instant download + email backup, tested for every product
4. **Has a legal foundation** — licence terms and refund policy live and linked, before the first sale

---

## How to use this file in Claude Design

Upload alongside the existing design package. When generating the checkout, cart, or product-detail screens, reference **section 4 and 5** directly for what fields and states each screen needs — they're written to be handed over as functional requirements, not just visual ones.
