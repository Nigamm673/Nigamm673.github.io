import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-start justify-center px-5 pt-24">
      <p className="font-mono text-sm text-clay-ink">404</p>
      <h1 className="mt-4 text-5xl font-medium md:text-6xl">This page isn’t in the notebook.</h1>
      <p className="mt-4 text-lg text-ink-muted">The link may be mistyped, or the page may have moved.</p>
      <Link to="/" className="mt-8 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:bg-clay hover:text-on-clay">Back to the homepage</Link>
    </section>
  )
}
