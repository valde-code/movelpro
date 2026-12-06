# DESIGN.md — MóvelPro (Wood Decor · Marcenaria Moderna)

> Visual contract for AI agents and developers. Read this BEFORE creating or editing any UI.
> PT: Contrato visual para agentes de IA e devs. Leia ANTES de criar ou alterar qualquer UI.

Conventions / Convenções:
- **[CURRENT]** = documents what exists in the code today. Follow it when editing existing screens.
- **[PROPOSED]** = recommended alignment with the brand manual. Apply ONLY when explicitly requested.
- Language: English for rules, Portuguese for notes (`PT:`).

---

## 0. Scope — two surfaces, one brand

| Surface | Path | Purpose | Stack |
|---|---|---|---|
| **Desktop (Electron)** | `/src` | Daily internal use by the team. Dense, functional, many modules. | Tailwind 3.3.6, default palette (`gray-*`, `yellow-*`), lucide-react |
| **Web (PWA)** | `/apps/web/src` | Lightweight field app. Modern, aesthetic, mobile-first. | Tailwind 3.4.6, custom "Arena" tokens, Inter, lucide-react |
| Reference prototype | `/design-refs/web-leve-arena` | Static visual reference (Tailwind v4). NOT part of the build. | Do not import from it. |

Rules:
- Visual parity between Desktop and Web is **not a goal** (see `DECISIONS.md`). Brand consistency (dark + gold) **is**.
- Never mix the two systems: do not use Arena tokens (`bg-panel`, `text-gold`) in `/src`, and do not use `gray-800` / `yellow-400` in `/apps/web`.
- Dark mode only. There is no light theme. Do not add `dark:` variants (the `class="dark"` in `apps/web/index.html` is inert).

---

## 1. Brand foundation (official — from the brand manual)

Logo: "Wood Decor — Marcenaria Moderna", serif small-caps wordmark in light gray, outlined gold crown above, thin gray rules on both sides, sans-serif tagline in muted gray.

| Role | Hex | Notes |
|---|---|---|
| Brand background | `#191919` | Warm-neutral near-black |
| Brand light | `#E9E9E9` | Wordmark, primary text |
| Brand muted | `#8C8787` | Tagline, secondary text (slightly warm gray) |
| Brand gold | `#FFD800` | Crown, accent, CTA |

Logo usage: always on dark backgrounds, never recolored, never stretched, keep clear space around the crown.

---

## 2. Visual Theme & Atmosphere

**Web [CURRENT]** — "Arena": matte black with a single gold accent. Premium, calm, modern. Large rounded cards (≥ 16px), almost no gradients (solid surfaces), soft deep shadows, generous radius, tiny uppercase eyebrow labels with wide tracking, bold tight-tracked numbers. Mobile-first inside a 430px shell; on desktop the shell floats as a rounded device frame.

**Desktop [CURRENT]** — "Operations console": dark slate (blue-tinted gray), high information density, small type (12–14px), 1px borders on everything, translucent color-coded KPI cards, gold gradient only for the active navigation item and primary actions. Sidebar + sticky header + fixed footer.

**Shared DNA**: dark surfaces, gold accent, 1px low-contrast borders, lucide line icons, rounded corners, white/linen text with muted secondary text.

---

## 3. Color Palette & Roles

### 3.1 Web — Arena tokens [CURRENT] (`apps/web/tailwind.config.js`)

| Token | Hex | Role |
|---|---|---|
| `ink` | `#0a0a0a` | Page wrapper background |
| `base` | `#121212` | App shell background, header, bottom nav |
| `panel` | `#1b1b1b` | Large cards, hero, modal, segmented container |
| `surface` | `#181818` | Small cards |
| `surface-2` | `#1f1f1f` | Chips, ghost buttons, segmented items |
| `surface-3` | `#262626` | Active tab/item, tracks |
| `field` | `#222222` | Inputs, selects, textareas |
| `line` | `#2b2b2b` | Default border |
| `track` / `track-soft` / `track-warm` | `#2a2a2a` / `#252525` / `#272727` | Progress bar tracks |
| `gold` | `#fdc800` | Accent, CTA, active state, links |
| `gold-soft` | `#ffe083` | Gold hover |
| `gold-deep` | `#c79c00` | Gold pressed / deep |
| `linen` | `#f4f4f5` | Primary text |
| `linen-dim` | `#e8e8e8` | Primary text, dimmer |
| `muted` | `#8b8b8f` | Secondary text, labels, placeholders (`/70`) |
| `pos` | `#4ade80` | Positive / success |
| `neg` | `#f87171` | Negative / error |

