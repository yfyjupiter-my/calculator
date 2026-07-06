# Calculator Playground — Design System

Reverse-extracted from `themes.html`, which implements three interchangeable themes over one shared calculator markup/behavior. Each theme is a pure CSS variable swap driven by `[data-theme="..."]` on `<body>` — component structure, layout, and JS logic never change between themes.

## 0. Shared Structure (theme-agnostic)

All three themes render the same DOM and rely on the same set of CSS custom properties, so a surface's look is fully determined by which theme block sets these variables:

| Variable | Applies to |
|---|---|
| `--page-bg` | body background |
| `--color-foreground` / `--color-muted-text` / `--color-destructive` | text colors |
| `--card-bg` / `--card-border` / `--card-shadow` / `--card-blur` / `--radius-card` | `.calc` |
| `--display-bg` / `--display-border` / `--display-shadow` / `--radius-display` | `.display` |
| `--display-history-color` / `--display-current-color` | `.display-history` / `.display-current` |
| `--grid-gap` | `.btn-grid` |
| `--radius-btn` / `--btn-bg` / `--btn-color` / `--btn-border` / `--btn-shadow` | `.btn` (default) |
| `--btn-func-bg` / `--btn-func-color` | `.btn.func` (AC, ⌫, %) |
| `--btn-op-bg` / `--btn-op-color` / `--btn-op-active-bg` | `.btn.op` (÷ × − +) |
| `--btn-eq-bg` / `--btn-eq-color` / `--btn-eq-shadow` | `.btn.eq` (=) |

Base font stack: `'Plus Jakarta Sans', -apple-system, system-ui, "Segoe UI", sans-serif` (imported from Google Fonts, weights 400/500/600/700 + italic 400). The brutal theme overrides this with Space Grotesk (500/700).

Layout constants shared by every theme:
- `.calc` max-width 360px, padding 20px
- `.btn` height 64px, `.btn-grid` is a 4-column grid
- `.btn.zero` spans 2 columns, left-aligned content
- Press feedback default: `transform: scale(.96)` on `:active` (brutal overrides this — see §4)
- `prefers-reduced-motion: reduce` disables all transitions globally

Theme switching is done via a `.theme-btn[data-theme-choice]` group that sets `body[data-theme]` and persists the choice to `localStorage` (`calc-theme`).

---

## 1. Theme: Glassmorphism (`data-theme="glass"`)

**Concept:** dark frosted-glass card floating over a warm radial-gradient backdrop. Depth comes from blur + translucency + soft shadow, not flat fills.

- **Mode:** dark only
- **Personality:** premium, atmospheric, tactile-through-glass

### Color tokens
| Token | Value |
|---|---|
| `--page-bg` | `radial-gradient(circle at 20% 20%, #3a2416 0%, #1C1917 55%, #120f0d 100%)` |
| `--color-foreground` / `--color-muted-text` | `#FFFFFF` |
| `--color-destructive` | `#FCA5A5` |
| `--card-bg` | `rgba(255,255,255,0.06)` |
| `--display-bg` | `rgba(0,0,0,0.28)` |
| `--display-history-color` | `#F97316` |
| `--display-current-color` | `#FFFFFF` |
| `--btn-bg` | `rgba(255,255,255,0.08)` |
| `--btn-func-bg` / `--btn-func-color` | `rgba(249,115,22,0.14)` / `#FDBA74` |
| `--btn-op-bg` / `--btn-op-color` | `rgba(234,88,12,0.9)` / `#FFFFFF` |
| `--btn-op-active-bg` | `#2563EB` |
| `--btn-eq-bg` | `linear-gradient(135deg, #2563EB, #1d4ed8)` |
| `--btn-eq-color` | `#FFFFFF` |

### Effect recipe
- `--card-blur: blur(18px)` applied via `backdrop-filter` (+ `-webkit-` prefix)
- `--card-border: 1px solid rgba(255,255,255,0.14)`
- `--card-shadow: 0 20px 60px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.08)` — outer ambient shadow + inset top highlight to sell the glass edge
- `--btn-shadow: inset 0 1px 0 rgba(255,255,255,.08), 0 6px 16px rgba(0,0,0,.25)` — same highlight-plus-drop-shadow pattern at button scale
- `--btn-eq-shadow: 0 10px 24px rgba(37,99,235,.45)` — colored glow matching the blue CTA fill
- Radii: card 28px, display 18px, button 16px
- Grid gap: 10px

### Rules for staying on-style
- Every translucent surface needs the inset top highlight (`inset 0 1px 0 rgba(255,255,255,.08)`) — it's what reads as "glass edge" rather than flat dark fill
- Backdrop-filter blur is mandatory on the card; without it the rgba fill just looks like dark grey, not glass
- Keep borders hairline (1px) and low-opacity — thick borders break the glass illusion
- Orange (`#F97316`/`#EA580C`-family) marks secondary/functional accents; blue (`#2563EB`) is reserved for the primary CTA (equals, active operator) — don't blend the two accent roles

