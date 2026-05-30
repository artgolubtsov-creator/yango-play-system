# Batch: Badges + Carousels + Popup

Status: PLAN — awaiting approval before implementation.

## 1) Badge — `src/components/Badge/`

Source: Figma `2:1286` (description: "Используем, как таймер на пейволах").

**Spec**
- Pill, sizes:
  - L → height 28, font 16/20 (Lead 3 Semibold), padding 10/12
  - M → height 24, font 13/16 (Caption 2 Semibold), padding 10/12
- Type:
  - `none` → text only
  - `leading` → icon (16×16) + text, gap 4
- Background: per Figma — paywall gradient. **User override:** "цвет любой из нашей библиотеки" → make `tone` prop accept any of our color tokens (or `gradient="paywall"` for the Figma default).
- Icon: must be one of our `Icon` lib names (not raster).
- RTL: padding flips via `padding-inline-*`; icon order via `flex-direction` or DOM order under `[dir="rtl"]`.

**API draft**
```tsx
<Badge size="L" leadingIcon="timer" tone="paywall">15:23</Badge>
<Badge size="M" tone="accent">New</Badge>
```

**Files:** `Badge.tsx`, `Badge.css`, `Badge.stories.tsx` (Library + Playground stories).

---

## 2) Carousel primitive — `src/components/Carousel/`

Three Figma carousels (`2:3742` posters, `2:3789` top-10, `2:3777` vertical) share **the same shell** — only the card varies. Build ONE primitive, plug 3 card types.

**Shell spec (1:1 from Figma)**
- Header: padding 24/16/60, title font 22/32 Semibold (Headline 1).
- Track: `display: flex; gap: 8px; padding-inline: 60px (clamp)`, horizontal scroll.
- Optional `<Title>` slot accepts plain text or React (Top-10 prepends a glyph).

**Behavior — what "carousel" requires**
- **Native scroll-snap** on the track (`scroll-snap-type: x mandatory; scroll-padding-inline-start`). One snap stop per card. Smooth on touch / trackpad / wheel out of the box.
- **Drag-to-scroll** on desktop (pointer events) — momentum-free, just direct drag. Disabled on touch (native scroll already does it).
- **Arrow buttons** (prev/next) — appear on hover at the row edges (desktop only via `@media (hover: hover) and (pointer: fine)`). Hidden when cannot scroll further in that direction (state derived from `scrollLeft` + `scrollWidth`). Mirror under RTL.
- **Edge fade** — small linear-gradient mask on left/right edges so cards "dissolve" into the page background (Yango/Netflix pattern).
- **RTL** — works automatically with `dir="rtl"` because `scrollLeft` semantics flip per CSSWG spec; just use `padding-inline` everywhere and avoid hard-coding `padding-left`. Arrow icons mirror via `[dir="rtl"]` rule.
- **Keyboard** — ←/→ on focused track scrolls one card-width.
- **A11y** — `role="region" aria-roledescription="carousel" aria-label="${title}"`, each item is a focusable child.
- **Adaptive (per user requirement)** — card width is fluid: `width: clamp(220px, 22vw, 324px)` for posters; aspect-ratio preserved via `aspect-ratio: 16/9` (or `2/3` for vertical). Header padding `clamp(16px, 4.16vw, 60px)`.

**Cards (3 variants, separate components in `src/components/Carousel/cards/`)**
- `PosterCard` — 16:9 image, simple `<img>`.
- `Top10Card` — wide layout: large numeral (1–5+) on the left, vertical 2:3 poster on the right (149×224). For digits I'll generate styled outlined numerals as inline SVG (so no raster dependency on Figma asset URLs). Width: 324, height: 224.
- `VerticalCard` — 2:3 image, adaptive width.
- `ShowAllCard` — terminal card: 60px round button + "Show all" label, click handler exposed.

**API draft**
```tsx
<Carousel title="Top 10 in Saudi Arabia" titleAdornment={<Top10Glyph/>}>
  <Top10Card rank={1} src="…" alt="…" />
  <Top10Card rank={2} src="…" alt="…" />
  …
</Carousel>
```

**Files:**
- `Carousel/Carousel.tsx` — primitive shell + behavior hook
- `Carousel/Carousel.css`
- `Carousel/cards/PosterCard.tsx`, `Top10Card.tsx`, `VerticalCard.tsx`, `ShowAllCard.tsx` (+ shared `cards.css`)
- `Carousel/Carousel.stories.tsx` — 4 stories: Posters, Top10, Vertical, with-ShowAll
- `Top10Digit/Top10Digit.tsx`, `Top10Digit.css`, `Top10Digit.stories.tsx` (Primitive — published separately so other components can reuse it for nameplates / pricing / countdowns)

