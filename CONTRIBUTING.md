# Contributing to The Phone Waste Clock

Thank you for your interest in contributing! This guide explains how to report issues, suggest features, and submit pull requests.

## Code of Conduct

Be respectful and constructive. We aim to create an inclusive environment for all contributors.

## Getting Started

### Local Development

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/stats-kym.git
   cd stats-kym
   ```

2. **Install dependencies and start dev server**
   ```bash
   npm install
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build and Test

```bash
# Build for production
npm run build

# Type check
npm run check

# Preview production build locally
npm run preview
```

## Making Changes

### Branch Naming

Use descriptive branch names:
- `feature/add-newsletter-signup`
- `fix/counter-animation-lag`
- `docs/deployment-guide`
- `chore/update-dependencies`

### Commit Messages

Write clear, concise commit messages:
- Use imperative mood ("Add feature" not "Added feature")
- Capitalize the first letter
- Keep it under 50 characters for the subject
- Include a body for larger changes

Examples:
```
Add dark mode toggle
Update global counter rates for 2025
Fix counter animation jank on mobile
```

### Code Style

This project uses:
- **Prettier** for formatting (auto-formats on save)
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **ESLint** for linting

Run formatters:
```bash
npx prettier --write src/
```

### Component Guidelines

When adding new components:

1. **Astro components** (`.astro`) — Use for static layouts and structure
2. **React components** (`.tsx`) — Use only for interactive elements
3. **Keep components focused** — One responsibility per component
4. **Add props for reusability** — Make components configurable
5. **Add TypeScript types** — Define interfaces for props
6. **Document with comments** — Explain non-obvious logic

Example component structure:

```tsx
interface CounterProps {
  rate: number;
  label: string;
  format?: "number" | "millions";
}

export const Counter: React.FC<CounterProps> = ({ rate, label, format = "number" }) => {
  // Component logic here
  return <div>{/* JSX */}</div>;
};
```

### Updating Statistics

If you're updating global statistics:

1. Edit `src/data/stats.ts`
2. Update sources array with new links and details
3. Update methodology descriptions
4. Commit with a message like: `chore: update 2025 e-waste statistics`
5. Include source URLs in your pull request description

Example format in `stats.ts`:

```typescript
{
  title: "Global E-waste Monitor 2025",
  url: "https://ewastemonitor.info/...",
  detail: "Updated projection for 2030",
}
```

## Reporting Issues

### Bug Reports

Include:
- **Description:** What's the bug?
- **Reproduction steps:** How to trigger it?
- **Expected behavior:** What should happen?
- **Actual behavior:** What actually happens?
- **Screenshots:** Visual bugs especially
- **Browser/OS:** Where you saw it

### Feature Requests

Include:
- **Use case:** Why is this needed?
- **Description:** What would it do?
- **Alternatives:** Other solutions considered?

Use GitHub Issues to report both bugs and features.

## Pull Request Process

1. **Create a branch from `main`**
   ```bash
   git checkout -b feature/your-feature
   ```

2. **Make your changes** and commit
   ```bash
   git commit -m "Add feature description"
   ```

3. **Push to your fork**
   ```bash
   git push origin feature/your-feature
   ```

4. **Open a pull request** against `main` with:
   - Clear description of changes
   - Related issue numbers (e.g., "Closes #42")
   - Screenshots for UI changes
   - Testing notes

5. **Respond to review feedback** — We'll review and request changes if needed

6. **Merge!** — Once approved, your PR will be merged and deployed

## Types of Contributions

### Documentation
- Improve README.md
- Add usage examples
- Fix typos
- Expand guides (DEPLOYMENT.md, etc.)

### Code
- Bug fixes
- New features
- Performance improvements
- Refactoring
- Tests (if applicable)

### Content
- Update statistics in `src/data/stats.ts`
- Add sources and methodology
- Improve SEO content

### Design
- UI/UX improvements
- Accessibility enhancements
- Visual refinements

## Performance Considerations

When adding features:
- Minimize JavaScript (prefer CSS animations)
- Tree-shake dependencies (Recharts does this well)
- Avoid hydrating unnecessary React components
- Keep bundle size in check
- Test on low-end devices

Check bundle impact:
```bash
npm run build
ls -lh dist/_astro/*.js
```

## Accessibility

All changes must maintain or improve accessibility:
- High contrast (WCAG AA minimum)
- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- `prefers-reduced-motion` support
- Alt text for images

Test with:
- Keyboard-only navigation (Tab, Enter, Escape)
- Screen reader (VoiceOver on Mac, NVDA on Windows)
- Lighthouse accessibility audit

## Testing

While this project doesn't have automated tests yet, manually test:

1. **Desktop:** Chrome, Firefox, Safari, Edge
2. **Mobile:** iOS Safari, Chrome Android
3. **Responsiveness:** 320px, 768px, 1280px+ viewports
4. **Animations:** All smooth, no jank
5. **Counters:** Numbers increment correctly
6. **Charts:** Render without errors
7. **Lighthouse:** 95+ score across metrics

## Questions?

- Check existing issues and discussions
- Review DEPLOYMENT.md for infrastructure questions
- Review README.md for general questions

---

## Thank You!

We appreciate all contributions. Your work helps make The Phone Waste Clock better and raises awareness about global phone waste and the benefits of refurbished devices.

Happy coding! 🚀
