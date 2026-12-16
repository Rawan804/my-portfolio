import { useMemo, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { siGithub, siGmail, type SimpleIcon } from "simple-icons";
import { SITE } from "@/shared/config/site";

const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

const journey = [
  { n: "01", era: "The foundations", title: "Where it all began", icon: "code", color: "lavender", tags: ["Programming Basics", "Problem Solving", "OOP"], text: "My journey started with the fundamentals: learning how to think logically, break problems down, and understand the principles behind well-structured software.", detail: "Building a strong foundation in programming logic and object-oriented thinking helped me approach new technologies with confidence." },
  { n: "02", era: "Mobile development", title: "Discovering Flutter", icon: "mobile", color: "blue", tags: ["Dart", "Flutter", "UI Development"], text: "I moved into mobile development, learned Dart and Flutter, and started turning ideas into real applications.", detail: "I built several Flutter projects and explored how to create clean interfaces, reusable components, and practical app experiences." },
  { n: "03", era: "Making things connected", title: "Beyond the interface", icon: "link", color: "peach", tags: ["REST APIs", "Backend Integration", "BLoC", "Cubit"], text: "The next step was connecting applications to real data and services, while keeping the code organized as features grew.", detail: "I learned to work with REST APIs and state management patterns such as BLoC and Cubit to handle application states more clearly." },
  { n: "04", era: "A new chapter", title: "Exploring web development", icon: "globe", color: "mint", tags: ["HTML", "CSS", "JavaScript", "React", "TypeScript"], text: "I expanded my path into web development, building responsive interfaces and connecting them to backend services.", detail: "This chapter helped me bring together interface development, responsive layouts, API integration, and maintainable frontend architecture." },
  { n: "05", era: "Learning with a team", title: "120 hours with Sanad", icon: "team", color: "pink", tags: ["Frontend Track", "Git & GitHub", "Figma", "Agile", "Project Management"], text: "I joined a 120-hour training program with Sanad team to grow beyond writing code and understand how teams build and manage projects.", detail: "Alongside frontend development, I practiced version control with Git and GitHub, explored ready-made design workflows in Figma, and learned about Agile methodologies and project management." },
  { n: "06", era: "Still in progress", title: "Always learning", icon: "sparkles", color: "butter", tags: ["Building", "Experimenting", "Growing"], text: "There is always something new to explore. I keep learning by building, experimenting, and improving one project at a time.", detail: "My journey is ongoing — every challenge is another opportunity to learn something useful and become a better engineer." },
];

const projects = [
  {
    id: "min-ela", name: "Min Ela", type: "Web application", category: "web", icon: "boxes", color: "mint",
    image: publicAsset("assets/projects/min-ela/cover.avif"),
    images: [
      publicAsset("assets/projects/min-ela/cover.avif"),
      publicAsset("assets/projects/min-ela/moving-process.avif"),
      publicAsset("assets/projects/min-ela/service-selection.avif"),
      publicAsset("assets/projects/min-ela/orders.avif"),
      publicAsset("assets/projects/min-ela/complete-moving.avif")
    ],
    summary: "A moving and storage platform that lets customers choose furniture moving, box rental, or complete moving services and follow their booking from selection to completion.",
    role: "Frontend Developer · Customer Website",
    contribution: "Built the customer-facing experience across service discovery, moving package selection, address and date inputs, order tracking, and the complete moving journey. Designed reusable steps and responsive cards for a clear Arabic booking experience.",
    features: ["Four moving options from basic furniture transport to complete moving services", "Service comparison with room range, packaging, and included benefits", "Room and floor details for accurate moving estimates", "Reusable-box rental and transport options", "Order details, status updates, and next-step actions"],
    challenge: "The main challenge was keeping several service journeys clear without making the booking process feel complicated or repetitive.",
    solution: "Organized the experience around reusable UI patterns and service-specific steps, while keeping customer-facing flows separate from administrative functionality.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Zustand", "TanStack Query", "Leaflet"], live: "", code: "https://github.com/Rawan804/min-ela-website"
  },
  {
    id: "kanbot", name: "Kanbot", type: "Web application", category: "web", icon: "kanban", color: "lavender",
    image: publicAsset("assets/projects/kanbot/cover.avif"),
    images: [
      publicAsset("assets/projects/kanbot/cover.avif"),
      publicAsset("assets/projects/kanbot/backlog.avif"),
      publicAsset("assets/projects/kanbot/sprint-planning.avif"),
      publicAsset("assets/projects/kanbot/board.avif"),
      publicAsset("assets/projects/kanbot/my-week.avif"),
      publicAsset("assets/projects/kanbot/ai-assistant.avif")
    ],
    summary: "An Agile project-management platform designed to help teams organize product work, plan sprints, and follow task progress.",
    role: "Frontend Developer",
    contribution: "Built the frontend across the project workspace: project discovery, backlog management, sprint planning, Kanban workflow, weekly planning, and AI-assisted project actions. Focused on clear information hierarchy, consistent navigation, and practical data-dense layouts.",
    features: ["Project cards and searchable project workspace", "Backlog management with priorities, labels, and estimation", "Sprint planning with planned tasks and progress summaries", "Kanban board for visual workflow and task status", "My Week view for deadlines and scheduled work", "AI Assistant panel for planning and project actions"],
    challenge: "The interface combines many connected planning workflows, from backlog to sprint, board, weekly planning, and AI assistance, without making the experience feel crowded or inconsistent.",
    solution: "Used a consistent component system and clear workspace hierarchy, with reusable cards, filters, status indicators, and focused side panels to keep each workflow easy to navigate.",
    tech: ["React", "TypeScript", "React Router", "Zustand", "TanStack Query", "Zod"], live: "", code: "https://github.com/Rawan804/kanbot-project"
  },
  {
    id: "hotel-staff", name: "Hotel Staff Task Management", type: "Mobile application", category: "mobile", icon: "hotel", color: "peach",
    image: publicAsset("assets/projects/hotel-staff/cover.avif"),
    images: [
      publicAsset("assets/projects/hotel-staff/cover.avif"),
      publicAsset("assets/projects/hotel-staff/prepare-suite.avif"),
      publicAsset("assets/projects/hotel-staff/department-guide.avif"),
      publicAsset("assets/projects/hotel-staff/request.avif"),
      publicAsset("assets/projects/hotel-staff/settings.avif")
    ],
    summary: "A Flutter application that gives hotel employees one clear place to manage daily tasks, department knowledge, guest requests, and account actions.",
    role: "Flutter Developer",
    contribution: "Developed mobile experiences for staff dashboards, task progress, hotel department guidance, request submission, and profile/settings screens. Used role-aware UI and Cubit state management to keep task flows clear.",
    features: ["Daily dashboard with task counts and progress", "Suite preparation subtasks and completion tracking", "Hotel department guide with reception, housekeeping, kitchen, and guest services", "Guest complaint and service request forms", "Notifications, leaves, language, theme, and account actions"],
    challenge: "The application serves several staff roles and combines tasks, guidance, requests, notifications, and account settings while remaining simple on mobile.",
    solution: "Structured each area around a focused mobile workflow, consistent status colors, reusable cards, and Cubit-managed states to keep navigation and updates predictable.",
    tech: ["Flutter", "Dart", "Cubit", "Firebase", "Clean Architecture"], live: "", code: "https://github.com/Rawan804/hotel_app_flutter"
  },
];

