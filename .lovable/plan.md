## Goal
Add a VI | EN language switcher in the navbar. Default = Vietnamese. Persist choice in localStorage. Translate all visible UI strings without changing layout, colors, spacing, or behavior.

## Approach

### 1. Translation source
- Duplicate `src/content/hah-ai.json` into two locales:
  - `src/content/hah-ai.vi.json` (current Vietnamese content, unchanged)
  - `src/content/hah-ai.en.json` (professional English version of every string — natural copy, not literal)
- Both files share an identical key shape so components can swap by language code.

### 2. Language context
- Create `src/i18n/LanguageProvider.tsx`:
  - `type Lang = "vi" | "en"`
  - Reads initial value from `localStorage.getItem("hah-lang")`, defaults to `"vi"`.
  - Writes back to localStorage on change; also sets `document.documentElement.lang`.
  - Exposes `useLang()` → `{ lang, setLang }` and `useContent()` → returns the active locale JSON typed like the current `Content`.
- Update `src/content/hah-ai.ts` to re-export the type only; components import `useContent()` instead of the static `content`.

### 3. Wire provider
- Wrap `<Outlet />` in `src/routes/__root.tsx` (inside `QueryClientProvider`) with `<LanguageProvider>`.
- Update `<html lang>` reactively via the provider effect (the static `lang="vi"` in `RootShell` stays as SSR default).

### 4. Language switcher UI
- New `src/components/site/LanguageToggle.tsx`: pill with `VI | EN`, active side uses `text-foreground`, inactive `text-foreground/50`, separator `|`. Matches existing navbar button styling — no new colors.
- Insert in `Navbar.tsx` next to the "Đặt lịch Demo" button (desktop) and inside the mobile menu.

### 5. Replace hard-coded strings
Every component currently using `content` from `@/content/hah-ai` switches to `useContent()`. Files to update:
- `src/components/sections/Hero.tsx` (currently hard-codes the headline/desc/CTA — move to JSON keys `hero.headline_part1`, `hero.headline_highlight_ai`, `hero.headline_highlight_audience`, `hero.description`, `hero.cta_demo`)
- `src/components/sections/Problems.tsx`, `Pricing.tsx`, `Testimonials.tsx`, `FAQ.tsx`, `FinalCTA.tsx`, `About.tsx`, `ProductEcosystem.tsx`, `Resources.tsx`, `VoiceAgent.tsx`
- `src/components/site/Navbar.tsx` (links array → from JSON `navigation.links`, "Đặt lịch Demo" → JSON)
- `src/components/site/Footer.tsx` (already uses content; just ensure dynamic)
- `src/components/site/SectionHeader.tsx` only renders props, no change
- Route pages `src/routes/about.tsx`, `bang-gia.tsx`, `faq.tsx`, `resource.tsx`, `san-pham.tsx`, `index.tsx` — any inline strings (titles, head() meta) moved to JSON. Route `head()` reads from a small `meta` map per locale.
- 404/error screens in `__root.tsx` get translated copy via `useContent()` (kept inside the provider tree).

### 6. English copy guidelines
- Natural, professional B2B SaaS tone, US English.
- Brand-specific terms (hah.ai, Hahlex, Zalo, TikTok, product layer names like "AI Omni-channel Inbox") stay in English in both locales.
- Vietnamese-only proof points (e.g. "Tiếng Việt đa giọng vùng miền") rephrased as "Native Vietnamese voice across regional accents" in EN.
- Currency in pricing stays "2.9M VND/mo", "7.9M VND/mo", "Custom".

### 7. Verification
- Toggle VI↔EN on home, /san-pham, /bang-gia, /about, /faq, /resource — confirm every visible string changes.
- Reload page → language persists.
- `rg "[\u00C0-\u1EF9]" src/components src/routes` to catch leftover Vietnamese hard-coded strings outside JSON.
- Build passes; layout unchanged at 812px and desktop widths.

## Out of scope
- No URL-based locale routing (`/en/...`) — single URL, client-side switch only, per request.
- No translation of brand assets or images.
- No SEO `hreflang` tags (can add later if needed).
