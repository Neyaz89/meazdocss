import Link from 'next/link'

export default function Privacy() {
  return (
    <>
      <header>
        <div className="header-content">
          <div className="logo">MEAZ</div>
          <nav>
            <Link href="/">Home</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/guide">User Guide</Link>
          </nav>
        </div>
      </header>

      <div className="container">
        <div className="content">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last Updated: April 21, 2026</p>

          <p>
            At MEAZ, we take your privacy seriously. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you use our mobile application.
          </p>

          <h2>1. Information We Collect</h2>

          <h3>1.1 Personal Information</h3>
          <p>When you create an account, we collect:</p>
          <ul>
            <li>Email address</li>
            <li>Username and display name</li>
            <li>Profile picture (optional)</li>
            <li>Bio and profile information (optional)</li>
            <li>Phone number (optional, for enhanced features)</li>
          </ul>

          <h3>1.2 Communication Data</h3>
          <ul>
            <li>Messages, voice messages, and call history</li>
            <li>Posts, stories, and flicks (short videos)</li>
            <li>Comments and activity interactions</li>
            <li>Group activity data and event participation</li>
          </ul>

          <h3>1.3 Usage Information</h3>
          <ul>
            <li>Online/offline status and last seen timestamp</li>
            <li>Call quality metrics and duration</li>
            <li>Device information and operating system</li>
            <li>App usage patterns and feature interactions</li>
          </ul>

          <h3>1.4 Location Data</h3>
          <ul>
            <li>Location coordinates when you share your location</li>
            <li>Approximate location for prayer time calculations (if enabled)</li>
          </ul>

          <h3>1.5 Media and Files</h3>
          <ul>
            <li>Photos, videos, and audio files you upload or share</li>
            <li>Media library access for sharing content</li>
            <li>Call recordings (only if you enable this feature)</li>
          </ul>

          <h2>2. How We Use Your Information</h2>

          <p>We use the collected information to:</p>
          <ul>
            <li>Provide and maintain our services</li>
            <li>Enable communication features (calls, messaging, video)</li>
            <li>Deliver push notifications for calls and messages</li>
            <li>Process subscription payments and manage premium features</li>
            <li>Improve app performance and user experience</li>
            <li>Analyze usage patterns and fix technical issues</li>
            <li>Prevent fraud and ensure platform security</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2>3. Data Storage and Security</h2>

          <h3>3.1 Storage Methods</h3>
          <ul>
            <li><strong>Cloud Storage:</strong> User data is stored in Supabase (PostgreSQL database)</li>
            <li><strong>Local Storage:</strong> Device-first architecture with encrypted local caching</li>
            <li><strong>Secure Storage:</strong> Sensitive tokens stored in device secure storage</li>
          </ul>

          <h3>3.2 Security Measures</h3>
          <ul>
            <li>End-to-end encryption for voice and video calls (WebRTC DTLS-SRTP)</li>
            <li>HTTPS enforcement with certificate pinning</li>
            <li>Secure authentication with automatic token refresh</li>
            <li>Password hashing and secure session management</li>
            <li>Input validation and sanitization</li>
            <li>Network security monitoring</li>
          </ul>

          <h2>4. Third-Party Services</h2>

          <p>We use the following third-party services:</p>

          <h3>4.1 Essential Services</h3>
          <ul>
            <li><strong>Supabase:</strong> Database, authentication, and real-time features</li>
            <li><strong>Firebase Cloud Messaging:</strong> Push notifications</li>
            <li><strong>Google Sign-In:</strong> OAuth authentication</li>
          </ul>

          <h3>4.2 Communication Services</h3>
          <ul>
            <li><strong>WebRTC:</strong> Peer-to-peer voice and video calls</li>
            <li><strong>TURN Servers:</strong> ExpressTURN, Metered.ca for call connectivity</li>
          </ul>

          <h3>4.3 Content Services</h3>
          <ul>
            <li><strong>Klipy API:</strong> GIF and sticker search</li>
            <li><strong>Tenor API:</strong> Alternative GIF source</li>
          </ul>

          <h3>4.4 Payment Processing</h3>
          <ul>
            <li><strong>Google Play Billing:</strong> Android in-app purchases</li>
            <li><strong>Apple App Store:</strong> iOS in-app purchases</li>
          </ul>

          <h3>4.5 AI Features</h3>
          <ul>
            <li><strong>Groq API:</strong> AI assistant functionality</li>
            <li><strong>RNNoise:</strong> AI-powered noise cancellation</li>
          </ul>

          <h2>5. Data Sharing and Disclosure</h2>

          <h3>5.1 We Share Data With:</h3>
          <ul>
            <li>Other users (based on your privacy settings)</li>
            <li>Third-party services listed above (only necessary data)</li>
            <li>Payment processors (for subscription management)</li>
          </ul>

          <h3>5.2 We Do NOT Share:</h3>
          <ul>
            <li>Your password (stored as hashed values only)</li>
            <li>Private messages with third parties</li>
            <li>Your data for advertising purposes</li>
            <li>Personal information with data brokers</li>
          </ul>

          <h3>5.3 Legal Disclosure</h3>
          <p>
            We may disclose your information if required by law, court order, or to protect 
            our rights, property, or safety.
          </p>

          <h2>6. Your Privacy Rights</h2>

          <h3>6.1 Access and Control</h3>
          <ul>
            <li>View and edit your profile information</li>
            <li>Control who can see your posts and stories</li>
            <li>Manage your online status visibility</li>
            <li>Block users and manage your blocked list</li>
            <li>Delete messages, posts, and stories</li>
          </ul>

          <h3>6.2 Data Rights</h3>
          <ul>
            <li><strong>Access:</strong> Request a copy of your data</li>
            <li><strong>Correction:</strong> Update inaccurate information</li>
            <li><strong>Deletion:</strong> Delete your account and associated data</li>
            <li><strong>Portability:</strong> Export your data in a readable format</li>
            <li><strong>Objection:</strong> Object to certain data processing</li>
          </ul>

          <h2>7. Data Retention</h2>

          <ul>
            <li>Account data: Retained until account deletion</li>
            <li>Messages and posts: Stored indefinitely unless deleted</li>
            <li>Stories: Automatically expire based on your settings</li>
            <li>Call logs: Retained for analytics and troubleshooting</li>
            <li>Offline cache: Cleaned up after 30 days</li>
            <li>Deleted content: Permanently removed from our servers</li>
          </ul>

          <h2>8. Permissions</h2>

          <p>The app requests the following permissions:</p>

          <h3>8.1 Required Permissions</h3>
          <ul>
            <li><strong>Camera:</strong> Video calls and photo capture</li>
            <li><strong>Microphone:</strong> Voice calls and voice messages</li>
            <li><strong>Storage:</strong> Save and access media files</li>
            <li><strong>Notifications:</strong> Receive call and message alerts</li>
            <li><strong>Internet:</strong> Connect to our services</li>
          </ul>

          <h3>8.2 Optional Permissions</h3>
          <ul>
            <li><strong>Location:</strong> Prayer time calculations and location sharing</li>
            <li><strong>Contacts:</strong> Find friends on MEAZ (if implemented)</li>
          </ul>

          <p>
            You can manage permissions in your device settings. Denying permissions may limit 
            certain features.
          </p>

          <h2>9. Children's Privacy</h2>

          <p>
            MEAZ is not intended for children under 13 years of age. We do not knowingly collect 
            personal information from children under 13. If you believe we have collected information 
            from a child under 13, please contact us immediately.
          </p>

          <h2>10. International Data Transfers</h2>

          <p>
            Your data may be transferred to and processed in countries other than your own. 
            We ensure appropriate safeguards are in place to protect your data in accordance 
            with this Privacy Policy.
          </p>

          <h2>11. Changes to This Policy</h2>

          <p>
            We may update this Privacy Policy from time to time. We will notify you of significant 
            changes through the app or via email. Your continued use of MEAZ after changes 
            constitutes acceptance of the updated policy.
          </p>

          <h2>12. Contact Us</h2>

          <p>If you have questions about this Privacy Policy or your data, contact us at:</p>

          <div className="info-box">
            <p><strong>Email:</strong> privacy@meaz.app</p>
            <p><strong>Support:</strong> support@meaz.app</p>
          </div>

          <h2>13. Your Consent</h2>

          <p>
            By using MEAZ, you consent to this Privacy Policy and agree to its terms. 
            If you do not agree, please do not use our services.
          </p>
        </div>
      </div>

      <footer>
        <p>&copy; {new Date().getFullYear()} MEAZ. All rights reserved.</p>
      </footer>
    </>
  )
}
