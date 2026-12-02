'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { initHomeMotion } from './motion'

/* Wraps a Clarant page in its scoped root (.clarant-home / .clarant-pricing) and starts the
   scripted parts once it is on the page. On the pricing page only the mobile menu runs; the
   hero / flow / prep pieces no-op because their anchor elements are absent. */
export default function HomeMotion({ children, rootClassName = 'clarant-home' }: { children: ReactNode; rootClassName?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    return initHomeMotion(ref.current)
  }, [])

  return (
    <div className={rootClassName} ref={ref}>
      {children}
    </div>
  )
}
