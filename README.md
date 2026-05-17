# The Phone Waste Clock

A premium static data visualization microsite showing live extrapolated counters for global phone production, discarded phones, e-waste, and the environmental case for buying refurbished phones.

**Live site:** https://stats.knowyourmobile.com

## Overview

This is a fully static Astro site deployed to Cloudflare Pages. It requires:
- ✅ No backend
- ✅ No database
- ✅ No API calls
- ✅ No external data sources or scraping
- ✅ No runtime dependencies

All data is sourced from published global statistics (IDC, WEEE Forum, ITU) and compiled into a static JSON file.

## Tech Stack

- **Framework:** Astro (static output)
- **Styling:** Tailwind CSS
- **Interactivity:** React (client-side hydration only)
- **Charts:** Recharts
- **Animations:** CSS + Framer Motion (optional)
- **Deployment:** Cloudflare Pages
- **Language:** TypeScript

## Project Structure

```
src/
  components/
    Hero.astro                 # Hero section with session counters
    CountersSection.astro      # Live global counters grid
    CounterCard.tsx            # Reusable counter card component
    LiveCounter.tsx            # Animated counter logic
    GapSection.astro           # Visual comparison of production vs. discarded
    ChartSection.tsx           # Recharts visualizations
    ChartsWrapper.astro        # Chart section container
    StickySessionCounter.tsx    # Floating/sticky session counter widget
    WhyRefurbished.astro       # Three-card benefit section
    CTASection.astro           # Primary call-to-action
    Methodology.astro          # Collapsible methodology & sources
  data/
    stats.ts                   # Static stats data, rates, and sources
  layouts/
    Layout.astro               # Main HTML layout with SEO/schema
  pages/
    index.astro                # Homepage (index)
  styles/
    global.css                 # Global styles + animations
```

## Installation

### Prerequisites
- Node.js 18+ (tested with v20)
- npm

### Local Setup

```bash
# Clone the repository
git clone <repo-url>
cd stats-kym

# Install dependencies
npm install

# Start dev server
npm run dev

# Open http://localhost:3000 in your browser
```

## Development

### Dev Server

```bash
npm run dev
```

