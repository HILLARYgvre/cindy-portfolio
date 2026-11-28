import { motion } from "motion/react";
import { Link, useParams } from "react-router";
import { C, DATA } from "../App";

const designProjects = DATA.projects.filter((project) => project.type === "Design");
const webProjects = DATA.projects.filter((project) => project.type === "Web");

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function PageHeader({ section }: { section: string }) {
  return (
    <header className="relative z-10 flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-5 py-4 backdrop-blur-xl sm:px-8">
      <Link to="/" className="flex items-center gap-3" aria-label="Back to main portfolio">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl text-[10px] font-bold text-white" style={{ background: C.grad }}>
          CY
        </span>
        <span>
          <span className="block text-[10px] font-mono font-medium uppercase tracking-[0.18em]" style={{ color: C.muted }}>Portfolio</span>
          <span className="block text-xs font-semibold" style={{ color: C.text }}>{section}</span>
        </span>
      </Link>
      <Link
        to="/"
        className="flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-mono font-medium uppercase tracking-wider transition-transform hover:-translate-x-1"
        style={{ color: C.text, background: C.card, border: `1px solid ${C.border}` }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="m15 18-6-6 6-6" />
        </svg>
        Main portfolio
      </Link>
    </header>
  );
}

function PageBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      <div className="absolute -right-40 -top-52 h-[620px] w-[620px] rounded-full blur-[150px]"
        style={{ background: `${C.blue}18` }} />
      <div className="absolute -bottom-60 -left-40 h-[620px] w-[620px] rounded-full blur-[160px]"
        style={{ background: `${C.pink}12` }} />
    </div>
  );
}