Common alphas: borders `border-white/[0.06]` (cards), `border-white/[0.08]` (inputs), `border-white/[0.05–0.07]` (header/nav); soft gold `bg-gold/10`, `bg-gold/12`; error `bg-neg/10 border-neg/40`.

### 3.2 Desktop — Tailwind default palette [CURRENT] (`/src`, no custom colors)

| Role | Class | Hex |
|---|---|---|
| Page background | `body { background: #111827 }` / `bg-gray-900` | `#111827` |
| Cards, header, sidebar | `bg-gray-800` | `#1f2937` |
| Elevated surface, inputs, buttons | `bg-gray-700` | `#374151` |
| Border default | `border-gray-700` | `#374151` |
| Border secondary | `border-gray-600` | `#4b5563` |
| Text primary | `text-white` | `#ffffff` |
| Text in cards | `text-gray-300` | `#d1d5db` |
| Text secondary | `text-gray-400` | `#9ca3af` |
| Text tertiary / labels | `text-gray-500` | `#6b7280` |
| Accent (hover icons, active) | `text-yellow-400` | `#facc15` |
| Accent gradient (active nav, primary) | `from-yellow-400 to-yellow-500` | `#facc15 → #eab308` |
| Success | `text-green-400` / `text-emerald-400` | `#4ade80` / `#34d399` |
| Error | `text-red-400`; banner `bg-red-500/10 border-red-500/30` | `#f87171` |
| Info | `text-blue-400` | `#60a5fa` |
| Warning | `text-orange-400` / `text-amber-400` | `#fb923c` / `#fbbf24` |
| Scrollbar | `#4b5563` / hover `#6b7280` | |

### 3.3 Desktop KPI color families [CURRENT] (`widgets/ManagerDashboard/constants.ts`)

Each KPI uses one family `{c}` ∈ green, blue, yellow, purple, red, orange:
- Card: `bg-{c}-500/10 border border-{c}-500/20` (plus soft gradient wash)
- Icon box: `w-10 h-10 rounded-lg bg-gradient-to-r from-{c}-500 to-{c}-600 shadow-lg shadow-{c}-500/20`

Semantic mapping: blue = balance/cash, green = revenue/result, red = expenses/overdue payables, purple = margin/ratios, yellow = break-even/targets, orange = warnings/overdue receivables.

### 3.4 [PROPOSED] Brand-aligned tokens (shared by both apps)

Create a shared token set and gradually migrate:

| Token | Hex | Replaces |
|---|---|---|
| `brand-bg` | `#191919` | web `base`, desktop `gray-900 #111827` |
| `brand-text` | `#E9E9E9` | web `linen`, desktop `text-white` for body text |
| `brand-muted` | `#8C8787` | web `muted`, desktop `gray-400` |
| `brand-gold` | `#FFD800` | web `gold #fdc800`, desktop `yellow-400/500` |

Suggested neutral-warm elevation ramp for the Desktop (instead of blue-tinted grays):
`#191919` page → `#202020` card → `#292929` elevated → `#333333` border.
PT: Os cinzas do Electron hoje são azulados (slate). A marca é preto neutro; essa rampa elimina o tom azul sem mudar a hierarquia.

---

## 4. Typography

**Web [CURRENT]**: Inter (Google Fonts, weights 400/500/600/700/800). Sizes are mostly arbitrary px values.
- Eyebrow: `text-[10px] font-bold uppercase tracking-[0.22em] text-gold` (large: 11px)
- Page heading: `text-[26px] font-semibold tracking-[-0.03em]`; page header `text-[22px]`
- Big numbers: `text-2xl font-semibold tracking-[-0.035em] text-linen`
- Labels / body small: `text-xs`–`text-[13px] font-medium text-muted`
- Micro text: `text-[10px]`–`text-[11.5px]`
- Numeric columns: always add `.tnum` (`tabular-nums`)

