// Portfolio homepage — React + TypeScript + Tailwind CSS.
// No additional packages are required beyond your existing React/Tailwind setup.

const navigation = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const stack = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Prisma",
  "Gemini AI",
];

// These projects were associated with past professional work. Descriptions
// intentionally avoid implying that one developer built the entire product.

type ProfessionalProject = {
  name: string;
  technologies: string[];
  website?: string;
  description: string;
  contribution: string;
};
const professionalProjects: ProfessionalProject[] = [
  {
    name: "Japan Hundsun — Payment & Payslip Automation",
    website: "https://www.hundsun.co.jp/",
    technologies: ["Python", "Node.js", "Excel VBA / Macros", "Web Automation"],
    description:
      "Internal tools for checking user payment amounts, preparing employee payslips, and automating payment-related data processing and reporting.",
    contribution:
      "Developed internal tools to calculate and validate payment amounts, automated employee payslip generation and email delivery using Excel VBA, and built Python and Node.js scripts for web automation, file processing, financial calculations, and email reporting.",
  },
  {
    name: "Better HR",
    website: "https://www.betterhr.com/",
    technologies: ["Laravel", "Vue.js", "MySQL", "REST APIs", "GraphQL"],
    description:
      "HR and payroll management software supporting employees, attendance, payroll, and related business workflows.",
    contribution:
      "Contributed web application features and third-party integrations, working with QA to troubleshoot issues and maintain stability.",
  },
  {
    name: "Amay Mother Finance",
    technologies: ["Laravel", "MySQL", "REST APIs"],
    website: "https://www.motherfinance.com.mm/web/en/",
    description:
      "Financial services platform covering loan management, customer operations, and mobile application APIs.",
    contribution:
      "Worked on backend application functionality and APIs for financial workflows.",
  },
  {
    name: "GlobalNet",
    technologies: ["Laravel", "Vue.js", "Enterprise Applications"],
    website: "https://www.globalnet.com.mm/",
    description:
      "Telecommunications platform supporting dashboards, internal business operations, and enterprise workflows.",
    contribution:
      "Worked on web application features, enhancements, and supporting backend services.",
  },
  {
    name: "University of Nursing Yangon LMS",
    technologies: ["Laravel", "MySQL"],
    description:
      "Learning management application for students, instructors, course management, and administration.",
    contribution:
      "Contributed to application features for learning and administrative workflows.",
  },
];

type SoftwareRole = {
  title: string;
  company: string;
  website?: string;
  location: string;
  dates: string;
  contributions: string[];
};

const softwareExperience: SoftwareRole[] = [
  {
    title: "System Engineer",
    company: "Japan Hundsun Software Inc.",
    website: "https://www.hundsun.co.jp/",
    location: "Tokyo, Japan",
    dates: "Aug 2022 – Mar 2025",
    contributions: [
      "Built internal tools to calculate user payment amounts and verify whether the amounts matched expected values.",
      "Created Excel VBA macros to prepare payslips in the company's required format and send them to employees by email.",
      "Developed Node.js and Python scripts to access websites, download and read files, calculate amounts, display results, and email reports.",
      "Developed enterprise web application features using PHP and JavaScript, and worked with Java-based tools.",
      "Supported scheduled automation, testing, debugging, and system verification documentation.",
    ],
  },
  {
    title: "Software Engineer",
    company: "Global Technology Company",
    location: "Yangon, Myanmar",
    dates: "Sep 2021 – Jul 2022",
    contributions: [
      "Developed backend features and REST APIs supporting mobile applications and business workflows.",
      "Collaborated with mobile developers on server-side integration and troubleshooting.",
      "Supported deployments, application releases, and server operations.",
    ],
  },
  {
    title: "Web Developer",
    company: "Better HR",
    location: "Yangon, Myanmar",
    dates: "Jan 2020 – May 2021",
    contributions: [
      "Developed and maintained HR platform functionality using PHP, Laravel, Vue.js, and MySQL.",
      "Integrated third-party services and worked on APIs and business workflows.",
      "Partnered with QA to investigate bugs, test features, and improve application stability.",
    ],
  },
  {
    title: "Web Developer",
    company: "mBridge Co., Ltd",
    location: "Yangon, Myanmar",
    dates: "Jan 2019 – Dec 2019",
    contributions: [
      "Developed and enhanced web application modules with PHP and JavaScript.",
      "Performed website testing and optimization to improve application performance.",
      "Participated in database and application-structure design discussions.",
    ],
  },
  {
    title: "Programmer",
    company: "SoftComm Co., Ltd",
    location: "Yangon, Myanmar",
    dates: "Jun 2016 – Jul 2018",
    contributions: [
      "Developed business websites using PHP frameworks and MySQL.",
      "Gathered customer requirements and implemented software solutions.",
      "Configured local development environments and supported team members.",
    ],
  },
];

