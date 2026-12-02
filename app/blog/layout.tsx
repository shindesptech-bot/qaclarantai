import type { ReactNode } from 'react'
import './blog.css'
// Homepage brand colour + button styling, so Blog matches the new homepage design.
import '@/components/layout/brand-skin.css'

export default function BlogLayout({ children }: { children: ReactNode }) {
  return <div className="brand-blue">{children}</div>
}
