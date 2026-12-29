
import {
  ArrowUpRight,
  MessageSquare,
  GraduationCap,
} from 'lucide-react'

import Reveal from '../components/Reveal'

const projects = [
  {
    number: '01',
    name: 'Talk2Me',
    category: 'REAL-TIME COMMUNICATION',
    tagline: 'Real-time chat and room management application.',
    description:
      'A real-time messaging platform built around room-based communication, access control, and persistent room membership.',
    caseStudyHref: '#talk2me-case-study',
    icon: MessageSquare,
    technologies: [
      'Java',
      'Spring Boot',
      'WebSockets',
      'STOMP',
      'SockJS',
      'JPA',
      'Hibernate',
      'Docker',
    ],
    highlights: [
      'Implemented real-time messaging with persisted and broadcast room join and leave events.',
      'Built public and private rooms with room-code validation and rotatable join codes.',
      'Introduced unique room keys to prevent collisions between hosts.',
      'Implemented unread badges and per-room read tracking.',
      'Handled room membership and prevented orphaned rooms through backend validation.',
    ],
  },
  {
    number: '02',
    name: 'LAERVIK',
    category: 'FULL-STACK APPLICATION',
    tagline: 'A learning management and certification platform.',
    description:
      'A full-stack LMS connecting students, tutors, and administrators through structured learning workflows.',
    caseStudyHref: '#laervik-case-study',
    icon: GraduationCap,
    technologies: [
      'Java 17',
      'Spring Boot',
      'React',
      'MySQL',
      'Spring Security',
      'JWT',
      'Gemini API',
    ],
    highlights: [
      'Implemented student, tutor, and admin roles with secure access control.',
      'Built course enrollment, study materials, quizzes, and assignments.',
      'Integrated Gemini API for written-answer evaluation and quiz-question drafting from PDFs.',
      'Implemented progress tracking and prerequisite-based module unlocking.',
      'Developed certificates with public verification links.',
    ],
  },
]

function ProjectCard({ project }) {
  const Icon = project.icon

  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--accent)]">

      {/* Project header */}
      <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-5 md:px-8">
        <div className="flex items-center gap-3">
          <Icon
            size={21}
            strokeWidth={1.5}
            className="text-[var(--accent)]"
          />

          <span className="font-mono text-xs tracking-wide text-[var(--muted)]">
            {project.category}
          </span>
        </div>

        <span className="font-mono text-xs text-[var(--muted)]">
          {project.number} / 02
        </span>
      </div>

      {/* Project introduction */}
      <div className="p-6 md:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
          <div>
            <h3 className="text-3xl font-bold tracking-tight md:text-4xl">
              {project.name}
              <span className="text-[var(--accent)]">.</span>
            </h3>

            <p className="mt-3 text-lg text-[var(--foreground)]">
              {project.tagline}
            </p>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              {project.description}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)] md:flex"
          >
            <ArrowUpRight size={22} />
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-8">
          <p className="mb-4 font-mono text-xs text-[var(--muted)]">
            TECHNOLOGIES
          </p>

          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-[var(--border)] px-3 py-2 font-mono text-xs"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {/* Engineering highlights */}
        <div className="mt-9 border-t border-[var(--border)] pt-7">
          <p className="mb-5 font-mono text-xs text-[var(--accent)]">
            ENGINEERING HIGHLIGHTS
          </p>

          <ul className="space-y-4">
            {project.highlights.map((highlight, index) => (
              <li
                key={index}
                className="flex gap-3 text-sm leading-7 text-[var(--muted)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 text-[var(--accent)]"
                >
                  ↳
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Case study link */}
        <div className="mt-8 border-t border-[var(--border)] pt-6">
          <a
            href={project.caseStudyHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
          >
            Explore engineering case study
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  )
}

function Projects() {
  return (
    <section
      id="projects"
      className="border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-28 lg:px-8">

        {/* Section introduction */}
        <Reveal>
          <p className="mb-4 font-mono text-sm text-[var(--accent)]">
            03 / SELECTED WORK
          </p>

          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-xl text-4xl font-bold tracking-tight md:text-5xl">
              Things I've
              <span className="text-[var(--accent)]"> built.</span>
            </h2>

            <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
              Practical applications where I've worked on
              backend architecture, application logic,
              security, and full-stack development.
            </p>
          </div>
        </Reveal>

        {/* Animated project cards */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <Reveal
              key={project.number}
              delay={index * 0.15}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