---

## 2. Theme: Neumorphism / Soft UI (`data-theme="soft"`)

**Concept:** a single near-white background where every surface is carved from the *same* color as the page, and depth comes entirely from paired light/dark shadows rather than borders or fills. Monochrome, calm, low-contrast by design.

- **Mode:** light only
- **Personality:** minimal, physical, ceramic, utility
- **Avoid:** borders, flat fills, saturated large surfaces, low-contrast text on small elements (accessibility risk — see §2.5)

### Color tokens
| Token | Value | Usage |
|---|---|---|
| `--page-bg` | `#E7E4DF` | Page background |
| `--color-foreground` | `#3A3733` | Primary text |
| `--color-muted-text` | `#6B6560` | Secondary/muted text |
| `--color-destructive` | `#DC2626` | Error state text |
| `--card-bg` | `#E7E4DF` | Card surface (same as page — depth via shadow only) |
| `--display-bg` | `#E7E4DF` | Display surface (same as page, debossed) |
| `--display-history-color` | `#EA580C` | Secondary display line (pending operation) |
| `--display-current-color` | `#3A3733` | Primary display value |
| `--btn-bg` | `#E7E4DF` | Digit/default button surface |
| `--btn-color` | `#3A3733` | Digit/default button text |
| `--btn-func-color` | `#A3521E` | Function buttons (AC, ⌫, %) text |
| `--btn-op-color` | `#EA580C` | Operator buttons (÷ × − +) text |
| `--btn-op-active-bg` | `#EA580C` | Operator button when selected (text flips to white) |
| `--btn-eq-bg` | `#EA580C` | Equals button fill |
| `--btn-eq-color` | `#FFFFFF` | Equals button text |

Primary accent is a single **operation orange** (`#EA580C`) used sparingly — everything else stays monochrome so the accent reads clearly against the low-contrast base.

### Typography
- Display value: 36px / 700 weight / tabular-nums (prevents digit-width jitter)
- Display history line: 13px / 75% opacity

### Effect recipe (the core of the style)
Every surface uses a **dual box-shadow**: a light shadow up-left, a dark shadow down-right, both diffuse and unsaturated. Concave (debossed) surfaces flip to `inset`.

```css
/* Convex — raised surface (card, buttons at rest) */
box-shadow:
  -10px -10px 24px rgba(255,255,255,.85),
   10px  10px 24px rgba(163,157,148,.45);

/* Concave — recessed surface (display) */
box-shadow:
  inset -6px -6px 14px rgba(255,255,255,.8),
  inset  6px  6px 14px rgba(163,157,148,.5);
```

Buttons use a smaller-radius version of the convex shadow:
```css
box-shadow: -6px -6px 12px rgba(255,255,255,.85), 6px 6px 12px rgba(163,157,148,.45);
```

Equals button gets a stronger, warm-tinted shadow to sell the filled CTA:
```css
box-shadow: -6px -6px 12px rgba(255,255,255,.6), 6px 6px 16px rgba(163,90,20,.55);
```

Rules for staying on-style:
- Shadow color pair is always **white-ish** (light source) + **warm grey** (ambient shadow), never black
- No borders — edges are implied entirely by shadow
- Radius: 16–28px depending on element size (larger surface = larger radius)
- Press feedback: `transform: scale(.96)` on `:active` (150ms) — do not invert the shadow direction on press, that breaks the soft-UI illusion
- Keep shadow blur/spread proportional to element size: small buttons ~12px blur, large card ~24px blur
- Grid gap: 14px — wider than the other themes, since soft UI needs room for shadows to read
- Active operator (`.btn.op.is-active`) flips text to white against the filled orange background

### Accessibility notes (this style's known weak point)
Neumorphism is flagged **"Low contrast"** by design-system convention — mitigate deliberately:
- Primary text (`#3A3733` on `#E7E4DF`) passes 4.5:1; do not lighten further
- Never rely on shadow-depth alone to indicate a disabled/active state — pair with the orange accent or opacity change
- Keep interactive affordance obvious: buttons must look pressable via shadow contrast, tested against low-vision simulation before shipping
- Respect `prefers-reduced-motion`: disable the `transform`/shadow transitions

### Reuse checklist
To apply this theme to a new component outside the calculator:
1. Surface and page background must match (or be adjacent steps of the same neutral) — shadows are the only depth cue
2. Every raised element gets the convex dual-shadow; every recessed element gets the inset pair
3. One accent color only (here, orange `#EA580C`) — reserve it for the primary action and secondary display text
4. No borders, no flat fills except the single accent-filled primary CTA
5. Verify contrast independently — this style trends low-contrast by default

---

## 3. Theme: Neo-Brutalism (`data-theme="brutal"`)