**Top-10 numerals → separate component `Top10Digit`** (per user's update — Figma `3:5137` is the canonical glyph set, `4:5248` is the styled reference showing the "30" with purple gradient).

- Path: `src/components/Top10Digit/`
- API: `<Top10Digit value={1} type="wide" />` (digits 0–9, plus `%` / `AED` later if needed)
- Type variants: `wide` (default — wider proportion) and `condensed` (narrower)
- Render strategy: SVG `<text>` using `var(--font-display)` (Yango Group Headline already loaded), font-weight 900, letter-spacing tightened. Fill via `<linearGradient>` with the Figma purple stops (`#a332ff → #d633ff → soft tint`). Backdrop blur lives on the parent (Top10Card).
- Multi-digit composition: pass `value={10}` → component renders two `<text>` glyphs in a flex row, gap 6.4px (matches Figma `4:5248`).
- Adaptive: `height` prop (px) defines the render size; the glyph scales proportionally via `viewBox`. Top10Card passes the height that fits the carousel row.
- **Caveat:** Figma's actual glyph set is custom-drawn (each digit has distinct slabs/flags). SVG `<text>` with Yango Headline approximates the spirit but won't be pixel-identical. If the user needs 1:1 fidelity, we'd download the raster/SVG assets from Figma and inline them as a static asset map (similar to how the icons pipeline works). Flag this if an exact match is required.

`Top10Card` then becomes thin: `<div className="top10-row"><Top10Digit value={rank}/><img src=poster/></div>`.

---

## 3) Popup (modal dialog) — `src/components/Popup/`

Source: Figma `2:5079` (full-screen-style 540×620 modal with TV background).

**Spec**
- Card: `width: clamp(320px, 90vw, 540px)`, `height: clamp(560px, 80vh, 620px)`, `border-radius: 24px`, `overflow: hidden`.
- Layered:
  1. Background image (full-bleed)
  2. Foreground "TV" image (centered, 460×390 ish — aspect-ratio fixed)
  3. Title (28/32 bold) + subtitle (15/18 medium, 50% opacity)
  4. CTA stack: primary (purple gradient pill) + optional secondary (ghost text)
- Cross button: top-right (LTR) / top-left (RTL), 28×36 area, 16px icon, bg `rgb(255 255 255 / 0.15)`, rounded.

**Behavior — what a real modal needs**
- **`<dialog>` element** (HTML native) → free focus trap, ESC, backdrop, body inert. Show via `dialog.showModal()`. CSS `::backdrop` for the scrim.
- **Backdrop click** → close (opt-in via prop; default true).
- **Body scroll lock** — `<dialog showModal>` does this natively; verify on mobile Safari.
- **Animation** — open: scale `0.95 → 1`, opacity `0 → 1`, 200ms `cubic-bezier(0.23, 1, 0.32, 1)` (Emil's strong ease-out). Close: 150ms snap. Use `@starting-style` (modern) with `data-mounted` JS fallback.
- **RTL** — Cross flips to top-left, button text aligns center (no flip needed for centered content).
- **A11y** — `<dialog>` gives `role="dialog" aria-modal="true"` for free; pass `aria-labelledby` to title id, `aria-describedby` to subtitle id.

**API draft**
```tsx
<Popup
  open={open}
  onClose={() => setOpen(false)}
  bgSrc="/popups/tv-bg.jpg"
  fgSrc="/popups/tv-frame.png"
  title="Switch to a bigger screen?"
  subtitle="Watch Faqret El Saher on TV — and it's easy to set up!"
  primary={{ label: "Connect nearby TV", onClick: connect, tone: "accent" }}
  secondary={{ label: "Remind me later", onClick: dismiss }}
/>
```

**Files:** `Popup.tsx`, `Popup.css`, `Popup.stories.tsx` (open/closed + RTL via global toggle).

---

## Project hygiene
- Add new CSS imports to `src/index.css` (alphabetical).
- All components: data-attribute styling (`[data-yp-badge]`, `[data-yp-carousel]`, `[data-yp-popup]`).
- Stories: `Primitives/Badge`, `Composites/Carousel`, `Composites/Popup`.
- Verify in browser at 1440 + 600 widths after each component, RTL toggle on for at least one story per component.
- Update `MEMORY.md` index after merge.

## Out of scope (this batch)
- Communication popup (`KiatJjZc4CW9IfMPrn75QI`) — user said skip.
- Real Top-10 chrome-3D digits — using vector outline approach unless user pushes back.
- Card hover-zoom animations — Yango pattern but not in current Figma spec for these nodes.
- Skeleton loaders — separate task.

---

**Ready to implement?** Reply "go" / change anything to revise.
