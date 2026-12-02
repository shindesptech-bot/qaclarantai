import type { Metadata } from 'next'
import '@/components/home/home.css'
import HomeMotion from '@/components/home/HomeMotion'
import SiteHeader from '@/components/layout/SiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import PricingSections from '@/components/pricing/PricingSections'

export const metadata: Metadata = {
  title: 'Pricing | Clarant',
  description:
    'Clarant pricing: a 14-day free trial, Pro at $99 a month for 40,000 credits, and Enterprise for the whole leadership team.',
  alternates: { canonical: '/pricing' },
}

// Separate pricing page (its own /pricing URL), matching the design reference pricing.html.
// Shares the Clarant design system via the scoped .clarant-pricing styles in home.css.
export default function PricingPage() {
  return (
    <>
      <SiteHeader active="/pricing" />
      <HomeMotion rootClassName="clarant-pricing">
        <a className="skip" href="#main">Skip to content</a>
        <main id="main">
          <div className="frame" id="top">
            <PricingSections />
          </div>
        </main>
      </HomeMotion>
      <SiteFooter />
    </>
  )
}
