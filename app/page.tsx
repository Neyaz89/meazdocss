import Link from 'next/link'

export default function Home() {
  return (
    <>
      <header>
        <div className="header-content">
          <div className="logo">MEAZ</div>
          <nav>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/guide">User Guide</Link>
          </nav>
        </div>
      </header>

      <div className="container">
        <div className="content">
          <h1>Welcome to MEAZ</h1>
          <p className="last-updated">Your social communication platform</p>

          <p>
            MEAZ is a comprehensive social communication app that brings together messaging, 
            voice and video calls, social posts, stories, and group activities in one place.
          </p>

          <h2>Quick Links</h2>
          <ul>
            <li>
              <Link href="/privacy" style={{ color: '#3b82f6', textDecoration: 'none' }}>
                Privacy Policy
              </Link> - Learn how we protect your data
            </li>
            <li>
              <Link href="/guide" style={{ color: '#3b82f6', textDecoration: 'none' }}>
                User Guide
              </Link> - Get started with MEAZ features
            </li>
          </ul>

          <div className="info-box">
            <p>
              <strong>Need help?</strong> Contact us at support@meaz.app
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
