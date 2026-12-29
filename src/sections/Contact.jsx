
import {
  Mail,
  ArrowUpRight,
  Copy,
} from 'lucide-react'

import Reveal from '../components/Reveal'

const contactLinks = [
  {
    label: 'GitHub',
    value: 'github.com/AyushVishwakarma0410',
    href: 'https://github.com/AyushVishwakarma0410',
  },
  {
    label: 'LinkedIn',
    value: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/ayush-vishwakarma-935312341/',
  },
]

function Contact() {
  const email = 'vish.ayush0410@gmail.com'

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      alert('Email copied to clipboard!')
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <Reveal>
          <div className="mb-12">
            <p className="mb-3 font-mono text-sm tracking-wider text-[var(--accent)]">
              07 / CONTACT
            </p>

            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
              Let's build something meaningful.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
              I'm always open to discussing software engineering
              opportunities, interesting projects, and ideas worth building.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-2">

          {/* Main contact card */}
          <Reveal>
            <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 md:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--accent)]">
                <Mail size={23} />
              </div>

              <h3 className="mt-7 font-heading text-2xl font-semibold">
                Get in touch
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Have an opportunity or want to collaborate?
                Feel free to reach out through email.
              </p>

              <a
                href={`mailto:${email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-80"
              >
                Send me an email
                <ArrowUpRight size={17} />
              </a>

              <button
                onClick={copyEmail}
                className="mt-5 flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
              >
                <Copy size={15} />
                Copy email address
              </button>
            </div>
          </Reveal>

          {/* Social links and current focus */}
          <div className="flex flex-col gap-4">

            {contactLinks.map((link, index) => (
              <Reveal
                key={link.label}
                delay={index * 0.12}
              >
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:border-[var(--accent)]"
                >
                  <div>
                    <p className="text-sm text-[var(--muted)]">
                      {link.label}
                    </p>

                    <p className="mt-2 font-medium">
                      {link.value}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
                  />
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="rounded-2xl border border-[var(--border)] p-6">
                <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                  CURRENT FOCUS
                </p>

                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  Software Engineering · Backend Development ·
                  Data Structures & Algorithms
                </p>
              </div>
            </Reveal>

          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