**Desktop [CURRENT]**: system font stack (`-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, …`). Sizes: `text-sm` (default body), `text-xs` (labels), `text-lg` (card titles), `text-2xl` (page titles / KPI values), `text-[10px]` (micro). Weights: `font-medium` (default), `font-semibold`, `font-bold` (titles, values). KPI values: `text-2xl font-bold text-white tracking-tight`.

**[PROPOSED]**: use Inter in the Desktop too (bundle it locally for offline Electron). Wordmark serif (logo only) must never be used in the UI.

---

## 5. Component Stylings

### 5.1 Web [CURRENT] — source of truth: `apps/web/src/components/ui.tsx` (reuse, don't re-create)
Use the `cn()` helper from `apps/web/src/lib/cn.ts`.

- **Card**: `card-depth rounded-2xl border border-line/70 bg-surface p-4`
- **Hero card / Modal / KPI**: `rounded-4xl border border-white/[0.06] bg-panel p-5 shadow-panel-lift`
- **Button** base: `flex w-full items-center justify-center gap-2 rounded-2xl px-6 text-sm font-bold transition-all active:scale-[0.98] disabled:opacity-50`
  - sizes: `md h-11 px-5`, `lg h-12 px-6`
  - `gold`: `bg-gold text-ink shadow-gold-btn hover:bg-gold-soft`
  - `ghost`: `border border-line bg-surface-2 text-linen hover:border-gold/50`
  - `danger`: `bg-red-500/15 text-red-300 hover:bg-red-500/25`
  - `success`: `bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25`
