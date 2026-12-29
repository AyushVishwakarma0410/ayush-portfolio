
import { ArrowUp, ArrowUpRight } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-[var(--border)] px-6 py-8 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

        {/* Brand */}
        <div>
          <a href="#home" className="font-heading text-xl font-bold">
            AV<span className="text-[var(--accent)]">.</span>
          </a>

          <p className="mt-2 text-xs text-[var(--muted)]">
            Building, learning, and improving every day.
          </p>
        </div>

        {/* Social links */}
        <div className="flex flex-wrap items-center gap-5 text-sm text-[var(--muted)]">
          <a
            href="https://github.com/AyushVishwakarma0410"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            GitHub
          </a>

          <a
            href="https://leetcode.com/u/Ayushvishwakarma2004/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            LeetCode
          </a>

          <a
            href="https://codeforces.com/profile/AyushVishwakarma"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            Codeforces
          </a>
        </div>

        {/* Back to top */}
        <a
          href="#home"
          className="flex w-fit items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
        >
          Back to top
          <ArrowUp size={16} />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[var(--border)] pt-6">
        <p className="text-center text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} Ayush Vishwakarma. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
