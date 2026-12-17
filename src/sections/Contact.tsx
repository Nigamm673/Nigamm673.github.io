import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import { profile } from '../content/profile'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { Reveal } from '../components/Reveal'

export function Contact() {
  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail size={20} aria-hidden="true" /> },
    { label: 'LinkedIn', value: 'Nigam Siddiqui', href: profile.links.linkedin, icon: <LinkedinIcon size={20} /> },
    { label: 'GitHub', value: '@Nigamm673', href: profile.links.github, icon: <GithubIcon size={20} /> },
  ]
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-panel text-on-panel">
      <div className="paper-grain absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <p className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.18em] text-on-panel/50">
            <span className="text-clay">§08</span><span className="h-px w-10 bg-on-panel/20" aria-hidden="true" />Contact
          </p>
          <h2 id="contact-title" className="mt-6 max-w-4xl text-5xl leading-[1.02] font-medium md:text-7xl">
            Let’s talk about <em className="font-light text-clay">AI, ML</em> or an internship.
          </h2>
          <p className="mt-6 max-w-xl text-lg text-on-panel/70">
            {profile.objective} I’m always happy to connect with people working in, or learning about, machine learning.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_1fr_1fr]">
          {links.map((l, i) => (
            <Reveal as="li" key={l.label} delay={i * 0.06}>
              <a
                href={l.href}
                {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full items-center gap-4 rounded-2xl border border-on-panel/15 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-clay hover:bg-on-panel/5"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-on-panel/10 text-on-panel transition-colors group-hover:bg-clay group-hover:text-on-clay">{l.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-on-panel/50">{l.label}</span>
                  <span className="block break-all text-on-panel">{l.value}</span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-on-panel/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-clay" aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 flex items-center gap-2 text-on-panel/60"><MapPin size={16} aria-hidden="true" /> {profile.location}</p>
      </div>
    </section>
  )
}