- **Input / Select / Textarea**: `h-12 w-full rounded-2xl border border-white/[0.08] bg-field px-4 text-sm text-linen placeholder:text-muted/70 outline-none transition focus:border-gold/70 focus:ring-2 focus:ring-gold/10`
- **Tabs / Segmented**: container `flex gap-1 rounded-2xl bg-panel p-1`; item `h-10 flex-1 rounded-xl px-3 text-xs font-semibold`; active `bg-surface-3 text-gold shadow-sm`; inactive `text-muted hover:text-linen`
- **Badge**: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold` + `h-1.5 w-1.5 rounded-full` dot
- **Alert**: `rounded-2xl border px-4 py-3 text-sm font-medium`; info `sky-400/30 + /10 + text-sky-300`; success `emerald`; danger `rose`; gold `gold/40 + gold/10 + text-gold`
- **MiniStat**: `rounded-4xl border px-3 py-3.5 text-center`; pos `border-emerald-400/20 bg-emerald-400/10`; neg `border-rose-400/20 bg-rose-400/10`
- **Header**: `sticky top-0 z-30 border-b border-white/[0.05] bg-base/95 backdrop-blur-xl`
- **Bottom nav**: `fixed inset-x-0 bottom-0 z-50 border-t border-white/[0.07] bg-base/95 backdrop-blur-2xl pb-[max(10px,env(safe-area-inset-bottom))]`; active item `text-gold` + top bar `h-0.5 w-7 rounded-full bg-gold`
- **Charts**: hand-made SVG in `TemplateCharts.tsx` (no chart lib).

### 5.2 Desktop [CURRENT] — no shared UI library; classes are repeated inline. Follow these patterns:

- **Page background**: dark with a subtle gradient wash (`from-gray-900 via-gray-800 to-gray-900` on loading screens)
- **Card / panel**: `bg-gray-800 border border-gray-700 rounded-xl` (header row separated by `border-b border-gray-700`, title `text-lg font-bold text-white` with a small colored icon)
- **Module tile** (department home): `bg-gray-800 border border-gray-700 rounded-xl p-4`, icon box `rounded-lg` with emerald gradient, title `font-bold`, subtitle `text-xs text-gray-400`; selected tile gets a green border/tint
- **Header**: `bg-gray-800 border-b border-gray-700 sticky top-0 z-40`; icons `text-gray-400 hover:text-yellow-400 transition`; centered search input with `Ctrl+F` kbd chip
- **Sidebar**: `w-64` open / `w-20` collapsed, `transition-all duration-300`; item `rounded-lg`; **active item** `bg-gradient-to-r from-yellow-400 to-yellow-500` with dark text and glow (`shadow-yellow-500/25`); inactive `text-gray-300 hover:bg-gray-700`; footer shows "MóvelPro" + version (collapsed: "MP")
- **Tabs (in-module)**: icon + label, inactive `text-gray-400`, active `text-yellow-400` with 2px yellow underline
- **KPI card**: see 3.3; `rounded-xl p-4 hover:scale-[1.02] transition-all`; value `text-2xl font-bold text-white`; label `text-sm text-gray-400`; footnote `text-xs text-gray-500`
- **List alert row** (e.g. "Atrasado (6)"): `rounded-lg px-3 py-2 bg-red-500/10 text-red-400` + bold amount on the right
- **Primary action**: yellow gradient pill/square (e.g. the "+" button: `bg-yellow-400 text-gray-900 rounded-lg`)
- **Empty state**: centered muted icon (`text-gray-600`), `text-gray-400` message, optional yellow text link ("Adicionar favorito")
- **Footer**: fixed, `text-sm text-gray-400`, centered copyright
- **Buttons/inputs**: `bg-gray-700 border border-gray-600 rounded-lg text-white`, focus ring in yellow

PT: As classes do Desktop acima descrevem o padrão observado, mas não existem como componentes reutilizáveis. Ao criar tela nova, copie o padrão de uma tela existente do mesmo módulo.

---

## 6. Layout Principles

- **Web**: `max-w-[430px]` shell, `h-[100dvh]`, safe-area insets. Desktop: floating frame `lg:h-[min(880px,92vh)] lg:rounded-[2.4rem]`. Spacing rhythm: `gap-2` / `gap-2.5` / `gap-3`; `px-4`; `py-2.5`–`py-3`.
- **Desktop**: header (fixed top) + sidebar (left) + scrollable content + footer (fixed bottom). Content padding ≈ 24px. Grids of 2–6 columns for KPIs and module tiles. Spacing rhythm: `gap-2` (dominant), `gap-3`, `gap-4`; `px-3`/`px-4`; `py-2`/`py-3`.
- Entering a module collapses the sidebar to icons (`w-20`) and shows module tabs; leaving restores it.
- Use `min-h-[100dvh]` in Web; `min-h-screen` in Desktop.

## 7. Depth & Elevation

- Borders carry most of the hierarchy (1px, low contrast). Shadows are secondary.
- **Web shadows (tokens)**: `card-depth` = `0 1px 0 rgba(255,255,255,.04) inset, 0 12px 28px -18px rgba(0,0,0,.9)`; `panel-lift` = `0 18px 55px rgba(0,0,0,.22)`; `bottom-nav` = `0 -8px 36px -14px rgba(0,0,0,.95)`; `gold-btn` = `0 10px 28px rgba(253,200,0,.16)`.
- **Desktop shadows**: `shadow-lg` / `shadow-xl` / `shadow-2xl` for modals and dropdowns; colored glow `shadow-{c}-500/20–25` for gradient icons and the active nav item.
- Blur: `backdrop-blur-sm` for modal backdrops; `backdrop-blur-xl/2xl` for web header/nav only.

## 8. Radius scale

- **Web** (custom): `rounded-xl` icons/tabs · `rounded-2xl` (**1.15rem**, redefined) inputs/buttons/cards · `rounded-4xl` hero/modal/KPI · `rounded-full` badges · `rounded-[2.4rem]` desktop shell.
- **Desktop** (Tailwind default): `rounded-lg` (8px) buttons/inputs/nav items/icon boxes · `rounded-xl` (12px) cards/KPIs · `rounded-full` badges/avatars.
- ⚠️ `rounded-2xl` means different sizes in each app. Never copy classes between apps without checking.

## 9. Motion

- Web: `view-enter` 420ms, `bar-grow` 650ms, `progress-ring` 900ms, `toast-enter` 300ms, button `active:scale-[0.98]`. Always respect `prefers-reduced-motion`.
- Desktop: `fadeIn 0.2s ease-out`, `slideUp 0.3s ease-out`, sidebar `duration-300`, hover `scale-[1.02]` on KPI cards, `transition` on icon hovers.
- No bouncy or long animations in the Desktop (daily-use tool).

## 10. Icons

`lucide-react` everywhere. Line style, stroke ~2, sizes 16–20px inline, 20–24px inside icon boxes. No other icon libraries, no emoji as UI icons.

---

## 11. Do's and Don'ts

### Do
- Use gold ONLY for: active state, primary CTA, key highlights, links. One gold element per visual group.
- Keep surfaces dark and borders 1px low-contrast.
- Use semantic colors consistently: green = positive/receipts, red = negative/payables/overdue, blue = info/balance, purple = ratios, amber/orange = warnings.
- Show negative money in red with the minus sign (e.g. `-R$ 1.585`); format as `R$ 1.585` (pt-BR).
- Use `tabular-nums` for money and numeric columns.
- Provide empty states (muted icon + message + optional gold link) and loading skeletons.
- In Web: import components from `components/ui.tsx` and tokens from the Tailwind config.
- Respect `AGENTS.md` and `DECISIONS.md` before changing patterns.

### Don't
- Don't introduce new accent colors (no blue/green/purple primary buttons).
- Don't use pure white backgrounds or any light theme; don't add `dark:` variants.
- Don't hardcode hex when a token/class exists (see §12).
- Don't use pure `#000000` for large surfaces.
- Don't use large gold fills or gold text on gold; text on gold is always dark (`text-ink` / `text-gray-900`).
- Don't mix Arena tokens in `/src` or Tailwind default grays in `/apps/web`.
- Don't use gradients in the Web app except the fade above the bottom nav.
- Don't add UI libraries (shadcn, Radix, MUI, recharts, framer-motion) without a recorded decision.
- Don't create a third way of expressing "error" (see §12).

