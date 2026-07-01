# Solid Store — design system

The brand + component system for **the Solid Store**, the digital-products storefront of [The Solid Co](https://www.thesolidcorp.com/). Solid is a Bangalore-built, digital-first creative studio — *"strategy meets craft."* The store is a **sub-brand**: the same backbone as the studio, but warmer and more inviting, because here a person is **buying** rather than hiring. The job of every screen is to make a stranger feel welcomed enough to pick something up.

> **Tagline energy:** Built in Bangalore, built to last.
> **Sub-brand lockup:** `solid / store`
> **Feeling:** a dimly-lit studio you're welcome in — not a cold marketplace.

The store sells **digital files** — pitch decks, website kits, and UI element packs — plus a hero **bundle** (The Founder Kit). Three product categories, each with its own accent colour, funnel toward the bundle.

## Sources

This system was built from the written design package supplied for the store (the source of truth behind an existing HTML build, `solid-store.html`):

- `uploads/README.md` — overview & tech stack
- `uploads/01-brand-and-design-system.md` — colour, type, spacing, motion, voice
- `uploads/02-components.md` — every UI element with specs and states
- `uploads/03-store-pages.md` — page structure and finished copy
- `uploads/04-products-and-pricing.md` — catalogue, prices, bundle strategy
- Live studio site: https://www.thesolidcorp.com/ (parent brand reference)

No Figma file or codebase was provided — the markdown package is the authority. Fonts are the three named in the brief; the logo is recreated from the specified lockup (see Iconography). Flag any of these if you have the originals.

---

## Content fundamentals

How the store writes. The copy does as much *inviting* as the visuals.

- **Plain and human.** Short, concrete sentences. *"Made for real projects — not templates nobody touches."*
- **Reassure, don't sell.** Remove the buyer's objections instead of hyping. *"Questions get answered by the team, never a bot."*
- **Specific beats clever.** Name the format, the slide count, the platform. *"12 slides built to close rounds."* — never "amazing deck."
- **Sentence case everywhere.** Never Title Case, never shouting caps. Headlines, buttons, nav links, tags — all sentence case (mono labels are the one uppercase exception, and they're treated as a graphic device, not as shouting).
- **Actions say what happens.** Buttons name the result: "Add to cart" → the toast confirms "Added." "Get the kit — ₹8,999" states the price.
- **"You", not "we-first".** Speak to the buyer's project. The studio appears as a calm, present team ("we're right here"), never a faceless brand.
- **One red action per view.** Copy hierarchy mirrors colour hierarchy — there's a single most-important thing to do on any screen.
- **No emoji.** Warmth comes from words and the gold accent, not emoji. Numbers are round and confident (₹1,499, not ₹1,479).
- **Outcomes and places convert.** Testimonials lead with a result and a city ("raised our pre-seed", "Hyderabad") rather than generic praise.

Voice cheatsheet: *warm, certain, unhurried.* Like a studio owner showing you around their shelf, not a salesperson working a quota.

---

## Visual foundations

The whole look is **a dim, warm studio at night** — confident, tactile, never cold.

- **Colour & vibe.** Warm charcoal surfaces, *never* cold black (`#0E0D0B` page → warmer ink for cards/inputs/hover). Text is paper-toned off-white, not pure white. **Solid red `#E63946` is reserved strictly for actions** — buttons, the cart, active states; never decoration. **Gold `#CBA661` does the inviting** — trust icons, value badges, the one highlighted clause in the lead. Rule: never let two red elements compete in one view.
- **Category accents.** Clay (pitch decks), sky (website kits), sage (UI elements). Used in tags and as a soft radial tint behind product media — low saturation, always subordinate to the warm neutrals.
- **Typography.** Three faces, three jobs (deliberately *not* grotesk-everywhere): **Bricolage Grotesque 600** for display (headings, prices, card titles — carries the personality), **Inter 400/500** for body/UI, **Space Mono 400/700** for labels (eyebrows, tags, meta — uppercase, +2px tracking). Display tracking is tight and negative (−2.5px at hero scale).
- **Backgrounds.** Flat warm ink — **no photographic hero, no busy patterns.** The only texture is a *faint dot-grain* over the category-tinted radial behind placeholder product media. Bundle block uses a subtle warm diagonal gradient (charcoal → warmer charcoal); used sparingly, only on that one hero offer. No bluish-purple gradients anywhere.
- **Imagery.** The source build uses category icons as **placeholders**; production should swap in **real product screenshots** (the single biggest conversion lever for digital goods). Imagery, when added, reads warm — it sits on warm ink and should not introduce cold blue casts.
- **Corner radii.** Soft but specific: 8px buttons · 12px inputs · 18px cards · 24px bundle/large blocks · pill for tags & the cart. Consistent rounding is part of the "tactile object" feel.
- **Cards.** Ink-1 surface, 1px hairline border (`#2A251D`), 18px radius, low warm shadow. They read as *solid objects on a shelf.* On hover the whole card **lifts −4px**, the border warms toward paper-ghost, and the shadow deepens.
- **Borders & dividers.** Hairlines do the structural work — 1px `--line` for borders, fainter `--line-soft` for internal dividers (trust-bar columns, footer rows). Almost no heavy rules.
- **Shadows.** Warm and low, never harsh black drop shadows. Two card levels (rest / hover) plus a `--shadow-pop` for the toast and floating UI. A faint inset top-highlight gives surfaces a slight sheen.
- **Motion.** Restrained — **one signature move, used everywhere.** Card hover = lift −4px + border warm, 0.22s. Button hover = lift −1px + colour deepen, 0.18s. Add-to-cart = fill red, icon → check, label → "Added", revert after 1.4s. Single easing for everything: `cubic-bezier(0.2, 0.7, 0.3, 1)`. The hero eyebrow dot is the only looping animation (a slow pulse). Always respects `prefers-reduced-motion`.
- **Hover / press states.** Buttons deepen colour and lift 1px on hover (primary red → red-deep; soft/ghost warm their border and fill). The per-card Add button *warms to red* on hover, then fills on click. Pressed state is the colour-deepen; no aggressive shrink.
- **Transparency & blur.** Used in exactly one place by default: the **sticky nav** is translucent warm ink with a 14px backdrop blur and a hairline bottom border. The cart-drawer scrim is a plain 50% black wash (no blur).
- **Layout.** Max-width 1200px container, 28px side padding. 72px vertical rhythm between major sections. Product grids: 3 columns → 2 (≤920px) → 1 (≤680px), 18px gap. The nav is the only fixed/sticky element.
- **Focus & accessibility.** Real labels on inputs, a visible 3px red focus ring, error states that combine a red border **with** an icon + message (never colour alone).

---

## Iconography

No icon font or SVG set shipped with the brief — the source build "uses icons as placeholders." So the system standardises on a **single line-icon component** (`components/core/Icon.jsx`).

- **Style.** Line icons matching **Lucide** geometry — 24×24 viewBox, 2px stroke, round caps and joins. This is a documented **substitution** of the closest CDN-quality set; swap to official Lucide or a bespoke set later if desired. *(Flagged: confirm whether the studio has its own icon set.)*
- **Implementation.** Icons are inlined as SVG paths inside the `Icon` component (so it works in the bundle with no CDN dependency). They inherit `currentColor` — tint by colouring the parent; **gold** for trust/value icons, **paper-dim** in nav, **red/white** inside the cart pill. A `filled` flag renders solid star/flame glyphs for ratings.
- **Set.** search, cart, check, plus, flame, star, zap (instant), refresh (updates), shield (licence), message (support), arrowRight, arrowUpRight, menu, x, plus three category marks (deck, kit, element) used in placeholder product media.
- **Emoji & unicode.** **Never** used as iconography. Warmth is carried by colour and type, not emoji. The struck-through "was" price uses a real strikethrough, not characters.
- **Logo mark.** The `solid / store` lockup is a **red rounded square with "s."** (Bricolage 700) next to the wordmark. Recreated from the spec — `assets/solid-mark.svg` is a standalone version, and Nav/Footer build it inline so it always matches the brand red. *(Flagged: drop in the official SVG if available.)*

---

## Index — what's in this system

**Foundations (root)**
- `styles.css` — the single entry point consumers link. `@import`s everything below.
- `tokens/colors.css` · `typography.css` · `spacing.css` · `motion.css` · `fonts.css`
- `assets/fonts/*.woff2` — self-hosted Bricolage Grotesque, Inter, Space Mono (latin subset)
- `assets/solid-mark.svg` — the brand mark

**Components** (`components/<group>/`) — namespace `SolidStoreDesignSystem_2b975a`
- `core/` — Button, Badge, Tag, Avatar, Icon
- `forms/` — Input (search / newsletter / checkout shapes)
- `commerce/` — ProductCard, BundleCard, TestimonialCard, TrustBar
- `navigation/` — Nav, SectionHeader
- Each directory has a `*.card.html` specimen, and each component a `.d.ts` + `.prompt.md`.

**UI kit** (`ui_kits/store/`)
- `index.html` — the full, interactive single-scroll storefront (nav → hero → trust → bundle → three catalogues → testimonials → custom-work band → footer, with a working cart drawer + toast). Also a Store starting point.
- `Hero.jsx`, `Catalog.jsx`, `Footer.jsx`, `CartDrawer.jsx`, `catalog.js` (real product data).

**Specimen cards** (`guidelines/*.card.html`) — the Design System tab: Colors (surfaces, text, brand, categories), Type (display, body, label, scale), Spacing (scale, radii), Brand (logo, motion, voice).

**Skill**
- `SKILL.md` — makes this folder usable as a downloadable Claude/Agent skill.

> **Generated, do not edit:** `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.
