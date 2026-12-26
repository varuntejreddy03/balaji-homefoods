# Balaji Homefoods — Design System v3 (26 Dec 2026, award-level redesign)

Varun verdict on v2: "okay but not award winning". v2 was a safe split hero +
equal cards. v3 scraps that layout. Only real content kept: 37 items exact
prices, phone/WhatsApp 8310339167, FSSAI 21226031000191, logo, 6 routes
(/ /about /products /caterers /testimonials /contact), EN/TE/KN toggle,
WhatsApp cart/order, catering form, StaffArc credit, illustrative-photo note.
No invented stats, testimonials, prices or claims. No preloader — CTA readable
immediately.

## Research (live, 26 Dec 2026)
- Awwwards / Exhibita food & drink winners: editorial food photography,
  macro close-ups bleeding full-frame, high-contrast display serif overlaid
  on the image, italic accent word, tiny captions, oversized headline
  overlapping the product shot (La Revoltosa, Savor).
  Take: type-over-image hero, italic accent, caption metadata.
- Godly / CreateToday food & restaurant sets: photography dominates hero,
  scrolling marquee teaser above deep-red hero, circular/overlapping food
  photos with offsets, dark green + cream with italic serif headlines,
  colour-blocked sections separated by marquees.
  Take: marquee as section rhythm, overlapping offset photos, colour blocks.
- Award-pattern analyses (Nitro Fox, Tilda 2027): big asymmetric type with
  one breakout word, horizontal scroll strips, subtle grain, numbered
  chapter marks, mono metadata, oversized numerals, images breaking the
  grid, sticky labels while content scrolls. Take: all, as one small set.
- Premium Indian food (Lotus House, Ethnic Wonders, Pick-a-Pickle, Grainly):
  warm understated tones so photography carries richness, editorial
  typography, heritage through restraint, marquee of brand truths instead
  of a features grid. Take: restraint + marquee of real item names.

## System v3 — "Editorial Andhra ledger"
- Concept: a food magazine cover that is also a working price list. Oversized
  Rozha One display type overlaps arch-masked photography; Fraunces italic
  accent words; Mukta body; Noto Sans Telugu/Kannada fallback.
- Palette (logo): ink #2E0D0B, maroon #571C14, deep #3D120C, rust #B44A22,
  gold #C99A2B / bright #E8B54D, cream #FBF3E2, paper #FFF9EE,
  leaf #2F5D3A, banana #1E4028. Sections alternate cream/maroon/cream/green.
- Type: hero clamp(56px,11vw,168px) leading .95; section heads
  clamp(40px,6vw,84px); outline index numerals; micro-labels 11-12px
  tracked .28em; body 16-18px.
- Hero: cream canvas, giant headline overlapping tall arch image, small
  rotated pickle card overlapping, rotating circular seal text, meta rule
  row (37 items / FSSAI / phone), pill CTAs with arrow disc.
- Nav: fixed cream/blur, logo seal + wordmark, numbered links, EN/TE/KN,
  basket. Mobile full-screen maroon menu, giant type.
- Motion (GSAP ScrollTrigger): hero line-mask reveal, staggered fade-rise,
  parallax inside arch masks, marquee, hover scale, rotating seal.
  gsap.from only — visible if JS fails. Reduced-motion: all off.
- Signature: tilted marquee of 37 item names; horizontal-scroll category
  strip, arch cards, 01-04 index; dark price-list with giant outline "37"
  and dotted-leader ledger; sticky storytelling; full-bleed parallax
  catering with type overlapping image edge; asymmetric collage; giant
  phone-number final CTA.
- Buttons: pill 52px uppercase tracked, arrow disc; WhatsApp leaf green,
  primary maroon, on dark gold. 44px+ targets.
- Mobile 390: no overflow, clamp type, fixed nav, sticky Call/WhatsApp.
- Photography: existing real Pexels WebP set, unique per placement, hero
  laddu platter, illustrative note in footer. No AI food.
