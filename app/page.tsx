import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import { Reveal, ScrollProgress, CursorGlow, Typewriter, Counter, Tilt, Nav, BackToTop } from "../components/FX";

const nav = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

const stats = [
  { n: "4+", t: "Web Applications Built", s: "Real-world projects" },
  { n: "10+", t: "Core Tech Explored", s: "Languages, tools & frameworks" },
  { n: "5th", t: "University Semester", s: "Active Computer Science student" },
  { n: "100%", t: "Committed to Growth", s: "Obsessed with engineering depth" },
];

// level -> bar width, for the animated proficiency bars
const levelW: Record<string, string> = { Foundation: "70%", "Active Project Use": "85%", Expanding: "50%" };

const skills = [
  {
    title: "Frontend",
    badge: "7 Technologies",
    items: [
      ["HTML", "Semantic, accessible markup", "Foundation"],
      ["CSS", "Flexbox, Grid, Responsive UI", "Foundation"],
      ["JavaScript", "ES6+, Async/Await, DOM", "Active Project Use"],
      ["React.js", "Components, Hooks, State", "Active Project Use"],
      ["Next.js", "App Router, Server Components", "Expanding"],
      ["TypeScript", "Typed APIs, Interfaces", "Expanding"],
      ["Tailwind CSS", "Utility-first, responsive design", "Active Project Use"],
    ],
  },
  {
    title: "Backend & DB",
    badge: "2 Technologies",
    items: [
      ["Node.js", "REST APIs, Express architecture", "Expanding"],
      ["MongoDB", "Document data modeling", "Expanding"],
    ],
    note: "Learning target: structuring scalable controller-service patterns, schema validation, and secure REST endpoints.",
  },
  {
    title: "Tools",
    badge: "3 Environments",
    items: [
      ["Git", "Version control, branching", "Active Project Use"],
      ["GitHub", "Collaboration & code hosting", "Active Project Use"],
      ["VS Code", "Extensions, debugging, workflow", "Active Project Use"],
    ],
  },
];

