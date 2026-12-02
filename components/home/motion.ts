/* Homepage scripted parts, ported from the v5 design reference's inline <script>.
   Four independent pieces, each a no-op if its anchor element is absent:
     1. mobile menu toggle
     2. nav section-in-view highlight
     3. integrations flow loop (data in -> Clarant -> prepared step out)
     4. hero story: one example in four parts (updates arrive, Clarant reads,
        Clarant alerts on desktop/phone/Slack/Teams, you approve)
     5. meeting prep: the brief assembles source by source on scroll
   initHomeMotion returns a cleanup that aborts listeners, disconnects observers
   and clears timers, so it is safe under React's mount/unmount (and strict mode). */

export function initHomeMotion(root: HTMLElement): () => void {
  const ac = new AbortController()
  const sig = { signal: ac.signal } as const
  const observers: IntersectionObserver[] = []
  const timers = new Set<number>()
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

  // tracked setTimeout so pending callbacks are cancelled on cleanup
  const setT = (fn: () => void, ms: number): number => {
    const id = window.setTimeout(() => { timers.delete(id); fn() }, ms)
    timers.add(id)
    return id
  }
  const io = (cb: IntersectionObserverCallback, opts?: IntersectionObserverInit) => {
    const o = new IntersectionObserver(cb, opts)
    observers.push(o)
    return o
  }
  const qa = (sel: string, el: ParentNode = root) => Array.prototype.slice.call(el.querySelectorAll(sel)) as HTMLElement[]

  /* ---------- 1. mobile menu ---------- */
  const btn = root.querySelector<HTMLButtonElement>('.menu-btn')
  const panel = root.querySelector<HTMLElement>('#mnav')
  if (btn && panel) {
    const set = (open: boolean) => { btn.setAttribute('aria-expanded', String(open)); panel.hidden = !open }
    btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'), sig)
    panel.addEventListener('click', (e) => { if ((e.target as HTMLElement).tagName === 'A') set(false) }, sig)
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus() } }, sig)
    document.addEventListener('click', (e) => { if (!panel.hidden && !(e.target as HTMLElement).closest('.nav')) set(false) }, sig)
  }

  /* ---------- 2. nav section-in-view highlight ---------- */
  const links = qa('.nav-links a')
  if (links.length && 'IntersectionObserver' in window) {
    const o = io((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return
        links.forEach((a) => {
          if ((en.target as HTMLElement).id && a.getAttribute('href') === '#' + (en.target as HTMLElement).id) a.setAttribute('aria-current', 'true')
          else a.removeAttribute('aria-current')
        })
      })
    }, { rootMargin: '-45% 0px -50% 0px' })
    qa('main section').forEach((s) => o.observe(s))
  }

  /* ---------- 3. integrations flow loop ---------- */
  const flow = root.querySelector<HTMLElement>('#flow')
  if (flow && !reduce) {
    const EV = [
      { tool: 'slack', name: 'Slack', msg: 'Dana: “Need your OK on Northwind pricing before 3:00.”', out: 0 },
      { tool: 'outlook', name: 'Outlook', msg: 'Northwind renewal call starts in 46 minutes.', out: 1 },
      { tool: 'asana', name: 'Asana', msg: 'Vendor redlines: due yesterday, still open.', out: 2 },
      { tool: 'clickup', name: 'ClickUp', msg: 'Website launch: copy deadline missed.', out: 3 },
      { tool: 'fathom', name: 'Fathom', msg: 'On the Acme call you promised a support contact.', out: 4 },
    ]
    const feed = flow.querySelector('.feed') as HTMLElement
    const fImg = feed.querySelector('img') as HTMLImageElement
    const fB = feed.querySelector('b') as HTMLElement
    const fS = feed.querySelector('span') as HTMLElement
    const wires = flow.querySelectorAll('.wire')
    const core = flow.querySelector('.core') as HTMLElement
    const cap = flow.querySelector('.core-cap') as HTMLElement
    const outs = flow.querySelectorAll<HTMLElement>('.outs li')
    const ctl = flow.querySelector<HTMLButtonElement>('.flow-ctl')
    let n = 0, seen = false, paused = false, busy = false, started = false
    const fire = (w: Element) => { w.classList.remove('go'); void (w as HTMLElement).offsetWidth; w.classList.add('go') }
    const next = () => { if (!busy && seen && !paused && !document.hidden) step() }
    function step() {
      busy = true
      n = (n + 1) % EV.length
      const e = EV[n]
      const tile = flow!.querySelector('[data-tool="' + e.tool + '"]') as HTMLElement
      flow!.querySelectorAll('.tiles .hit').forEach((t) => t.classList.remove('hit'))
      outs.forEach((o) => o.classList.remove('on'))
      feed.classList.add('swap'); cap.classList.add('swap')
      setT(() => {
        tile.classList.add('hit')
        fImg.src = (tile.querySelector('img') as HTMLImageElement).src
        fB.textContent = 'New in ' + e.name; fS.textContent = e.msg
        feed.classList.remove('swap')
      }, 280)
      setT(() => fire(wires[0]), 1100)
      setT(() => { core.classList.remove('busy'); void core.offsetWidth; core.classList.add('busy'); cap.textContent = ['Linked to Dana, Northwind and your 3:00 call', 'Pulled the last call notes and the unsent SSO quote', 'Matched to the handoff you gave Sam', 'Third slip on this project since Oct 27', 'Promise logged against the Acme renewal'][n]; cap.classList.remove('swap') }, 1750)
      setT(() => fire(wires[1]), 2700)
      setT(() => { outs[e.out].classList.add('on'); core.classList.remove('busy') }, 3350)
      setT(() => { busy = false; next() }, 6200)
    }
    if (ctl) {
      ctl.hidden = false
      ctl.addEventListener('click', () => {
        paused = !paused
        if (paused) ctl.setAttribute('data-paused', ''); else ctl.removeAttribute('data-paused')
        ctl.setAttribute('aria-label', paused ? 'Play the example' : 'Pause the example')
        next()
      }, sig)
    }
    document.addEventListener('visibilitychange', next, sig)
    if ('IntersectionObserver' in window) {
      io((en) => {
        seen = en[0].isIntersecting
        if (seen && !started) { started = true; busy = true; setT(() => { busy = false; next() }, 2000) }
        else next()
      }, { threshold: 0.25 }).observe(flow)
    } else { seen = true; setT(next, 2600) }
  }

  /* ---------- 4. hero story ---------- */
  const hs = root.querySelector<HTMLElement>('#hs')
  if (hs) {
    hs.classList.add('live')
    const still = reduce
    const hq = (s: string) => qa(s, hs)
    const hSteps = hq('.hs-step')
    const hBars = hq('.hs-bar b')
    const hCap = hs.querySelector('.hs-cap') as HTMLElement
    const hApps = hq('.hs-apps li')
    const hNotes = hq('.hs-notes li')
    const hCore = hs.querySelector('.core') as HTMLElement
    const hCoreCap = hs.querySelector('.hs-core p') as HTMLElement
    const hChecks = hq('.hs-checks li')
    const hWin = hs.querySelector('.hs-win') as HTMLElement
    const hTitle = hs.querySelector('.hs-t') as HTMLElement
    const hRows = hq('.hs-pri > li')
    const hCur = hs.querySelector('.hs-cur') as HTMLElement
    const hCtl = hs.querySelector<HTMLButtonElement>('#hs-ctl')
    const hReach: HTMLElement[] = ([hs.querySelector('.hs-phone')] as HTMLElement[]).concat(hq('.hs-pings li'))
    const BADGE = [17, 14, 4, 4, 5, 3]
    const CAP = [
      '<b>0</b> updates across six tools since 8:00 AM.',
      'Clarant reads every one, so you don’t have to.',
      'Three need you. The other 44 can wait.',
      'Drafted for you. Nothing goes out until you approve.',
      'It reaches you on desktop, phone, Slack and Teams.',
    ]
    let ci = 0, si = -1, hTimer: number | null = null, auto = !still, frozen = false, dirty = false, hSeen = true, hOver = false
    const nop = () => {}
    const on = (c: string) => hs.classList.add(c)
    const off = (...cs: string[]) => cs.forEach((k) => hs.classList.remove(k))
    const pulse = () => { hCore.classList.remove('busy'); void hCore.offsetWidth; hCore.classList.add('busy') }
    const fill = (k: number, p: number, ms?: number) => { const b = hBars[k]; if (ms) void b.offsetWidth; b.style.transitionDuration = (ms || 0) + 'ms'; b.style.transform = 'scaleX(' + p + ')' }
    const say = (c: number) => { if (hCap.getAttribute('data-c') !== String(c)) { hCap.setAttribute('data-c', String(c)); hCap.innerHTML = CAP[c]; hCap.style.animation = 'none'; void hCap.offsetWidth; hCap.style.animation = '' } }
    const rail = (c: number) => { hSteps.forEach((b, k) => { if (k === c) b.setAttribute('aria-current', 'step'); else { b.removeAttribute('aria-current'); fill(k, k < c ? 1 : 0) } }); say(c) }
    const reach = (k: number) => hReach.forEach((el, j) => el.classList.toggle('in', j < k))
    const badge = (k: number, v: number) => { if (v) (hApps[k].querySelector('b') as HTMLElement).textContent = String(v); hApps[k].classList.toggle('has', v > 0) }
    const arrive = (k: number) => {
      let sum = 0; const t = hCap.querySelector('b'); for (let j = 0; j <= k; j++) sum += BADGE[j]
      hNotes[k].classList.add('in'); badge(k, BADGE[k])
      hApps.forEach((li, j) => li.classList.toggle('hit', j === k))
      if (t) t.textContent = String(sum)
    }
    const left = () => { const n = hRows.filter((r) => !r.classList.contains('sent')).length; hTitle.textContent = n > 1 ? n + ' things need you' : n ? '1 thing needs you' : 'Nothing else needs you' }
    const open = (k: number) => hRows.forEach((r, j) => { r.classList.toggle('open', j === k); (r.querySelector('.hs-row') as HTMLElement).setAttribute('aria-expanded', String(j === k)) })
    const send = (k: number) => { hRows[k].classList.add('sent'); left() }
    const cursorIn = () => {
      if (still) return
      const r = hs.getBoundingClientRect()
      hCur.style.transitionDuration = '0s'; hCur.style.transform = 'translate(' + Math.round(r.width * 0.8) + 'px,' + Math.round(r.height * 0.78) + 'px)'
      void hCur.offsetWidth; hCur.style.transitionDuration = ''; on('cur')
    }
    const cursorTo = (el: HTMLElement, fx: number, fy: number) => {
      if (still) return
      const r = hs.getBoundingClientRect(), b = el.getBoundingClientRect()
      hCur.style.transform = 'translate(' + Math.round(b.left - r.left + b.width * fx - 5) + 'px,' + Math.round(b.top - r.top + b.height * fy - 3) + 'px)'
    }
    const base = (c: number) => {
      off('gather', 'core-on', 'cur', 'press')
      hs.classList.toggle('apps', c < 2); hs.classList.toggle('win', c > 1); hs.classList.toggle('rows', c > 2)
      hNotes.forEach((nn) => nn.classList.toggle('in', c === 1))
      hApps.forEach((li, k) => { li.classList.remove('hit'); badge(k, c === 1 ? BADGE[k] : 0) })
      hChecks.forEach((x) => x.classList.remove('on'))
      hCore.classList.remove('busy'); hCoreCap.textContent = 'Reading 47 updates'
      hRows.forEach((r) => r.classList.remove('sent'))
      open(-1); reach(0); left(); rail(c); fill(c, 0)
      if (c === 1) { const t = hCap.querySelector('b'); if (t) t.textContent = '47' }
    }
    type Beat = [number, () => void]
    const CH: Beat[][] = [[], [], [], []]
    hNotes.forEach((_n, k) => CH[0].push([k ? 420 : 500, () => arrive(k)]))
    CH[0].push([700, () => hApps.forEach((li) => li.classList.remove('hit'))], [1000, nop])
    CH[1].push(
      [300, () => { on('gather'); hApps.forEach((_li, k) => badge(k, 0)) }],
      [380, () => { on('core-on'); pulse() }],
      [800, () => { hChecks[0].classList.add('on'); pulse() }],
      [750, () => { hChecks[1].classList.add('on'); pulse() }],
      [750, () => { hChecks[2].classList.add('on'); hCoreCap.textContent = '47 read. 3 need you.' }],
      [1500, nop])
    CH[2].push(
      [400, () => on('rows')],
      [1900, () => { say(4); reach(1) }],
      [650, () => reach(2)],
      [550, () => reach(3)],
      [2600, nop])
    CH[3].push(
      [350, () => open(0)],
      [650, cursorIn],
      [150, () => cursorTo(hRows[0].querySelector('.go') as HTMLElement, 0.62, 0.5)],
      [1150, () => on('press')],
      [220, () => { off('press'); send(0) }],
      [1400, () => cursorTo(hRows[1].querySelector('.hs-row') as HTMLElement, 0.55, 0.62)],
      [1100, () => on('press')],
      [200, () => { off('press'); open(1) }],
      [700, () => off('cur')],
      [4200, nop])
    const SUM = CH.map((S) => { let t = 0; return S.map((s) => (t += s[0])) })
    const hHold = () => {
      if (hTimer == null) return
      clearTimeout(hTimer); timers.delete(hTimer); hTimer = null
      const m = /\(([^,]+)/.exec(getComputedStyle(hBars[ci]).transform)
      if (m) fill(ci, parseFloat(m[1]))
    }
    function hRun() {
      if (hTimer != null || frozen || !hSeen || document.hidden) return
      const S = CH[ci], d = si < 0 ? (ci < 2 ? 450 : 0) : si < S.length ? S[si][0] : -1
      if (d < 0) { if (auto && !(hOver && ci > 1)) hGo((ci + 1) % CH.length); return }
      if (si >= 0) fill(ci, SUM[ci][si] / SUM[ci][S.length - 1], d)
      const id = window.setTimeout(() => { timers.delete(id); hTimer = null; if (si < 0) base(ci); else S[si][1](); si++; hRun() }, d)
      timers.add(id); hTimer = id
    }
    function hGo(c: number) {
      hHold(); ci = c; si = -1
      if (still) { base(c); CH[c].forEach((s) => s[1]()); si = CH[c].length; fill(c, 1); return }
      if (c < 2) off('win', 'cur', 'press')
      hRun()
    }
    const ctlState = () => {
      const playing = auto && !frozen
      if (!hCtl) return
      if (playing) hCtl.removeAttribute('data-paused'); else hCtl.setAttribute('data-paused', '')
      hCtl.setAttribute('aria-label', playing ? 'Pause the example' : 'Play the example')
    }
    const take = (c: number) => { auto = false; frozen = true; dirty = true; hHold(); off('cur', 'press'); on('win'); on('rows'); reach(0); rail(c); fill(c, 1); ctlState() }
    const rail0 = hs.querySelector('.hs-rail') as HTMLElement
    if (rail0) rail0.hidden = false
    hSteps.forEach((b, k) => b.addEventListener('click', () => { auto = false; frozen = false; dirty = false; ctlState(); hGo(k); rail(k); fill(k, 0) }, sig))
    hRows.forEach((r, k) => {
      const row = r.querySelector('.hs-row') as HTMLElement
      row.addEventListener('click', () => { const was = r.classList.contains('open'); take(2); open(was ? -1 : k) }, sig)
      ;(r.querySelector('.go') as HTMLElement).addEventListener('click', () => { take(3); send(k); row.focus() }, sig)
    })
    hWin.addEventListener('pointerenter', (e) => { if ((e as PointerEvent).pointerType === 'mouse') hOver = true }, sig)
    hWin.addEventListener('pointerleave', () => { hOver = false; hRun() }, sig)
    hWin.addEventListener('focusin', () => { hOver = true }, sig)
    hWin.addEventListener('focusout', () => { hOver = false; hRun() }, sig)
    if (!still) {
      if (hCtl) {
        hCtl.hidden = false
        hCtl.addEventListener('click', () => {
          if (auto && !frozen) { frozen = true; hHold() }
          else { auto = true; frozen = false; if (dirty) { dirty = false; hGo(0) } else hRun() }
          ctlState()
        }, sig)
      }
      document.addEventListener('visibilitychange', () => { if (document.hidden) hHold(); else hRun() }, sig)
      if ('IntersectionObserver' in window) {
        io((en) => { hSeen = en[0].isIntersecting; if (hSeen) hRun(); else hHold() }, { threshold: 0.2 }).observe(hs)
      }
    }
    rail(still ? 2 : 0)
    hGo(still ? 2 : 0)
  }

  /* ---------- 5. meeting prep ---------- */
  const prep = root.querySelector<HTMLElement>('#prep')
  if (prep) {
    prep.classList.add('wait')
    const rows = prep.querySelectorAll<HTMLElement>('.bw-row,.bw-f')
    const stat = prep.querySelector('#prep-status') as HTMLElement | null
    const stTxt = stat?.querySelector('.st') as HTMLElement | null
    const done = () => { rows.forEach((r) => r.classList.add('in')); stat?.classList.add('done'); if (stTxt) stTxt.textContent = 'Ready at 2:50 PM' }
    if (reduce || !('IntersectionObserver' in window)) { prep.classList.remove('wait'); done() }
    else {
      if (stTxt) stTxt.textContent = 'Preparing brief'
      const briefWin = prep.querySelector('.brief-win')
      if (briefWin) {
        const o = io((en) => {
          if (!en[0].isIntersecting) return
          o.disconnect()
          rows.forEach((r, k) => setT(() => r.classList.add('in'), 300 + k * 260))
          setT(done, 300 + rows.length * 260)
        }, { threshold: 0, rootMargin: '0px 0px -15% 0px' })
        o.observe(briefWin)
      }
    }
  }

  return () => {
    ac.abort()
    observers.forEach((o) => o.disconnect())
    timers.forEach((t) => clearTimeout(t))
    timers.clear()
  }
}
