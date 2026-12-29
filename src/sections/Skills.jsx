
import {
  Code2,
  Server,
  Database,
  Layout,
  Wrench,
  BrainCircuit,
} from 'lucide-react'

import Reveal from '../components/Reveal'

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    description: 'Languages used for application development and problem-solving.',
    icon: Code2,
    skills: ['Java', 'JavaScript', 'SQL'],
  },
  {
    number: '02',
    title: 'Backend Development',
    description: 'Building APIs, application logic, and real-time communication.',
    icon: Server,
    skills: [
      'Spring Boot',
      'REST APIs',
      'Spring Security',
      'JWT',
      'WebSockets',
      'STOMP',
      'SockJS',
    ],
  },
  {
    number: '03',
    title: 'Database & Persistence',
    description: 'Relational data management and persistence technologies.',
    icon: Database,
    skills: [
      'MySQL',
      'Spring Data JPA',
      'Hibernate',
      'JDBC',
    ],
  },
  {
    number: '04',
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    icon: Layout,
    skills: [
      'React.js',
      'Tailwind CSS',
      'HTML',
      'CSS',
    ],
  },
  {
    number: '05',
    title: 'Tools & Workflow',
    description: 'Development tools and application documentation.',
    icon: Wrench,
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Maven',
      'Swagger',
      'Vite',
    ],
  },
  {
    number: '06',
    title: 'AI Integration',
    description: 'Integrating generative AI capabilities into applications.',
    icon: BrainCircuit,
    skills: ['Gemini API'],
  },
]

function Skills() {
  return (
    
<section
  id="skills"
  className="border-t border-[var(--border)]"
>
  <div className="mx-auto max-w-6xl px-6 py-28 lg:px-8">

    <Reveal>
      <p className="mb-4 font-mono text-sm text-[var(--accent)]">
        02 / TECHNICAL EXPERTISE
      </p>

      <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 className="max-w-xl text-4xl font-bold tracking-tight md:text-5xl">
          Technologies I use to
          <span className="text-[var(--accent)]">
            {' '}build things.
          </span>
        </h2>

        <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
          A collection of technologies and tools I've
          worked with while building software projects.
        </p>
      </div>
    </Reveal>

    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

      {skillGroups.map((group, index) => {
        const Icon = group.icon

        return (
          <Reveal
            key={group.number}
            delay={index * 0.12}
          >
            <article
              className="group h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
            >
              <div className="mb-7 flex items-center justify-between">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {group.number}
                </span>

                <Icon
                  size={21}
                  strokeWidth={1.5}
                  className="text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]"
                />
              </div>

              <h3 className="text-lg font-semibold">
                {group.title}
              </h3>

              <p className="mt-2 min-h-12 text-sm leading-6 text-[var(--muted)]">
                {group.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[var(--border)] px-3 py-2 font-mono text-xs text-[var(--foreground)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        )
      })}

    </div>
  </div>
</section>

  )
}

export default Skills