**Concept:** hard edges, thick borders, flat colors, offset "hard" shadows with zero blur, and a physical press-down interaction that collapses the shadow instead of just scaling the element.

- **Mode:** light only
- **Personality:** loud, playful, high-contrast, unapologetically raw

### Color tokens
| Token | Value | Usage |
|---|---|---|
| `--page-bg` | `#FFF1F2` | Page background |
| `--color-foreground` / `--color-muted-text` | `#881337` | Text |
| `--color-destructive` | `#DC2626` | Error state text |
| `--card-bg` | `#FFFFFF` | Card surface |
| `--display-bg` | `#FFF1F2` | Display surface |
| `--display-history-color` | `#E11D48` | Secondary display line |
| `--display-current-color` | `#881337` | Primary display value |
| `--btn-bg` | `#FFFFFF` | Digit/default button surface |
| `--btn-color` | `#881337` | Digit/default button text |
| `--btn-func-bg` / `--btn-func-color` | `#FECDD3` / `#881337` | Function buttons (AC, ⌫, %) |
| `--btn-op-bg` / `--btn-op-color` | `#2563EB` / `#FFFFFF` | Operator buttons |
| `--btn-op-active-bg` | `#DFE104` (acid yellow-green) — text flips to black when active |
| `--btn-eq-bg` | `#E11D48` | Equals button fill |
| `--btn-eq-color` | `#FFFFFF` | Equals button text |

Border color everywhere is the same as foreground text (`#881337`), at 3px weight — this is what neo-brutalism uses instead of shadow-based depth cues.

### Typography
- Font: **Space Grotesk** (500/700) on both `body` and `.calc` — overrides the base Plus Jakarta Sans
- Button and header text: `text-transform: uppercase`, `letter-spacing: .02em`

### Effect recipe
No blur anywhere — every shadow is a hard, zero-blur offset in the same border color:
```css
/* Card */
border: 3px solid #881337;
box-shadow: 8px 8px 0 #881337;
border-radius: 4px;

/* Button */
border: 3px solid #881337;
box-shadow: 4px 4px 0 #881337;
border-radius: 0px;
```
- Display and card share the same 3px border treatment; display radius is 0px (fully square) vs. card's 4px
- Grid gap: 8px — tight, matches the dense/blocky aesthetic

### Press interaction (distinct from other themes)
Unlike glass/soft, which use `transform: scale(.96)`, brutal **translates** the element into its own shadow and removes the shadow entirely, simulating a physical stamp:
```css
[data-theme="brutal"] .btn:active{
  transform: translate(4px, 4px);
  box-shadow: 0 0 0 #881337;
}
```
The translate distance (4px) matches the shadow offset exactly, so the button appears to sink flush against the page.

### Rules for staying on-style
- Never blur a shadow or soften a corner — radii are 0 or 4px max, shadows are always a flat offset with no blur/spread
- Border and shadow use the *same* color (the foreground/text color) — this unifies the line-work
- Reserve the acid accent (`#DFE104`) for the "currently active/selected" state only — it's jarring by design and loses impact if overused
- Active-state text color must flip to guarantee contrast against whichever fill is used (white text on blue `--btn-op-bg`, black text on acid `--btn-op-active-bg`)
- Uppercase + wide letter-spacing on interactive text reinforces the poster/stamp feel — don't mix in sentence-case labels

---

## 4. Cross-Theme Comparison

| Aspect | Glass | Soft | Brutal |
|---|---|---|---|
| Mode | Dark | Light | Light |
| Depth cue | Blur + translucency + soft shadow | Dual light/dark shadow (no border) | Thick border + hard flat-offset shadow |
| Border | Hairline, low-opacity | None | 3px solid, same as text color |
| Corner radius | 16–28px | 16–28px | 0–4px |
| Shadow blur | Soft (12–60px) | Soft (12–24px) | None (hard offset) |
| Press feedback | `scale(.96)` | `scale(.96)` | `translate(4px,4px)` + shadow collapse |
| Accent strategy | Orange (secondary) + blue (primary CTA) | Single orange accent | Blue (operators) + acid yellow-green (active) + rose (equals) |
| Font | Plus Jakarta Sans | Plus Jakarta Sans | Space Grotesk, uppercase |

## 5. Reuse Checklist (any theme)

To port one of these themes to a new component:
1. Identify which of the 0-section shared variables the component needs (surface bg/border/shadow, text colors, radius) and set them from the matching theme block — don't hand-roll new one-off values
2. Match the theme's signature depth cue exactly (blur+translucency for glass; dual soft shadow for soft; thick border+hard offset for brutal) — mixing depth cues across themes is the most common way to break the illusion
3. Match the theme's press interaction — scale vs. translate is not interchangeable
4. Keep each theme's accent-color discipline: one accent for soft, two roles (secondary/CTA) for glass, three roles (operator/active/equals) for brutal
5. Verify contrast independently per theme — soft is the known weak point, but check all three when introducing new small-text elements
