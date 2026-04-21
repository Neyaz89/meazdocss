# Legal Review Request Template

Use this template when requesting legal review of the privacy policy and user guide.

---

## Email Template for Legal Team

**Subject:** Legal Review Request - MEAZ App Privacy Policy & User Guide

**To:** [Legal Team Email]  
**CC:** [Product Manager], [Compliance Officer]  
**Priority:** High

---

Dear Legal Team,

We have prepared a comprehensive privacy policy and user guide for the MEAZ mobile application. We request your review and approval before publication.

### Documents for Review

1. **Privacy Policy**: https://[your-vercel-url].vercel.app/privacy/
2. **User Guide**: https://[your-vercel-url].vercel.app/guide/

### Review Checklist

Please review for compliance with:

#### Regulatory Compliance
- [ ] GDPR (General Data Protection Regulation - EU)
- [ ] CCPA (California Consumer Privacy Act - California)
- [ ] COPPA (Children's Online Privacy Protection Act - US)
- [ ] Local data protection laws (specify jurisdictions: _________)
- [ ] Industry-specific regulations (if applicable)

#### App Store Requirements
- [ ] Google Play Store data safety requirements
- [ ] Apple App Store privacy requirements
- [ ] Privacy policy accessibility requirements

#### Content Accuracy
- [ ] All data collection practices accurately disclosed
- [ ] Third-party services properly documented
- [ ] User rights clearly stated
- [ ] Contact information correct
- [ ] Data retention policies specified

### Key Areas for Review

#### 1. Data Collection (Privacy Policy Section 1)
- Personal information (email, username, profile)
- Communication data (messages, calls, posts)
- Usage information (analytics, metrics)
- Location data (prayer times, location sharing)
- Media files (photos, videos, recordings)

**Question:** Are all data collection practices adequately disclosed?

#### 2. Third-Party Services (Privacy Policy Section 4)
- Supabase (database, authentication)
- Firebase (push notifications)
- Google Sign-In (OAuth)
- WebRTC & TURN servers (calls)
- Payment processors (Google Play, Apple)
- AI services (Groq API)

**Question:** Are third-party data sharing practices compliant?

#### 3. User Rights (Privacy Policy Section 6)
- Right to access data
- Right to correction
- Right to deletion
- Right to data portability
- Right to object

**Question:** Are user rights adequately explained and accessible?

#### 4. Children's Privacy (Privacy Policy Section 9)
- Age restriction: 13+ years
- No knowingly collecting data from children under 13
- Parental consent not implemented (age gate only)

**Question:** Is COPPA compliance adequate?

#### 5. Data Retention (Privacy Policy Section 7)
- Account data: Until deletion
- Messages: Indefinite (unless deleted)
- Stories: Auto-expire
- Call logs: Retained for analytics

**Question:** Are retention policies compliant and reasonable?

### Technical Implementation

- **Hosting**: Vercel (static site, HTTPS)
- **Access**: In-app WebView + public URL
- **Updates**: Can be updated without app update
- **Versioning**: "Last Updated" date tracked

### Timeline

- **Review Requested**: [Date]
- **Review Deadline**: [Date + 5 business days]
- **Target Publication**: [Date + 7 business days]
- **App Submission**: [Date + 10 business days]

### Deliverables Requested

1. **Approval or Feedback**: Written confirmation or list of required changes
2. **Compliance Certification**: Statement of compliance (if applicable)
3. **Recommended Changes**: Specific edits or additions needed
4. **Risk Assessment**: Any identified legal risks

### Contact Information

- **Project Lead**: [Name, Email, Phone]
- **Technical Lead**: [Name, Email, Phone]
- **Product Manager**: [Name, Email, Phone]

### Additional Information

- **App Name**: MEAZ
- **Platform**: iOS and Android
- **Target Markets**: [List countries/regions]
- **User Base**: [Estimated or current user count]
- **Launch Date**: [Planned or actual]

### Questions for Legal Team

1. Are there any jurisdictions where we cannot operate with this privacy policy?
2. Do we need to implement additional consent mechanisms?
3. Should we add a cookie policy (for web version, if applicable)?
4. Are there any missing disclosures or required statements?
5. Do we need to register as a data controller in any jurisdiction?
6. Should we implement a Data Protection Officer (DPO)?
7. Are there any recommended changes to data retention policies?
8. Do we need additional user consent flows?

### Supporting Documents

Attached/Available:
- [ ] Complete codebase analysis (PRIVACY_IMPLEMENTATION_SUMMARY.md)
- [ ] List of all permissions requested
- [ ] Third-party service agreements
- [ ] Data flow diagrams
- [ ] Security implementation details

### Next Steps

Upon approval:
1. Implement any required changes
2. Update app store listings
3. Add privacy policy links to app
4. Submit app update for review
5. Notify users (if required)

Thank you for your review. Please let us know if you need any additional information or clarification.

Best regards,  
[Your Name]  
[Your Title]  
[Contact Information]

---

## Follow-Up Email Template

**Subject:** Follow-Up: Legal Review - MEAZ Privacy Policy

Dear Legal Team,

Following up on our privacy policy review request sent on [Date].

**Status Update:**
- Documents remain available at: [URLs]
- Target publication date: [Date]
- Any updates needed?

Please let us know if you need:
- Additional information
- Extended review time
- Clarification on any points

Thank you,  
[Your Name]

---

## Approval Confirmation Template

**Subject:** Confirmation: Privacy Policy Approved - Next Steps

Dear [Legal Team],

Thank you for approving the MEAZ privacy policy and user guide.

**Approved Documents:**
- Privacy Policy: [URL]
- User Guide: [URL]
- Approval Date: [Date]
- Approved By: [Name]

**Next Steps:**
1. ✅ Publish to production
2. ✅ Update app store listings
3. ✅ Submit app update
4. ✅ Archive approval documentation

**Changes Made (if any):**
- [List any changes made based on feedback]

**Publication Date:** [Date]

Thank you for your support.

Best regards,  
[Your Name]

---

## Legal Review Checklist

### Before Sending

- [ ] Privacy policy is complete and accurate
- [ ] User guide is comprehensive
- [ ] All contact emails are correct
- [ ] URLs are accessible
- [ ] Documents are properly formatted
- [ ] "Last Updated" dates are current
- [ ] Supporting documents are attached

### During Review

- [ ] Respond promptly to questions
- [ ] Provide additional information as needed
- [ ] Track all feedback and changes
- [ ] Document all decisions
- [ ] Keep stakeholders informed

### After Approval

- [ ] Archive approval documentation
- [ ] Implement approved version
- [ ] Update version control
- [ ] Notify relevant teams
- [ ] Schedule next review (annual)

---

## Common Legal Questions & Answers

### Q: Do we need a separate cookie policy?
**A:** Only if we use cookies on a web version. The mobile app uses local storage, which is disclosed in the privacy policy.

### Q: Do we need explicit consent for data collection?
**A:** We collect consent during account creation and permission requests. Additional consent may be required in some jurisdictions (e.g., EU).

### Q: How do we handle data deletion requests?
**A:** Users can delete their account in Settings. We have a 30-day grace period before permanent deletion.

### Q: Are we compliant with GDPR?
**A:** The privacy policy structure is GDPR-compliant. Implementation of user rights (access, deletion, portability) is in the app.

### Q: Do we need a Data Protection Officer (DPO)?
**A:** Required if processing large amounts of EU user data. Consult with legal team based on user base size.

### Q: How do we handle international data transfers?
**A:** Disclosed in Section 10 of privacy policy. Supabase and Firebase have appropriate safeguards.

### Q: What about children's privacy?
**A:** App is 13+ only. We don't knowingly collect data from children under 13. Age gate during signup.

### Q: How often should we update the privacy policy?
**A:** Review annually or when adding new features/data collection practices.

---

## Risk Assessment Template

### High Risk Items
- [ ] Location data collection
- [ ] Call recording capability
- [ ] Message content storage
- [ ] Third-party data sharing

### Medium Risk Items
- [ ] Analytics and tracking
- [ ] Payment processing
- [ ] User-generated content
- [ ] International data transfers

### Low Risk Items
- [ ] Profile information
- [ ] App preferences
- [ ] Theme settings
- [ ] Notification preferences

### Mitigation Strategies
1. Clear disclosure in privacy policy
2. User consent mechanisms
3. Data minimization practices
4. Security measures implemented
5. Regular compliance reviews

---

## Compliance Tracking

### GDPR Compliance
- [ ] Lawful basis for processing
- [ ] Data subject rights implemented
- [ ] Privacy by design
- [ ] Data breach notification process
- [ ] International data transfer safeguards

### CCPA Compliance
- [ ] Notice at collection
- [ ] Right to know
- [ ] Right to delete
- [ ] Right to opt-out
- [ ] Non-discrimination

### COPPA Compliance
- [ ] Age gate (13+)
- [ ] No data from children under 13
- [ ] Parental notice (if needed)
- [ ] Parental consent (if needed)

---

## Version Control

| Version | Date | Changes | Approved By | Status |
|---------|------|---------|-------------|--------|
| 1.0 | [Date] | Initial version | Pending | Draft |
| 1.1 | [Date] | Legal feedback incorporated | [Name] | Approved |
| 1.2 | [Date] | Feature updates | [Name] | Approved |

---

## Contact Information for Legal Issues

**Internal Legal Team:**
- Email: [legal@company.com]
- Phone: [Phone]

**External Legal Counsel:**
- Firm: [Law Firm Name]
- Contact: [Attorney Name]
- Email: [Email]
- Phone: [Phone]

**Compliance Officer:**
- Name: [Name]
- Email: [Email]
- Phone: [Phone]

**Data Protection Officer (if applicable):**
- Name: [Name]
- Email: [dpo@company.com]
- Phone: [Phone]

---

**Document Version:** 1.0  
**Last Updated:** April 21, 2026  
**Next Review:** April 21, 2027
