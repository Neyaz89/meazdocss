# Deployment Checklist

Use this checklist to ensure everything is set up correctly.

## Pre-Deployment

- [ ] Review privacy policy content for accuracy
- [ ] Review user guide content for completeness
- [ ] Update contact email addresses (support@meaz.app, etc.)
- [ ] Test locally with `npm run dev`
- [ ] Build successfully with `npm run build`
- [ ] Check for TypeScript errors
- [ ] Review all links work correctly

## Deployment

- [ ] Choose deployment method (Vercel CLI or Dashboard)
- [ ] Deploy to Vercel
- [ ] Verify deployment succeeded
- [ ] Test all pages load correctly:
  - [ ] Home page (`/`)
  - [ ] Privacy policy (`/privacy/`)
  - [ ] User guide (`/guide/`)
- [ ] Check mobile responsiveness
- [ ] Verify navigation works

## App Integration

- [ ] Update `SettingsModal.tsx` with actual URLs
- [ ] Replace `https://your-domain.vercel.app` with real URL
- [ ] Test WebView screen opens correctly
- [ ] Verify back button works
- [ ] Test on both iOS and Android
- [ ] Check loading states work
- [ ] Verify error handling

## Legal Review

- [ ] Have legal team review privacy policy
- [ ] Verify GDPR compliance
- [ ] Verify CCPA compliance (if applicable)
- [ ] Check COPPA compliance (age restrictions)
- [ ] Verify all data collection is disclosed
- [ ] Confirm third-party services are listed
- [ ] Review data retention policies
- [ ] Verify user rights are clearly stated

## App Store Requirements

### Google Play Store
- [ ] Privacy policy URL in app listing
- [ ] Data safety section completed
- [ ] Permissions justified
- [ ] In-app privacy policy link working

### Apple App Store
- [ ] Privacy policy URL in App Store Connect
- [ ] Privacy nutrition labels completed
- [ ] Data collection disclosed
- [ ] In-app privacy policy link working

## Post-Deployment

- [ ] Update app version number
- [ ] Add privacy policy link to app store listings
- [ ] Test in production environment
- [ ] Monitor Vercel analytics
- [ ] Check for any 404 errors
- [ ] Verify SSL certificate is active
- [ ] Test from different devices/networks

## Optional Enhancements

- [ ] Set up custom domain
- [ ] Configure DNS records
- [ ] Enable Vercel Analytics
- [ ] Add sitemap.xml
- [ ] Set up monitoring/alerts
- [ ] Create backup of content
- [ ] Document update process for team

## Communication

- [ ] Notify users about privacy policy (if required)
- [ ] Update app changelog
- [ ] Announce new features (user guide)
- [ ] Train support team on new documentation
- [ ] Update internal documentation

## Maintenance Plan

- [ ] Schedule regular content reviews
- [ ] Set up process for privacy policy updates
- [ ] Document who can make changes
- [ ] Create version control for policy changes
- [ ] Set reminders for annual reviews

## Emergency Contacts

- **Vercel Support**: https://vercel.com/support
- **Legal Team**: [Add contact]
- **Development Team**: [Add contact]
- **Compliance Officer**: [Add contact]

## Rollback Plan

If something goes wrong:

1. Revert to previous Vercel deployment
2. Update app URLs to previous version
3. Notify team of issues
4. Fix issues locally
5. Test thoroughly
6. Redeploy

## Success Criteria

- ✅ All pages load in under 2 seconds
- ✅ Mobile responsive on all devices
- ✅ No broken links
- ✅ Legal team approval
- ✅ App store compliance
- ✅ In-app integration working
- ✅ Analytics tracking (if enabled)

## Notes

Date deployed: _______________
Deployed by: _______________
Vercel URL: _______________
Custom domain: _______________
App version: _______________

## Sign-Off

- [ ] Developer: _______________
- [ ] Legal: _______________
- [ ] Product Manager: _______________
- [ ] QA: _______________
