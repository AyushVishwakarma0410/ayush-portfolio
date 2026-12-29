
import {
  ArrowUpRight,
  Code2,
  Trophy,
  Target,
  Flame,
} from 'lucide-react'

import Reveal from '../components/Reveal'

const platforms = [
  {
    name: 'LeetCode',
    handle: 'Ayushvishwakarma2004',
    description: 'Algorithmic problem solving and interview preparation.',
    metric: '283',
    metricLabel: 'Problems solved',
    secondary: '50 Days Badge · 2026',
    url: 'https://leetcode.com/u/Ayushvishwakarma2004/',
    icon: Code2,
    accent: 'text-amber-400',
  },
  {
    name: 'Codeforces',
    handle: 'AyushVishwakarma',
    description: 'Competitive programming, algorithms and contests.',
    metric: '377',
    metricLabel: 'Contest rating',
    secondary: '35 problems solved · Newbie',
    url: 'https://codeforces.com/profile/AyushVishwakarma',
    icon: Trophy,
    accent: 'text-blue-400',
  },
  {
    name: 'Take U Forward',
    handle: 'needtlearn',
    description: 'Structured DSA practice and topic-wise learning.',
    metric: '44',
    metricLabel: 'Problems solved',
    secondary: '16 active days · 11-day best streak',
    url: 'https://takeuforward.org/profile/needtlearn',
    icon: Target,
    accent: 'text-emerald-400',
  },
  {
    name: 'CodeChef',
    handle: 'ayushvish0410',
    description: 'Contest participation and competitive programming.',
    metric: '1048',
    metricLabel: 'DSA rating',
    secondary: 'Provisional rating · 1 contest',
    url: 'https://www.codechef.com/users/ayushvish0410',
    icon: Flame,
    accent: 'text-orange-400',
  },
]

function PlatformCard({ platform }) {
  const Icon = platform.icon

  return (
    <a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
    >
      <div>
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-hover)]">
            <Icon size={21} className={platform.accent} />
          </div>

          <ArrowUpRight
            size={20}
            className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--accent)]"
          />
        </div>

        <div className="mt-6">
          <h3 className="font-heading text-xl font-semibold">
            {platform.name}
          </h3>

          <p className="mt-1 font-mono text-xs text-[var(--muted)]">
            @{platform.handle}
          </p>

          <p className="mt-4 min-h-12 text-sm leading-6 text-[var(--muted)]">
            {platform.description}
          </p>
        </div>
      </div>

      <div className="mt-7 border-t border-[var(--border)] pt-5">
        <p className="font-heading text-3xl font-bold tracking-tight">
          {platform.metric}
        </p>

        <p className="mt-1 text-sm text-[var(--muted)]">
          {platform.metricLabel}
        </p>

        <p className="mt-4 text-xs text-[var(--muted)]">
          {platform.secondary}
        </p>
      </div>
    </a>
  )
}

function ProblemSolving() {
  return (
    <section
      id="problem-solving"
      className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <Reveal>
          <div className="mb-12">
            <p className="mb-3 font-mono text-sm tracking-wider text-[var(--accent)]">
              05 / PROBLEM SOLVING
            </p>

            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
              Beyond writing code.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
              Consistently sharpening my problem-solving skills through
              data structures, algorithms, and competitive programming.
            </p>
          </div>
        </Reveal>

        {/* Platform cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform, index) => (
            <Reveal
              key={platform.name}
              delay={index * 0.12}
            >
              <PlatformCard platform={platform} />
            </Reveal>
          ))}
        </div>

        {/* Consistency challenge */}
        <Reveal delay={0.2}>
          <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                  2027 / CONSISTENCY CHALLENGE
                </p>

                <h3 className="mt-3 font-heading text-2xl font-semibold">
                  Turning consistency into a habit.
                </h3>

                <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">
                  Starting January 1, 2027, my goal is to build
                  consistent problem-solving activity across all
                  four platforms, one day at a time.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 font-mono text-sm text-[var(--accent)]">
                <Flame size={18} />
                <span>Day 1 starts soon</span>
              </div>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default ProblemSolving
