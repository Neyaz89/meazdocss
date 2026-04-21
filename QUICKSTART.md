# Quick Start Guide

Get your MEAZ documentation site live in 5 minutes!

## Step 1: Install Dependencies

```bash
cd docs-site
npm install
```

## Step 2: Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` to preview.

## Step 3: Deploy to Vercel

### Option A: Vercel CLI (Fastest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Option B: Vercel Dashboard

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Set root directory to `docs-site` (if in monorepo)
6. Click "Deploy"

## Step 4: Update App URLs

After deployment, you'll get a URL like: `https://meaz-docs.vercel.app`

Update `src/components/common/SettingsModal.tsx`:

```typescript
const handlePrivacyPolicy = () => {
  onClose();
  navigation?.navigate('WebView', {
    url: 'https://meaz-docs.vercel.app/privacy/',  // ← Your URL here
    title: 'Privacy Policy',
  });
};

const handleUserGuide = () => {
  onClose();
  navigation?.navigate('WebView', {
    url: 'https://meaz-docs.vercel.app/guide/',  // ← Your URL here
    title: 'User Guide',
  });
};
```

## Step 5: Test in App

1. Build and run your React Native app
2. Go to Profile → Settings
3. Scroll to "SUPPORT" section
4. Tap "Privacy Policy" or "User Guide"
5. Verify the WebView opens correctly

## Done! 🎉

Your privacy policy and user guide are now live and accessible from your app.

## Customization

### Update Content

Edit these files:
- `app/privacy/page.tsx` - Privacy policy
- `app/guide/page.tsx` - User guide
- `app/page.tsx` - Home page

### Update Styling

Edit `app/globals.css` for custom colors and fonts.

### Add Custom Domain

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your domain (e.g., `docs.meaz.app`)
3. Configure DNS as instructed
4. Update app URLs to use custom domain

## Troubleshooting

### Build Fails
```bash
# Test build locally
npm run build

# Check for errors
npm run dev
```

### 404 Errors
- Ensure URLs end with `/` (e.g., `/privacy/` not `/privacy`)
- Check `next.config.js` has `trailingSlash: true`

### WebView Not Loading
- Check internet connection
- Verify URL is correct
- Check app has internet permission

## Need Help?

- 📖 Full docs: `README.md`
- 🚀 Deployment guide: `DEPLOYMENT.md`
- 📋 Summary: `../PRIVACY_IMPLEMENTATION_SUMMARY.md`

## Next Steps

- [ ] Deploy to Vercel
- [ ] Update app URLs
- [ ] Test in app
- [ ] Review with legal team
- [ ] Submit app update
- [ ] Add custom domain (optional)
