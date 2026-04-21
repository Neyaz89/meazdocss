# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        MEAZ App                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              User Interface                             │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │  Profile Screen                                   │  │ │
│  │  │    └─> Settings Button                           │  │ │
│  │  │          └─> SettingsModal                       │  │ │
│  │  │                ├─> Privacy Policy (tap)          │  │ │
│  │  │                └─> User Guide (tap)              │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  │                          │                              │ │
│  │                          ▼                              │ │
│  │  ┌──────────────────────────────────────────────────┐  │ │
│  │  │  WebViewScreen                                    │  │ │
│  │  │    ├─> Back Button                                │  │ │
│  │  │    ├─> Loading Indicator                          │  │ │
│  │  │    └─> WebView Component                          │  │ │
│  │  └──────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTPS Request
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    Vercel Edge Network                       │
│                     (Global CDN)                             │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│              Documentation Website                           │
│              (Static Next.js Site)                           │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Routes:                                                │ │
│  │    /              → Home Page                          │ │
│  │    /privacy/      → Privacy Policy                     │ │
│  │    /guide/        → User Guide                         │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### User Accessing Privacy Policy

```
User Action                    App Response                  Server Response
───────────                    ────────────                  ───────────────

1. Tap Profile
                          → Navigate to ProfileScreen

2. Tap Settings Icon
                          → Open SettingsModal

3. Scroll to Support
                          → Display menu items

4. Tap "Privacy Policy"
                          → navigation.navigate('WebView', {
                               url: 'https://your-domain.vercel.app/privacy/',
                               title: 'Privacy Policy'
                             })

5. WebView Opens
                          → Show loading indicator
                          → Fetch URL
                                                        → Vercel CDN serves
                                                          static HTML

6. Content Loads
                          → Display privacy policy
                          → Enable back button

7. Tap Back
                          → navigation.goBack()
                          → Return to SettingsModal
```

## File Structure

### Documentation Site

```
docs-site/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (HTML structure)
│   ├── page.tsx                 # Home page (/)
│   ├── globals.css              # Global styles
│   │
│   ├── privacy/                 # Privacy policy route
│   │   └── page.tsx            # Privacy policy content (/privacy/)
│   │
│   └── guide/                   # User guide route
│       └── page.tsx            # User guide content (/guide/)
│
├── public/                      # Static assets
│   └── robots.txt              # SEO configuration
│
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── next.config.js              # Next.js config (static export)
├── vercel.json                 # Vercel deployment config
└── .gitignore                  # Git ignore rules
```

### App Integration

```
src/
│
├── screens/
│   └── WebViewScreen.tsx       # NEW: Displays documentation in-app
│
├── components/
│   └── common/
│       └── SettingsModal.tsx   # UPDATED: Added privacy/guide links
│
└── navigation/
    └── AppNavigator.tsx        # UPDATED: Registered WebView screen
```

## Component Hierarchy

```
App
└── NavigationContainer
    └── Stack.Navigator
        ├── AuthNavigator (if not authenticated)
        │
        └── Tabs (if authenticated)
            ├── HomeScreen
            ├── ChatListScreen
            ├── ProfileScreen
            │   └── SettingsModal
            │       ├── Edit Profile
            │       ├── Privacy Settings
            │       ├── ...
            │       ├── Privacy Policy → WebViewScreen
            │       └── User Guide → WebViewScreen
            │
            └── WebViewScreen (modal/stack screen)
                ├── Header (with back button)
                └── WebView (displays documentation)
```

## Deployment Pipeline

```
Developer                Git Repository           Vercel                Users
─────────               ──────────────           ──────                ─────

1. Edit content
   (privacy/guide)
        │
        ▼
2. Commit & Push    →   GitHub/GitLab
                            │
                            │ Webhook
                            ▼
3. Auto-build           Vercel Build
                        - npm install
                        - npm run build
                        - Generate static HTML
                            │
                            ▼
4. Deploy               Vercel Edge Network
                        - Upload to CDN
                        - Distribute globally
                            │
                            ▼
5. Live in ~30s         Users see updates
                        (no app update needed!)
```

## Request Flow

### Initial Load

```
Mobile App                    Vercel CDN                    Origin
──────────                    ──────────                    ──────

1. User taps link
        │
        ▼
2. WebView requests URL
        │
        ├──────────────────→ 3. CDN checks cache
        │                       │
        │                       ├─ Cache HIT
        │                       │  └→ Return cached HTML
        │                       │
        │                       └─ Cache MISS
        │                          └→ Fetch from origin
        │                             └→ Cache for next time
        │
        ←──────────────────── 4. Return HTML
        │
        ▼
5. Display content
```

## Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Security Layers                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Transport Layer                                          │
│     ├─ HTTPS (TLS 1.3)                                      │
│     ├─ Certificate Pinning (app side)                       │
│     └─ Automatic SSL (Vercel)                               │
│                                                              │
│  2. Content Delivery                                         │
│     ├─ Static HTML (no server-side code)                    │
│     ├─ No user data stored                                  │
│     └─ Read-only content                                    │
│                                                              │
│  3. Access Control                                           │
│     ├─ Public documentation (no auth needed)                │
│     ├─ Rate limiting (Vercel)                               │
│     └─ DDoS protection (Vercel)                             │
│                                                              │
│  4. App Integration                                          │
│     ├─ WebView sandboxing                                   │
│     ├─ No JavaScript execution required                     │
│     └─ Safe navigation (back button)                        │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Performance Optimization