const projects = [
  {
    tag: "Admin & Productivity",
    title: "TaskFlow",
    desc: "An admin dashboard for managing developers, assigning tasks and monitoring work progress.",
    points: [
      "Developer workload metrics & capacity analysis",
      "Interactive drag-and-drop task status updates",
      "Sprint progress tracking & milestones",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Local Storage"],
    link: "https://admintsak-flow.vercel.app/",
    source: "https://github.com/saleemishfaq19/Admin_User_Task_Manager",
  },
  {
    tag: "Web Application",
    title: "E-Commerce Store",
    desc: "An online shopping application featuring products, cart management, favourites and orders.",
    points: [
      "Dynamic category catalog with real-time filtering",
      "Persistent shopping cart with Context API",
      "Favorites wishlist & order summary review",
    ],
    stack: ["React", "Next.js", "MongoDB", "TypeScript", "Tailwind CSS"],
    link: "https://nuvora-fashion-full-stack-web-site.vercel.app/",
    source: "https://github.com/saleemishfaq19/Nuvora_Fashion-Full-Stack-WebSite",
  },
  {
    tag: "Utility App",
    title: "Weather Forecast App",
    desc: "A weather application providing real-time forecasts, location-based data and temperature trends.",
    points: [
      "Search weather by city or use geolocation",
      "View hourly and weekly forecasts with icons",
      "Temperature trends and weather condition summaries",
    ],
    stack: ["Next.js", "React", "Local Storage", "Tailwind CSS", "API Integration"],
    link: "https://weatherforecast-psi-two.vercel.app/",
    // NOTE: your original file had the Weather and Todo repo URLs swapped; fixed here.
    source: "https://github.com/saleemishfaq19/React-Weather-Forecast",
  },
  {
    tag: "Productivity Tool",
    title: "Student Todo List",
    desc: "A practical task manager with persistent storage, status filters and quick task controls.",
    points: [
      "Add, complete and remove tasks",
      "Filter tasks by status and clear completed work",
      "Tasks persist between visits on this device",
    ],
    stack: ["React", "Local Storage", "Tailwind CSS"],
    link: "https://todolist-dun-kappa.vercel.app/",
    source: "https://github.com/saleemishfaq19/React_Todo_List_LocalStorage",
  },
];

const learning = [
  ["Advanced React", "Performance optimization, custom/reusable hooks, concurrent patterns and state modeling."],
  ["Next.js", "Deep diving into App Router architecture, Server Actions, Incremental Static Regeneration, SSR, and ISR strategies."],
  ["TypeScript", "Advanced generics, conditional types, and strict type safety across client-server API boundaries."],
  ["Backend Development", "Scalable RESTful microservices, JWT and session authentication mechanisms, and middleware design."],
  ["MongoDB", "Complex aggregation pipelines, query indexing strategies, and schema modeling for high-throughput reads."],
  ["Full Stack Integration", "End-to-end integration, automated testing workflows, CI/CD pipelines, and cloud platform deployments."],
];

const marquee = ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB", "Git", "GitHub", "VS Code"];

const container = "relative mx-auto max-w-[1100px] px-6 pt-24";
const card = "rounded-xl border border-line bg-card/70 p-5 backdrop-blur-sm transition duration-300 hover:border-brand/50 hover:shadow-glow";
const tiny = "font-mono text-[11px] uppercase tracking-wider text-muted";
const sectionTag = "mb-2 font-mono text-xs text-brand-light";
const h2 = "mb-2 text-3xl font-bold md:text-4xl";
const btnBase = "inline-flex items-center gap-1.5 rounded-lg px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0";
const btnPrimary = `${btnBase} bg-brand text-white hover:bg-brand-dark hover:shadow-glow`;
const btnGhost = `${btnBase} border border-line text-slate-100 hover:bg-white/5 hover:border-brand/50`;
const btnSm = "!px-3.5 !py-1.5 !text-xs";
const chip = "rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted transition hover:border-brand/50 hover:text-brand-light";
const levelCls = (l: string) =>
  `whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10px] ${
    l === "Expanding"
      ? "bg-accent-cyan/10 text-accent-cyan"
      : l === "Foundation"
      ? "bg-white/5 text-muted"
      : "bg-brand/15 text-brand-light"
  }`;

export default function Home() {
  return (
    <>
      {/* Ambient layers */}
      <div className="bg-fx" aria-hidden>
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>
      <ScrollProgress />
      <CursorGlow />
      <BackToTop />

      <header className="sticky top-0 z-50 flex flex-col items-center gap-2 border-b border-line bg-bg/80 px-3 py-2 backdrop-blur-xl sm:flex-row sm:justify-between sm:gap-4 sm:px-6 sm:py-3">
        <a href="#home" className="hidden font-mono text-sm font-bold text-gradient sm:block">&lt;Saleem Ishfaq /&gt;</a>
        <Nav items={nav} />
        <a href="#contact" className={`${btnPrimary} ${btnSm} whitespace-nowrap`}>Let&apos;s Connect</a>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className={`${container} grid min-h-[88vh] items-center gap-12 !pt-16 sm:!pt-20 md:grid-cols-[1.3fr_1fr]`}>
          <div>
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-line bg-[#0d1a17] px-3 py-1 text-xs text-accent-green">
                <i className="pulse-dot" /> Open to Internships &amp; Junior Roles
              </span>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 font-mono text-xs uppercase text-brand-light">Hello, I&apos;m Saleem Ishfaq</p>
            </Reveal>
            <Reveal delay={200}>
              <h1 className="my-3 text-4xl font-bold leading-[1.1] sm:text-5xl md:text-6xl">
                Aspiring <span className="text-gradient">Full Stack</span> Web Developer
              </h1>
            </Reveal>
            <Reveal delay={300}>
              <p className="mb-2 text-lg">
                I build <Typewriter words={["modern web apps", "responsive interfaces", "clean React code", "full-stack projects"]} />
              </p>
              <p className="mb-6 max-w-lg text-muted">
                I&apos;m a passionate developer and university student who loves building modern web
                applications. I&apos;m continuously learning new technologies, improving my programming
                skills and turning ideas into practical solutions.
              </p>
            </Reveal>
            <Reveal delay={400}>
              <div className="flex flex-wrap gap-2.5">
                <a href="#projects" className={btnPrimary}>Explore My Projects →</a>
                <a href="#contact" className={btnGhost}>✉ Contact Me</a>
              </div>
              <p className={`${tiny} mt-5 flex gap-4`}>
                <a href="https://github.com/saleemishfaq19" className="link-underline hover:text-brand-light">GitHub</a>
                <a href="mailto:saleemishfaq19@gmail.com" className="link-underline hover:text-brand-light">Email</a>
              </p>
            </Reveal>
          </div>

          <Reveal from="zoom" delay={250} className="justify-self-center">
            <div className="relative">
              <span className="float-a absolute -left-3 -top-3 z-10 rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px]">Next.js 14</span>
              <span className="float-b absolute -right-2 top-12 z-10 rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-accent-cyan sm:-right-6">TypeScript</span>
              <span className="float-c absolute -bottom-3 left-3.5 z-10 rounded-md border border-line bg-card px-2.5 py-1 font-mono text-[11px] text-brand-light">Tailwind CSS</span>
              <div className="portrait-ring-wrap"><span className="portrait-ring" /></div>
              <div className="relative h-[320px] w-[250px] overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-brand/30 to-[#15122a] shadow-glow sm:h-[360px] sm:w-[290px]">
                <Image src="/profile.jpeg" alt="Saleem Ishfaq" fill sizes="(max-width: 640px) 250px, 290px" priority className="object-cover object-[50%_24%] transition duration-700 hover:scale-105" />
                <span className="absolute bottom-2.5 right-2.5 rounded-md border border-line bg-bg/85 px-2.5 py-1 text-[11px]">● 5th Semester Student</span>
              </div>
            </div>
          </Reveal>
        </section>

        <div className="scroll-hint mt-4 text-center font-mono text-[11px] text-muted">scroll ↓</div>

        {/* TECH MARQUEE */}
        <div className="marquee mt-10">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-line bg-card/60 px-4 py-1.5 font-mono text-xs text-muted">
                {m}
              </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className={container}>
          <Reveal>
            <p className={sectionTag}>[ 01 // ABOUT ]</p>
            <h2 className={h2}>About Me</h2>
          </Reveal>
          <div className="my-7 grid grid-cols-2 gap-3.5 md:grid-cols-4">
            <Reveal from="left" className="col-span-2 row-span-2">
              <Tilt className={`${card} flex h-full flex-col gap-3`}>
                <p className={tiny}>Profile Snapshot</p>
                <p>
                  I&apos;m Saleem Ishfaq, a university student currently exploring the world of web
                  development. I enjoy creating modern, responsive and user-friendly websites. My
                  journey involves learning frontend and backend technologies, developing real-world
                  projects and improving my programming skills.
                </p>
                <p className={`${tiny} mt-auto`}>Self-Motivated Learner · Bahawalpur, PK</p>
              </Tilt>
            </Reveal>
            {[
              ["University", "The Islamia University of Bahawalpur (IUB)", "5th Semester Student"],
              ["Current Base", "Bahawalpur, Pakistan", "PKT (UTC+5) · Local Time"],
              ["Current Focus", "Full Stack Web Development", "MERN Stack & AI App Master"],
              ["Mindset", "Clean Architecture & UI Polish", "Passionate about resilient software design"],
            ].map(([a, b, c], i) => (
              <Reveal key={a} delay={i * 100} from="right">
                <Tilt className={`${card} h-full`}>
                  <p className={tiny}>{a}</p>
                  <h4 className="my-1 font-semibold">{b}</h4>
                  <p className="text-sm text-muted">{c}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.t} delay={i * 120}>
                <div className="flex flex-col border-l-2 border-brand/50 pl-4">
                  <Counter value={s.n} />
                  <span className="text-sm font-semibold">{s.t}</span>
                  <small className="text-muted">{s.s}</small>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className={container}>
          <Reveal>
            <p className={sectionTag}>[ 02 // TECHNICAL PROFICIENCY ]</p>
            <h2 className={h2}>Skills &amp; Tech Stack</h2>
            <p className="text-muted">Honest representation of technologies I actively work with during my university and personal development journey.</p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {skills.map((g, gi) => (
              <Reveal key={g.title} delay={gi * 150}>
                <Tilt className={`${card} h-full`}>
                  <div className="mb-3.5 flex items-center justify-between">
                    <h4 className="font-semibold">{g.title}</h4>
                    <span className="rounded-full bg-brand/15 px-2 py-0.5 font-mono text-[10px] text-brand-light">{g.badge}</span>
                  </div>
                  <ul>
                    {g.items.map(([name, desc, level]) => (
                      <li key={name} className="border-b border-line py-2 last:border-0">
                        <div className="flex justify-between gap-2.5">
                          <div>
                            <b className="block text-sm">{name}</b>
                            <small className="text-xs text-muted">{desc}</small>
                          </div>
                          <span className={`${levelCls(level)} self-start`}>{level}</span>
                        </div>
                        <div className="skill-bar"><i style={{ ["--w" as string]: levelW[level] }} /></div>
                      </li>
                    ))}
                  </ul>
                  {g.note && <p className={`${tiny} mt-3.5 normal-case`}>{g.note}</p>}
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className={container}>
          <Reveal>
            <p className={sectionTag}>[ 03 // FEATURED WORK ]</p>
            <h2 className={h2}>Projects</h2>
            <p className="text-muted">Real applications and concepts built to solve practical problems and strengthen full-stack competencies.</p>
          </Reveal>
          <div className="mt-6 grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 120} from={i % 2 ? "right" : "left"}>
                <Tilt className={`${card} h-full min-w-0`}>
                  <article className="flex h-full flex-col">
                    <p className="mb-1 font-mono text-[11px] text-brand-light">{p.tag}</p>
                    <h3 className="mb-1.5 text-xl font-semibold">{p.title}</h3>
                    <p className="text-sm text-muted">{p.desc}</p>
                    <ul className="my-3.5 grid gap-1.5 text-sm">
                      {p.points.map((x) => (
                        <li key={x}><span className="text-accent-green">✓ </span>{x}</li>
                      ))}
                    </ul>
                    <div className="my-2 flex flex-wrap gap-1.5">
                      {p.stack.map((s) => <span key={s} className={chip}>{s}</span>)}
                    </div>
                    <div className="mt-auto flex flex-wrap gap-2.5 pt-3.5">
                      <a href={p.link} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} ${btnSm}`}>Live Demo ↗</a>
                      <a href={p.source} target="_blank" rel="noopener noreferrer" className={`${btnGhost} ${btnSm}`}>Source Code</a>
                    </div>
                  </article>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className={container}>
          <Reveal>
            <p className={sectionTag}>[ 04 // ACADEMIC BACKGROUND ]</p>
            <h2 className={h2}>Education</h2>
          </Reveal>
          <Reveal delay={100} from="zoom">
            <div className={`${card} mt-6 grid gap-7 md:grid-cols-[1fr_1.6fr]`}>
              <div className="space-y-2">
                <p className={tiny}>Institution</p>
                <h4 className="font-semibold">The Islamia University of Bahawalpur (IUB)</h4>
                <span className={levelCls("")}>Currently Enrolled (Student)</span>
                <p className={`${tiny} pt-3`}>Current Standing</p>
                <h4 className="font-semibold">5th Semester</h4>
              </div>
              <div className="space-y-2">
                <p className={tiny}>Degree Program</p>
                <h4 className="font-semibold">Bachelor&apos;s Degree in Computer Science / Software Engineering</h4>
                <p className={tiny}>Relevant Coursework</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Data Structures & Algorithms", "Object-Oriented Programming", "Database Systems", "Web Technologies", "Software Engineering Fundamentals"].map((c) => (
                    <span key={c} className={chip}>{c}</span>
                  ))}
                </div>
                <p className="pt-2 text-sm text-muted">
                  <b className="text-slate-100">Academic Focus:</b> Dedicated to bridging theoretical
                  concepts (algorithmic complexity, relational database schema normalization, OOP
                  patterns) with production-ready web implementations.
                </p>
              </div>
            </div>
          </Reveal>
        </section>

        {/* LEARNING */}
        <section className={container}>
          <Reveal>
            <p className={sectionTag}>[ 05 // CONTINUOUS GROWTH ]</p>
            <h2 className={h2}>Currently Learning</h2>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {learning.map(([t, d], i) => (
              <Reveal key={t} delay={(i % 3) * 120}>
                <Tilt className={`${card} h-full`}>
                  <span className="font-mono text-[11px] text-accent-cyan">0{i + 1}</span>
                  <h4 className="font-semibold">{t}</h4>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal from="zoom">
            <div
              className="shimmer mt-14 rounded-2xl border border-line bg-card px-6 py-11 text-center"
              style={{ backgroundImage: "radial-gradient(500px 200px at 50% 0, rgba(139,92,246,.35), transparent)" }}
            >
              <p className="mb-1.5 font-mono text-[11px] uppercase text-accent-cyan">Core Engineering Philosophy</p>
              <h2 className="text-3xl font-bold md:text-5xl text-gradient">Build. Learn. Improve. Repeat.</h2>
              <p className="mt-2 text-muted">
                Software development is a lifelong craft. Every bug fixed and feature shipped is a step toward mastery.
              </p>
            </div>
          </Reveal>
        </section>

        {/* CONTACT */}
        <section id="contact" className={container}>
          <Reveal>
            <p className={sectionTag}>[ 06 // GET IN TOUCH ]</p>
            <h2 className={h2}>Let&apos;s Connect &amp; Collaborate</h2>
            <p className="text-muted">
              Have a project in mind, looking for an enthusiastic developer intern, or just want to
              chat about tech? Feel free to reach out!
            </p>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col gap-3">
              {[["Direct Email", "saleemishfaq19@gmail.com"], ["Phone / WhatsApp", "+92 3068899073"], ["Location", "Bahawalpur, Pakistan"]].map(([a, b], i) => (
                <Reveal key={a} delay={i * 100} from="left">
                  <div className={card}>
                    <p className={tiny}>{a}</p>
                    <b>{b}</b>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={300} from="left">
                <div className="flex flex-wrap gap-2.5">
                  <a href="https://github.com/saleemishfaq19" target="_blank" rel="noopener noreferrer" className={`${btnGhost} ${btnSm}`}>GitHub</a>
                  <a href="mailto:saleemishfaq19@gmail.com" className={`${btnGhost} ${btnSm}`}>Email</a>
                </div>
              </Reveal>
              <Reveal delay={400} from="left">
                <div className={`${card} text-sm`}>
                  <span className={levelCls("")}>Availability:</span> Open for freelance projects, internships &amp; junior roles.
                </div>
              </Reveal>
            </div>
            <Reveal from="right" delay={150}>
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="mt-24 border-t border-line bg-[#05040a]/90 pb-7 backdrop-blur">
        <div className="mx-auto grid max-w-[1100px] gap-6 px-6 pt-10 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <h4 className="font-semibold text-gradient">Saleem Ishfaq</h4>
            <p className="mt-1 text-sm text-muted">Aspiring Full Stack Web Developer. Crafting resilient enterprise architectures, fluid human experiences, and scalable web solutions.</p>
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className={tiny}>Quick Navigation</p>
            {["Home", "About", "Skills", "Projects"].map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="link-underline w-fit hover:text-brand-light">{n}</a>
            ))}
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <p className={tiny}>Connect &amp; Social</p>
            <a href="https://github.com/saleemishfaq19" className="link-underline w-fit hover:text-brand-light">GitHub</a>
            <a href="mailto:saleemishfaq19@gmail.com" className="link-underline w-fit hover:text-brand-light">Email</a>
          </div>
        </div>
        <p className={`${tiny} mx-auto mt-8 max-w-[1100px] px-6`}>© 2026 Saleem Ishfaq. Built with Next.js &amp; Tailwind CSS.</p>
      </footer>
    </>
  );
}