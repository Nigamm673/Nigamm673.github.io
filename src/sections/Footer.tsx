import { profile } from '../content/profile'

const commit = import.meta.env.VITE_COMMIT as string | undefined

export function Footer() {
  return (
    <footer className="border-t border-on-panel/10 bg-panel text-on-panel/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. Designed and built with AI-assisted development.</p>
        <p className="font-mono text-xs">
          React · TypeScript · Tailwind · Nginx in Docker · GitHub Pages
          {/* Set automatically by the GitHub Actions build: proves which commit is live */}
          {commit && <span className="ml-2 text-on-panel/40" title="Commit this version was built from">· build {commit.slice(0, 7)}</span>}
        </p>
      </div>
    </footer>
  )
}