const skills = [
  { title: "Mobile development", icon: "mobile", items: ["Flutter", "Dart", "BLoC", "Cubit"] },
  { title: "Web development", icon: "laptop", items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Data & integration", icon: "link", items: ["REST APIs", "Backend Integration", "TanStack Query", "Zustand"] },
  { title: "Tools & teamwork", icon: "toolbox", items: ["Git", "GitHub", "Postman", "Figma", "Agile", "Scrum"] },
];

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2><p>{note}</p></div>;
}

const iconPaths: Record<string, ReactNode> = {
  code: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 4-4 16" /></>,
  mobile: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10 18.5h4" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.15" /><path d="M14 11a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 20.07l1.15-1.15" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  team: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  sparkles: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" /><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" /></>,
  boxes: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" /></>,
  kanban: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M9 4v12m6-12v8" /></>,
  hotel: <><path d="M3 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M3 21h18M7 7h2m4 0h2M7 11h2m4 0h2M7 15h2m4 0h2m-5 6v-4h4v4" /><path d="M17 8h2a2 2 0 0 1 2 2v11" /></>,
  laptop: <><rect x="4" y="4" width="16" height="12" rx="2" /><path d="M2 20h20l-2-4H4l-2 4Z" /></>,
  toolbox: <><rect x="3" y="8" width="18" height="13" rx="2" /><path d="M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 13h18m-11 0v2h4v-2" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" /><path d="M4 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h7" /></>,
  coffee: <><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" /><path d="M17 11h2a2.5 2.5 0 0 1 0 5h-2M7 4c0 1 1 1 1 2M12 3c0 1 1 1 1 2" /></>,
  cloud: <><path d="M20 16.2A4.8 4.8 0 0 0 18 7a6.5 6.5 0 0 0-12.5 1.8A4.2 4.2 0 0 0 6 17h13" /></>,
  moon: <><path d="M20.3 15.2A9 9 0 0 1 8.8 3.7 9 9 0 1 0 20.3 15.2Z" /></>,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
  arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
  close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  image: <><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></>,
  "user-round": <><circle cx="12" cy="8" r="4"/><path d="M5 21a7 7 0 0 1 14 0"/></>,
};

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return <svg className={`icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name] ?? iconPaths.sparkles}</svg>;
}

function BrandIcon({ icon }: { icon: Pick<SimpleIcon, "path"> }) {
  return <svg className="contact-brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={icon.path} /></svg>;
}

function CloudShape() {
  return <svg className="cloud-silhouette" viewBox="0 0 440 260" preserveAspectRatio="none" aria-hidden="true"><path d="M42 218C18 216 5 201 5 181c0-21 16-37 39-39 5-28 28-49 58-51 12-31 42-49 74-43 14-30 43-48 76-44 32 4 53 24 62 51 12-8 27-12 42-9 25 4 43 22 46 46 22 6 33 22 33 42 0 23-17 41-43 44-5 20-22 31-47 31H42Z" /></svg>;
}

function PaperPlaneRoute({ reduceMotion, selectedStep, setSelectedStep }: { reduceMotion: boolean; selectedStep: string | null; setSelectedStep: (value: string | null) => void }) {
  const routeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: routeRef, offset: ["start 78%", "end 28%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 85, damping: 24, mass: 0.35 });
  const top = useTransform(progress, [0, 1], ["1.5%", "96.5%"]);
  const left = useTransform(progress, [0, .2, .4, .6, .8, 1], ["50%", "23%", "77%", "23%", "77%", "50%"]);
  const rotate = useTransform(progress, [0, .2, .4, .6, .8, 1], [-12, 28, -28, 28, -28, -12]);
  return (
    <div className="timeline" ref={routeRef}>
      <svg className="flight-route" viewBox="0 0 1000 2040" preserveAspectRatio="none" aria-hidden="true">
        <path className="flight-route-shadow" d="M500 35 C500 190 225 180 225 350 S775 535 775 690 S225 875 225 1030 S775 1215 775 1370 S500 1560 500 1730 L500 2005" />
        <path className="flight-route-line" d="M500 35 C500 190 225 180 225 350 S775 535 775 690 S225 875 225 1030 S775 1215 775 1370 S500 1560 500 1730 L500 2005" />
      </svg>
      <motion.div className="flight-plane" style={{ top, left, rotate }} aria-hidden="true">
        <svg viewBox="0 0 64 64"><path d="M57 7 8 27.5c-2.5 1-2.4 4.6.2 5.4l18 5.4 5.4 18c.8 2.6 4.4 2.7 5.4.2L57 7Z"/><path d="m26.2 38.3 15-15"/></svg>
      </motion.div>
      {journey.map((step, i) => <motion.article key={step.n} className={`journey-item ${i % 2 ? "right" : "left"}`} initial={reduceMotion ? false : { opacity: 0, y: 42, scale: .96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: .15 }} transition={{ duration: reduceMotion ? 0 : .65, delay: reduceMotion ? 0 : .06, type: "spring", stiffness: 78, damping: 16 }}>
        <button type="button" className={`journey-card ${step.color}`} aria-expanded={selectedStep === step.n} onClick={() => setSelectedStep(selectedStep === step.n ? null : step.n)}>
          <span className="journey-card-content">
            <span className="journey-card-top"><span className="step-number">STOP {step.n} / 06</span><span className="step-icon"><Icon name={step.icon} /></span></span>
            <span className="journey-era">{step.era}</span><span className="journey-title">{step.title}</span><span className="journey-summary">{step.text}</span>
            <span className="tag-list">{step.tags.map(t => <span className="tag" key={t}>{t}</span>)}</span>
            {selectedStep === step.n && <span className="chapter-detail">{step.detail}</span>}
            <span className="cloud-prompt">{selectedStep === step.n ? "Close chapter" : "Explore this stop"} <Icon name={selectedStep === step.n ? "close" : "arrow"} /></span>
          </span>
        </button>
        <span className="timeline-dot"><Icon name={step.icon} /></span>
      </motion.article>)}
    </div>
  );
}

export function App() {
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const [activeProjectImage, setActiveProjectImage] = useState(0);
  const [filter, setFilter] = useState("all");
  const [selectedStep, setSelectedStep] = useState<string | null>(null);
  const [nightMode, setNightMode] = useState(false);
  const reduceMotion = useReducedMotion();
  const visibleProjects = useMemo(() => filter === "all" ? projects : projects.filter(p => p.category === filter), [filter]);

  return (
    <div className={`site-shell ${nightMode ? "night-mode" : ""}`}>
      <div className="star-field" aria-hidden="true">
        {Array.from({ length: 88 }).map((_, i) => (
          <span key={i} style={{ "--star-x": `${(i * 37 + 7) % 100}%`, "--star-y": `${(i * 53 + 11) % 88}%`, "--star-size": `${i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1}px`, "--star-delay": `${(i % 7) * .38}s` } as CSSProperties} />
        ))}
      </div>
      <div className="night-moon" aria-hidden="true"><span /></div>
      <div className="sky-clouds" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">r.</span><span>rawan aidi</span></a>
        <nav><a href="#about">About</a><a href="#journey">Journey</a><a href="#projects">Projects</a><a href="#toolkit">Toolkit</a><a href="#contact">Contact</a></nav>
        <div className="topbar-actions">
          <button className="theme-toggle" type="button" role="switch" aria-checked={nightMode} aria-label="Toggle night mode" onClick={() => setNightMode(v => !v)}>
            <Icon name={nightMode ? "moon" : "sun"} />
      
          </button>
          <a className="nav-cta" href="#contact">Let’s connect <Icon name="arrow" /></a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
          
            <p className="hero-kicker">HELLO THERE, I'M</p>
            <h1>Rawan <em>Aidi.</em></h1>
            <h2>Software Engineer <span>·</span> Flutter & Web Developer</h2>
            <p className="hero-intro">I turn ideas into thoughtful digital experiences — from mobile apps to responsive web applications. Always curious, always learning, and always building.</p>
            <div className="hero-actions"><a className="button button-primary" href="#journey">Explore my journey <span>↓</span></a><a className="button button-quiet" href="#projects">View projects <span>↗</span></a></div>
            <div className="hero-footnote"><Icon name="sparkles" /> A little code, a little coffee, and a lot of curiosity.</div>
          </div>
          <motion.div className="hero-art portrait-art" aria-label="Rawan Aidi portrait" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : .7 }}>
            <div className="portrait-backdrop" aria-hidden="true"><span /><span /><span /></div>
            <div className="portrait-frame">
              <img src={publicAsset("assets/rawan-profile.avif")} alt="Rawan Aidi" onError={(event) => { event.currentTarget.style.display = "none"; }} />
              <div className="portrait-placeholder" aria-hidden="true"><span>RA</span></div>
            </div>
            <div className="portrait-sticker sticker-learning"><Icon name="book" /><span>always learning</span></div>
            <div className="portrait-sticker sticker-tech sticker-react">React</div>
            <div className="portrait-sticker sticker-tech sticker-flutter">Flutter</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-stamp">A LITTLE<br/>ABOUT ME <Icon name="book" /></div>
          <div className="about-copy"><SectionHeading eyebrow="01 / THE PERSON BEHIND THE CODE" title="More than just lines of code." note="A curious mind with a soft spot for cozy cafés and rainy afternoons." />
            <p>I'm a Software Engineering student who enjoys understanding how things work and turning that understanding into useful products. My path began with mobile development, then grew into web development — and every step taught me a new way to think, build, and collaborate.</p>
            <p>I care about interfaces that feel natural, code that stays maintainable, and applications that can grow without becoming difficult to work with. Outside the code, you'll probably find me with a coffee, a laptop, and a new thing to learn.</p>
            <div className="about-values"><span><Icon name="sparkles" /> Curious by nature</span><span><Icon name="sparkles" /> Thoughtful by design</span><span><Icon name="sparkles" /> Growing every day</span></div>
          </div>
          <div className="about-side"><div className="polaroid"><div className="polaroid-art"><img src={publicAsset("assets/coffee-coding.avif")} alt="Coffee beside a laptop while coding" /></div><p>small steps, meaningful progress.</p></div><span className="side-doodle"><Icon name="sparkles" /></span></div>
        </section>

        <section className="journey section-wrap" id="journey">
          <SectionHeading eyebrow="02 / HOW IT STARTED & WHERE I'M GOING" title="A little flight through my journey." note="Six stops, countless lessons, and a paper plane carrying every little milestone along the way." />
          <div className="journey-intro"><Icon name="cloud" /><p>Every stop tells a part of the story. Follow the flight, explore a chapter, and see how one step led to another.</p><Icon name="sparkles" /></div>
          <PaperPlaneRoute reduceMotion={!!reduceMotion} selectedStep={selectedStep} setSelectedStep={setSelectedStep} />
          <div className="journey-end"><Icon name="coffee" /><p>Flight continues... next stop: wherever curiosity takes me.</p></div>
        </section>

        <section className="projects section-wrap" id="projects">
          <SectionHeading eyebrow="03 / THINGS I'VE BUILT" title="A few projects, a lot of learning." note="A selection of mobile and web projects I've worked on. Choose a project to explore the details." />
          <div className="projects-intro-row">
            <p className="projects-intro-copy">A closer look at the ideas, decisions, and details behind the things I build.</p>
            <div className="project-toolbar"><div className="project-filters">{[["all","All projects"],["mobile","Mobile"],["web","Web"]].map(([key,label]) => <button key={key} className={filter === key ? "active" : ""} onClick={() => setFilter(key)}>{label}</button>)}</div><span>{visibleProjects.length} projects</span></div>
          </div>
          <div className="project-grid">{visibleProjects.map((p, i) => <motion.button layout={!reduceMotion} key={p.id} className={`project-card ${p.color}`} onClick={() => { setSelected(p); setActiveProjectImage(0); }} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reduceMotion ? 0 : i * .12 }}>
            <span className="project-card-content">
              <span className="project-visual">
                <img className="project-screenshot" src={p.image} alt={`${p.name} interface preview`} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.removeAttribute("data-hidden"); }} />
                <span className="project-visual-fallback" data-hidden="true"><span className="mock-window"><span className="mock-bar"><i/><i/><i/></span><span className="mock-content"><Icon name={p.icon} /><b>{p.name}</b><small>{p.type}</small><span className="mock-lines"><i/><i/><i/></span></span></span></span>
                <span className="project-image-label"><Icon name="image" /> Project preview</span>
              </span>
              <span className="project-info">
                <span className="project-meta"><span>{p.type}</span><span>0{i + 1} / 0{projects.length}</span></span>
                <span className="project-title">{p.name}</span>
                <span className="project-summary">{p.summary}</span>
                <span className="project-role"><Icon name="user-round" /> {p.role}</span>
                <span className="tag-list project-tags">{p.tech.slice(0, 4).map(t => <span className="tag" key={t}>{t}</span>)}</span>
                <span className="project-bottom"><span>View case study</span><Icon name="arrow" /></span>
              </span>
            </span>
          </motion.button>)}</div>
          <p className="project-note"><Icon name="sparkles" /> Each project opens a closer look at its purpose, my contribution, key features, and the thinking behind the implementation.</p>
        </section>

        <section className="toolkit section-wrap" id="toolkit">
          <SectionHeading eyebrow="04 / MY EVERYDAY TOOLKIT" title="Tools I like to build with." note="Technologies and practices I've explored through learning and hands-on projects." />
          <div className="toolkit-grid">{skills.map((group, i) => <motion.div className="toolkit-card" key={group.title} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reduceMotion ? 0 : i * .07 }}><Icon className="toolkit-icon" name={group.icon} /><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div></motion.div>)}</div>
          <div className="toolkit-note"><Icon name="sparkles" /><p>My favorite tool is still the willingness to learn something new.</p></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-cloud"><Icon name="cloud" /></div><SectionHeading eyebrow="05 / THE NEXT CHAPTER COULD START HERE" title="Let's make something meaningful." note="Have an opportunity, an idea? contact with me" />

          <div className="contact-links"><a href={`mailto:${SITE.email}`}><BrandIcon icon={siGmail} /><small>EMAIL</small><span>{SITE.email}</span><Icon name="arrow" /></a><a href={SITE.linkedin} target="_blank" rel="noreferrer"><svg className="contact-brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.728v20.543C0 23.225.792 24 1.771 24h20.451C23.2 24 24 23.225 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" /></svg><small>LINKEDIN</small><span>Let's connect</span><Icon name="arrow" /></a><a href={SITE.github} target="_blank" rel="noreferrer"><BrandIcon icon={siGithub} /><small>GITHUB</small><span>Explore my code</span><Icon name="arrow" /></a><a href={`tel:${SITE.phone}`}><PhoneCall className="contact-brand-icon" aria-hidden="true" /><small>PHONE</small><span>{SITE.phone}</span><Icon name="arrow" /></a></div>
          <footer><a href="#home">Back to top ↑</a></footer>
        </section>
      </main>

      <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-label={`${selected.name} details`} initial={reduceMotion ? false : { opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduceMotion ? {} : { opacity: 0, y: 18 }} onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close"><Icon name="close" /></button>
        <div className={`modal-hero ${selected.color}`}>
          <div className="modal-hero-copy"><span className="eyebrow">PROJECT CASE STUDY</span><span className="modal-project-type">{selected.type}</span><h2>{selected.name}</h2><p>{selected.summary}</p></div>
          <div className="modal-hero-icon"><Icon name={selected.icon} /></div>
        </div>
        <div className="modal-body">
          <div className="modal-overview-strip"><span><small>MY ROLE</small><b>{selected.role}</b></span><span><small>PROJECT TYPE</small><b>{selected.type}</b></span></div>
          <div className="modal-gallery">
            <div className="modal-gallery-main">
              <img src={selected.images[activeProjectImage] || selected.image} alt={`${selected.name} screenshot ${activeProjectImage + 1}`} onError={(event) => { event.currentTarget.style.display = "none"; event.currentTarget.nextElementSibling?.removeAttribute("data-hidden"); }} />
              <div className="gallery-fallback" data-hidden="true"><Icon name={selected.icon}/><span>Add project screenshots to the assets folder to display the interface here.</span></div>
              <span className="gallery-count">{String(activeProjectImage + 1).padStart(2,"0")} / {String(selected.images.length).padStart(2,"0")}</span>
            </div>
            {selected.images.length > 1 && <div className="modal-gallery-thumbs">{selected.images.map((src, index) => <button key={src} className={activeProjectImage === index ? "active" : ""} onClick={() => setActiveProjectImage(index)} aria-label={`Show screenshot ${index + 1}`}><img src={src} alt="" /></button>)}</div>}
          </div>
          <div className="modal-section"><span className="modal-section-kicker">01 / THE PROJECT</span><h3>What is it about?</h3><p>{selected.summary}</p></div>
          <div className="modal-section"><span className="modal-section-kicker">02 / MY CONTRIBUTION</span><h3>What I worked on</h3><p>{selected.contribution}</p></div>
          <div className="modal-section"><span className="modal-section-kicker">03 / HIGHLIGHTS</span><h3>Key features</h3><ul className="feature-list">{selected.features.map((feature, index) => <li key={feature}><span>{String(index + 1).padStart(2,"0")}</span>{feature}</li>)}</ul></div>
          <div className="modal-two-columns"><div className="modal-section"><span className="modal-section-kicker">04 / THE CHALLENGE</span><h3>A problem to solve</h3><p>{selected.challenge}</p></div><div className="modal-section"><span className="modal-section-kicker">05 / THE APPROACH</span><h3>How I approached it</h3><p>{selected.solution}</p></div></div>
          <div className="modal-section"><span className="modal-section-kicker">06 / BUILT WITH</span><h3>Technologies & tools</h3><div className="tag-list modal-tech">{selected.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div></div>
          <div className="modal-actions">{selected.live ? <a className="button button-primary" href={selected.live} target="_blank" rel="noreferrer">Live project <Icon name="arrow" /></a> : null}{selected.code ? <a className="button button-quiet" href={selected.code} target="_blank" rel="noreferrer">Source code <Icon name="arrow" /></a> : null}{!selected.live && !selected.code && <p className="link-pending">Project links will be added when they are ready to share.</p>}</div>
        </div>
      </motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}

export default App;
