# Deployment Guide: The Phone Waste Clock

This guide covers deploying The Phone Waste Clock to Cloudflare Pages.

## Prerequisites

- Cloudflare account (free or paid)
- GitHub account with the repository connected to Cloudflare Pages
- Custom domain `stats.knowyourmobile.com` added to your Cloudflare zone

## Deployment Methods

### Method 1: Automatic Deployment via GitHub (Recommended)

Cloudflare Pages automatically builds and deploys on every push to `main`.

#### Initial Setup

1. **Log into Cloudflare Dashboard**
   - Go to: https://dash.cloudflare.com/

2. **Create a Pages Project**
   - Click **Pages** in the left sidebar
   - Click **Create a project**
   - Select **Connect to Git**
   - Authorize GitHub and select the `stats-kym` repository
   - Click **Begin setup**

3. **Configure Build Settings**
   - **Project name:** `stats-kym`
   - **Production branch:** `main`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - Click **Save and Deploy**

4. **Set Custom Domain**
   - Go to **Project settings > Domains**
   - Click **Add a custom domain**
   - Enter: `stats.knowyourmobile.com`
   - Confirm the DNS records are set correctly in your Cloudflare zone

#### After Initial Setup

Every push to the `main` branch will automatically:
1. Trigger a build (`npm run build`)
2. Generate the static site in `dist/`
3. Deploy to Cloudflare Pages
4. Serve from `stats.knowyourmobile.com`

**Preview Deployments:** Pull requests automatically deploy to preview URLs (e.g., `https://1.stats-kym.pages.dev/`).

---

### Method 2: Manual Deployment via Wrangler CLI

If you prefer CLI deployment or want more control:

#### Install Wrangler

```bash
npm install -g wrangler
```

#### Authenticate with Cloudflare

```bash
wrangler auth login
```

#### Deploy

```bash
npm run build
wrangler pages deploy dist --project-name=stats-kym
```

#### Configure `wrangler.toml`

Update the file with your Cloudflare zone ID:

```toml
[env.production]
zone_id = "your-zone-id-here"
```

Find your zone ID in Cloudflare Dashboard → Domain Overview → API → Zone ID.

---

### Method 3: Direct Upload via Cloudflare Dashboard

For one-off deployments without GitHub:

1. Build locally: `npm run build`
2. In Cloudflare Pages, go to **Project settings > Builds & deployments**
3. Manually upload the `dist/` folder

---

## Environment Variables

This project requires **no environment variables** for static builds. The site is fully self-contained.

If you need to add environment variables in the future (e.g., for analytics tracking):

1. In Cloudflare Pages: **Settings > Environment variables**
2. Set variable name and value
3. Redeploy

---

## Cloudflare Pages Settings Checklist

After initial setup, verify:

- ✅ **Build command:** `npm run build`
- ✅ **Build output directory:** `dist`
- ✅ **Production branch:** `main`
- ✅ **Node.js version:** 20 (set via environment variable if needed)
- ✅ **Custom domain:** `stats.knowyourmobile.com`
- ✅ **SSL/TLS:** Full (Flexible) or Full (Strict) recommended
- ✅ **Auto Minify:** Enabled (CSS, JavaScript, HTML)

### Setting Node.js Version

If builds fail due to Node version:

1. Go to **Settings > Builds & deployments > Build caching**
2. Add environment variable: `NODE_VERSION = 20`

---

## DNS Configuration

Ensure your domain is properly configured in your Cloudflare zone:

```
Type    Name                         Content              Proxy
CNAME   stats.knowyourmobile.com     stats-kym.pages.dev  Proxied
```

Cloudflare Pages will provide the exact CNAME during custom domain setup.

---

## Testing the Deployment

After deployment, verify:

```bash
# Test HTTPS
curl -I https://stats.knowyourmobile.com/

# Check sitemap/index
curl https://stats.knowyourmobile.com/index.html

# Verify assets load
curl -I https://stats.knowyourmobile.com/_astro/ChartSection.*.js
```

---

## Monitoring & Logs

### View Build Logs

1. Cloudflare Dashboard → **Pages → stats-kym**
2. Click on the deployment
3. Scroll to **Build log** tab

### View Deployment Logs

- **Production deployments:** Listed under **Deployments**
- **Preview deployments:** Shown in pull request checks

