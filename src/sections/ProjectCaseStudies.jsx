import Reveal from '../components/Reveal'


const talk2meStack = [
  'Java',
  'Spring Boot',
  'Spring Data JPA',
  'Hibernate',
  'WebSocket',
  'STOMP',
  'SockJS',
  'JavaScript',
  'MySQL',
]

const laervikStack = [
  'Java 17',
  'Spring Boot 3.5',
  'Spring Security',
  'JWT',
  'React',
  'Vite',
  'Tailwind CSS',
  'MySQL',
  'Gemini API',
  'Spring Mail',
]

function DiagramNode({ title, detail }) {
  return (
    <div className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-4 text-center">
      <p className="text-sm font-semibold">{title}</p>
      {detail && (
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          {detail}
        </p>
      )}
    </div>
  )
}

function FlowArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center py-1 text-[var(--accent)] md:px-2">
      <span className="text-xl md:hidden">↓</span>
      <span className="hidden text-xl md:block">→</span>
    </div>
  )
}

function Workflow({ title, description, steps }) {
  return (
    <div className="mt-8">
      <h3 className="font-heading text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
        {description}
      </p>

      <div className="mt-5 flex flex-col md:flex-row md:items-stretch">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="flex min-w-0 flex-col md:flex-1 md:flex-row md:items-center"
          >
            <DiagramNode
              title={step.title}
              detail={step.detail}
            />
            {index < steps.length - 1 && <FlowArrow />}
          </div>
        ))}
      </div>
    </div>
  )
}

function StackList({ items }) {
  return (
    <div className="mt-5 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]"
        >
          {item}
        </span>
      ))}
    </div>
  )
}

function DetailBlock({ title, children }) {
  return (
    <div className="border-t border-[var(--border)] pt-6">
      <h3 className="font-heading text-lg font-semibold">{title}</h3>
      <div className="mt-3 text-sm leading-7 text-[var(--muted)]">
        {children}
      </div>
    </div>
  )
}

