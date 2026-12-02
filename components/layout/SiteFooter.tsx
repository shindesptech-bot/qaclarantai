/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import './site-chrome.css'
import { LOGIN_URL } from '@/components/home/links'

/* The single shared site footer (Clarant design), used on every public page.
   Links point at the site's real routes so every destination works. */

const PRODUCT = [
  { label: 'Features', href: '/#product' },
  { label: 'Meeting prep', href: '/#meetings' },
  { label: 'How it works', href: '/#how' },
  { label: 'Integrations', href: '/#integrations' },
]

export default function SiteFooter() {
  return (
    <div className="clarant-chrome">
      <footer>
        <div className="f-in">
          <div className="fgrid">
            <div>
              <Link className="brand" href="/" aria-label="Clarant home">
                <img src="/assets/home/clarant-mark-176.png" alt="" width={17} height={26} />Clarant
              </Link>
              <p className="f-tag">The AI chief of staff for business leaders.</p>
            </div>
            <div>
              <h2>Product</h2>
              <ul>
                {PRODUCT.map((l) => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}
                <li><Link href="/pricing">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h2>Company</h2>
              <ul>
                <li><a href={LOGIN_URL}>About</a></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/docs">Docs</Link></li>
                <li><a href="mailto:support@clarant.ai">Contact</a></li>
              </ul>
            </div>
            <div>
              <h2>Trust</h2>
              <ul>
                <li><Link href="/security">Security</Link></li>
                <li><Link href="/privacy-policy">Privacy</Link></li>
                <li><Link href="/terms-of-service">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="fbase">
            <span>© 2026 Clarant</span>
            <span>
              <Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/terms-of-service">Terms of Service</Link>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
