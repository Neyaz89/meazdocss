import Link from 'next/link'

export default function Guide() {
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
          <h1>User Guide</h1>
          <p className="last-updated">Version 1.0.0 - April 21, 2026</p>

          <p>
            Welcome to MEAZ! This guide will help you get started and make the most of all features.
          </p>

          <h2>Getting Started</h2>

          <h3>Creating Your Account</h3>
          <ol>
            <li>Download MEAZ from Google Play Store or Apple App Store</li>
            <li>Open the app and tap "Sign Up"</li>
            <li>Choose your sign-up method:
              <ul>
                <li>Email and password</li>
                <li>Google Sign-In</li>
                <li>Passkey (biometric/PIN)</li>
              </ul>
            </li>
            <li>Complete your profile with username, display name, and avatar</li>
            <li>Grant necessary permissions when prompted</li>
          </ol>

          <h3>First-Time Setup</h3>
          <p>On first launch, MEAZ will request permissions for:</p>
          <ul>
            <li><strong>Camera:</strong> For video calls and photo sharing</li>
            <li><strong>Microphone:</strong> For voice calls and voice messages</li>
            <li><strong>Storage:</strong> To save and access media</li>
            <li><strong>Notifications:</strong> To receive call and message alerts</li>
            <li><strong>Location (optional):</strong> For prayer times and location sharing</li>
          </ul>

          <div className="info-box">
            <p>
              <strong>Tip:</strong> You can change permissions later in your device settings, 
              but some features may not work without them.
            </p>
          </div>

          <h2>Core Features</h2>

          <h3>1. Messaging</h3>
          <p><strong>Send Messages:</strong></p>
          <ul>
            <li>Tap the chat icon to view conversations</li>
            <li>Select a contact or start a new chat</li>
            <li>Type your message and tap send</li>
            <li>Long-press messages for options (delete, copy, etc.)</li>
          </ul>

          <p><strong>Voice Messages:</strong></p>
          <ul>
            <li>Tap and hold the microphone icon</li>
            <li>Speak your message</li>
            <li>Release to send or slide to cancel</li>
          </ul>

          <p><strong>Media Sharing:</strong></p>
          <ul>
            <li>Tap the attachment icon</li>
            <li>Choose photos, videos, or files</li>
            <li>Add a caption if desired</li>
            <li>Tap send</li>
          </ul>

          <p><strong>GIFs and Stickers:</strong></p>
          <ul>
            <li>Tap the emoji icon in the message input</li>
            <li>Switch to GIF or Sticker tab</li>
            <li>Search or browse categories</li>
            <li>Tap to send</li>
          </ul>

          <h3>2. Voice and Video Calls</h3>

          <p><strong>Making Calls:</strong></p>
          <ul>
            <li>Open a chat conversation</li>
            <li>Tap the phone icon for voice call</li>
            <li>Tap the video icon for video call</li>
            <li>Wait for the other person to answer</li>
          </ul>

          <p><strong>During a Call:</strong></p>
          <ul>
            <li><strong>Mute/Unmute:</strong> Tap the microphone icon</li>
            <li><strong>Speaker:</strong> Toggle speaker mode</li>
            <li><strong>Video On/Off:</strong> Toggle camera (video calls)</li>
            <li><strong>Switch Camera:</strong> Front/back camera toggle</li>
            <li><strong>Screen Share:</strong> Share your screen with others</li>
            <li><strong>End Call:</strong> Tap the red phone icon</li>
          </ul>

          <p><strong>Group Calls:</strong></p>
          <ul>
            <li>Support for up to 6 participants</li>
            <li>Start from a group chat</li>
            <li>Tap the call icon and select participants</li>
            <li>Manage participants during the call</li>
          </ul>

          <p><strong>Advanced Call Features:</strong></p>
          <ul>
            <li><strong>Live Captions:</strong> Enable real-time speech-to-text</li>
            <li><strong>Noise Cancellation:</strong> AI-powered background noise removal</li>
            <li><strong>Background Blur:</strong> Blur your video background</li>
            <li><strong>Call Recording:</strong> Record calls (with participant consent)</li>
          </ul>

          <h3>3. Social Features</h3>

          <p><strong>Posts:</strong></p>
          <ul>
            <li>Tap the "+" button on the home screen</li>
            <li>Select "Create Post"</li>
            <li>Add text, photos, or videos</li>
            <li>Choose privacy settings (public/friends only)</li>
            <li>Tap "Post" to share</li>
          </ul>

          <p><strong>Stories:</strong></p>
          <ul>
            <li>Tap your profile picture or the "+" in stories section</li>
            <li>Capture a photo/video or select from gallery</li>
            <li>Add text, stickers, or drawings</li>
            <li>Set expiration time and privacy</li>
            <li>Share with everyone, friends, or custom list</li>
          </ul>

          <p><strong>Flicks (Short Videos):</strong></p>
          <ul>
            <li>Navigate to the Flicks tab</li>
            <li>Tap the camera icon to create</li>
            <li>Record short videos (up to 60 seconds)</li>
            <li>Add effects, music, and filters</li>
            <li>Share with your audience</li>
          </ul>

          <p><strong>Comments and Interactions:</strong></p>
          <ul>
            <li>Like posts by tapping the heart icon</li>
            <li>Comment on posts to engage</li>
            <li>Share posts with friends</li>
            <li>View activity feed for updates</li>
          </ul>

          <h3>4. Groups and Activities</h3>

          <p><strong>Creating Groups:</strong></p>
          <ul>
            <li>Go to the Groups tab</li>
            <li>Tap "Create Group"</li>
            <li>Add group name and icon</li>
            <li>Invite members</li>
            <li>Set group privacy and permissions</li>
          </ul>

          <p><strong>Group Activities:</strong></p>
          <ul>
            <li><strong>Events:</strong> Plan and schedule group events</li>
            <li><strong>Bill Splitting:</strong> Track shared expenses</li>
            <li><strong>Location Drops:</strong> Share meeting locations</li>
            <li><strong>Notes:</strong> Collaborative note-taking</li>
            <li><strong>Recommendations:</strong> Share suggestions with the group</li>
            <li><strong>Countdowns:</strong> Set reminders for important dates</li>
          </ul>

          <p><strong>Managing Groups:</strong></p>
          <ul>
            <li>Add or remove members (admin only)</li>
            <li>Change group settings</li>
            <li>Mute notifications</li>
            <li>Leave or delete group</li>
          </ul>

          <h3>5. Profile and Settings</h3>

          <p><strong>Editing Your Profile:</strong></p>
          <ul>
            <li>Tap your profile picture</li>
            <li>Select "Edit Profile"</li>
            <li>Update display name, username, bio</li>
            <li>Change profile picture</li>
            <li>Customize profile theme (Premium)</li>
          </ul>

          <p><strong>Privacy Settings:</strong></p>
          <ul>
            <li><strong>Profile Visibility:</strong> Public or private</li>
            <li><strong>Last Seen:</strong> Show/hide online status</li>
            <li><strong>Story Privacy:</strong> Control who sees your stories</li>
            <li><strong>Read Receipts:</strong> Enable/disable message read status</li>
          </ul>

          <p><strong>Blocking Users:</strong></p>
          <ul>
            <li>Go to a user's profile</li>
            <li>Tap the three dots menu</li>
            <li>Select "Block User"</li>
            <li>Confirm the action</li>
            <li>Manage blocked users in Settings → Privacy → Blocked Users</li>
          </ul>

          <h2>Premium Features</h2>

          <p>Upgrade to MEAZ Premium for exclusive features:</p>

          <h3>Premium Benefits</h3>
          <ul>
            <li><strong>Custom Themes:</strong> Personalize your app appearance</li>
            <li><strong>Profile Borders:</strong> Unique profile picture frames</li>
            <li><strong>Premium Badges:</strong> Show your premium status</li>
            <li><strong>Chat Bubbles:</strong> Custom message bubble styles</li>
            <li><strong>Typing Animations:</strong> Unique typing indicators</li>
            <li><strong>Exclusive Cosmetics:</strong> Special stickers and effects</li>
            <li><strong>Monthly Rewards:</strong> Claim special rewards each month</li>
            <li><strong>Founding Member Status:</strong> Early adopter recognition</li>
          </ul>

          <h3>Subscribing to Premium</h3>
          <ol>
            <li>Go to Settings → Premium</li>
            <li>Choose Monthly or Yearly plan</li>
            <li>Complete payment through Google Play or App Store</li>
            <li>Enjoy premium features immediately</li>
          </ol>

          <h3>Managing Subscription</h3>
          <ul>
            <li>View subscription status in Settings → Premium</li>
            <li>Cancel anytime through your app store account</li>
            <li>Restore purchases on new devices</li>
          </ul>

          <h2>Additional Features</h2>

          <h3>Prayer Times (Azaan)</h3>
          <ul>
            <li>Enable location permission</li>
            <li>Go to Settings → Prayer Times</li>
            <li>Configure notification preferences</li>
            <li>Receive alerts for prayer times</li>
          </ul>

          <h3>Music Player</h3>
          <ul>
            <li>Access the music player from the main menu</li>
            <li>Play audio files from your device</li>
            <li>Create playlists</li>
            <li>Control playback with media controls</li>
          </ul>

          <h3>Games</h3>
          <ul>
            <li>Navigate to the Games section</li>
            <li>Choose from available games</li>
            <li>Play solo or challenge friends</li>
            <li>Track your scores and achievements</li>
          </ul>

          <h2>Tips and Best Practices</h2>

          <h3>Optimize Call Quality</h3>
          <ul>
            <li>Use WiFi for best call quality</li>
            <li>Ensure good lighting for video calls</li>
            <li>Enable noise cancellation in noisy environments</li>
            <li>Close other apps to free up resources</li>
            <li>Keep the app updated for latest improvements</li>
          </ul>

          <h3>Save Data</h3>
          <ul>
            <li>Disable auto-download of media in Settings</li>
            <li>Use audio calls instead of video when on mobile data</li>
            <li>Compress images before sending</li>
          </ul>

          <h3>Battery Optimization</h3>
          <ul>
            <li>Disable background app refresh if not needed</li>
            <li>Reduce screen brightness during calls</li>
            <li>Turn off video when not necessary</li>
          </ul>

          <h3>Privacy Tips</h3>
          <ul>
            <li>Review your privacy settings regularly</li>
            <li>Be selective about who you accept friend requests from</li>
            <li>Use strong, unique passwords</li>
            <li>Enable two-factor authentication if available</li>
            <li>Don't share sensitive information in messages</li>
          </ul>

          <h2>Troubleshooting</h2>

          <h3>Can't Make or Receive Calls</h3>
          <ul>
            <li>Check microphone and camera permissions</li>
            <li>Ensure stable internet connection</li>
            <li>Restart the app</li>
            <li>Update to the latest version</li>
            <li>Check if battery optimization is blocking the app</li>
          </ul>

          <h3>Messages Not Sending</h3>
          <ul>
            <li>Check internet connection</li>
            <li>Verify the recipient hasn't blocked you</li>
            <li>Clear app cache in device settings</li>
            <li>Restart the app</li>
          </ul>

          <h3>Notifications Not Working</h3>
          <ul>
            <li>Enable notification permission</li>
            <li>Check Do Not Disturb settings</li>
            <li>Ensure the app isn't restricted in battery settings</li>
            <li>Re-login to refresh notification tokens</li>
          </ul>

          <h3>App Crashes or Freezes</h3>
          <ul>
            <li>Update to the latest version</li>
            <li>Clear app cache and data</li>
            <li>Restart your device</li>
            <li>Reinstall the app if issues persist</li>
            <li>Contact support with crash details</li>
          </ul>

          <h2>Account Management</h2>

          <h3>Changing Your Password</h3>
          <ol>
            <li>Go to Settings → Account</li>
            <li>Tap "Change Password"</li>
            <li>Enter current password</li>
            <li>Enter and confirm new password</li>
            <li>Save changes</li>
          </ol>

          <h3>Exporting Your Data</h3>
          <ol>
            <li>Go to Settings → Privacy</li>
            <li>Tap "Download My Data"</li>
            <li>Confirm your request</li>
            <li>Receive download link via email</li>
          </ol>

          <h3>Deleting Your Account</h3>
          <ol>
            <li>Go to Settings → Account</li>
            <li>Scroll to "Delete Account"</li>
            <li>Read the warning carefully</li>
            <li>Confirm deletion</li>
            <li>Your data will be permanently removed</li>
          </ol>

          <div className="info-box">
            <p>
              <strong>Warning:</strong> Account deletion is permanent and cannot be undone. 
              All your messages, posts, and data will be deleted.
            </p>
          </div>

          <h2>Support and Feedback</h2>

          <h3>Getting Help</h3>
          <ul>
            <li><strong>In-App Support:</strong> Settings → Help & Support</li>
            <li><strong>Email:</strong> support@meaz.app</li>
            <li><strong>FAQ:</strong> Visit our website for common questions</li>
          </ul>

          <h3>Reporting Issues</h3>
          <ul>
            <li>Describe the problem in detail</li>
            <li>Include screenshots if possible</li>
            <li>Mention your device model and OS version</li>
            <li>Note when the issue started</li>
          </ul>

          <h3>Feature Requests</h3>
          <p>
            We love hearing from our users! Send feature suggestions to feedback@meaz.app
          </p>

          <h2>Community Guidelines</h2>

          <p>To keep MEAZ safe and welcoming:</p>
          <ul>
            <li>Be respectful to all users</li>
            <li>Don't share inappropriate content</li>
            <li>Don't spam or harass others</li>
            <li>Report violations to our moderation team</li>
            <li>Don't impersonate others</li>
            <li>Respect intellectual property rights</li>
          </ul>

          <h2>Updates and New Features</h2>

          <p>
            We regularly update MEAZ with new features and improvements. Keep your app updated 
            to enjoy the latest enhancements and security fixes.
          </p>

          <div className="info-box">
            <p>
              <strong>Stay Connected:</strong> Follow us on social media for updates, tips, 
              and announcements about new features.
            </p>
          </div>
        </div>
      </div>

      <footer>
        <p>&copy; {new Date().getFullYear()} MEAZ. All rights reserved.</p>
      </footer>
    </>
  )
}
