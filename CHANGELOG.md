# Changelog

All notable changes to The Phone Waste Clock will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-05-17

### Added
- Initial release of The Phone Waste Clock microsite
- Live animated counters for phones produced and fallen out of use
- Real-time calculations based on annual estimates
- Three counter baselines: today, year-to-date, and session
- Hero section with dual counter display
- Live global counters section with 6 metrics
- "The Uncomfortable Gap" visual comparison section
- Charts section with 3 Recharts visualizations:
  - Production vs. Discarded bar chart
  - E-waste recycling rate pie chart
  - E-waste growth projection line chart
- "Why Refurbished Matters" benefits section with 3 cards
- Collapsible methodology and sources section
- Sticky session counter widget (desktop/mobile)
- Primary CTA linking to refurbished phones
- Full responsive design (320px to 1920px+)
- Dark premium aesthetic (black + pink + electric blue)
- Complete SEO implementation:
  - Meta tags and descriptions
  - Open Graph image support
  - Twitter Card markup
  - JSON-LD schema (WebPage + FAQ)
  - Canonical URL
- Accessibility features:
  - WCAG AA compliant
  - High contrast (4.5:1+)
  - Keyboard navigation
  - Screen reader support
  - `prefers-reduced-motion` support
  - ARIA labels on dynamic content
- Cloudflare Pages deployment configuration
- GitHub Actions workflow for CI/CD
- Comprehensive documentation:
  - README.md with installation and customization
  - DEPLOYMENT.md with detailed Cloudflare setup
  - QUICKSTART.md for getting started
  - CONTRIBUTING.md for contributors
  - CHANGELOG.md (this file)
- Static data file (`src/data/stats.ts`) with:
  - Global phone production estimates
  - E-waste statistics
  - Recycling rates and projections
  - Source URLs and methodology

### Technical Stack
- Astro 5.0 (static output)
- React for interactive components (client-side hydration only)
- TypeScript for type safety
- Tailwind CSS for styling
- Recharts for data visualizations
- Zero external API calls or database dependencies

### Performance
- Gzip bundle size: ~150-170 kB
- Expected Lighthouse scores: 95+ across all metrics
- Core Web Vitals: All green
- Static site (no SSR overhead)

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Android)

---

## Unreleased

### Planned for Future Releases
- Newsletter signup integration
- Social media share buttons
- Alternative language versions
- Advanced analytics tracking
- Real-time API data integration (optional)
- Additional chart types
- Comparison calculator ("buy refurbished vs. new")
- User testimonials section
- Interactive timeline of phone generations
- Device lifecycle calculator

---

## Notes for Maintainers

### Updating Statistics
- Update `src/data/stats.ts` annually when new data is published
- Add new sources with URLs and details
- Update methodology descriptions if methodology changes
- Per-second rates calculate automatically from annual estimates

### Deployment Checklist
- Run `npm run build` locally and verify `dist/` output
- Test on desktop and mobile browsers
- Check Lighthouse scores (95+)
- Verify Core Web Vitals are green
- Test all CTAs and links
- Confirm analytics tracking (if configured)

### Breaking Changes
None yet in v1.0.0.

---

## Contributors
- Initial development: May 2025

---

## Future Release Template

```markdown
## [X.Y.Z] - YYYY-MM-DD

### Added
- Feature description

### Changed
- Change description

### Fixed
- Bug fix description

### Deprecated
- Deprecated feature

### Removed
- Removed feature

### Security
- Security fix description
```

---

Last updated: 2025-05-17
