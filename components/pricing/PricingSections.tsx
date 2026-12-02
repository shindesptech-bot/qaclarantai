/* eslint-disable @next/next/no-img-element */
import { CALENDLY_URL, LOGIN_URL } from '@/components/home/links'

/* The pricing page sections, ported from the v5 reference pricing.html:
   header, plans, apps-on-every-plan, credits, testimonial, FAQ, close.
   Buttons point at the site's real sign-in / demo destinations. */

const L = (f: string) => `/assets/home/logos/${f}`
const MARK = '/assets/home/clarant-mark-176.png'

function PlanCheck() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

const APPS: { file: string; name: string }[] = [
  { file: 'gmail.svg', name: 'Gmail' },
  { file: 'outlook.svg', name: 'Outlook' },
  { file: 'slack.svg', name: 'Slack' },
  { file: 'teams.svg', name: 'Teams' },
  { file: 'fathom.png', name: 'Fathom' },
  { file: 'fireflies.png', name: 'Fireflies' },
  { file: 'granola.svg', name: 'Granola' },
  { file: 'meetgeek.png', name: 'MeetGeek' },
  { file: 'salesforce.svg', name: 'Salesforce' },
  { file: 'hubspot.svg', name: 'HubSpot' },
  { file: 'gohighlevel.png', name: 'GoHighLevel' },
  { file: 'clickup.svg', name: 'ClickUp' },
  { file: 'asana.svg', name: 'Asana' },
  { file: 'monday.svg', name: 'Monday.com' },
]

const PRICING_FAQS: { q: string; a: React.ReactNode }[] = [
  { q: 'How does the free trial work?', a: <>You get 14 days with every app and every feature in Free. A credit card is required to start. On day 15 it continues as Pro at $99 a month, with 40,000 credits. Cancel before then and you won’t be charged.</> },
  { q: 'Why do you need a card for the trial?', a: <>So Clarant keeps working without a gap when your trial ends. You aren’t charged during the 14 days, and you can cancel any time before.</> },
  { q: 'What is a credit?', a: <>A credit is a unit of work Clarant does for you. Reading your tools is free; answering questions, preparing briefs and drafting follow-ups use credits. See <a href="#credits">what 40,000 credits covers</a>.</> },
  { q: 'What happens if I run out of credits?', a: <>You can top up at any time and keep going. If you don’t, Clarant keeps your list up to date and pauses drafting until your credits refresh.</> },
  { q: 'Do I need Slack or Teams?', a: <>No. Clarant works in Slack, Teams, and the iOS and Android apps. Use whichever you already have.</> },
  { q: 'Is my data safe?', a: <>Clarant has completed a SOC 2 Type II audit, and the report is available under NDA. Your data is encrypted in transit and at rest, and it is never used to train AI models. Nothing goes out in your name without your approval.</> },
  { q: 'What happens if I cancel?', a: <>You keep access until the end of your billing period. Your data is deleted within 30 days.</> },
  { q: 'Can my whole leadership team use it?', a: <>Yes, on Enterprise. Each leader gets everything in Pro, connects their own accounts and keeps their own list, and leaders see what’s slipping across teams. We do the initial setup with you.</> },
]