---

## 12. Known inconsistencies (technical debt)

1. Two unrelated systems; neither matches the brand manual hex values.
2. Desktop has hardcoded hex in SVG charts (`#3B82F6`, `#10B981`, `#EF4444`, `#F59E0B`, `#8B5CF6`, `#EAB308`, `#6b7280`).
3. Web has hardcoded hex where tokens exist (`#2a2a2a`, `#252525`, `#272727`, `#292929`, `#fdc800`, `#fb7185`, `#34d399`) and arbitrary classes `bg-[#252525]` etc.
4. Invalid class `text-linen/` in `apps/web/src/components/ui.tsx` (lines ~157, 187, 201) → should be `text-linen/80` or `text-linen`.
5. Web has three ways to say "error": `neg`, `rose-*`, `red-*`. **Standard going forward: `neg`/`pos` tokens for solid text, `rose-400`/`emerald-400` with alpha for soft backgrounds.**
6. `class="dark"` in `apps/web/index.html` is inert.
7. `rounded-2xl` differs between apps (see §8).
8. Desktop has no shared Button/Card/Input/Modal components.
9. Desktop "Dashboard Gerencial" uses purple gradient in the sidebar, outside the gold standard.
10. Design decisions are not recorded in `DECISIONS.md`.

---

## 13. Agent Prompt Guide

**Quick prompt (paste into tasks):**
> Follow `DESIGN.md`. Dark only, brand gold (`#FFD800` family) as the single accent, 1px low-contrast borders, lucide-react icons. In `/apps/web` use Arena tokens (`bg-panel`, `bg-surface`, `border-line`, `text-linen`, `text-muted`, `text-gold`) and components from `components/ui.tsx`, font Inter. In `/src` (Electron) use `gray-800/700` surfaces, `yellow-400→500` gradient only for active/primary, dense layout, `text-sm`/`text-xs`. No new colors, no light theme, no new UI libraries. Money in pt-BR with `tabular-nums`, negatives in red.

**Verification checklist before finishing any UI task:**
1. No hex values hardcoded where a token or class exists.
2. Gold used only for active/primary/highlight.
3. Empty, loading and error states present.
4. Works at the target sizes (Web 375–430px + desktop frame; Electron ≥ 1024px with sidebar open and collapsed).
5. Correct system for the folder (`/src` vs `/apps/web`).