- Anti-slop: no buzzwords, glass, purple-blue, invented stats/testimonials.

## v3.1 — Typography + buttons (26 Dec, Varun: "Font should more good and buttons")
- Research: premium food/editorial brands pair a soft high-contrast serif
  (Fraunces is the free standard for food/hospitality — SOFT/WONK axes,
  optical sizing) with a quiet grotesque (Work Sans) for body/prices/buttons.
  Rozha One (heavy, poster-like) + Mukta (condensed, cheap at small sizes) retired.
- Display: Fraunces Variable full axes, weight 600, SOFT 55, WONK 1, opsz auto,
  -0.015em. Accent italic Fraunces 520 SOFT 70. Body/nav/prices/buttons:
  Work Sans Variable 500-700. Fallback Noto Sans Telugu/Kannada unchanged.
  All weights font-extrabold -> font-bold (less shouty).
- Buttons: one system (.btn/.btn-chip/.icon-btn/.chip-btn in styles.css).
  56px pill (54 mobile), sentence-case-feel 14px/700, gradient + inset highlight
  + soft shadow, hover lift -2px, active scale .98, split-arrow chip 44px
  rotating 45deg on hover (solid cream chip on gold/ghost, maroon chip on ghost).
  WhatsApp leaf gradient, call ghost/maroon, primary maroon, on-dark gold —
  distinct at a glance. Every button audited: header phone/cart/menu, mobile
  menu, hero, category cards, ledger, catering, FAQ, forms, cart drawer,
  filter chips, add/qty (48px), sticky Call/WhatsApp, footer links.
  All targets >=48px, focus-visible ring kept, reduced-motion safe.

## v3.2 — Font option C applied (26 Dec, Varun picked C)
- Varun rejected Fraunces + Work Sans ("Font not good"), picked C from the
  4-option board: **Lora Variable** display/accent italic (600 / 550 italic)
  + **Public Sans Variable** body/nav/prices/buttons (500-700, ₹ U+20B9 in
  Public Sans; Lora has no ₹, falls back to Public Sans in stack).
  Noto Sans Telugu/Kannada fallback unchanged. Self-hosted via Fontsource.
- Buttons, layout, content unchanged from v3.1. Font-options board removed.

## v5 — ChatGPT V4 review (7.8) implemented (26 Dec)
- 320 menu overflow root fix: grid minmax(0,1fr) max-content max-content, dots hidden <360, 14/15px, Add 64x44 outline, qty fits; body overflow-x clip removed; grid children min-w-0; 55/45 fr fix.
- Hero 50/50 clamp(72,6.2vw,92), mobile equal buttons, deduped FSSAI/hours strip.
- Categories: mobile 2-col 4:3, <360 horizontal 92px thumb cards.
- Brand SVG line art: mango branch hero/about, muggu border dark menu, chilli-leaf footer/no-results.
- Menu compact 84px headers, sticky chips scroll-into-view, no-results state, home 6 items mobile.
- Copy: From our kitchen / How to order / shipping confirmed on WhatsApp; no-surprises removed.
- Sticky bar hides during hero actions/cart/keyboard; cart bar replaces it.
- Tested 320-1920 x 6 pages x EN/TE/KN (Playwright headless shell): overflow/clipped/broken/console; functional cart/search/filter/WhatsApp verified.

## v6 — premium layers (26 Dec, Varun: still feels basic)
- Diagnosis: flat cream, equal cards, contained images, same rhythm.
- Hero: warm gradient stage, ghost italic Balaji outline, arch-masked
  taller image + offset frame + vignette + floating 37-items plate card.
- Item-name marquee signature; arch categories, index numerals, hover
  story line, desktop stagger; signature product cards with images in
  dark menu; full-bleed parallax interlude "Hot rice. Ghee. Pickle.";
  occasion hover-fill cards; about collage; footer BALAJI wordmark;
  label rules; row hover. Lora/buttons/content/V5 fixes kept.
- QA: 320-1440 x 5 pages overflow 0, 37 rows, broken images 0, console 0.