function ProjectCaseStudies() {
  return (
    <section
      id="case-studies"
      className="scroll-mt-24 px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <Reveal>
          <div className="mb-16">
          <p className="mb-3 font-mono text-sm tracking-wider text-[var(--accent)]">
            04 / ENGINEERING DEEP DIVES
          </p>

          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            Behind the build.
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-[var(--muted)]">
            A closer look at the architecture, workflows and
            engineering decisions behind selected projects.
          </p>
          </div>
        </Reveal>

        {/* TALK2ME */}
        <Reveal>
          <article
            id="talk2me-case-study"
          className="scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10"
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="font-mono text-xs tracking-widest text-[var(--accent)]">
                CASE STUDY 01 / REAL-TIME SYSTEMS
              </p>

              <h3 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
                Talk2Me
              </h3>

              <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
                A real-time chat and room-management application
                built around isolated rooms, controlled access,
                persistent membership and synchronized messaging.
              </p>
            </div>

            <span className="w-fit rounded-full border border-[var(--border)] px-3 py-1.5 font-mono text-xs text-[var(--muted)]">
              v2.0.0
            </span>
          </div>

          <StackList items={talk2meStack} />

          <DetailBlock title="The engineering problem">
            Basic room-based messaging becomes more complicated when
            multiple hosts can create rooms, private access credentials
            can change, and room membership must remain consistent
            across REST requests and real-time connections.

            Talk2Me v2 addresses these concerns through room isolation,
            host-aware access rules, persistent membership records
            and lifecycle event synchronization.
          </DetailBlock>

          <DetailBlock title="System architecture">
            <p>
              The frontend uses REST APIs for authentication and room
              operations, while WebSocket communication carries live
              room events and messages. Spring services handle the
              application rules and Spring Data JPA repositories
              persist the associated data.
            </p>

            <div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 md:p-6">
              <div className="mx-auto max-w-sm">
                <DiagramNode
                  title="Browser frontend"
                  detail="Session · Rooms · Chat UI"
                />
              </div>

              <div className="my-2 text-center text-[var(--accent)]">↓</div>

              <div className="grid gap-3 sm:grid-cols-2">
                <DiagramNode
                  title="REST API"
                  detail="AuthController · RoomController · ChatController"
                />
                <DiagramNode
                  title="WebSocket transport"
                  detail="SockJS · STOMP · Room topics"
                />
              </div>

              <div className="my-2 text-center text-[var(--accent)]">↓</div>

              <div className="mx-auto max-w-sm">
                <DiagramNode
                  title="Spring Boot services"
                  detail="RoomService · ChatService · Business rules"
                />
              </div>

              <div className="my-2 text-center text-[var(--accent)]">↓</div>

              <div className="mx-auto max-w-sm">
                <DiagramNode
                  title="Spring Data JPA repositories"
                  detail="Room · RoomMember · ChatMessage · User"
                />
              </div>

              <div className="my-2 text-center text-[var(--accent)]">↓</div>

              <div className="mx-auto max-w-sm">
                <DiagramNode
                  title="Relational database"
                  detail="Persistent users, rooms, membership and messages"
                />
              </div>
            </div>
            <p className="mt-3 text-xs">
              Conceptual view of the documented application structure;
              REST and WebSocket are separate communication paths.
            </p>
          </DetailBlock>

          <DetailBlock title="Room creation and access workflow">
            <Workflow
              title="Public and private room entry"
              description="Room identity and access are scoped to the host, rather than relying on a globally unique room code."
              steps={[
                {
                  title: 'Host creates room',
                  detail: 'Room code and room key are established.',
                },
                {
                  title: 'Choose visibility',
                  detail: 'Public discovery or private access.',
                },
                {
                  title: 'Discover room',
                  detail: 'Search follows the visibility scope.',
                },
                {
                  title: 'Validate entry',
                  detail: 'Private entry checks code, host and joinCode.',
                },
              ]}
            />

            <Workflow
              title="Private access-code rotation"
              description="A host can rotate the join code to invalidate previously shared credentials without recreating the room."
              steps={[
                {
                  title: 'Host requests rotation',
                  detail: 'The room owner initiates the change.',
                },
                {
                  title: 'joinCode changes',
                  detail: 'The previous code is invalidated.',
                },
                {
                  title: 'New entry validation',
                  detail: 'The current code is required.',
                },
              ]}
            />
          </DetailBlock>

          <DetailBlock title="Membership and real-time event workflow">
            <Workflow
              title="Participant lifecycle"
              description="Membership changes are persisted and also communicated to connected room participants."
              steps={[
                {
                  title: 'Join or leave',
                  detail: 'A participant triggers a room action.',
                },
                {
                  title: 'Service processes event',
                  detail: 'ChatService handles the lifecycle event.',
                },
                {
                  title: 'Persist event',
                  detail: 'The JOIN or LEAVE event is stored.',
                },
                {
                  title: 'Broadcast event',
                  detail: 'Published to /topic/room/{roomKey}.',
                },
                {
                  title: 'Update interface',
                  detail: 'Clients render a system event indicator.',
                },
              ]}
            />

            <div className="mt-5 rounded-xl border border-[var(--border)] p-4">
              <p className="text-sm font-semibold">Host departure guard</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                A host cannot leave a room they own through the guarded
                operation. The backend responds with HTTP 409 Conflict
                to prevent an orphaned room.
              </p>
            </div>
          </DetailBlock>

          <DetailBlock title="Client-side synchronization">
            <ul className="list-disc space-y-2 pl-5">
              <li>Unread state is tracked separately for each room.</li>
              <li>Read-state synchronization keeps unread indicators aligned when switching rooms.</li>
              <li>Leaving a room clears its cached client state and active subscriptions.</li>
              <li>Logout resets session state to prevent stale room updates.</li>
            </ul>
          </DetailBlock>

          <DetailBlock title="Key engineering decisions">
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="text-[var(--foreground)]">Composite room isolation:</strong>{' '}
                room identity uses a room key and host attribution, allowing
                identical room codes under different hosts.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Scoped private access:</strong>{' '}
                private entry validates the room code, host and current join code.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Persistent membership:</strong>{' '}
                participant membership is represented in a dedicated room_members table.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">Lifecycle visibility:</strong>{' '}
                JOIN and LEAVE events are persisted and broadcast to room subscribers.
              </li>
            </ul>
          </DetailBlock>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-80"
            >
              Discuss this project ↗
            </a>
          </div>
          </article>
        </Reveal>

        {/* LAERVIK */}
        <Reveal delay={0.15}>
          <article
            id="laervik-case-study"
          className="mt-10 scroll-mt-28 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-10"
        >
          <div>
            <p className="font-mono text-xs tracking-widest text-[var(--accent)]">
              CASE STUDY 02 / LEARNING PLATFORM
            </p>

            <h3 className="mt-3 font-heading text-3xl font-bold md:text-4xl">
              LAERVIK
            </h3>

            <p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">
              A role-based learning management system connecting
              students, verified tutors and administrators through
              course delivery, assessments and verifiable certificates.
            </p>
          </div>

          <StackList items={laervikStack} />

          <DetailBlock title="The engineering problem">
            A learning platform needs more than course pages. It must
            coordinate users with different permissions, course ownership,
            learning materials, assessments, progress rules and certificate
            eligibility.

            LAERVIK brings these workflows together in a React frontend
            backed by a Spring Boot API and MySQL persistence.
          </DetailBlock>

          <DetailBlock title="System architecture">
            <p>
              The React application sends requests to the Spring Boot
              REST API with a JWT. The security filter identifies the
              user, access rules check roles and course ownership,
              and JPA repositories interact with MySQL. Backend
              services also interact with uploaded files, email
              delivery and the Gemini API.
            </p>

            
<div className="mt-5 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4 md:p-6">
  <div className="mx-auto max-w-sm">
    <DiagramNode
      title="React frontend"
      detail="Pages · Components · User context · API services"
    />
  </div>

  <div className="my-2 text-center text-[var(--accent)]">
    ↓ JWT-authenticated requests
  </div>

  <div className="mx-auto max-w-sm">
    <DiagramNode
      title="Spring Security"
      detail="JWT filter · Authentication · Authorization"
    />
  </div>

  <div className="my-2 text-center text-[var(--accent)]">
    ↓
  </div>

  <div className="mx-auto max-w-sm">
    <DiagramNode
      title="REST controllers and services"
      detail="Course · Enrollment · Progress · Coursework · Certificates"
    />
  </div>

  <div className="my-2 text-center text-[var(--accent)]">
    ↓
  </div>

  <div className="grid gap-3 md:grid-cols-2">
    <div>
      <DiagramNode
        title="Data persistence"
        detail="Spring Data JPA · Hibernate"
      />
      <div className="my-2 text-center text-[var(--accent)]">↓</div>
      <DiagramNode
        title="MySQL"
        detail="Users · Courses · Enrollments · Submissions · Certificates"
      />
    </div>

    <div>
      <DiagramNode
        title="External integrations"
        detail="Gemini API · SMTP · Server-side file uploads"
      />
      <div className="my-2 text-center text-[var(--accent)]">↓</div>
      <DiagramNode
        title="External services"
        detail="AI assistance · Email delivery · File handling"
      />
    </div>
  </div>
</div>

            <p className="mt-3 text-xs">
              Conceptual architecture based on the project documentation.
            </p>
          </DetailBlock>

          <DetailBlock title="Tutor onboarding workflow">
            <Workflow
              title="Institution-based tutor approval"
              description="Tutor account creation follows an institution approval step."
              steps={[
                {
                  title: 'Tutor applies',
                  detail: 'Personal and institution details are submitted.',
                },
                {
                  title: 'Institution review',
                  detail: 'Approval is handled through an emailed link.',
                },
                {
                  title: 'Account creation',
                  detail: 'The tutor account is created after approval.',
                },
                {
                  title: 'Manage courses',
                  detail: 'The tutor manages their own courses and coursework.',
                },
              ]}
            />
          </DetailBlock>

          <DetailBlock title="Student learning workflow">
            <Workflow
              title="From enrollment to course completion"
              description="Progress and module access follow the course's required-work rules."
              steps={[
                {
                  title: 'Student signs up',
                  detail: 'Student account is created.',
                },
                {
                  title: 'Enroll in course',
                  detail: 'Enrollment is recorded.',
                },
                {
                  title: 'Study materials',
                  detail: 'Modules contain PDFs and video resources.',
                },
                {
                  title: 'Complete required work',
                  detail: 'Assignments and mandatory quizzes are assessed.',
                },
                {
                  title: 'Unlock next module',
                  detail: 'Earlier required work must be passed.',
                },
              ]}
            />

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-mono text-xs text-[var(--accent)]">
                  QUIZ PASSING MARK
                </p>
                <p className="mt-2 font-heading text-2xl font-semibold">60%</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Default threshold</p>
              </div>

              <div className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-mono text-xs text-[var(--accent)]">
                  ASSIGNMENT PASSING MARK
                </p>
                <p className="mt-2 font-heading text-2xl font-semibold">40%</p>
                <p className="mt-1 text-xs text-[var(--muted)]">Default threshold</p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
              Progress is calculated as the share of required work passed;
              it is not manually editable.
            </p>
          </DetailBlock>

          <DetailBlock title="Assessment and AI-assisted workflow">
            <Workflow
              title="Assessment handling"
              description="Question type determines how answers are evaluated."
              steps={[
                {
                  title: 'Student submits',
                  detail: 'Quiz or assignment response is recorded.',
                },
                {
                  title: 'Determine question type',
                  detail: 'Objective or written answer.',
                },
                {
                  title: 'Evaluate response',
                  detail: 'System, tutor or AI depending on question type.',
                },
                {
                  title: 'Update progress',
                  detail: 'Required work passing status is evaluated.',
                },
              ]}
            />

            <div className="mt-5 rounded-xl border border-[var(--border)] p-4">
              <p className="text-sm font-semibold">AI-assisted tutor tools</p>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[var(--muted)]">
                <li>Written answers can be marked by a tutor or AI, chosen per question.</li>
                <li>Tutors can draft quiz questions from a PDF using AI.</li>
                <li>AI-generated questions are reviewed by the tutor before publishing.</li>
              </ul>
            </div>
          </DetailBlock>

          <DetailBlock title="Certificate eligibility workflow">
            <Workflow
              title="Certificate request and issuance"
              description="A certificate requires course eligibility and tutor approval."
              steps={[
                {
                  title: 'Required work passed',
                  detail: 'Assignments and mandatory quizzes are completed.',
                },
                {
                  title: 'Certificates enabled',
                  detail: 'The course has certificates switched on.',
                },
                {
                  title: 'Tutor approval',
                  detail: 'The tutor approves the certificate.',
                },
                {
                  title: 'Certificate issued',
                  detail: 'Generated by the system or uploaded by the tutor.',
                },
                {
                  title: 'Public verification',
                  detail: 'The issued certificate has a verification link.',
                },
              ]}
            />
          </DetailBlock>

          <DetailBlock title="Security and engineering considerations">
            <ul className="list-disc space-y-2 pl-5">
              <li>Passwords are hashed using BCrypt.</li>
              <li>Authenticated requests use JWT-based access.</li>
              <li>Tutors are restricted to managing their own courses.</li>
              <li>Quiz answers are not sent to students.</li>
              <li>Student signup and rejection of admin signup have unit-test coverage.</li>
            </ul>
          </DetailBlock>

          <DetailBlock title="Current scope and known limitations">
            <p>
              LAERVIK currently runs locally and is not yet deployed.
              The documentation identifies several areas for further
              engineering work:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>Course capacity is recorded but not yet enforced.</li>
              <li>Automated tests do not yet cover access rules, grading, module locking or certificates.</li>
              <li>Full tutor and student journeys still need end-to-end testing.</li>
              <li>Uploads are stored on the server; cloud storage and large-video streaming are future improvements.</li>
              <li>Further security hardening is needed before public use, including request limits and safer handling of approval links.</li>
            </ul>
          </DetailBlock>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-zinc-950 transition-opacity hover:opacity-80"
            >
              Discuss this project ↗
            </a>
          </div>
          </article>
        </Reveal>
      </div>
    </section>
  )
}

export default ProjectCaseStudies
