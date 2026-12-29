
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: 'easeOut',
    },
  },
}

function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100vh-81px)] max-w-6xl items-center px-6 py-24 lg:px-8"
    >
      <motion.div
        className="max-w-4xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={itemVariants}
          className="mb-6 font-mono text-sm tracking-wide text-[var(--accent)]"
        >
          SOFTWARE ENGINEER / JAVA BACKEND DEVELOPER
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
        >
          I build backend systems
          <span className="text-[var(--accent)]"> & </span>
          software that solves real problems.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-8 max-w-2xl text-base leading-8 text-[var(--muted)] md:text-lg"
        >
          I'm Ayush Vishwakarma, a software engineer focused on
          Java, Spring Boot, and backend development.
          I enjoy building real-world applications, designing
          APIs, and solving challenging engineering problems.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-wrap gap-4"
        >
          <a
            href="#projects"
            className="rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#09090b] transition-transform hover:-translate-y-1"
          >
            Explore my work →
          </a>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=vish.ayush0410@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[var(--border)] px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Get in touch
          </a>

          <a
            href="/resume.pdf"
            download="Ayush_Vishwakarma_Resume.pdf"
            className="rounded-lg border border-[var(--border)] px-6 py-3 text-sm font-medium transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Download Resume ↓
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