```
┌─────────────────────────────────────────────────────────────┐
│                  Performance Features                        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  1. Static Generation                                        │
│     └─ Pre-rendered HTML at build time                      │
│        └─ No server processing needed                       │
│           └─ Instant page loads                             │
│                                                              │
│  2. CDN Distribution                                         │
│     └─ Content cached at edge locations                     │
│        └─ Served from nearest location                      │
│           └─ Low latency worldwide                          │
│                                                              │
│  3. Minimal Assets                                           │
│     └─ Pure CSS (no frameworks)                             │
│        └─ No JavaScript required                            │
│           └─ Small bundle size                              │
│                                                              │
│  4. Mobile Optimization                                      │
│     └─ Responsive design                                    │
│        └─ Touch-friendly navigation                         │
│           └─ Fast rendering                                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Update Workflow

```
Content Update Process
──────────────────────

1. Developer edits content
   └─ Edit app/privacy/page.tsx or app/guide/page.tsx
   └─ Update "Last Updated" date
   └─ Test locally (npm run dev)

2. Commit changes
   └─ git add .
   └─ git commit -m "Update privacy policy"
   └─ git push

3. Automatic deployment
   └─ Vercel detects push
   └─ Builds new version
   └─ Deploys to CDN
   └─ Live in ~30 seconds

4. Users see updates
   └─ No app update needed
   └─ Next WebView load shows new content
   └─ CDN cache refreshed automatically
```

## Scalability

```
Traffic Handling
────────────────

Low Traffic (< 1K requests/day)
└─ Free tier sufficient
└─ CDN handles all requests
└─ No server costs

Medium Traffic (1K - 100K requests/day)
└─ Still free tier
└─ CDN caching prevents origin hits
└─ Excellent performance

High Traffic (> 100K requests/day)
└─ May need Pro tier ($20/month)
└─ Still CDN-cached
└─ Unlimited bandwidth on Pro

Very High Traffic (> 1M requests/day)
└─ Enterprise tier available
└─ Custom CDN configuration
└─ Dedicated support
```

## Monitoring

```
Observability Stack
───────────────────

Vercel Dashboard
├─ Deployment logs
├─ Build status
├─ Error tracking
└─ Performance metrics

Vercel Analytics (optional)
├─ Page views
├─ Unique visitors
├─ Geographic distribution
└─ Device breakdown

App Monitoring
├─ WebView load times
├─ Navigation success rate
├─ Error logs
└─ User feedback
```

## Disaster Recovery

```
Backup & Recovery
─────────────────

1. Version Control
   └─ All content in Git
   └─ Full history preserved
   └─ Easy rollback

2. Vercel Deployments
   └─ All deployments saved
   └─ Instant rollback available
   └─ No data loss

3. Recovery Process
   └─ Identify issue
   └─ Rollback to previous deployment
   └─ Fix issue locally
   └─ Redeploy

Recovery Time: < 5 minutes
```

## Cost Structure

```
Vercel Pricing
──────────────

Free Tier (Hobby)
├─ 100GB bandwidth/month
├─ Unlimited projects
├─ Automatic HTTPS
├─ Global CDN
└─ Perfect for documentation

Pro Tier ($20/month)
├─ 1TB bandwidth/month
├─ Advanced analytics
├─ Team collaboration
├─ Priority support
└─ Only if needed for high traffic

Estimated Costs
───────────────
Documentation site: $0/month (free tier)
Custom domain: $10-15/year (optional)
Total: ~$0-2/month
```

## Integration Points

```
App ←→ Documentation
────────────────────

1. Settings Menu
   └─ User taps "Privacy Policy"
   └─ App navigates to WebView
   └─ WebView loads URL
   └─ Content displayed

2. Deep Links (future)
   └─ meaz://privacy
   └─ meaz://guide
   └─ Direct navigation

3. Share Links (future)
   └─ Share privacy policy URL
   └─ Open in browser or app
   └─ Universal links

4. Onboarding (future)
   └─ Show privacy policy during signup
   └─ Require acceptance
   └─ Track consent
```

## Technology Stack

```
Frontend
────────
- Next.js 14 (App Router)
- TypeScript
- React 18
- Pure CSS

Build
─────
- Static Site Generation (SSG)
- No server-side rendering
- Pre-rendered HTML

Deployment
──────────
- Vercel Edge Network
- Global CDN
- Automatic HTTPS
- Zero configuration

App Integration
───────────────
- react-native-webview
- React Navigation
- TypeScript
```

This architecture provides:
- ✅ Fast performance (static HTML)
- ✅ High availability (CDN)
- ✅ Easy updates (Git push)
- ✅ Low cost (free tier)
- ✅ Scalable (CDN handles traffic)
- ✅ Secure (HTTPS, static content)
- ✅ Mobile-optimized (responsive design)
