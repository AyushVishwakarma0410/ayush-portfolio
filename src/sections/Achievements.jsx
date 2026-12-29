
import {
  Trophy,
  Presentation,
  Award,
  GraduationCap,
} from 'lucide-react'

import Reveal from '../components/Reveal'

const achievements = [
  {
    icon: Trophy,
    category: 'HACKATHON',
    title: 'Smart India Hackathon 2024',
    role: 'Infrastructure & Security Specialist',
    description:
      'Worked on IIS web-server deployment, local device routing, and dynamic IP allocation as part of the hackathon team.',
  },
  {
    icon: Presentation,
    category: 'HACKATHON',
    title: 'Smart India Hackathon 2023',
    role: 'Frontend & UI/UX Developer',
    description:
      'Contributed to mobile application UI/UX design using Figma and developed a Flutter prototype.',
  },
  {
    icon: GraduationCap,
    category: 'RESEARCH',
    title: 'AI & Data Science Conference',
    role: 'Research Paper Author & Presenter',
    description:
      'Authored and presented a research paper on Generative Adversarial Networks (GANs) at an international conference in 2024.',
  },
]

const certifications = [
  'Infosys — Java',
  'Infosys — DBMS',
  'Infosys — Python',
  'SmartBridge & AICTE — Salesforce Agentblazer Champion',
  'AWS Cloud',
]

function AchievementCard({ achievement }) {
  const Icon = achievement.icon

  return (
    <article className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]">
      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--accent)]">
          <Icon size={21} />
        </div>

        <span className="font-mono text-xs tracking-wider text-[var(--muted)]">
          {achievement.category}
        </span>
      </div>

      <h3 className="mt-6 font-heading text-xl font-semibold">
        {achievement.title}
      </h3>

      <p className="mt-2 text-sm font-medium text-[var(--accent)]">
        {achievement.role}
      </p>

      <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
        {achievement.description}
      </p>
    </article>
  )
}

function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <Reveal>
          <div className="mb-12">
            <p className="mb-3 font-mono text-sm tracking-wider text-[var(--accent)]">
              06 / ACHIEVEMENTS
            </p>

            <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
              Milestones & recognition.
            </h2>

            <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
              Experiences beyond everyday development that have
              contributed to my technical growth and learning.
            </p>
          </div>
        </Reveal>

        {/* Achievement cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => (
            <Reveal
              key={achievement.title}
              delay={index * 0.15}
            >
              <AchievementCard achievement={achievement} />
            </Reveal>
          ))}
        </div>

        {/* Certifications */}
        <Reveal delay={0.2}>
          <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--accent)]">
                <Award size={20} />
              </div>

              <div>
                <h3 className="font-heading text-xl font-semibold">
                  Certifications & learning
                </h3>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  Continuous learning across software development and cloud technologies.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {certifications.map((certification) => (
                <span
                  key={certification}
                  className="rounded-full border border-[var(--border)] bg-[var(--background)] px-4 py-2 text-sm text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
                >
                  {certification}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  )
}

export default Achievements
