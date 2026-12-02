'use client'

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react'
import Link from 'next/link'
import './site-chrome.css'
import { LOGIN_URL } from '@/components/home/links'

/* The single shared site header, used on every public page (home, pricing, use-cases,
   blog, ...). Same Clarant design as the homepage header. Five menu items:

     Product -> /#product   Features -> /#features   Use Cases -> /use-cases
     Pricing -> /pricing     Blog     -> /blog

   Homepage-section links use root-relative "/#id" so they resolve (navigate home,
   then scroll) from ANY page. Pricing always opens the separate /pricing page.
   The FAQ page/section (/#faq) still exists; it's just no longer a header nav item. */

type NavItem = { label: string; href: string; route?: boolean }

const NAV: NavItem[] = [
  { label: 'Product', href: '/#product' },
  { label: 'Features', href: '/#features' },
  { label: 'Use Cases', href: '/use-cases', route: true },
  { label: 'Pricing', href: '/pricing', route: true },
  { label: 'Blog', href: '/blog', route: true },
]

function navLinks(active: string | undefined, onClick?: () => void) {
  return NAV.map((l) => {
    const current = active && l.href === active ? 'page' : undefined
    const props = { 'aria-current': current as 'page' | undefined, onClick }
    return l.route
      ? <Link key={l.label} href={l.href} {...props}>{l.label}</Link>
      : <a key={l.label} href={l.href} {...props}>{l.label}</a>
  })
}

/* `active` highlights the current page (e.g. "/pricing"); omit on the homepage. */
export default function SiteHeader({ active }: { active?: string } = {}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close on Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="clarant-chrome">
      <header className="nav">
        <div className="nav-in">
          <Link className="brand" href="/" aria-label="Clarant home">
            <img src="/assets/home/clarant-mark-176.png" alt="" width={17} height={26} />Clarant
          </Link>
          <nav className="nav-links" aria-label="Primary">{navLinks(active)}</nav>
          <div className="nav-cta">
            <a className="signin" href={LOGIN_URL}>Sign in</a>
            <a className="btn btn-primary btn-sm" href={LOGIN_URL}>Start free trial</a>
            <button
              className="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="mnav"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="sr">Menu</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
                <path className="i-menu" d="M4 7h16M4 12h16M4 17h16" />
                <path className="i-close" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
        </div>
        <nav className="mnav" id="mnav" aria-label="Mobile" hidden={!open}>
          {navLinks(active, close)}
          <a href={LOGIN_URL} onClick={close}>Sign in</a>
        </nav>
      </header>
    </div>
  )
}