Astro's dev server hot-reloads on changes. Default port: `3000`

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` directory, ready for deployment.

### Type Checking

```bash
npm run check
```

## Customizing Data

All global statistics are stored in `src/data/stats.ts`. To update numbers:

1. Open `src/data/stats.ts`
2. Update the constants:
   ```typescript
   phonesProducedAnnually: 1_400_000_000,
   phonesDiscardedAnnually: 5_300_000_000,
   ewasteGeneratedAnnually: 62_000_000,
   ```
3. Add or update sources in the `sources` array
4. Update methodology descriptions if needed

The per-second rates are derived automatically by dividing annual figures by seconds in a year (365 × 24 × 60 × 60).

## Changing the CTA URL

The refurbished phones CTA is defined in `src/data/stats.ts`:

```typescript
refurbishedUrl: "https://www.knowyourmobile.com/refurbished/",
```

Update this URL, and it will automatically propagate to:
- Hero section primary CTA
- Session counter widget
- Footer/Methodology section links

To edit the CTA text, modify the Astro components directly:
- `src/components/Hero.astro`
- `src/components/CTASection.astro`
- `src/components/StickySessionCounter.tsx`

## SEO

The site includes:

- ✅ Meta title & description
- ✅ Canonical URL
- ✅ Open Graph tags (og:image, og:title, etc.)
- ✅ Twitter Card tags
- ✅ JSON-LD WebPage schema
- ✅ JSON-LD FAQ schema (4 questions)

To customize:
1. Edit `src/layouts/Layout.astro` for default SEO
2. Override in individual pages via `<Layout props>`

**OG Image:** Place `public/og-phone-waste-clock.png` (1200×630px) in the `public/` folder.

## Accessibility

- ✅ High contrast (white on dark)
- ✅ Semantic HTML
- ✅ ARIA labels on counters
- ✅ Keyboard-accessible details/accordion
- ✅ `prefers-reduced-motion` respected globally
- ✅ Focus-visible styling on interactive elements

## Performance

- **No JavaScript bloat:** React is only hydrated for interactive counters; all static content is pure HTML
- **CSS animations:** Prefer hardware-accelerated CSS over JavaScript where possible
- **Lightweight deps:** Recharts is tree-shakable; only used charts are bundled
- **Static output:** Every page is pre-rendered; no SSR overhead
- **Cloudflare edge:** Served from Cloudflare CDN globally

**Expected Lighthouse scores:**
- Performance: 95+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

## Cloudflare Pages Deployment

### Prerequisites
- Cloudflare account
- GitHub repository connected to Cloudflare Pages

### Setup

1. **In Cloudflare Dashboard:**
   - Go to **Pages**
   - Connect to GitHub repository
   - Set build command: `npm run build`
   - Set build output directory: `dist`

2. **Environment Variables (if needed):**
   - Go to **Settings > Environment Variables**
   - No variables required for static build

3. **Custom Domain:**
   - Go to **Custom Domains**
   - Add `stats.knowyourmobile.com`

4. **GitHub Actions (optional):**
   - Uses `.github/workflows/deploy.yml`
   - Requires Cloudflare API token in GitHub Secrets:
     - `CLOUDFLARE_API_TOKEN`
     - `CLOUDFLARE_ACCOUNT_ID`

### Deployment Command

```bash
npm run build
```

Cloudflare Pages will automatically deploy the `dist/` folder.

## Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile (iOS Safari, Chrome Android)

## Dark Mode

The site is dark-first with no light mode toggle (by design—part of the aesthetic). To add a toggle:

1. Use Tailwind's `dark:` variant
2. Add a toggle button in the header
3. Persist preference via `localStorage` or CSS variables

## Animations

All animations respect `prefers-reduced-motion`. Key animations:

- **Fade-in:** Hero content on load
- **Slide-up:** Counter cards
- **Smooth number updates:** Counter values (every 100ms)
- **Pulse:** (optional) Accent elements

Disable by setting `animation: none` in CSS or removing `animate-*` classes from components.

## FAQ for Users

### Are these real-time counters?

No. The counters are extrapolations from published annual estimates. They calculate in your browser based on:
- Seconds elapsed since midnight (for "today" counters)
- Seconds elapsed since Jan 1 (for "year" counters)
- Seconds elapsed since page load (for "session" counters)

They are illustrative, not precise measurements.

### How often should I update the data?

Update annually when new IDC, WEEE Forum, or ITU reports are published (usually late Q1 or Q2).

### Can I add real-time API data?

Not recommended for the current design (static-first). If you need live data:
1. Convert to Astro SSR or hybrid rendering
2. Implement a backend API endpoint
3. Fetch at build time or runtime

This would increase complexity and deployment overhead.

### How do I add a new chart?

1. Add data to `src/data/stats.ts`
2. Create a new Recharts component in `src/components/`
3. Import and add to `src/components/ChartSection.tsx`

## Contributing

To contribute:

1. Fork or clone the repository
2. Create a feature branch
3. Make changes
4. Test locally (`npm run dev`)
5. Build (`npm run build`)
6. Submit a pull request

## License

TBD (add your license)

## Credits

- Data sources: IDC, WEEE Forum, ITU Global E-waste Monitor 2024
- Design & development: Know Your Mobile
- Built with Astro, Tailwind CSS, and Recharts

---

## Troubleshooting

### Dev server won't start

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build fails with TypeScript errors

```bash
npm run check
```

Review errors and fix type issues in components.

### Counters not updating

Check browser console for errors. Ensure `window.pageLoadTime` is set (set in `LiveCounter.tsx`).

### Cloudflare Pages deployment fails

1. Check build logs in Cloudflare dashboard
2. Ensure `build` script succeeds locally: `npm run build`
3. Verify `dist/` folder is created
4. Check that dependencies are in `package.json` (not just `package-lock.json`)

---

Last updated: 2025-05-17
# stats-kym
