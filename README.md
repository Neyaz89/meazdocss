# MEAZ Documentation Site

Privacy Policy and User Guide for the MEAZ social communication app.

## Features

- Privacy Policy with comprehensive data handling information
- User Guide with step-by-step instructions
- Minimal, professional design
- Mobile-responsive
- Static site generation for fast loading
- Ready for Vercel deployment

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Export static site
npm run export
```

## Deployment to Vercel

### Option 1: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd docs-site
vercel
```

### Option 2: Deploy via Vercel Dashboard

1. Push this folder to a Git repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Set root directory to `docs-site`
6. Click "Deploy"

### Option 3: Deploy via GitHub

1. Push to GitHub
2. Connect repository to Vercel
3. Vercel will auto-deploy on push

## URLs

After deployment, your site will be available at:
- Home: `https://your-domain.vercel.app/`
- Privacy Policy: `https://your-domain.vercel.app/privacy/`
- User Guide: `https://your-domain.vercel.app/guide/`

## Integration with App

Use the privacy policy URL in your app settings:

```typescript
const PRIVACY_POLICY_URL = 'https://your-domain.vercel.app/privacy/';
const USER_GUIDE_URL = 'https://your-domain.vercel.app/guide/';
```

## Customization

- Edit content in `app/privacy/page.tsx` and `app/guide/page.tsx`
- Modify styles in `app/globals.css`
- Update branding in header components
- Add contact email addresses

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Static Site Generation
- Responsive CSS

## License

© 2026 MEAZ. All rights reserved.