export default function PricingSections() {
  return (
    <>
      <section className="p-head">
        <h1 className="display">Free for 14 days. Then $99 a month.</h1>
        <p className="lead">You get the full product from day one, with every app included. On day 15 your trial carries on as Pro. Bringing the whole leadership team? That’s Enterprise.</p>
      </section>

      <section className="sec p-plans" id="plans" aria-label="Plans">
        <div className="cells c3 plans">
          <div>
            <div><h3 className="h3">Free <span className="tag tag-mute">14-day trial</span></h3><p className="small">Try everything with your own inbox and calendar.</p></div>
            <div className="price">$0 <small>for 14 days</small><span className="per">Every app and every feature below</span></div>
            <ul>
              <li><PlanCheck /><span>One to-do list that updates itself</span></li>
              <li><PlanCheck /><span>Reminders before anyone has to chase you</span></li>
              <li><PlanCheck /><span>Meeting prep and follow-ups, written for you</span></li>
              <li><PlanCheck /><span>Works in Slack, Teams, and the iOS and Android apps</span></li>
              <li><PlanCheck /><span>Every app included</span></li>
            </ul>
            <a className="btn btn-line" href={LOGIN_URL}>Start free trial</a>
            <p className="fine">Card required to start. Continues as Pro on day 15. Cancel any time.</p>
          </div>
          <div className="pick">
            <div><h3 className="h3">Pro <span className="tag tag-ok">Recommended</span></h3><p className="small">For leaders who run most of their week through Clarant.</p></div>
            <div className="price">$99 <small>per month</small><span className="per">After your 14-day free trial, for 40,000 credits a month</span></div>
            <ul>
              <li><PlanCheck /><span>Everything in Free</span></li>
              <li><PlanCheck /><span><b>40,000 new credits</b> every month</span></li>
              <li><PlanCheck /><span>Top up whenever you need more</span></li>
            </ul>
            <a className="btn btn-primary" href={LOGIN_URL}>Start free trial</a>
            <p className="fine">First 14 days free. <a href="#credits">How credits work</a></p>
          </div>
          <div>
            <div><h3 className="h3">Enterprise</h3><p className="small">For the leadership team.</p></div>
            <div className="price">Custom<span className="per">For your leadership team or the whole company</span></div>
            <ul>
              <li><PlanCheck /><span>Everything in Pro, for everyone</span></li>
              <li><PlanCheck /><span>Leaders see what’s slipping across teams</span></li>
              <li><PlanCheck /><span>SOC 2 Type II, SSO, SCIM and audit logs</span></li>
              <li><PlanCheck /><span>Initial setup included</span></li>
            </ul>
            <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a demo</a>
            <p className="fine">A 20-minute call with our team.</p>
          </div>
        </div>
      </section>

      <section className="sec p-apps" id="apps">
        <div className="sec-head">
          <h2 className="h2">Every app, on every plan.</h2>
          <p className="lead">Connect your inbox first, then add chat, notetakers, CRM and project tools. Clarant reaches you in Slack, Teams, and the iOS and Android apps.</p>
        </div>
        <ul className="apps">
          {APPS.map((a) => (
            <li key={a.name}><img src={L(a.file)} alt="" width={20} height={20} loading="lazy" />{a.name}</li>
          ))}
        </ul>
      </section>

      <section className="sec" id="credits">
        <div className="sec-head">
          <h2 className="h2">What 40,000 credits covers.</h2>
          <p className="lead">Clarant uses credits when it does work for you. Reading your tools and keeping your list current is free. Rough numbers from our own use.</p>
        </div>
        <div className="cells c3 credits">
          <div>
            <p className="num">~X</p>
            <h3 className="h3">A question you ask</h3>
            <p className="small">“What did we promise Northwind?” answered from your email, meetings and CRM.</p>
          </div>
          <div>
            <p className="num">~X</p>
            <h3 className="h3">A meeting brief or morning list</h3>
            <p className="small">Who’s in the room, what’s open with them and what you promised last time.</p>
          </div>
          <div>
            <p className="num">40,000</p>
            <h3 className="h3">A month on Pro</h3>
            <p className="small">A daily morning list, every meeting prepped and about X questions. Top up any time if you need more.</p>
          </div>
        </div>
      </section>

      <section className="sec p-quote" aria-label="What a customer says">
        <div className="cells quotes">
          <figure className="big">
            <blockquote>“I used to find out about slipping work in the board meeting. Now I hear about it the day it starts, with the nudge to the owner already drafted.”</blockquote>
            <figcaption className="by"><span className="av" aria-hidden="true">RA</span><span><b>Renée Abara</b><span>Co-founder and CEO, Quillfield · 85 people</span></span></figcaption>
          </figure>
        </div>
      </section>

      <section className="sec" id="faq">
        <div className="faq">
          <div>
            <h2 className="h2">Things worth knowing.</h2>
            <p className="lead">Something else? <a href="mailto:support@clarant.ai">Talk to a person</a>.</p>
          </div>
          <div>
            {PRICING_FAQS.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark close" id="start">
        <img src={MARK} alt="" width={25} height={40} />
        <h2 className="h2">See what needs you before your next meeting.</h2>
        <p className="lead">Start free today. Your first 14 days cost nothing.</p>
        <div className="actions">
          <a className="btn btn-primary" href={LOGIN_URL}>Start free trial</a>
          <a className="btn btn-line" href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Book a demo</a>
        </div>
      </section>
    </>
  )
}