### Troubleshooting Failed Builds

Common issues:

| Error | Solution |
|-------|----------|
| `npm: command not found` | Check Node version (should be 18+). Set `NODE_VERSION` env var. |
| `dist/ not found` | Verify `npm run build` works locally. Check build command in settings. |
| `missing dependencies` | Ensure `package.json` and `package-lock.json` are committed. |
| `Chart render error` | Recharts may fail in older Node versions. Upgrade Node version. |

---

## Performance Monitoring

### Core Web Vitals

Monitor with:
- **Cloudflare Analytics:** Dashboard → Analytics
- **PageSpeed Insights:** https://pagespeed.web.dev/
- **WebPageTest:** https://www.webpagetest.org/

Expected scores:
- **Performance:** 95+
- **Core Web Vitals:** All green (LCP < 2.5s, INP < 100ms, CLS < 0.1)

### Caching Headers

Cloudflare Pages automatically:
- Caches HTML files with 30-minute TTL
- Caches static assets (`/_astro/*`) with 1-year TTL
- Purges cache on each deployment

To manually purge cache:
1. Dashboard → Pages → stats-kym → **Deployments**
2. Find deployment → **Purge cache**

---

## Updating the Site

### Updating Data

1. Edit `src/data/stats.ts`
2. Commit and push to `main`
3. Cloudflare Pages automatically redeploys

### Adding Components

1. Create new `.astro` or `.tsx` files in `src/components/`
2. Import in `src/pages/index.astro`
3. Commit and push
4. Cloudflare Pages rebuilds and deploys

### Changing Domain

If you change to a different domain (e.g., `phones.stats.knowyourmobile.com`):

1. Update `site` in `astro.config.mjs`
2. Add new custom domain in Cloudflare Pages
3. Remove old domain (optional)
4. Commit, push, and redeploy

---

## Rollbacks & Versions

### Rollback to Previous Deployment

1. Cloudflare Dashboard → **Pages → stats-kym → Deployments**
2. Find the working deployment
3. Click → **Rollback to this deployment**

The previous version will immediately serve as production.

### Keeping Deployment History

Cloudflare Pages keeps deployment history indefinitely. You can:
- View all deployments
- Rollback at any time
- View logs for past builds

---

## Optimizations

### Reducing Build Time

- Already optimized (static output, minimal dependencies)
- Current build time: ~2-3 seconds

### Reducing Bundle Size

- Recharts is tree-shaken (only used charts bundled)
- CSS is minified by Tailwind
- No unused JavaScript

Current gzip sizes:
- `index.html`: 7-10 kB
- `ChartSection.js`: 114 kB (gzip, includes Recharts)
- Total: ~150-170 kB (gzip)

---

## Security

### HTTPS

Cloudflare Pages automatically serves over HTTPS with auto-renewal certificates.

### Headers

Default security headers are set by Cloudflare:
- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`

To customize, edit `wrangler.toml` or use Cloudflare Rules.

### Bot Management

Enable in **Cloudflare Dashboard → Security → Bots** if needed (paid feature).

---

## Support & Troubleshooting

### Cloudflare Pages Docs
- https://developers.cloudflare.com/pages/

### Astro Deployment Guide
- https://docs.astro.build/en/guides/deploy/

### GitHub Actions for Cloudflare
- See `.github/workflows/deploy.yml`

---

## Checklist for Go-Live

- [ ] Domain `stats.knowyourmobile.com` is set in Cloudflare DNS
- [ ] Cloudflare Pages project is connected to GitHub
- [ ] Build command is `npm run build`
- [ ] Build output directory is `dist`
- [ ] HTTPS certificate is issued and active
- [ ] Deployment succeeds on `main` branch
- [ ] All pages load correctly (hero, counters, charts)
- [ ] Counters animate smoothly
- [ ] Mobile responsive
- [ ] Lighthouse scores are 95+
- [ ] Core Web Vitals are green
- [ ] Analytics tracking is configured (if needed)

---

## Post-Deployment Monitoring

After going live:

1. **Week 1:** Monitor error logs and performance metrics
2. **Monthly:** Check Core Web Vitals and user behavior
3. **Quarterly:** Review and update statistics

---

Last updated: 2025-05-17
