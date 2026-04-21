# Deployment Guide for MEAZ Documentation Site

This guide will help you deploy the MEAZ privacy policy and user guide to Vercel.

## Prerequisites

- A Vercel account (free tier works fine)
- Git repository (GitHub, GitLab, or Bitbucket)

## Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to Git Repository

```bash
cd docs-site
git init
git add .
git commit -m "Initial commit: MEAZ documentation site"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "Add New..." → "Project"
3. Import your Git repository
4. Configure project settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `docs-site` (if in monorepo) or `.` (if standalone)
   - **Build Command**: `npm run build`
   - **Output Directory**: `out`
5. Click "Deploy"

### Step 3: Get Your URLs

After deployment, Vercel will provide URLs like:
- `https://your-project.vercel.app/`
- `https://your-project.vercel.app/privacy/`
- `https://your-project.vercel.app/guide/`

## Option 2: Deploy via Vercel CLI

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Deploy

```bash
cd docs-site
vercel
```

Follow the prompts:
- Set up and deploy? **Y**
- Which scope? Select your account
- Link to existing project? **N**
- What's your project's name? **meaz-docs**
- In which directory is your code located? **.**
- Want to override settings? **N**

### Step 3: Production Deployment

```bash
vercel --prod
```

## Option 3: Deploy from Monorepo

If `docs-site` is inside your main MEAZ repository:

### Step 1: Update vercel.json

The `vercel.json` is already configured for this setup.

### Step 2: Deploy

```bash
# From the root of your repository
vercel --cwd docs-site
```

Or configure in Vercel Dashboard:
- Root Directory: `docs-site`
- Build Command: `npm run build`
- Output Directory: `out`

## Custom Domain (Optional)

### Step 1: Add Domain in Vercel

1. Go to your project in Vercel Dashboard
2. Click "Settings" → "Domains"
3. Add your custom domain (e.g., `docs.meaz.app`)

### Step 2: Configure DNS

Add these DNS records at your domain provider:

**For subdomain (docs.meaz.app):**
```
Type: CNAME
Name: docs
Value: cname.vercel-dns.com
```

**For root domain (meaz.app):**
```
Type: A
Name: @
Value: 76.76.21.21
```

## Update App Configuration

After deployment, update your React Native app to use the new URLs:

### Update SettingsModal.tsx

Replace the placeholder URLs:

```typescript
const handlePrivacyPolicy = () => {
  onClose();
  navigation?.navigate('WebView', {
    url: 'https://your-actual-domain.vercel.app/privacy/',
    title: 'Privacy Policy',
  });
};

const handleUserGuide = () => {
  onClose();
  navigation?.navigate('WebView', {
    url: 'https://your-actual-domain.vercel.app/guide/',
    title: 'User Guide',
  });
};
```

### Update robots.txt

Edit `docs-site/public/robots.txt`:

```
User-agent: *
Allow: /

Sitemap: https://your-actual-domain.vercel.app/sitemap.xml
```

## Continuous Deployment

Vercel automatically deploys when you push to your Git repository:

1. Make changes to documentation
2. Commit and push to Git
3. Vercel automatically builds and deploys
4. Changes are live in ~30 seconds

## Environment Variables (if needed)

If you need to add environment variables:

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add variables (e.g., `NEXT_PUBLIC_API_URL`)
3. Redeploy for changes to take effect

## Monitoring

- **Analytics**: Enable Vercel Analytics in project settings
- **Logs**: View deployment logs in Vercel Dashboard
- **Performance**: Check Web Vitals in Analytics tab

## Troubleshooting

### Build Fails

Check the build logs in Vercel Dashboard. Common issues:
- Missing dependencies: Run `npm install` locally first
- TypeScript errors: Run `npm run build` locally to test
- Node version: Vercel uses Node 18 by default

### 404 Errors

- Ensure `output: 'export'` is in `next.config.js`
- Check that `trailingSlash: true` is set
- Verify file paths are correct

### Slow Loading

- Enable Vercel Edge Network (automatic)
- Optimize images (already using `unoptimized: true` for static export)
- Check bundle size with `npm run build`

## Cost

- **Free Tier**: 100GB bandwidth/month, unlimited projects
- **Pro Tier**: $20/month for more bandwidth and features
- This documentation site will easily fit in the free tier

## Security

- HTTPS is automatic with Vercel
- No server-side code = minimal attack surface
- Static files are cached at edge locations worldwide

## Updates

To update content:

1. Edit files in `docs-site/app/privacy/page.tsx` or `docs-site/app/guide/page.tsx`
2. Commit and push changes
3. Vercel automatically deploys updates
4. No app update required - users see new content immediately

## Support

- Vercel Documentation: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- Next.js Documentation: https://nextjs.org/docs
