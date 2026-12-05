import avatarImg from "./imports/PHOTO-2026-08-12-21-49-56.jpg";
import moneyTrackerOverview from "./imports/money-tracker/overview.png";
import moneyTrackerAnalytics from "./imports/money-tracker/analytics.png";
import moneyTrackerWallets from "./imports/money-tracker/wallets.png";
import moneyTrackerTransaction from "./imports/money-tracker/add-transaction.png";
import supporterJersey from "./imports/design-projects/supporter-jersey.jpg";
import tekkenTopiaCover from "./imports/web-projects/tekken-topia.png";
import kantinUiCover from "./imports/web-projects/kantin-ui-prototype.png";
import pkOsisCover from "./imports/web-projects/pk-osis-smansa.png";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Lenis from "lenis";
import { useState, useEffect, useRef, useCallback } from "react";
import { Link, useNavigate } from "react-router";

// ─────────────────────────────────────────────────────────
//  PORTFOLIO DATA — edit everything here
// ─────────────────────────────────────────────────────────

export const DATA = {
  name: "Cindy Hillary Guinevere Posumah",
  title: "Information Systems Student · UI/UX & Web",
  location: "Manado, Indonesia",
  email: "cyhguin@gmail.com",
  instagram: "@chlyvr",
  instagramUrl: "https://instagram.com/chlyvr",
  linkedin: "linkedin.com/in/cindyhillary",
  github: "github.com/HILLARYgvre",
  githubUrl: "https://github.com/HILLARYgvre",
  about:
    "Currently studying Information Systems at Fasilkom UI, I operate at the intersection of technology, design, and strategy. I specialize in web development and UI/UX design while driving initiatives with strong leadership and business management skills.",
  avatar: avatarImg,
  skills: ["UI/UX Design", "Web Development", "HTML", "CSS", "JavaScript", "Canva", "Figma", "Leadership", "Event Management", "Public Speaking"],
  experience: {
    design: [
      { role: "Software Engineer Intern", company: "SBF FASILKOM UI", period: "2026 — Present", description: "Currently contributing as a Software Engineer Intern and working collaboratively on an active software development project." },
      { role: "Mobile Developer — Open Class", company: "RISTEK FASILKOM UI", period: "2026 — Present", description: "Participating in the RISTEK FASILKOM UI Open Class as a Mobile Developer while actively developing a mobile application." },
      { role: "Graphic Designer", company: "Self-initiated", period: "2023 — Present", description: "Designing visual communication materials using Canva since 2023 — including event posters, billboards (baliho), banners, social media graphics, and promotional assets for various school events and community initiatives." },
      { role: "UI/UX Designer", company: "Self-initiated", period: "2025 — Present", description: "Newcomer to UI/UX design, exploring the fundamentals of user research, wireframing, and visual interface design. Eager to grow and apply design thinking to real-world problems." },
      { role: "Junior Web Developer", company: "Self-initiated", period: "2025 — Present", description: "Building foundational skills in HTML, CSS, and JavaScript. Developing small projects to grow understanding of frontend development and responsive design." },
      { role: "Design & Documentation Staff", company: "LDKO SPENSA", period: "2023", description: "Handled visual design assets and event documentation for a large school leadership training program." },
    ],
    leadership: [
      { role: "President, Class Representative", company: "PKOSIS SMAN 1 MANADO", period: "2025", description: "Led the class representative body, coordinating student aspirations and liaising between students and school administration." },
      { role: "Steering Committee", company: "SMANSACUP · LDKO 2026 · MPLS 2025 · FUNBYTE 2025 · PKOSIS Community Services 2026 · Graduation SMANSA 2025", period: "2025 — 2026", description: "Directed multiple large-scale school events end-to-end — from planning and team management to execution and evaluation, coordinating cross-functional committees." },
      { role: "Project Leader", company: "PKOSIS 2025 — ASPIRASI KITA · Graduation SMANSA 2026", period: "2025 — 2026", description: "Led flagship community and graduation projects, managing stakeholder coordination, timelines, and team deliverables from ideation to completion." },
      { role: "Project Director", company: "MAIMOKUMAN Business Project", period: "2023", description: "Directed a student-led business project, overseeing strategy, team roles, and presentation to a panel of evaluators." },
      { role: "Master of Ceremony", company: "DIES NATALIES SMANSA 2025 · Graduation SMANSA 2025", period: "2025", description: "Hosted two major school ceremonies, delivering composed and professional performances in front of large audiences." },
      { role: "Liaison Officer", company: "KEJURNAS KARATE SULUTOPEN", period: "2025", description: "Served as official liaison officer for a national-level karate championship held in North Sulawesi." },
      { role: "Green Ambassador", company: "SMAN 1 MANADO", period: "2025", description: "Represented both SMAN 1 MANADO and the city of Manado in environmental advocacy initiatives and sustainability campaigns." },
      { role: "Vice Treasurer, Student Council", company: "Junior High School", period: "2022 — 2023", description: "Managed financial records and budgeting for student council activities and school events." },
    ],
  },
  education: [
    { degree: "S1 Information Systems", school: "Universitas Indonesia — Fasilkom UI", period: "2026 — Present", note: "Faculty of Computer Science" },
    { degree: "Senior High School", school: "SMAN 1 MANADO", period: "2023 — 2026", note: "" },
  ],
  languages: [
    { language: "Bahasa Indonesia", level: "Native / First Language", proficiency: 100 },
    { language: "English", level: "Advanced", proficiency: 85 },
    { language: "Deutsch", level: "Beginner", proficiency: 28 },
  ],
  projects: [
    // Newest first: add every new project at the top of this list.
    // type accepts "Web", "Design", or "App". Leave link empty while it is not published.
    { title: "SMANSA Supporter Jersey", type: "Design", description: "A varsity-inspired supporter jersey created for SMAN 1 Manado, featuring a navy, white, and red identity with custom front and back graphics.", tags: ["Apparel Design", "Jersey", "Brand Identity"], link: "", image: supporterJersey },
    { title: "PK–OSIS SMAN 1 Manado", type: "Web", description: "The official profile website for Perwakilan Kelas and OSIS SMA Negeri 1 Manado, presenting the organization, programs, gallery, and contact information.", tags: ["React", "Organization Website", "Responsive"], link: "https://peksis25.vercel.app", image: pkOsisCover },
    { title: "KantinUI", type: "Web", status: "Prototype", description: "An interactive canteen discovery prototype for Universitas Indonesia, combining campus maps, food search, price filters, crowd status, routes, menus, and favorites.", tags: ["Prototype", "UI/UX", "Responsive Web"], link: "https://proto-kantin-ui.vercel.app", image: kantinUiCover },
    { title: "TEKKEN-TOPIA: Pixel Brawl", type: "Web", description: "A 2D pixel arcade fighting game inspired by Tekken and Growtopia, featuring 1P versus CPU and 2P local-versus game modes.", tags: ["React", "2D Game", "Pixel Art"], link: "https://gamehihiu.vercel.app", image: tekkenTopiaCover },
    {
      title: "Money Tracker",
      type: "Design",
      description: "A mobile personal-finance experience for tracking balances, transactions, spending analytics, wallets, budgets, and recurring bills in one clear interface.",
      tags: ["UI/UX", "Mobile App", "Fintech"],
      link: "",
      image: moneyTrackerOverview,
      gallery: [moneyTrackerOverview, moneyTrackerAnalytics, moneyTrackerWallets, moneyTrackerTransaction],
    },
    { title: "Car Store", type: "Web", description: "An online car store website showcasing vehicles for sale, built as part of a web development learning journey.", tags: ["HTML", "CSS", "JavaScript"], link: "https://projekwebev.netlify.app/", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=500&fit=crop&auto=format" },
    { title: "Bunaken Article", type: "Web", description: "A website dedicated to articles and stories about Bunaken — one of Indonesia's most iconic marine national parks, located in Manado.", tags: ["HTML", "CSS", "JavaScript"], link: "https://bunakenarticle.netlify.app", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=500&fit=crop&auto=format" },
    { title: "My Next App", type: "App", description: "Soon.", tags: ["App", "UI/UX", "Coming Soon"], link: "", image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop&auto=format" },
  ],
  hobbies: [
    { emoji: "🎨", label: "Painting", desc: "Expressing creativity through color, strokes & canvas" },
    { emoji: "♟️", label: "Chess", desc: "Strategic thinking and problem-solving over the board" },
    { emoji: "🏀", label: "Basketball", desc: "Playing and watching — love the energy of the game" },
    { emoji: "🎱", label: "Billiards", desc: "Precision, patience and a good game with friends" },
    { emoji: "📚", label: "Reading", desc: "From self-development books to tech and design articles" },
    { emoji: "✍️", label: "Poets & Writing", desc: "Putting thoughts and feelings into words and verses" },
  ],
} as const;

// ─────────────────────────────────────────────────────────
//  THEME
// ─────────────────────────────────────────────────────────

export const C = {
  pink:   "#d60270",
  purple: "#9b4f96",
  blue:   "#0038a8",
  grad:   "linear-gradient(135deg, #d60270 0%, #9b4f96 50%, #0038a8 100%)",
  gradH:  "linear-gradient(90deg, #d60270 0%, #9b4f96 50%, #0038a8 100%)",
  bg:     "#fbf8fc",
  card:   "#ffffff",
  cardAlt:"#f7edf5",
  border: "#eadfea",
  text:   "#211525",
  sub:    "#5d4a61",
  muted:  "#99889e",
};

// ── Hooks ─────────────────────────────────────────────────

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [display, setDisplay] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = words[wordIdx % words.length];
    const t = setTimeout(() => {
      if (!deleting) {
        setDisplay(current.slice(0, display.length + 1));
        if (display.length + 1 === current.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setDisplay(current.slice(0, display.length - 1));
        if (display.length - 1 === 0) { setDeleting(false); setWordIdx(w => w + 1); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [display, deleting, wordIdx, words, speed, pause]);
  return display;
}

function useCounter(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          setCount(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(tick); else setCount(target);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target, duration]);
  return { count, ref };
}

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 36, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SmokeBackdrop() {
  const { scrollYProgress } = useScroll();
  const smokeOneY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const smokeTwoY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);

  return (
    <div className="smoke-scene pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <motion.div className="smoke smoke-one" style={{ y: smokeOneY }} />
      <motion.div className="smoke smoke-two" style={{ y: smokeTwoY }} />
      <div className="smoke smoke-three" />
    </div>
  );
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2200); return () => clearTimeout(t); }, [onDone]);
  return (
    <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-full text-xs font-mono font-semibold text-white flex items-center gap-2 whitespace-nowrap"
      style={{ background: C.grad, boxShadow: "0 8px 32px rgba(147,51,234,0.3)", animation: "fadeUp 0.3s ease" }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
        <path d="m5 12 4 4L19 6" />
      </svg>
      {message}
    </div>
  );
}

// ── Small components ──────────────────────────────────────

function Tag({ children }: { children: string }) {
  return (
    <span className="inline-block text-[9px] font-mono font-semibold tracking-widest uppercase px-2 py-0.5 rounded-full"
      style={{ background: `${C.purple}12`, color: C.purple, border: `1px solid ${C.purple}28` }}>
      {children}
    </span>
  );
}

function SectionHeading({ color, children }: { color: string; children: string }) {
  const words = children.split(" ");
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-1 h-5 rounded-full" style={{ background: C.grad }} />
      <motion.span
        className="flex flex-wrap text-xs font-mono font-bold tracking-[0.25em] uppercase"
        style={{ color }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.8 }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
      >
        {words.map((word) => (
          <motion.span
            key={word}
            className="mr-[0.5em]"
            variants={{
              hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
              visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.45 } },
            }}
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${color}35, transparent)` }} />
    </div>
  );
}

type ExpEntry = { role: string; company: string; period: string; description: string };

function ExpRow({ exp, isLast }: { exp: ExpEntry; isLast: boolean }) {
  return (
    <div>
      <div className="flex flex-col sm:grid sm:grid-cols-[110px_1fr] gap-1 sm:gap-5 py-4">
        <span className="text-[10px] font-mono pt-0.5 shrink-0" style={{ color: C.muted }}>{exp.period}</span>
        <div>
          <p className="text-sm font-semibold leading-snug mb-0.5" style={{ color: C.text }}>{exp.role}</p>
          <p className="text-[11px] font-mono mb-1.5 leading-snug" style={{ color: C.pink }}>@ {exp.company}</p>
          <p className="text-xs leading-relaxed" style={{ color: C.sub }}>{exp.description}</p>
        </div>
      </div>
      {!isLast && <div className="h-px" style={{ background: C.border }} />}
    </div>
  );
}

function ProjectCard({ project, i }: { project: typeof DATA.projects[number]; i: number }) {
  const navigate = useNavigate();
  const accents = [C.pink, C.purple, C.blue, C.pink, C.purple];
  const accent = accents[i % accents.length];
  const destination = project.type === "Design"
    ? "/design"
    : project.type === "Web"
      ? `/web/${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`
      : "";
  const isPublished = Boolean(destination);
  const handleClick = () => {
    if (destination) navigate(destination);
  };
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -10, rotateX: 1.5 }}
      className={`project-card group relative flex min-h-[470px] flex-col overflow-hidden rounded-[26px] lg:min-h-[560px] ${isPublished ? "cursor-pointer" : "cursor-default"}`}
      style={{ background: C.card, border: `1px solid ${accent}25`, boxShadow: `0 18px 55px ${accent}16` }}
      onClick={handleClick}
      role={isPublished ? "link" : undefined}
      tabIndex={isPublished ? 0 : undefined}
      onKeyDown={(e) => e.key === "Enter" && handleClick()}
    >
      {/* The project image fills the card and stays translucent for readable content. */}
      <img src={project.image} alt="" loading="lazy" className="project-backdrop absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/45 to-white/90" />
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full blur-2xl"
        style={{ background: `${accent}28` }} />
      <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: C.grad }} />
      <div className="pointer-events-none absolute inset-3 rounded-[19px]" style={{ border: "1px solid rgba(255,255,255,.7)" }} />

      <div className="relative z-10 flex items-start justify-between p-5">
        <div className="flex items-center gap-2">
          <span
            className="inline-block rounded-full px-3 py-1.5 text-[9px] font-mono font-bold tracking-widest uppercase backdrop-blur-md"
            style={{ background: "rgba(255,255,255,.8)", color: accent, border: `1px solid ${accent}28` }}
          >
            {project.type}
          </span>
          {"status" in project && (
            <span className="rounded-full px-2.5 py-1.5 text-[8px] font-mono font-bold uppercase tracking-wider"
              style={{ background: "rgba(255,255,255,.8)", color: C.pink, border: `1px solid ${C.pink}28` }}>
              {project.status}
            </span>
          )}
          {!isPublished && (
            <span className="rounded-full px-2.5 py-1.5 text-[8px] font-mono font-bold uppercase tracking-wider"
              style={{ background: `${accent}12`, color: accent }}>
              Soon
            </span>
          )}
        </div>
        <span className="font-mono text-[10px] font-medium tracking-[0.18em]" style={{ color: C.muted }}>
          {String(i + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="relative z-10 mt-auto p-4 sm:ml-auto sm:w-[72%] lg:w-[58%] lg:p-7">
        <div className="project-content rounded-[20px] p-5 backdrop-blur-xl"
          style={{ background: "rgba(255,255,255,.78)", border: "1px solid rgba(255,255,255,.9)", boxShadow: "0 14px 40px rgba(15,23,42,.10)" }}>
          <div className="mb-3 flex items-start justify-between gap-4">
            <h3 className="text-xl font-extrabold leading-snug tracking-[-0.03em] transition-colors" style={{ color: C.text }}>
              {project.title}
            </h3>
            <motion.div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-lg"
              style={{ background: C.grad }}
              whileHover={{ rotate: 45, scale: 1.08 }}
            >
              {isPublished ? (
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              ) : (
                <span className="text-sm">•••</span>
              )}
            </motion.div>
          </div>
          <p className="mb-4 line-clamp-3 text-xs leading-relaxed" style={{ color: C.sub }}>{project.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </div>
        </div>
      </div>
      <div className="project-shine pointer-events-none absolute inset-0" />
    </motion.article>
  );
}

function HobbyCard({ hobby, i }: { hobby: typeof DATA.hobbies[number]; i: number }) {
  const [hovered, setHovered] = useState(false);
  const color = [C.pink, C.purple, C.blue][i % 3];
  return (
    <div className="rounded-2xl p-4 flex gap-3 items-start transition-all duration-300 cursor-default"
      style={{ background: hovered ? `${color}0c` : C.card, border: `1.5px solid ${hovered ? color + "38" : C.border}`, transform: hovered ? "translateY(-2px)" : "none", boxShadow: hovered ? `0 6px 20px ${color}12` : "none" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[9px] font-mono font-semibold"
        style={{ color, background: `${color}0d`, border: `1px solid ${color}20` }}>
        {String(i + 1).padStart(2, "0")}
      </span>
      <div>
        <p className="text-xs font-semibold mb-0.5" style={{ color: hovered ? color : C.text }}>{hobby.label}</p>
        <p className="text-[11px] leading-relaxed" style={{ color: C.muted }}>{hobby.desc}</p>
      </div>
    </div>
  );
}

function StatCard({ stat, index }: { stat: { value: number; suffix: string; label: string; detail: string }; index: number }) {
  const { count, ref } = useCounter(stat.value);
  return (
    <div
      ref={ref}
      className="min-w-0 px-3 py-4 text-left sm:px-4 lg:px-3"
      style={{ borderLeft: index > 0 ? `1px solid ${C.border}` : "none" }}
    >
      <p className="mb-2 text-2xl font-extrabold tracking-[-0.05em]" style={{ color: C.text }}>
        {count}{stat.suffix}
      </p>
      <p className="mb-1 text-[9px] font-mono font-medium uppercase tracking-[0.12em]" style={{ color: C.purple }}>
        {stat.label}
      </p>
      <p className="text-[9px] leading-snug" style={{ color: C.muted }}>{stat.detail}</p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────
//  NAV
// ─────────────────────────────────────────────────────────

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Exp." },
  { id: "education", label: "Edu." },
  { id: "projects", label: "Projects" },
  { id: "languages", label: "Lang." },
  { id: "hobbies", label: "Hobbies" },
];

const STATS = [
  { value: 11, suffix: "+", label: "Projects", detail: "Events managed" },
  { value: 3, suffix: "+", label: "Experience", detail: "Years creating" },
  { value: 10, suffix: "+", label: "Capabilities", detail: "Creative & tech" },
];

// ─────────────────────────────────────────────────────────
//  APP
// ─────────────────────────────────────────────────────────

export default function App() {
  const [active, setActive]   = useState("about");
  const [progress, setProgress] = useState(0);
  const [expTab, setExpTab]   = useState<"design" | "leadership">("design");
  const [filter, setFilter]   = useState<"All" | "Web" | "Design" | "App">("All");
  const [toast, setToast]     = useState("");
  const [showTop, setShowTop] = useState(false);
  const [projectIndex, setProjectIndex] = useState(0);
  const [projectDirection, setProjectDirection] = useState(1);
  const [projectPaused, setProjectPaused] = useState(false);

  const typed = useTypewriter(["UI/UX Designer", "Web Developer", "Graphic Designer", "Event Leader", "Problem Solver"]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const copyEmail = useCallback(() => {
    try {
      navigator.clipboard.writeText(DATA.email).then(() => setToast("Email copied!")).catch(fb);
    } catch { fb(); }
    function fb() {
      const el = document.createElement("textarea");
      el.value = DATA.email;
      el.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(el); el.select();
      document.execCommand("copy"); document.body.removeChild(el);
      setToast("Email copied!");
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setProgress(el.scrollTop / (el.scrollHeight - el.clientHeight));
      setShowTop(el.scrollTop > 300);
      for (const n of [...NAV].reverse()) {
        const sec = document.getElementById(n.id);
        if (sec && sec.getBoundingClientRect().top <= 120) { setActive(n.id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = DATA.projects.filter(p => filter === "All" || p.type === filter);
  const skillColors = [C.pink, C.purple, C.blue];

  useEffect(() => {
    setProjectIndex(0);
    setProjectDirection(1);
  }, [filter]);

  useEffect(() => {
    if (projectPaused || filtered.length <= 1) return;
    const timer = window.setInterval(() => {
      setProjectDirection(1);
      setProjectIndex((current) => (current + 1) % filtered.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [filter, filtered.length, projectPaused]);

  const changeProject = (step: number) => {
    setProjectDirection(step);
    setProjectIndex((current) => (current + step + filtered.length) % filtered.length);
  };

  return (
    <div style={{ background: C.bg, color: C.text, minHeight: "100vh" }}>
      {toast && <Toast message={toast} onDone={() => setToast("")} />}
      <SmokeBackdrop />

      {/* ── decorative diagonal gradient mesh (flag blended in) ── */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        {/* main soft aurora */}
        <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full blur-[180px] opacity-[0.13]"
          style={{ background: `radial-gradient(circle, ${C.blue}, transparent 70%)` }} />
        <div className="absolute top-[30%] -left-60 w-[600px] h-[600px] rounded-full blur-[160px] opacity-[0.10]"
          style={{ background: `radial-gradient(circle, ${C.pink}, transparent 70%)` }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full blur-[150px] opacity-[0.09]"
          style={{ background: `radial-gradient(circle, ${C.purple}, transparent 70%)` }} />
        {/* subtle diagonal colour wash */}
        <div className="absolute inset-0 opacity-[0.025]"
          style={{ background: C.grad }} />
      </div>

      {/* ── scroll progress ── */}
      <div className="fixed top-0 left-0 right-0 z-[70] h-[3px]" style={{ background: `${C.border}` }}>
        <div className="h-full transition-[width] duration-100"
          style={{ width: `${progress * 100}%`, background: C.grad }} />
      </div>

      {/* ── back to top ── */}
      {showTop && (
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-20 right-4 z-50 w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all duration-300 hover:scale-110 shadow-lg"
          style={{ background: C.grad }}>
          ↑
        </button>
      )}

      {/* ── NAV — pill on desktop/tablet, scrollable row on mobile ── */}
      <nav className="fixed top-3 left-0 right-0 z-50 flex justify-center px-3">
        <div className="flex w-full max-w-[1200px] items-center justify-between rounded-2xl p-1.5"
          style={{ background: "rgba(255,255,255,0.9)", border: `1px solid ${C.border}`, backdropFilter: "blur(20px)", boxShadow: "0 12px 40px rgba(15,23,42,0.08)" }}>
          <a href="#about" className="hidden sm:flex items-center gap-2.5 pl-2 pr-4" aria-label="Back to introduction">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[9px] font-bold text-white" style={{ background: C.grad }}>CY</span>
            <span className="text-[10px] font-mono font-semibold tracking-[0.16em] uppercase" style={{ color: C.text }}>Portfolio</span>
          </a>
          <div className="flex items-center gap-0.5 max-w-full overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {NAV.map((n) => {
              const on = active === n.id;
              return (
                <a key={n.id} href={`#${n.id}`} onClick={() => setActive(n.id)}
                  className="relative shrink-0 px-3 py-1.5 rounded-lg text-[9px] sm:text-[10px] font-mono tracking-wider uppercase transition-all duration-200 whitespace-nowrap"
                  style={{ color: on ? C.text : C.muted, background: on ? "#f1f4f9" : "transparent" }}>
                  <span className="relative">{n.label}</span>
                </a>
              );
            })}
            <Link to="/services"
              className="relative shrink-0 px-3 py-1.5 rounded-lg text-[9px] sm:text-[10px] font-mono font-semibold tracking-wider uppercase transition-all duration-200 whitespace-nowrap cursor-pointer"
              style={{ color: C.pink, background: `${C.pink}10` }}>
              Services
            </Link>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <Link to="/services"
              className="flex items-center gap-1.5 rounded-xl px-3 py-2 text-[9px] font-mono font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90 cursor-pointer"
              style={{ background: C.grad }}>
              Rate Card
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
            <button onClick={copyEmail}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-[9px] font-mono font-semibold uppercase tracking-wider text-white transition-opacity hover:opacity-90 cursor-pointer"
              style={{ background: C.text }}>
              Let&apos;s talk
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* ── Full-width editorial layout ── */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10 pt-20 sm:pt-24 pb-12">

        {/* ══ PROFILE HERO ══ */}
        <aside className="mb-12">
          <section id="about">
            <div className="profile-card rounded-3xl p-5 sm:p-6 lg:px-8 lg:py-7 relative overflow-hidden lg:flex lg:items-center lg:gap-8"
              style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 20px 60px rgba(15,23,42,0.07)" }}>
              <div className="absolute top-0 left-0 right-0 h-[2px] opacity-80" style={{ background: C.grad }} />
              <div className="absolute right-5 top-5 text-[8px] font-mono tracking-[0.18em] uppercase" style={{ color: C.muted }}>Selected profile · 2026</div>

              <div className="flex flex-row items-center gap-4 lg:w-[340px] lg:shrink-0">
                <div className="relative shrink-0">
                  <div className="absolute -inset-[2.5px] rounded-[18px]" style={{ background: C.grad }} />
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-[16px] overflow-hidden" style={{ background: C.cardAlt }}>
                    <img src={DATA.avatar} alt={DATA.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="absolute bottom-0.5 right-0.5 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-50" style={{ background: "#22c55e" }} />
                    <span className="relative inline-flex rounded-full h-3 w-3 border-2" style={{ background: "#22c55e", borderColor: "#fff" }} />
                  </span>
                </div>

                <div className="flex-1">
                  <p className="text-[9px] font-mono tracking-[0.2em] uppercase mb-1" style={{ color: C.muted }}>{DATA.location}</p>
                  <motion.h1
                    className="text-lg sm:text-xl lg:text-[26px] font-bold tracking-tight leading-[1.15] mb-1"
                    style={{ color: C.text }}
                    initial="hidden"
                    animate="visible"
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
                  >
                    {DATA.name.split(" ").map((word) => (
                      <motion.span key={word} className="inline-block mr-[0.24em]"
                        variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}>
                        {word}
                      </motion.span>
                    ))}
                  </motion.h1>
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase mb-2" style={{ color: C.muted }}>Information Systems · UI</p>
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold px-3 py-1.5 rounded-full"
                    style={{ background: `${C.purple}10`, color: C.purple, border: `1px solid ${C.purple}28` }}>
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse shrink-0" style={{ background: C.purple }} />
                    <span className="truncate max-w-[140px] lg:max-w-[200px]">{typed}</span>
                    <span className="cursor-blink" style={{ color: C.pink }}>|</span>
                  </div>
                </div>
              </div>

              <p className="text-xs leading-[1.9] mt-5 lg:mt-0 lg:flex-1 lg:border-l lg:border-slate-200 lg:pl-8" style={{ color: C.sub }}>{DATA.about}</p>

              {/* contact */}
              <div className="flex flex-wrap gap-2 mt-4 lg:mt-0 lg:w-[230px] lg:shrink-0 lg:justify-end">
                <button onClick={copyEmail}
                  className="text-[10px] font-mono px-3 py-1.5 rounded-full transition-all hover:brightness-95 cursor-pointer flex items-center gap-1.5"
                  style={{ color: C.pink, background: `${C.pink}10`, border: `1.5px solid ${C.pink}28` }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  {DATA.email}
                </button>
                {[
                  { label: DATA.github, href: DATA.githubUrl, color: C.text },
                  { label: DATA.instagram, href: DATA.instagramUrl, color: C.purple },
                  { label: DATA.linkedin, href: `https://${DATA.linkedin}`, color: C.blue },
                ].map(l => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer"
                    className="text-[10px] font-mono px-3 py-1.5 rounded-full transition-all hover:brightness-95"
                    style={{ color: l.color, background: `${l.color}10`, border: `1.5px solid ${l.color}28` }}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 overflow-hidden rounded-2xl lg:mx-auto lg:max-w-[760px]"
              style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 10px 30px rgba(15,23,42,.04)" }}>
              {STATS.map((stat, index) => <StatCard key={stat.label} stat={stat} index={index} />)}
            </div>

            {/* skills marquee */}
            <div className="relative overflow-hidden mt-3 lg:mx-auto lg:max-w-[900px]"
              style={{ maskImage: "linear-gradient(to right, transparent, black 32px, black calc(100% - 32px), transparent)" }}>
              <div className="marquee-track gap-2 py-0.5">
                {[...DATA.skills, ...DATA.skills].map((s, i) => {
                  const c = skillColors[i % 3];
                  return (
                    <span key={i} className="inline-flex shrink-0 text-[9px] font-mono font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full mr-2"
                      style={{ background: `${c}12`, color: c, border: `1px solid ${c}25` }}>
                      {s}
                    </span>
                  );
                })}
              </div>
            </div>
          </section>
        </aside>

        {/* ══ MAIN CONTENT ══ */}
        <main className="min-w-0 space-y-12 lg:grid lg:grid-cols-12 lg:gap-7 lg:space-y-0">

          {/* ── EXPERIENCE ── */}
          <section id="experience" className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                <SectionHeading color={C.pink}>Experience</SectionHeading>
                <div className="flex rounded-full p-1 gap-0.5 shrink-0"
                  style={{ background: C.card, border: `1.5px solid ${C.border}` }}>
                  {(["design", "leadership"] as const).map(tab => (
                    <button key={tab} onClick={() => setExpTab(tab)}
                      className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full transition-all duration-200 capitalize"
                      style={{ background: expTab === tab ? C.grad : "transparent", color: expTab === tab ? "#fff" : C.muted }}>
                      {tab === "design" ? "Tech & Design" : tab}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden px-4 sm:px-5"
                style={{ background: C.card, border: `1.5px solid ${C.border}`, boxShadow: "0 2px 16px rgba(147,51,234,0.05)" }}>
                <AnimatePresence mode="wait">
                  <motion.div key={expTab} initial={{ opacity: 0, x: 15 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }}>
                    {DATA.experience[expTab].map((exp, i) => (
                      <motion.div key={`${expTab}-${i}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}>
                        <ExpRow exp={exp} isLast={i === DATA.experience[expTab].length - 1} />
                      </motion.div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </Reveal>
          </section>

          {/* ── EDUCATION ── */}
          <section id="education" className="lg:col-span-5">
            <Reveal delay={80}>
              <SectionHeading color={C.blue}>Education</SectionHeading>
              <div className="space-y-3">
                {DATA.education.map((edu, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }} transition={{ delay: i * 0.12 }}
                    whileHover={{ x: 5 }} className="flex flex-col justify-between gap-3 rounded-2xl px-4 sm:px-5 py-5"
                    style={{ background: C.card, border: `1.5px solid ${C.border}` }}>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-2 h-2 rounded-full shrink-0" style={{ background: C.grad }} />
                        <p className="text-sm font-semibold" style={{ color: C.text }}>{edu.degree}</p>
                      </div>
                      <p className="text-[11px] font-mono pl-4 mb-0.5" style={{ color: C.blue }}>{edu.school}</p>
                      {edu.note && <p className="text-[11px] pl-4" style={{ color: C.muted }}>{edu.note}</p>}
                    </div>
                    <span className="shrink-0 text-[9px] sm:text-[10px] font-mono px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full self-start"
                      style={{ background: `${C.blue}10`, color: C.blue, border: `1.5px solid ${C.blue}25` }}>
                      {edu.period}
                    </span>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </section>

          {/* ── PROJECTS ── */}
          <section id="projects" className="lg:col-span-12 lg:pt-12">
            <Reveal delay={80}>
              <div className="relative overflow-hidden rounded-[32px] p-4 sm:p-6 lg:p-8"
                style={{ background: "linear-gradient(145deg, rgba(255,255,255,.82), rgba(238,242,255,.72))", border: `1px solid ${C.border}`, boxShadow: "0 28px 80px rgba(37,99,235,.07)" }}>
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-3xl"
                  style={{ background: `${C.purple}12` }} />
                <div className="relative mb-7 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div>
                    <SectionHeading color={C.purple}>Selected Projects</SectionHeading>
                    <p className="max-w-xl text-sm leading-relaxed" style={{ color: C.sub }}>
                      A collection of visual design, web, and application work—built with purpose and attention to detail.
                    </p>
                  </div>
                  <div className="flex rounded-full p-1 gap-0.5 shrink-0"
                    style={{ background: "rgba(255,255,255,.8)", border: `1px solid ${C.border}`, boxShadow: "0 8px 24px rgba(15,23,42,.05)" }}>
                    {(["All", "Web", "Design", "App"] as const).map(f => (
                      <button key={f} onClick={() => setFilter(f)}
                        className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full transition-all duration-200"
                        style={{ background: filter === f ? C.grad : "transparent", color: filter === f ? "#fff" : C.muted }}>
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  className="relative overflow-hidden rounded-[28px]"
                  onMouseEnter={() => setProjectPaused(true)}
                  onMouseLeave={() => setProjectPaused(false)}
                >
                  <AnimatePresence mode="wait" custom={projectDirection}>
                    <motion.div
                      key={filtered[projectIndex].title}
                      custom={projectDirection}
                      variants={{
                        enter: (direction: number) => ({ opacity: 0, x: direction * 90, scale: 0.97, filter: "blur(8px)" }),
                        center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
                        exit: (direction: number) => ({ opacity: 0, x: direction * -90, scale: 0.97, filter: "blur(8px)" }),
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      drag={filtered.length > 1 ? "x" : false}
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.14}
                      onDragEnd={(_, info) => {
                        if (Math.abs(info.offset.x) > 70) changeProject(info.offset.x < 0 ? 1 : -1);
                      }}
                    >
                      <ProjectCard project={filtered[projectIndex]} i={projectIndex} />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="relative mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-1 items-center gap-2">
                    {filtered.map((project, index) => (
                      <button
                        key={project.title}
                        onClick={() => {
                          setProjectDirection(index > projectIndex ? 1 : -1);
                          setProjectIndex(index);
                        }}
                        className="group/indicator relative h-1.5 max-w-20 flex-1 overflow-hidden rounded-full"
                        style={{ background: `${C.purple}18` }}
                        aria-label={`Show ${project.title}`}
                      >
                        <motion.span
                          className="absolute inset-y-0 left-0 rounded-full"
                          style={{ background: C.grad }}
                          animate={{ width: index === projectIndex ? "100%" : index < projectIndex ? "100%" : "0%" }}
                          transition={{ duration: 0.35 }}
                        />
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <span className="mr-2 font-mono text-[10px] tracking-[0.16em]" style={{ color: C.muted }}>
                      {String(projectIndex + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                    </span>
                    <button
                      onClick={() => changeProject(-1)}
                      disabled={filtered.length <= 1}
                      className="flex h-10 w-10 items-center justify-center rounded-full transition-all hover:-translate-x-0.5 disabled:opacity-30"
                      style={{ background: C.card, border: `1px solid ${C.border}`, color: C.text }}
                      aria-label="Previous project"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m15 18-6-6 6-6" />
                      </svg>
                    </button>
                    <button
                      onClick={() => changeProject(1)}
                      disabled={filtered.length <= 1}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-all hover:translate-x-0.5 disabled:opacity-30"
                      style={{ background: C.grad }}
                      aria-label="Next project"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* ── WEB SERVICES & RATE CARD ── */}
          <section id="services" className="lg:col-span-12 lg:pt-12">
            <Reveal delay={80}>
              <div className="relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
                style={{
                  background: C.card,
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 20px 60px rgba(15,23,42,0.06)",
                }}>
                <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: C.grad }} />
                <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                  <div>
                    <SectionHeading color={C.pink}>Web Development Services</SectionHeading>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-snug mb-3" style={{ color: C.text }}>
                      Need a Website? Explore My Service Packages &amp; Rate Card.
                    </h2>
                    <p className="text-xs sm:text-sm leading-relaxed mb-5 max-w-2xl" style={{ color: C.sub }}>
                      Open for custom web development orders — from responsive landing pages using a free domain to dynamic websites with live databases and a dedicated Admin Login studio.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {["Starter Presence (Free Domain)", "Dynamic Web + Database", "Full-Stack + Admin Login", "UI/UX Figma Redesign"].map((pkg) => (
                        <span key={pkg} className="rounded-full px-3 py-1 font-mono text-[10px] font-semibold"
                          style={{ background: `${C.purple}10`, color: C.purple, border: `1px solid ${C.purple}25` }}>
                          {pkg}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/services"
                      className="cursor-pointer inline-flex items-center gap-2.5 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform duration-200 hover:-translate-y-0.5"
                      style={{ background: C.grad, boxShadow: `0 12px 30px ${C.purple}28` }}
                    >
                      View Packages &amp; Order Website
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="M7 17 17 7M7 7h10v10" />
                      </svg>
                    </Link>
                  </div>
                  <div className="grid gap-3">
                    {[
                      { title: "Using Free Domain & SSL", desc: "Ready to launch free (.netlify.app / .vercel.app) or custom domain setup", accent: C.blue },
                      { title: "Website with Database", desc: "Real-time cloud database for catalogs, organizations & interactive forms", accent: C.purple },
                      { title: "Admin Login & Studio", desc: "Update photos, profiles & content yourself with zero coding required", accent: C.pink },
                    ].map((item) => (
                      <div key={item.title} className="rounded-2xl p-4 flex items-start gap-3"
                        style={{ background: "#faf6fc", border: `1px solid ${C.border}` }}>
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                          style={{ background: `${item.accent}18` }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={item.accent} strokeWidth="2.5" aria-hidden>
                            <path d="m5 12 4 4L19 6" />
                          </svg>
                        </span>
                        <div>
                          <p className="text-xs font-bold" style={{ color: C.text }}>{item.title}</p>
                          <p className="text-[11px] leading-snug mt-0.5" style={{ color: C.sub }}>{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* ── LANGUAGES ── */}
          <section id="languages" className="lg:col-span-12 lg:pt-12">
            <Reveal delay={80}>
              <SectionHeading color={C.blue}>Languages</SectionHeading>
              <div className="grid gap-3 sm:grid-cols-3">
                {DATA.languages.map((item, index) => {
                  const accent = [C.pink, C.purple, C.blue][index];
                  return (
                    <motion.div
                      key={item.language}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl p-5"
                      style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: `0 12px 35px ${accent}0d` }}
                    >
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-bold" style={{ color: C.text }}>{item.language}</p>
                          <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em]" style={{ color: accent }}>
                            {item.level}
                          </p>
                        </div>
                        <span className="font-mono text-[10px]" style={{ color: C.muted }}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full" style={{ background: `${accent}12` }}>
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: accent }}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.proficiency}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, delay: 0.15 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Reveal>
          </section>

          {/* ── HOBBIES ── */}
          <section id="hobbies" className="lg:col-span-12 lg:pt-12">
            <Reveal delay={80}>
              <SectionHeading color={C.purple}>Hobbies & Interests</SectionHeading>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                {DATA.hobbies.map((h, i) => <HobbyCard key={h.label} hobby={h} i={i} />)}
              </div>
            </Reveal>
          </section>

          <div className="h-8" />
        </main>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="relative z-10 flex items-center justify-between px-4 sm:px-8 py-5"
        style={{ background: "rgba(251,248,252,0.94)", borderTop: `1px solid ${C.border}` }}>
        <p className="hidden text-[10px] font-mono font-medium md:block sm:text-[11px]" style={{ color: C.sub }}>
          {DATA.name}
        </p>
        <a
          href={`mailto:${DATA.email}`}
          className="flex items-center gap-2 text-[10px] font-mono transition-opacity hover:opacity-70 sm:text-[11px]"
          style={{ color: C.sub }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          {DATA.email}
        </a>
        <div className="flex items-center gap-3">
          <a href={DATA.instagramUrl} target="_blank" rel="noopener noreferrer"
            className="text-[10px] sm:text-[11px] font-mono hover:opacity-70 transition-opacity"
            style={{ color: C.purple }}>{DATA.instagram}</a>
        </div>
      </footer>
    </div>
  );
}
