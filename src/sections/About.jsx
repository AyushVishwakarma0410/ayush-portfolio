import Reveal from '../components/Reveal'
const highlights = [
  {
    number: '01',
    title: 'Backend Engineering',
    description:
      'Building REST APIs, authentication systems, and real-time applications with Java and Spring Boot.',
  },
  {
    number: '02',
    title: 'Full-Stack Development',
    description:
      'Turning application ideas into functional products using React, Spring Boot, and MySQL.',
  },
  {
    number: '03',
    title: 'Problem Solving',
    description:
      'Strengthening algorithmic thinking through data structures, algorithms, and competitive programming.',
  },
]

function About() {
  return (
    <Reveal>
    <section
      id="about"
      className="border-t border-[var(--border)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-28 lg:px-8">

        <p className="mb-4 font-mono text-sm text-[var(--accent)]">
          01 / ABOUT ME
        </p>

        <div className="grid gap-16 lg:grid-cols-2">

          <div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Engineering ideas into
              <span className="text-[var(--accent)]">
                {' '}working software.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-base leading-8 text-[var(--muted)]">

              <p>
                I'm Ayush Vishwakarma, a software engineer
                with an academic background in Artificial
                Intelligence and Machine Learning.
              </p>

              <p>
                My primary focus is backend development,
                particularly Java and Spring Boot. I enjoy
                building applications that involve API design,
                database management, authentication, and
                real-time communication.
              </p>

              <p>
                Beyond development, I actively work on
                strengthening my problem-solving skills
                through data structures and algorithms.
                I believe good engineering comes from
                understanding problems before writing code.
              </p>

            </div>
          </div>

          <div className="space-y-5">

            {highlights.map((item) => (
              <article
                key={item.number}
                className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent)]"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono text-sm text-[var(--accent)]">
                    {item.number}
                  </span>

                  <span className="text-[var(--muted)] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </div>

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </article>
            ))}

          </div>

        </div>
      </div>
    </section>
    </Reveal>
  )
}

export default About
