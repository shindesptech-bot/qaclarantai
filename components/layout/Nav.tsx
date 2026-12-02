import SiteHeader from './SiteHeader'

/* The marketing nav is now the single shared SiteHeader (same Clarant header as the
   homepage). This thin wrapper keeps every existing `<Nav />` / `<Nav basePath="/" />`
   call site working; basePath is no longer needed (links are already root-relative). */
export default function Nav(_props: { basePath?: string } = {}) {
  return <SiteHeader />
}