const skillGroups = [
  {
    title: "Backend & APIs",
    skills: ["PHP", "Laravel", "Node.js", "Express.js", "REST APIs", "Java", "Python"],
  },
  {
    title: "Frontend",
    skills: ["JavaScript", "Vue.js", "React", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Databases",
    skills: ["MySQL", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "Tools & Deployment",
    skills: ["Git", "GitHub", "Linux", "Docker", "Vercel", "Render", "Supabase"],
  },
  {
    title: "Automation",
    skills: ["Python Scripting", "Node.js Scripting", "Cron Jobs", "Excel VBA / Macros"],
  },
  {
    title: "Recent AI Development",
    skills: ["Gemini AI Integration", "Resume Analysis", "Job Matching", "AI-Assisted Workflows"],
  },
];

const linkButton =
  "inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-3 text-sm sm:text-base font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      {/* Navigation — links scroll horizontally on narrow screens. */}
      <nav
        aria-label="Primary navigation"
        className="fixed inset-x-0 top-0 z-50 border-b border-gray-800 bg-gray-950/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-5 px-4 py-4 sm:px-6">
          <a href="#home" className="shrink-0 text-lg font-bold tracking-tight hover:text-indigo-300">
            <span className="hidden sm:inline">Htet Aung Shine</span>
            <span className="sm:hidden">HAS</span>
          </a>
          <div className="ml-auto flex min-w-0 gap-5 overflow-x-auto whitespace-nowrap text-sm text-gray-300 sm:gap-6 sm:text-base">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 py-1 hover:text-white focus-visible:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main id="main-content">
        {/* HERO */}
        <section
          id="home"
          aria-labelledby="hero-title"
          className="flex min-h-screen scroll-mt-20 flex-col items-center justify-center px-5 pb-16 pt-28 text-center sm:px-6"
        >
          <img
            src="/profile.jpeg"
            alt="Portrait of Htet Aung Shine"
            width="160"
            height="160"
            className="mb-6 h-32 w-32 rounded-full border-4 border-indigo-500 object-cover shadow-lg md:h-40 md:w-40"
          />
          <h1 id="hero-title" className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Htet Aung Shine
          </h1>
          <h2 className="mb-6 text-xl font-semibold text-indigo-400 sm:text-2xl md:text-3xl">
            Full-Stack &amp; Backend Software Engineer
          </h2>
          <p className="mb-5 max-w-3xl text-base leading-relaxed text-gray-300 md:text-lg">
            Software Engineer with 9+ years of experience building web applications, backend
            systems, REST APIs, and automation solutions in Japan and Myanmar. Experienced
            in PHP, Laravel, and Vue.js, with recent full-stack work using React and Node.js.
          </p>
          <p className="mb-5 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
            PHP · Laravel · JavaScript · Vue.js · React · Node.js · MySQL
          </p>
          <p className="mb-8 text-sm text-gray-400">
            Kent, Washington <span aria-hidden="true" className="mx-2">|</span> Open to Software Engineering Opportunities
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <a href="#projects" className={`${linkButton} bg-indigo-600 text-white hover:bg-indigo-500`}>
              View Projects
            </a>
            <a
              href="/resume-fullstack.pdf"
              download="Htet_Aung_Shine_FullStack_Resume.pdf"
              className={`${linkButton} border border-gray-600 text-white hover:border-indigo-400 hover:text-indigo-300`}
            >
              Download Resume
            </a>
            <a
              href="https://github.com/htetaungshine2111"
              target="_blank"
              rel="noopener noreferrer"
              className={`${linkButton} border border-gray-600 text-white hover:border-indigo-400 hover:text-indigo-300`}
            >
              GitHub ↗
            </a>
          </div>
        </section>

        {/* FEATURED PROJECTS */}
        <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <div className="mb-8">
            <h2 id="projects-title" className="text-3xl font-bold sm:text-4xl">Featured Projects</h2>
            <p className="mt-3 max-w-3xl text-gray-400">
              Recent independent development and selected projects from previous professional roles.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {/* Large AI project card — independent project, not paid employment. */}
            <article className="rounded-2xl border border-indigo-500/50 bg-gray-900 p-6 transition-colors hover:border-indigo-400 md:col-span-2 md:p-8">
              <div className="grid gap-8 lg:grid-cols-2">
                <div>
                  <span className="mb-4 inline-block rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300">
                    INDEPENDENT FULL-STACK PROJECT
                  </span>
                  <h3 className="mb-4 text-2xl font-bold sm:text-3xl">AI Resume &amp; Career Platform</h3>
                  <p className="mb-6 leading-relaxed text-gray-300">
                    Built an AI-powered career application for resume analysis, job matching,
                    cover-letter generation, interview preparation, and dashboard analytics.
                  </p>
                  <div className="mb-6 flex flex-wrap gap-2" aria-label="Technologies used">
                    {stack.map((tech) => (
                      <span key={tech} className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1 text-sm text-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <h4 className="mb-3 text-lg font-semibold">What I built</h4>
                  <ul className="mb-8 list-outside list-disc space-y-2 pl-5 text-gray-300">
                    <li>JWT authentication and user-specific data management</li>
                    <li>Resume analysis, job matching, and skill-gap feedback</li>
                    <li>AI-generated cover letters and interview preparation tools</li>
                    <li>Dashboard analytics, search, and saved job-match history</li>
                    <li>REST APIs backed by PostgreSQL and Prisma</li>
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://ai-resume-job-platform-five.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkButton} bg-indigo-600 hover:bg-indigo-500`}
                    >
                      Live Demo ↗
                    </a>
                    <a
                      href="https://github.com/htetaungshine2111/ai-resume-job-platform"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${linkButton} border border-gray-600 hover:border-indigo-400 hover:text-indigo-300`}
                    >
                      View Source Code ↗
                    </a>
                  </div>
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-950 p-5 sm:p-6">
                  <h4 className="mb-2 text-xl font-semibold">Application Architecture</h4>
                  <p className="mb-6 text-sm text-gray-400">Simplified overview of the main components.</p>
                  <div className="space-y-3 text-center">
                    <div className="rounded-lg border border-gray-700 bg-gray-800 p-4">
                      <p className="font-semibold text-indigo-300">Frontend</p>
                      <p className="mt-1 text-sm text-gray-300">React + TypeScript</p>
                    </div>
                    <p aria-hidden="true" className="text-indigo-400">↓</p>
                    <div className="rounded-lg border border-gray-700 bg-gray-800 p-4">
                      <p className="font-semibold text-indigo-300">REST API</p>
                      <p className="mt-1 text-sm text-gray-300">Node.js + Express</p>
                    </div>
                    <p aria-hidden="true" className="text-indigo-400">↓</p>
                    <div className="rounded-lg border border-gray-700 bg-gray-800 p-4">
                      <p className="font-semibold text-indigo-300">Database</p>
                      <p className="mt-1 text-sm text-gray-300">PostgreSQL + Prisma</p>
                    </div>
                    <div className="mt-4 rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-4">
                      <p className="font-semibold text-indigo-300">AI Integration</p>
                      <p className="mt-1 text-sm text-gray-300">Gemini AI (backend integration)</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Professional projects — do not imply personal ownership of whole products. */}
            {professionalProjects.map((project) => (
              <article key={project.name} className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition-colors hover:border-gray-600">
                <span className="mb-3 inline-block rounded-full border border-gray-700 bg-gray-800 px-3 py-1 text-xs font-semibold tracking-wide text-gray-300">
                  PROFESSIONAL PROJECT
                </span>
                <h3 className="text-xl font-semibold sm:text-2xl">{project.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-indigo-300">
                  {project.technologies.join(" · ")}
                </p>
                <p className="mt-4 leading-relaxed text-gray-300">{project.description}</p>
                <h4 className="mt-5 font-semibold text-white">My contribution</h4>
                <p className="mt-2 leading-relaxed text-gray-300">{project.contribution}</p>
                {project.website && (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-indigo-500"
                  >
                    Visit Company Website ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* PROFESSIONAL SOFTWARE ENGINEERING EXPERIENCE */}
        <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 id="experience-title" className="mb-3 text-3xl font-bold sm:text-4xl">Professional Experience</h2>
          <p className="mb-8 max-w-3xl text-gray-400">Software engineering and web development roles in Japan and Myanmar.</p>
          <div className="space-y-6">
            {softwareExperience.map((role) => (
              <article key={`${role.company}-${role.dates}`} className="rounded-2xl border border-gray-800 bg-gray-900 p-6 md:p-8">
                <div className="flex flex-wrap justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold sm:text-2xl">{role.title}</h3>
                    <p className="mt-1 text-indigo-300">{role.company} | {role.location}</p>
                    {role.website && (
                      <a
                        href={role.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-block text-sm text-gray-300 underline decoration-gray-600 underline-offset-4 hover:text-indigo-300"
                      >
                        Company website ↗
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">{role.dates}</p>
                </div>
                <ul className="mt-5 list-outside list-disc space-y-2 pl-5 leading-relaxed text-gray-300">
                  {role.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                </ul>
              </article>
            ))}
          </div>

          {/* Keeps current employment visible without obscuring engineering work. */}
          <div className="mt-12">
            <h3 className="mb-4 text-2xl font-bold">Additional Technical Experience</h3>
            <article className="rounded-2xl border border-gray-800 bg-gray-900 p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-xl font-semibold">Computer Processor</h4>
                  <p className="mt-1 text-indigo-300">SK TES | Washington, USA</p>
                </div>
                <p className="text-sm text-gray-400">Dec 2025 – Present</p>
              </div>
              <ul className="mt-4 list-outside list-disc space-y-2 pl-5 text-gray-300">
                <li>Perform data erasure on laptops and desktop computers.</li>
                <li>Install operating systems and prepare devices for further processing and reuse.</li>
                <li>Work with computer hardware and follow established device-processing procedures.</li>
              </ul>
            </article>
          </div>
        </section>

        {/* TECHNICAL SKILLS */}
        <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 id="skills-title" className="mb-3 text-3xl font-bold sm:text-4xl">Technical Skills</h2>
          <p className="mb-8 text-gray-400">Professional strengths first, followed by technologies used in recent projects.</p>
          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
                <h3 className="mb-4 text-xl font-semibold sm:text-2xl">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span key={skill} className="rounded-lg bg-gray-800 px-3 py-1.5 text-sm text-gray-300">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT — professional highlights were removed because they repeated this section. */}
        <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 id="about-title" className="mb-8 text-3xl font-bold sm:text-4xl">About Me</h2>
          <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
            <div className="space-y-5 leading-relaxed text-gray-300 lg:col-span-3">
              <p>
                I'm a Software Engineer with 9+ years of experience developing backend and full-stack
                web applications. I began my career in Myanmar, building applications with PHP,
                Laravel, JavaScript, Vue.js, and MySQL.
              </p>
              <p>
                I later worked as a System Engineer in Tokyo, Japan, where I developed automation
                scripts, supported enterprise web applications, and worked on testing and system operations.
                Since moving to Washington, I've continued building independent projects with React,
                TypeScript, Node.js, PostgreSQL, and AI integrations.
              </p>
              <p>
                I'm currently looking for backend, full-stack, and software engineering opportunities
                in the Seattle metropolitan area.
              </p>
            </div>
            <aside className="rounded-2xl border border-gray-800 bg-gray-900 p-6 lg:col-span-2">
              <h3 className="mb-4 text-xl font-semibold">Quick Facts</h3>
              <ul className="space-y-3 text-gray-300">
                <li>Based in Kent, Washington</li>
                <li>9+ years in software development</li>
                <li>Professional engineering experience in Japan and Myanmar</li>
                <li>Focus: backend and full-stack web applications</li>
                <li>Languages: Burmese, English, Japanese (JLPT N3)</li>
              </ul>
            </aside>
          </div>
        </section>

        {/* CONTACT & RESUMES */}
        <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
          <h2 id="contact-title" className="mb-8 text-3xl font-bold sm:text-4xl">Let's Connect</h2>
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 md:p-8">
            <p className="mb-6 max-w-3xl leading-relaxed text-gray-300">
              I'm interested in Software Engineer, Backend Developer, and Full-Stack Developer
              opportunities around Seattle, Bellevue, Kent, and nearby areas.
            </p>
            <div className="flex flex-col gap-3 text-gray-300 sm:flex-row sm:flex-wrap sm:gap-x-8">
              <a className="break-all text-indigo-300 hover:underline" href="mailto:htshine21@gmail.com">
                htshine21@gmail.com
              </a>
              <a
                className="break-all text-indigo-300 hover:underline"
                href="https://www.linkedin.com/in/htetaung-shine/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="break-all text-indigo-300 hover:underline"
                href="https://github.com/htetaungshine2111"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/resume-backend.pdf"
                download="Htet_Aung_Shine_Backend_Resume.pdf"
                className={`${linkButton} bg-indigo-600 hover:bg-indigo-500`}
              >
                Download Backend Resume
              </a>
              <a
                href="/resume-fullstack.pdf"
                download="Htet_Aung_Shine_FullStack_Resume.pdf"
                className={`${linkButton} border border-gray-600 hover:border-indigo-400 hover:text-indigo-300`}
              >
                Download Full-Stack Resume
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-8 border-t border-gray-800 py-8">
        <p className="mx-auto max-w-6xl px-6 text-center text-sm text-gray-400">
          © 2026 Htet Aung Shine. Built with React, TypeScript &amp; Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;
