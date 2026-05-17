# Quick Start Guide: The Phone Waste Clock

## 🚀 Get Running in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Dev Server
```bash
npm run dev
```
Open http://localhost:3000 in your browser.

### 3. Build for Production
```bash
npm run build
```
Output is in `dist/` folder, ready for Cloudflare Pages.

---

## 📁 Project Structure at a Glance

```
src/
├── components/          # Reusable UI components
│   ├── Hero.astro      # Hero section with intro
│   ├── LiveCounter.tsx # Animated counter logic
│   ├── ChartSection.tsx # Recharts visualizations
│   └── ... (7 more)
├── data/
│   └── stats.ts        # All global statistics & sources
├── layouts/
│   └── Layout.astro    # Main HTML wrapper + SEO
├── pages/
│   └── index.astro     # Homepage
└── styles/
    └── global.css      # Global styles + animations
```

---

## 🎨 Key Features

✅ **Live animated counters** — Update in real-time  
✅ **Responsive charts** — Production vs. discarded breakdown  
✅ **Dark premium aesthetic** — Black + pink + electric blue  
✅ **Full SEO** — Schema markup, Open Graph, meta tags  
✅ **Zero API calls** — Completely static  
✅ **Mobile-first** — Works on all devices  
✅ **Accessibility** — WCAG AA compliant, keyboard nav, screen reader friendly  

---

## 📊 Core Components

| Component | Purpose |
|-----------|---------|
| `LiveCounter` | Real-time animated numbers |
| `CounterCard` | Groups counters together |
| `ChartSection` | Recharts visualizations |
| `StickySessionCounter` | Floating widget on desktop |
| `Methodology` | Collapsible sources & how the counters work |

---

## 📈 How Counters Work

All counters calculate in your browser using **published annual estimates**:

```
Per-second rate = Annual estimate / (365 × 24 × 60 × 60)

Example: 1.4B phones per year
         1,400,000,000 / 31,536,000 = 44.39 phones per second
```

Three counter types:
1. **Today counters** — Seconds since midnight
2. **Year counters** — Seconds since January 1
3. **Session counters** — Seconds since page load

---

## 🔧 Common Tasks

### Update Statistics

Edit `src/data/stats.ts`:

```typescript
phonesProducedAnnually: 1_500_000_000,  // Change this
```

Per-second rates update automatically. No other changes needed.

### Change the Refurbished URL

In `src/data/stats.ts`:

```typescript
refurbishedUrl: "https://your-new-url.com/refurbished/",
```

It updates everywhere the CTA appears automatically.

### Add a New Chart

1. Add data to `src/data/stats.ts`
2. Create a Recharts chart in `src/components/ChartSection.tsx`
3. Import and render in the component

### Update CTA Copy

Edit the relevant `.astro` file:
- `src/components/Hero.astro` — Hero CTA
- `src/components/CTASection.astro` — Bottom CTA
- `src/components/StickySessionCounter.tsx` — Sticky widget text

---

## 🌐 Deployment

### To Cloudflare Pages

```bash
# 1. Build locally
npm run build

# 2. Deploy (if using Wrangler)
wrangler pages deploy dist
```

**OR** connect GitHub for automatic deployment:
1. Push to `main` branch
2. Cloudflare automatically builds and deploys
3. Goes live at https://stats.knowyourmobile.com

See **DEPLOYMENT.md** for detailed instructions.

---

## 🧪 Testing

### Local Testing

```bash
# Check TypeScript
npm run check

# Build production version
npm run build

# Preview production build locally
npm run preview
```

### Manual Testing Checklist

- [ ] Desktop browsers (Chrome, Firefox, Safari)
- [ ] Mobile browsers (iOS Safari, Chrome Android)
- [ ] Responsive at 320px, 768px, 1280px+
- [ ] Counters animate smoothly
- [ ] Charts render correctly
- [ ] All CTAs link properly
- [ ] Lighthouse score 95+

---

## 📱 Customization

### Colors

Change in `tailwind.config.mjs`:

```javascript
colors: {
  primary: "#FF3399",      // Hot pink
  dark: "#0a0a0a",         // Near black
  "electric-blue": "#00d9ff",
  "acid-green": "#ccff00",
}
```

Then use in Tailwind: `text-primary`, `bg-dark`, etc.

### Fonts

Edit in `tailwind.config.mjs`:

```javascript
fontFamily: {
  sans: ["your-font-name", "sans-serif"],
}
```

Or use `<link>` tag in `src/layouts/Layout.astro`.

### Animations

Define in `tailwind.config.mjs` and apply with classes:

```html
<div class="animate-fade-in animate-slide-up">...</div>
```

All animations respect `prefers-reduced-motion`.

---

## 🔒 Performance & Accessibility

### Performance Tips

✅ Minimizes JavaScript (static output)  
✅ CSS animations over JS  
✅ Tailwind tree-shakes unused styles  
✅ Recharts tree-shakes unused charts  
✅ Gzip compression enabled on Cloudflare  

### Accessibility Features

✅ High contrast (4.5:1+)  
✅ Semantic HTML  
✅ ARIA labels on interactive elements  
✅ Keyboard navigation (Tab, Enter, Escape)  
✅ Screen reader support  
✅ `prefers-reduced-motion` respected  

---

## 📚 Resources

- **Astro Docs:** https://docs.astro.build/
- **Tailwind CSS:** https://tailwindcss.com/
- **Recharts:** https://recharts.org/
- **Cloudflare Pages:** https://developers.cloudflare.com/pages/

---

## 🐛 Troubleshooting

### Dev server won't start
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Build fails
```bash
npm run check  # Check for TypeScript errors
npm run build
```

### Charts not rendering
- Check browser console for errors
- Ensure Recharts is installed: `npm list recharts`
- Try clearing `node_modules`: `npm install --force`

### Counters not updating
- Open browser DevTools console
- Check for errors
- Verify `window.pageLoadTime` is set (in LiveCounter.tsx)

---

## 📞 Need Help?

1. Check **README.md** for full documentation
2. See **DEPLOYMENT.md** for deployment help
3. Read **CONTRIBUTING.md** for development guidelines
4. Open a GitHub issue for bugs/features

---

## ✨ Next Steps

- [ ] Customize stats in `src/data/stats.ts`
- [ ] Update CTA URLs
- [ ] Test locally with `npm run dev`
- [ ] Build with `npm run build`
- [ ] Deploy to Cloudflare Pages
- [ ] Monitor at https://stats.knowyourmobile.com

---

**Let's tell the story of 168 phones falling out of use every second.** 🌍

Happy building! 🚀