export function DesignGalleryPage() {
  const project = designProjects.find((item) => item.title === "Money Tracker");
  if (!project) return <NotFoundPage />;

  const gallery = "gallery" in project ? project.gallery : [project.image];
  const otherDesigns = designProjects.filter((item) => item.title !== project.title);
  const screenDetails = [
    { label: "Overview", note: "Balance, transactions, and quick actions" },
    { label: "Analytics", note: "Spending patterns and smart insights" },
    { label: "Wallets", note: "Accounts, budgets, and transfers" },
    { label: "Add transaction", note: "A focused expense entry flow" },
  ];

  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.text }}>
      <PageHeader section="Money Tracker" />

      <main className="relative z-10">
        {/* Product hero */}
        <section className="relative overflow-hidden bg-[#11142f] text-white">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }} />
          <div className="absolute -left-24 top-12 h-80 w-80 rounded-full bg-[#655cf6]/30 blur-[100px]" />
          <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#14b8a6]/20 blur-[120px]" />

          <div className="relative mx-auto grid max-w-[1280px] gap-12 px-5 py-16 sm:px-8 lg:min-h-[720px] lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:py-20">
            <motion.div initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">UI/UX case study · Mobile fintech</span>
              </div>
              <h1 className="text-5xl font-extrabold tracking-[-0.065em] sm:text-7xl lg:text-[86px] lg:leading-[0.94]">
                Money<br /><span className="text-[#7770ff]">Tracker.</span>
              </h1>
              <p className="mt-7 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
                {project.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 bg-white/8 px-4 py-2 font-mono text-[9px] uppercase tracking-wider text-white/75">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-10 grid max-w-lg grid-cols-3 border-t border-white/15 pt-6">
                {[
                  ["Role", "Product designer"],
                  ["Platform", "Mobile"],
                  ["Screens", "04 core flows"],
                ].map(([label, value], index) => (
                  <div key={label} className={index ? "border-l border-white/15 pl-4" : ""}>
                    <p className="font-mono text-[8px] uppercase tracking-widest text-white/40">{label}</p>
                    <p className="mt-1 text-[11px] font-semibold text-white/85">{value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="relative mx-auto h-[520px] w-full max-w-[680px] sm:h-[650px]"
            >
              <div className="absolute left-[6%] top-[8%] h-[88%] w-[48%] rotate-[-6deg] overflow-hidden rounded-[28px] border-[6px] border-white/10 bg-white shadow-[0_35px_90px_rgba(0,0,0,.35)] transition-transform duration-500 hover:z-20 hover:rotate-[-2deg] hover:scale-[1.03]">
                <img src={gallery[0]} alt="Money Tracker overview screen" className="h-full w-full object-cover object-top" />
              </div>
              <div className="absolute right-[3%] top-[2%] h-[94%] w-[48%] rotate-[6deg] overflow-hidden rounded-[28px] border-[6px] border-white/10 bg-white shadow-[0_35px_90px_rgba(0,0,0,.4)] transition-transform duration-500 hover:z-20 hover:rotate-[2deg] hover:scale-[1.03]">
                <img src={gallery[1]} alt="Money Tracker analytics screen" className="h-full w-full object-cover object-top" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project rationale */}
        <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.23em]" style={{ color: C.purple }}>The product</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">Clarity for every financial decision.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["01", "One clear overview", "Balances, income, expenses, and recent activity remain accessible without visual overload."],
                ["02", "Actionable analytics", "Spending categories and trends turn financial data into practical, useful guidance."],
                ["03", "Connected accounts", "Wallets, cards, budgets, and transfers share one consistent visual system."],
                ["04", "Faster entry flow", "A dedicated transaction experience makes everyday expense logging feel effortless."],
              ].map(([number, title, copy]) => (
                <div key={number} className="rounded-[24px] bg-white p-6 transition-transform duration-300 hover:-translate-y-1"
                  style={{ border: `1px solid ${C.border}`, boxShadow: "0 16px 45px rgba(15,23,42,.05)" }}>
                  <span className="font-mono text-[9px] tracking-widest" style={{ color: C.purple }}>{number}</span>
                  <h3 className="mt-5 text-lg font-bold tracking-[-0.025em]">{title}</h3>
                  <p className="mt-2 text-xs leading-6" style={{ color: C.sub }}>{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Complete interface system */}
        <section className="overflow-hidden bg-[#e9e9f8] px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.23em]" style={{ color: C.purple }}>Core experience</p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">Four connected flows.</h2>
              </div>
              <p className="max-w-md text-sm leading-7" style={{ color: C.sub }}>
                A consistent interface language across the product keeps every financial task familiar.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {gallery.map((image, index) => (
                <motion.article
                  key={image}
                  whileHover={{ y: -10 }}
                  transition={{ duration: 0.35 }}
                  className={`group ${index % 2 ? "lg:mt-14" : ""}`}
                >
                  <div className="overflow-hidden rounded-[28px] border-[6px] border-white bg-white shadow-[0_24px_60px_rgba(35,35,77,.15)]">
                    <img src={image} alt={`${project.title} ${screenDetails[index]?.label} screen`}
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                  </div>
                  <div className="px-2 pt-5">
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em]" style={{ color: C.purple }}>
                      {String(index + 1).padStart(2, "0")} · {screenDetails[index]?.label}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: C.sub }}>{screenDetails[index]?.note}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {otherDesigns.length > 0 && (
          <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 lg:py-24">
            <div className="mb-10">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.23em]" style={{ color: C.purple }}>
                Additional design work
              </p>
              <h2 className="mt-3 text-4xl font-extrabold tracking-[-0.05em] sm:text-5xl">Identity beyond the screen.</h2>
            </div>
            <div className="grid gap-6">
              {otherDesigns.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6 }}
                  className="group grid overflow-hidden rounded-[30px] bg-white lg:grid-cols-[1.15fr_.85fr]"
                  style={{ border: `1px solid ${C.border}`, boxShadow: "0 24px 70px rgba(15,23,42,.08)" }}
                >
                  <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#f2f3f7] p-7">
                    <img src={item.image} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-15 blur-2xl" />
                    <img
                      src={item.image}
                      alt={item.title}
                      className="relative max-h-[570px] w-full object-contain transition-transform duration-700 group-hover:scale-[1.035]"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[9px] uppercase tracking-widest backdrop-blur">
                      {String(index + 1).padStart(2, "0")} · Apparel
                    </span>
                  </div>
                  <div className="flex flex-col justify-center p-7 sm:p-10">
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: C.purple }}>Supporter identity</p>
                    <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.045em] sm:text-4xl">{item.title}</h3>
                    <p className="mt-5 text-sm leading-7" style={{ color: C.sub }}>{item.description}</p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span key={tag} className="rounded-full px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider"
                          style={{ color: C.purple, background: `${C.purple}0d`, border: `1px solid ${C.purple}20` }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        <section className="px-5 py-16 sm:px-8 lg:py-24">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 rounded-[32px] bg-[#11142f] p-8 text-white sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/45">End of case study</p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em] sm:text-4xl">Explore the rest of my work.</h2>
            </div>
            <Link to="/"
              className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-xs font-semibold text-[#11142f] transition-transform hover:-translate-y-1">
              Back to main portfolio
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

export function WebProjectPage() {
  const { slug } = useParams();
  const project = webProjects.find((item) => slugify(item.title) === slug);

  if (!project) return <NotFoundPage />;

  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.text }}>
      <PageBackdrop />
      <PageHeader section="Web project" />
      <main className="relative z-10 mx-auto max-w-[1180px] px-5 py-14 sm:px-8 lg:py-20">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="overflow-hidden rounded-[32px] bg-white p-3 sm:p-4"
            style={{ border: `1px solid ${C.border}`, boxShadow: "0 30px 90px rgba(15,23,42,.09)" }}>
            <div className="relative min-h-[420px] overflow-hidden rounded-[24px] sm:min-h-[560px]">
              <img src={project.image} alt={project.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.22em] text-white/70">
                  {"status" in project ? `${project.status} web project` : "Web development case study"}
                </p>
                <h1 className="text-4xl font-extrabold tracking-[-0.05em] sm:text-6xl">{project.title}</h1>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div>
              <p className="max-w-3xl text-base leading-8" style={{ color: C.sub }}>{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-white px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider"
                    style={{ color: C.blue, border: `1px solid ${C.border}` }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <a href={project.link} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-xs font-semibold text-white transition-transform hover:-translate-y-1"
              style={{ background: C.grad, boxShadow: `0 14px 35px ${C.blue}28` }}>
              {"status" in project ? "Open prototype" : "Visit live website"}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </motion.div>
      </main>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-5 text-center" style={{ background: C.bg, color: C.text }}>
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.25em]" style={{ color: C.purple }}>404 · Page not found</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.04em]">This project page does not exist.</h1>
        <Link to="/" className="mt-8 inline-flex rounded-full px-6 py-3 text-xs font-semibold text-white" style={{ background: C.grad }}>
          Return to main portfolio
        </Link>
      </div>
    </div>
  );
}
