import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { C, DATA } from "../App";

type Lang = "id" | "en";

type PackageFeature = {
  text: { id: string; en: string };
  included: boolean;
  highlight?: boolean;
};

type ServicePackage = {
  id: string;
  tier: string;
  name: { id: string; en: string };
  idealFor: { id: string; en: string };
  tagline: { id: string; en: string };
  accent: string;
  popular?: boolean;
  iconName: "spark" | "database" | "shield" | "layers";
  highlights: { id: string[]; en: string[] };
  features: PackageFeature[];
  deliveryNote: { id: string; en: string };
};

const PACKAGES: ServicePackage[] = [
  {
    id: "starter",
    tier: "01",
    name: { id: "Starter Presence", en: "Starter Presence" },
    idealFor: {
      id: "Personal Portfolio, Event & Landing Page",
      en: "Personal Portfolio, Event & Landing Page",
    },
    tagline: {
      id: "Website satu halaman yang modern, cepat, dan siap online untuk personal branding atau profil usaha.",
      en: "A fast, modern single-page website ready to launch your personal brand, event, or business profile.",
    },
    accent: C.blue,
    iconName: "spark",
    highlights: {
      id: ["Free Subdomain", "Responsive UI", "Fast Launch"],
      en: ["Free Subdomain", "Responsive UI", "Fast Launch"],
    },
    deliveryNote: {
      id: "Cocok untuk tampil profesional secara online tanpa ribet teknis.",
      en: "Ideal for establishing a clean, credible online presence quickly.",
    },
    features: [
      {
        text: {
          id: "Landing page custom 1 halaman (multi-section terstruktur)",
          en: "Custom 1-page website (structured multi-section flow)",
        },
        included: true,
      },
      {
        text: {
          id: "Using free domain / subdomain (.netlify.app / .vercel.app) + SSL HTTPS",
          en: "Free domain / subdomain (.netlify.app / .vercel.app) + SSL HTTPS",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Desain responsif di semua ukuran layar (HP, Tablet, Desktop)",
          en: "Fully responsive layout across mobile, tablet, and desktop",
        },
        included: true,
      },
      {
        text: {
          id: "Animasi interaktif ringan & navigasi smooth scroll",
          en: "Smooth scroll navigation & refined micro-interactions",
        },
        included: true,
      },
      {
        text: {
          id: "Integrasi tombol kontak (Email, Instagram, WhatsApp link)",
          en: "Direct contact actions (Email, Instagram, WhatsApp link)",
        },
        included: true,
      },
      {
        text: {
          id: "Basic SEO setup & handover source code",
          en: "Basic SEO metadata setup & clean source code handover",
        },
        included: true,
      },
      {
        text: {
          id: "Website with Database (penyimpanan data dinamis)",
          en: "Website with Database (dynamic cloud storage)",
        },
        included: false,
      },
      {
        text: {
          id: "Admin Login & Dashboard kelola konten mandiri",
          en: "Admin Login & self-managed Content Dashboard",
        },
        included: false,
      },
    ],
  },
  {
    id: "dynamic-db",
    tier: "02",
    name: { id: "Dynamic Web + Database", en: "Dynamic Web + Database" },
    idealFor: {
      id: "Organisasi, Komunitas, UMKM & Katalog",
      en: "Organizations, Communities, SMEs & Catalogs",
    },
    tagline: {
      id: "Website multi-halaman dengan database aktif sehingga konten, katalog, atau data pendaftar selalu up-to-date.",
      en: "Multi-page website powered by a live database so catalogs, profiles, or submissions stay up-to-date.",
    },
    accent: C.purple,
    popular: true,
    iconName: "database",
    highlights: {
      id: ["Free / Custom Domain", "Live Database", "Admin Login"],
      en: ["Free / Custom Domain", "Live Database", "Admin Login"],
    },
    deliveryNote: {
      id: "Pilihan paling populer untuk organisasi, brand, dan bisnis berkembang.",
      en: "Most popular choice for organizations, growing brands, and catalogs.",
    },
    features: [
      {
        text: {
          id: "Semua benefit di paket Starter Presence",
          en: "Everything included in Starter Presence",
        },
        included: true,
      },
      {
        text: {
          id: "Multi-page terstruktur (hingga 5 halaman + routing dinamis)",
          en: "Structured multi-page architecture (up to 5 pages + routing)",
        },
        included: true,
      },
      {
        text: {
          id: "Using free domain atau bantu konfigurasi custom domain (.com / .id)",
          en: "Free domain included or custom domain (.com / .id) DNS setup",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Website with Database real-time (Firebase / Supabase)",
          en: "Website with live Database (Firebase / Supabase)",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Login Admin dasar untuk tambah, edit, atau hapus data",
          en: "Essential Admin Login to add, edit, or remove records",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Form interaktif tersimpan ke database (Pendaftaran, Guestbook, Order)",
          en: "Interactive database-backed forms (Sign-up, Guestbook, Inquiry)",
        },
        included: true,
      },
      {
        text: {
          id: "Optimasi gambar, OpenGraph preview & Google Analytics ready",
          en: "Image optimization, OpenGraph social cards & analytics ready",
        },
        included: true,
      },
      {
        text: {
          id: "Multi-role authentication & CMS galeri lengkap",
          en: "Multi-role authentication & full media studio CMS",
        },
        included: false,
      },
    ],
  },
  {
    id: "fullstack-pro",
    tier: "03",
    name: { id: "Full-Stack Pro + Admin Studio", en: "Full-Stack Pro + Admin Studio" },
    idealFor: {
      id: "Portal Lengkap, Platform & Custom Web App",
      en: "Full Portals, Platforms & Custom Web Apps",
    },
    tagline: {
      id: "Solusi end-to-end dengan sistem login admin lengkap, manajemen foto & konten mandiri tanpa menyentuh kode.",
      en: "End-to-end custom web application with full Admin Studio, auth, and codeless content & media management.",
    },
    accent: C.pink,
    iconName: "shield",
    highlights: {
      id: ["Full Admin Studio", "Database & Media", "Figma Prototype"],
      en: ["Full Admin Studio", "Database & Media", "Figma Prototype"],
    },
    deliveryNote: {
      id: "Dirancang khusus untuk kebutuhan kompleks dengan kendali penuh di tangan Anda.",
      en: "Tailored for complex workflows where you control every piece of content.",
    },
    features: [
      {
        text: {
          id: "Semua benefit di paket Dynamic Web + Database",
          en: "Everything included in Dynamic Web + Database",
        },
        included: true,
      },
      {
        text: {
          id: "Halaman & alur fitur custom tanpa batasan template",
          en: "Custom multi-page flows tailored to your exact workflow",
        },
        included: true,
      },
      {
        text: {
          id: "Admin Login & Studio Dashboard lengkap (kelola foto, profil, artikel, galeri)",
          en: "Full Admin Login & Studio Dashboard (manage photos, profiles, posts)",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Database relasional/NoSQL + Cloud Media Upload & kompresi otomatis",
          en: "Structured Database + Cloud Media Upload & auto-optimization",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Sistem keamanan & akses berbasis sandi / autentikasi pengguna",
          en: "Protected access control (password gate or user authentication)",
        },
        included: true,
      },
      {
        text: {
          id: "Desain UI/UX eksklusif + wireframe/prototype Figma sebelum coding",
          en: "Bespoke UI/UX design + interactive Figma prototype prior to build",
        },
        included: true,
      },
      {
        text: {
          id: "Dokumentasi panduan Admin Panel & priority support pasca-launch",
          en: "Admin handover documentation & priority post-launch support",
        },
        included: true,
      },
    ],
  },
  {
    id: "design-custom",
    tier: "04",
    name: { id: "UI/UX Design & Redesign", en: "UI/UX Design & Redesign" },
    idealFor: {
      id: "Prototype Figma, Redesign & Custom Scope",
      en: "Figma Prototype, Redesign & Custom Scope",
    },
    tagline: {
      id: "Butuh desain interface dari nol di Figma atau merombak tampilan website lama agar jauh lebih modern dan user-friendly.",
      en: "Need a clean Figma interface from scratch or a visual & UX overhaul for an existing web product.",
    },
    accent: C.purple,
    iconName: "layers",
    highlights: {
      id: ["Figma Prototype", "Design System", "UX Audit"],
      en: ["Figma Prototype", "Design System", "UX Audit"],
    },
    deliveryNote: {
      id: "Fleksibel untuk kebutuhan desain sebelum development atau pembaruan tampilan.",
      en: "Flexible scope for pre-development design or interface modernization.",
    },
    features: [
      {
        text: {
          id: "UX Audit & restrukturisasi alur halaman agar lebih mudah digunakan",
          en: "UX Audit & information architecture refinement",
        },
        included: true,
      },
      {
        text: {
          id: "Design system lengkap (warna, tipografi, komponen konsisten)",
          en: "Cohesive design tokens (color system, typography, components)",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Interactive prototype di Figma untuk desktop & mobile",
          en: "Interactive Figma prototype for desktop & mobile screens",
        },
        included: true,
        highlight: true,
      },
      {
        text: {
          id: "Aset visual & ikonografi siap serah ke tim developer",
          en: "Developer-ready visual assets & responsive specs",
        },
        included: true,
      },
      {
        text: {
          id: "Bisa langsung dilanjutkan ke tahap coding/implementasi React",
          en: "Optional seamless handoff into full React web implementation",
        },
        included: true,
      },
    ],
  },
];

const COMPARISON_ROWS = [
  {
    label: { id: "Jumlah Halaman", en: "Page Scope" },
    starter: { id: "1 Halaman (Landing)", en: "1 Page (Landing)" },
    dynamic: { id: "Hingga 5 Halaman", en: "Up to 5 Pages" },
    pro: { id: "Custom / Unlimited", en: "Custom / Unlimited" },
  },
  {
    label: { id: "Domain & Hosting", en: "Domain & Hosting" },
    starter: { id: "Free Subdomain + SSL", en: "Free Subdomain + SSL" },
    dynamic: { id: "Free / Custom Domain Setup", en: "Free / Custom Domain Setup" },
    pro: { id: "Custom Domain + Full Setup", en: "Custom Domain + Full Setup" },
  },
  {
    label: { id: "Database", en: "Database" },
    starter: { id: "Konten Statis", en: "Static Content" },
    dynamic: { id: "Live Database (Firestore/Supabase)", en: "Live Database (Firestore/Supabase)" },
    pro: { id: "Full Database + Cloud Media", en: "Full Database + Cloud Media" },
  },
  {
    label: { id: "Login Admin", en: "Admin Login" },
    starter: { id: "Tidak Termasuk", en: "Not Included" },
    dynamic: { id: "Admin Login Dasar", en: "Essential Admin Login" },
    pro: { id: "Full Admin Studio + Proteksi", en: "Full Admin Studio + Access Control" },
  },
  {
    label: { id: "Desain & UI/UX", en: "Design & UI/UX" },
    starter: { id: "Responsive Modern UI", en: "Responsive Modern UI" },
    dynamic: { id: "Custom Brand UI + Form", en: "Custom Brand UI + Forms" },
    pro: { id: "Figma Prototype + Custom System", en: "Figma Prototype + Custom System" },
  },
  {
    label: { id: "Dukungan Pasca-Launch", en: "Post-Launch Support" },
    starter: { id: "Panduan Handover", en: "Handover Guide" },
    dynamic: { id: "Revisi & Support Aktif", en: "Revisions & Active Support" },
    pro: { id: "Priority Support + Dokumentasi", en: "Priority Support + Docs" },
  },
];

const ADD_ONS = [
  {
    id: "custom-domain",
    label: { id: "Setup Custom Domain (.com / .id)", en: "Custom Domain Setup (.com / .id)" },
    desc: {
      id: "Konfigurasi DNS, SSL, dan koneksi domain pilihan Anda",
      en: "DNS wiring, HTTPS/SSL, and custom domain configuration",
    },
  },
  {
    id: "database-sync",
    label: { id: "Database & Real-Time Data", en: "Database & Real-Time Data" },
    desc: {
      id: "Penyimpanan data dinamis dengan Firebase atau Supabase",
      en: "Live cloud database backed by Firebase or Supabase",
    },
  },
  {
    id: "admin-panel",
    label: { id: "Admin Login & Studio CMS", en: "Admin Login & Studio CMS" },
    desc: {
      id: "Kelola foto, profil, dan konten langsung dari halaman admin",
      en: "Manage photos, profiles, and updates straight from an admin panel",
    },
  },
  {
    id: "figma-proto",
    label: { id: "Interactive Figma Prototype", en: "Interactive Figma Prototype" },
    desc: {
      id: "Simulasi tampilan & alur klik sebelum proses development",
      en: "Clickable UI/UX prototype before implementation begins",
    },
  },
  {
    id: "analytics-seo",
    label: { id: "Analytics & On-Page SEO", en: "Analytics & On-Page SEO" },
    desc: {
      id: "Meta tag sosial media, struktur heading & tracking pengunjung",
      en: "OpenGraph tags, semantic SEO structure & visitor analytics",
    },
  },
  {
    id: "bilingual",
    label: { id: "Dukungan Multi-Bahasa (ID/EN)", en: "Multi-Language (ID/EN)" },
    desc: {
      id: "Pengunjung bisa mengganti bahasa website secara instan",
      en: "Instant language switcher for local and international visitors",
    },
  },
];

const WORKFLOW = [
  {
    step: "01",
    title: { id: "Konsultasi & Brief", en: "Discovery & Brief" },
    desc: {
      id: "Pilih paket dan ceritakan tujuan website, referensi gaya, serta fitur yang dibutuhkan.",
      en: "Choose a package and share your goals, visual references, and required features.",
    },
  },
  {
    step: "02",
    title: { id: "Konsep & Struktur UI", en: "Structure & UI Concept" },
    desc: {
      id: "Penyusunan layout, arah visual, dan alur halaman agar sesuai karakter brand Anda.",
      en: "Designing the layout structure, typography, and user flow tailored to your brand.",
    },
  },
  {
    step: "03",
    title: { id: "Build & Integrasi", en: "Development & Integration" },
    desc: {
      id: "Pengembangan frontend responsif serta koneksi domain, database, dan login admin jika dipilih.",
      en: "Building responsive interfaces and wiring domain, database, and admin access.",
    },
  },
  {
    step: "04",
    title: { id: "Review, Uji & Launch", en: "Review, QA & Launch" },
    desc: {
      id: "Pengecekan di berbagai perangkat, revisi sesuai brief, lalu website siap dipakai secara publik.",
      en: "Cross-device checks, feedback iterations, and smooth live deployment.",
    },
  },
];

const FAQS = [
  {
    q: {
      id: "Kenapa rate card ini tidak menampilkan nominal harga?",
      en: "Why aren't fixed prices displayed on this rate card?",
    },
    a: {
      id: "Setiap proyek punya cakupan fitur, jumlah halaman, serta kebutuhan integrasi (seperti database atau panel admin) yang berbeda. Dengan fokus pada rincian paket dan deliverable terlebih dahulu, Anda bisa memilih fitur yang benar-benar dibutuhkan sebelum kami menyepakati penawaran yang paling pas.",
      en: "Every website has different page counts, visual customization, and backend needs (like databases or admin dashboards). Presenting clear package scopes first ensures you only pay for what you genuinely need after a brief discussion.",
    },
  },
  {
    q: {
      id: "Apakah benar bisa menggunakan domain gratis?",
      en: "Can my website really use a free domain?",
    },
    a: {
      id: "Ya! Untuk seluruh paket, website dapat langsung online menggunakan subdomain gratis (seperti .netlify.app atau .vercel.app) lengkap dengan sertifikat keamanan HTTPS/SSL. Jika Anda ingin memakai domain berbayar (.com, .id, .org), saya juga siap membantu proses setup-nya.",
      en: "Yes! Every package can launch with a free subdomain (.netlify.app or .vercel.app) complete with HTTPS/SSL. If you prefer a custom domain (.com, .id, .org), I also help configure DNS and deployment.",
    },
  },
  {
    q: {
      id: "Apa saja yang bisa saya ubah lewat fitur Admin Login?",
      en: "What can I manage through the Admin Login feature?",
    },
    a: {
      id: "Bergantung pada kebutuhan Anda: mulai dari mengganti foto, memperbarui teks profil/produk, menambah pengumuman atau galeri baru, hingga memantau data kiriman formulir — semuanya langsung dari browser tanpa perlu mengedit kode.",
      en: "Depending on your scope: updating photos, editing profiles or catalog entries, adding gallery items/posts, and viewing form submissions — all from the browser without touching code.",
    },
  },
  {
    q: {
      id: "Teknologi apa yang dipakai untuk membangun website?",
      en: "What tech stack do you use to build the websites?",
    },
    a: {
      id: "Website dibangun dengan teknologi web modern seperti React, TypeScript, dan Tailwind CSS untuk tampilan cepat dan responsif, serta Firebase atau Supabase jika membutuhkan database dan autentikasi admin.",
      en: "Websites are built with modern web tech — React, TypeScript, and Tailwind CSS for crisp responsive UI, paired with Firebase or Supabase whenever live databases and admin auth are needed.",
    },
  },
];

// ─────────────────────────────────────────────────────────
//  SVG ICONS (zero emojis as icons)
// ─────────────────────────────────────────────────────────

function ServiceIcon({ name, color }: { name: ServicePackage["iconName"]; color: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "spark") {
    return (
      <svg {...common}>
        <path d="M12 3l1.9 5.3L19 10l-5.1 1.7L12 17l-1.9-5.3L5 10l5.1-1.7L12 3z" />
        <path d="M5 3v4M3 5h4M19 17v4M17 19h4" />
      </svg>
    );
  }
  if (name === "database") {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="5" rx="8" ry="3" />
        <path d="M4 5v6c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
        <path d="M4 11v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    );
  }
  if (name === "shield") {
    return (
      <svg {...common}>
        <path d="M12 3l7 3v5c0 4.8-3 8.9-7 10-4-1.1-7-5.2-7-10V6l7-3z" />
        <path d="m9.5 12 1.8 1.8 3.7-3.8" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </svg>
  );
}

function SectionHeading({ color, children }: { color: string; children: string }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-1 h-5 rounded-full shrink-0" style={{ background: C.grad }} />
      <span className="text-xs font-mono font-bold tracking-[0.22em] uppercase" style={{ color }}>
        {children}
      </span>
      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${color}35, transparent)` }} />
    </div>
  );
}

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] px-5 py-3 rounded-full text-xs font-mono font-semibold text-white flex items-center gap-2 whitespace-nowrap shadow-xl"
      style={{ background: C.grad }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
        <path d="m5 12 4 4L19 6" />
      </svg>
      {message}
    </div>
  );
}

// ─────────────────────────────────────────────────────────
//  MAIN COMPONENT
// ─────────────────────────────────────────────────────────

export default function ServicesPage() {
  const reduceMotion = useReducedMotion();
  const [lang, setLang] = useState<Lang>("id");
  const [selectedPkgId, setSelectedPkgId] = useState<string>("dynamic-db");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["database-sync"]);
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [projectTopic, setProjectTopic] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const denom = el.scrollHeight - el.clientHeight;
      setScrollProgress(denom > 0 ? el.scrollTop / denom : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectedPkg = PACKAGES.find((p) => p.id === selectedPkgId) ?? PACKAGES[1];

  const toggleAddOn = useCallback((id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const choosePackage = useCallback((pkgId: string) => {
    setSelectedPkgId(pkgId);
    const el = document.getElementById("order-brief");
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
  }, [reduceMotion]);

  const buildBriefText = useCallback(() => {
    const addOnLabels = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map(
      (a) => `- ${a.label[lang]}`
    );
    if (lang === "id") {
      return [
        `Halo Cindy! Saya ingin memesan jasa pembuatan website.`,
        ``,
        `Paket Pilihan: ${selectedPkg.name.id}`,
        `Nama / Brand: ${clientName || "(belum diisi)"}`,
        `Kontak (Email/WA/IG): ${clientContact || "(belum diisi)"}`,
        `Jenis Website: ${projectTopic || "(belum diisi)"}`,
        `Fitur Tambahan:`,
        addOnLabels.length > 0 ? addOnLabels.join("\n") : "- Sesuai paket standar",
        ``,
        `Catatan / Deskripsi Singkat:`,
        projectNotes || "(belum ada catatan tambahan)",
      ].join("\n");
    }
    return [
      `Hi Cindy! I would like to request a website build.`,
      ``,
      `Selected Package: ${selectedPkg.name.en}`,
      `Name / Brand: ${clientName || "(not provided)"}`,
      `Contact (Email/IG): ${clientContact || "(not provided)"}`,
      `Website Type: ${projectTopic || "(not provided)"}`,
      `Optional Add-ons:`,
      addOnLabels.length > 0 ? addOnLabels.join("\n") : "- Standard package scope",
      ``,
      `Project Notes:`,
      projectNotes || "(no additional notes)",
    ].join("\n");
  }, [clientContact, clientName, lang, projectNotes, projectTopic, selectedAddOns, selectedPkg]);

  const handleCopyBrief = useCallback(() => {
    const text = buildBriefText();
    navigator.clipboard
      .writeText(text)
      .then(() =>
        setToast(
          lang === "id"
            ? "Brief tersalin! Silakan kirim ke Email atau DM IG."
            : "Brief copied! Ready to paste in Email or IG DM."
        )
      )
      .catch(() => setToast("Failed to copy"));
  }, [buildBriefText, lang]);

  const handleMailto = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const subject = encodeURIComponent(
        lang === "id"
          ? `[Order Website] ${selectedPkg.name.id}${clientName ? ` — ${clientName}` : ""}`
          : `[Website Inquiry] ${selectedPkg.name.en}${clientName ? ` — ${clientName}` : ""}`
      );
      const body = encodeURIComponent(buildBriefText());
      window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
    },
    [buildBriefText, clientName, lang, selectedPkg]
  );

  return (
    <div className="min-h-screen" style={{ background: C.bg, color: C.text }}>
      {toast && <Toast message={toast} onDone={() => setToast("")} />}

      {/* Ambient backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        <div
          className="absolute -top-44 -right-40 h-[620px] w-[620px] rounded-full blur-[160px] opacity-[0.14]"
          style={{ background: `radial-gradient(circle, ${C.blue}, transparent 70%)` }}
        />
        <div
          className="absolute top-[35%] -left-48 h-[560px] w-[560px] rounded-full blur-[160px] opacity-[0.11]"
          style={{ background: `radial-gradient(circle, ${C.pink}, transparent 70%)` }}
        />
      </div>

      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[70] h-[3px]" style={{ background: C.border }}>
        <div
          className="h-full transition-[width] duration-100"
          style={{ width: `${scrollProgress * 100}%`, background: C.grad }}
        />
      </div>

      {/* Header Navigation */}
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-xl px-4 sm:px-8 py-3.5"
        style={{ background: "rgba(255,255,255,0.88)", borderColor: C.border }}
      >
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-3 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ outlineColor: C.purple }}
            aria-label="Back to main portfolio"
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold text-white"
              style={{ background: C.grad }}
            >
              CY
            </span>
            <span className="leading-tight">
              <span className="block text-[9px] font-mono uppercase tracking-[0.18em]" style={{ color: C.sub }}>
                Cindy Hillary
              </span>
              <span className="block text-xs font-bold" style={{ color: C.text }}>
                Web Services &amp; Rate Card
              </span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Services navigation">
            {[
              { href: "#packages", label: lang === "id" ? "Paket" : "Packages" },
              { href: "#compare", label: lang === "id" ? "Perbandingan" : "Compare" },
              { href: "#workflow", label: lang === "id" ? "Alur Kerja" : "Process" },
              { href: "#faq", label: "FAQ" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="cursor-pointer rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2"
                style={{ color: C.sub, outlineColor: C.purple }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div
              className="flex items-center rounded-full p-0.5"
              role="group"
              aria-label="Language switcher"
              style={{ background: "#f3edf5", border: `1px solid ${C.border}` }}
            >
              {(["id", "en"] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className="cursor-pointer rounded-full px-2.5 py-1 font-mono text-[10px] font-bold uppercase transition-all duration-200 focus-visible:outline-2"
                    style={{
                      background: active ? C.grad : "transparent",
                      color: active ? "#ffffff" : C.sub,
                      outlineColor: C.purple,
                    }}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            <a
              href="#order-brief"
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-white transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{ background: C.text, outlineColor: C.purple }}
            >
              {lang === "id" ? "Pesan Sekarang" : "Order Brief"}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </a>

            <Link
              to="/"
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wider transition-colors duration-200 hover:bg-slate-100 focus-visible:outline-2"
              style={{ color: C.text, border: `1px solid ${C.border}`, background: C.card, outlineColor: C.purple }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span className="hidden sm:inline">Portfolio</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-16">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[28px] p-6 sm:p-10 lg:p-12"
          style={{
            background: C.card,
            border: `1px solid ${C.border}`,
            boxShadow: "0 20px 60px rgba(15,23,42,0.06)",
          }}
        >
          <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: C.grad }} />

          <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <div
                className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5"
                style={{ background: `${C.purple}10`, border: `1px solid ${C.purple}28` }}
              >
                <span className="h-2 w-2 rounded-full" style={{ background: C.pink }} />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: C.purple }}>
                  {lang === "id" ? "Service Rate Card · Paket Pembuatan Website" : "Service Rate Card · Web Development Packages"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-[1.12] mb-4" style={{ color: C.text }}>
                {lang === "id"
                  ? "Bangun Website Profesional Sesuai Kebutuhan Anda."
                  : "Build a Purpose-Built Website Tailored to Your Goals."}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed max-w-2xl mb-6" style={{ color: C.sub }}>
                {lang === "id"
                  ? "Dari landing page dengan free domain hingga website dinamis dengan database dan login admin mandiri. Pilih cakupan paket di bawah tanpa patokan harga kaku — konsultasikan kebutuhan Anda untuk mendapatkan rancangan yang paling tepat."
                  : "From clean landing pages with free domain setup to full-stack platforms with live databases and an Admin Login studio. Explore package deliverables below and send a brief tailored to your scope."}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#packages"
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
                  style={{ background: C.grad, outlineColor: C.purple, boxShadow: `0 10px 28px ${C.purple}25` }}
                >
                  {lang === "id" ? "Lihat Pilihan Paket" : "Explore Packages"}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </svg>
                </a>
                <a
                  href="#order-brief"
                  className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-2"
                  style={{ color: C.text, background: C.card, border: `1.5px solid ${C.border}`, outlineColor: C.purple }}
                >
                  {lang === "id" ? "Isi Brief Pemesanan" : "Send Order Brief"}
                </a>
              </div>
            </div>

            {/* Capability Snapshot Card */}
            <div
              className="rounded-2xl p-5 sm:p-6 space-y-4"
              style={{ background: "#faf6fc", border: `1px solid ${C.border}` }}
            >
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: C.purple }}>
                {lang === "id" ? "Kapabilitas Utama" : "Core Capabilities"}
              </p>
              <div className="space-y-3">
                {[
                  {
                    icon: "spark" as const,
                    color: C.blue,
                    title: { id: "Using Free Domain & SSL", en: "Free Domain / Custom Setup" },
                    desc: { id: "Langsung online gratis atau custom .com/.id", en: "Free hosting subdomain or custom .com/.id" },
                  },
                  {
                    icon: "database" as const,
                    color: C.purple,
                    title: { id: "Website with Database", en: "Live Cloud Database" },
                    desc: { id: "Simpan katalog, artikel, & form secara real-time", en: "Dynamic records with Firebase or Supabase" },
                  },
                  {
                    icon: "shield" as const,
                    color: C.pink,
                    title: { id: "Login Admin & Studio", en: "Admin Login & Studio" },
                    desc: { id: "Ganti foto, profil & data langsung tanpa coding", en: "Update photos, profiles & content codelessly" },
                  },
                ].map((cap) => (
                  <div key={cap.title.en} className="flex items-start gap-3 rounded-xl bg-white p-3.5" style={{ border: `1px solid ${C.border}` }}>
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                      style={{ background: `${cap.color}12`, border: `1px solid ${cap.color}25` }}
                    >
                      <ServiceIcon name={cap.icon} color={cap.color} />
                    </span>
                    <div>
                      <p className="text-xs font-bold" style={{ color: C.text }}>{cap.title[lang]}</p>
                      <p className="text-[11px] leading-snug mt-0.5" style={{ color: C.sub }}>{cap.desc[lang]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Packages Grid */}
        <section id="packages" className="scroll-mt-24">
          <SectionHeading color={C.purple}>
            {lang === "id" ? "Paket Layanan (Scope Rate Card)" : "Service Packages (Scope Rate Card)"}
          </SectionHeading>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <p className="max-w-2xl text-sm leading-relaxed" style={{ color: C.sub }}>
              {lang === "id"
                ? "Rate card berikut menjelaskan rincian paket dan fitur yang Anda dapatkan. Tidak ada harga tetap yang ditampilkan karena estimasi disesuaikan dengan detail kebutuhan Anda."
                : "Each card outlines the deliverables and infrastructure included in that tier. No fixed prices are displayed — final scope is tailored to your project brief."}
            </p>
            <span
              className="self-start sm:self-auto shrink-0 rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
              style={{ background: `${C.pink}10`, color: C.pink, border: `1px solid ${C.pink}25` }}
            >
              {lang === "id" ? "Custom Scope · Konsultasi Gratis" : "Custom Scope · Free Consultation"}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PACKAGES.map((pkg, idx) => {
              const isSelected = selectedPkgId === pkg.id;
              return (
                <motion.article
                  key={pkg.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative flex flex-col rounded-[24px] overflow-hidden transition-all duration-200"
                  style={{
                    background: C.card,
                    border: `1.5px solid ${isSelected ? pkg.accent : C.border}`,
                    boxShadow: isSelected
                      ? `0 20px 50px ${pkg.accent}20`
                      : "0 10px 30px rgba(15,23,42,0.04)",
                  }}
                >
                  <div className="h-[3px] w-full" style={{ background: pkg.popular || isSelected ? C.grad : `${pkg.accent}40` }} />

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                          style={{ background: `${pkg.accent}12`, border: `1px solid ${pkg.accent}28` }}
                        >
                          <ServiceIcon name={pkg.iconName} color={pkg.accent} />
                        </span>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-widest" style={{ color: pkg.accent }}>
                              Paket {pkg.tier}
                            </span>
                            {pkg.popular && (
                              <span
                                className="rounded-full px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white"
                                style={{ background: C.grad }}
                              >
                                {lang === "id" ? "Populer" : "Popular"}
                              </span>
                            )}
                          </div>
                          <h2 className="text-lg sm:text-xl font-extrabold tracking-tight" style={{ color: C.text }}>
                            {pkg.name[lang]}
                          </h2>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono font-semibold mb-2" style={{ color: pkg.accent }}>
                      {pkg.idealFor[lang]}
                    </p>
                    <p className="text-xs sm:text-[13px] leading-relaxed mb-4" style={{ color: C.sub }}>
                      {pkg.tagline[lang]}
                    </p>

                    {/* Highlight chips */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {pkg.highlights[lang].map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold"
                          style={{ background: `${pkg.accent}10`, color: pkg.accent, border: `1px solid ${pkg.accent}25` }}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="h-px mb-5" style={{ background: C.border }} />

                    {/* Deliverables List */}
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] mb-3" style={{ color: C.text }}>
                      {lang === "id" ? "Yang Anda Dapatkan:" : "What's Included:"}
                    </p>
                    <ul className="space-y-2.5 mb-6 flex-1">
                      {pkg.features.map((feat) => (
                        <li key={feat.text.en} className="flex items-start gap-2.5">
                          {feat.included ? (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5" aria-hidden>
                              <circle cx="12" cy="12" r="9.5" fill={`${pkg.accent}16`} />
                              <path
                                d="m8.5 12.2 2.4 2.4 4.8-5.2"
                                stroke={pkg.accent}
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          ) : (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 mt-0.5" aria-hidden>
                              <circle cx="12" cy="12" r="9.5" fill="#f1ecf4" />
                              <path d="M9 12h6" stroke="#7c6c84" strokeWidth="1.8" strokeLinecap="round" />
                            </svg>
                          )}
                          <span
                            className={`text-xs leading-relaxed ${feat.highlight ? "font-semibold" : ""}`}
                            style={{ color: feat.included ? C.text : "#7c6c84" }}
                          >
                            {feat.text[lang]}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div
                      className="rounded-xl p-3 mb-4 text-[11px] leading-snug"
                      style={{ background: "#faf6fc", color: C.sub, border: `1px solid ${C.border}` }}
                    >
                      {pkg.deliveryNote[lang]}
                    </div>

                    <button
                      type="button"
                      onClick={() => choosePackage(pkg.id)}
                      aria-pressed={isSelected}
                      className="cursor-pointer w-full rounded-xl py-3 px-4 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                      style={{
                        background: isSelected || pkg.popular ? C.grad : "transparent",
                        color: isSelected || pkg.popular ? "#ffffff" : pkg.accent,
                        border: isSelected || pkg.popular ? "none" : `1.5px solid ${pkg.accent}55`,
                        outlineColor: pkg.accent,
                      }}
                    >
                      {isSelected
                        ? lang === "id"
                          ? "Paket Dipilih — Lanjut Isi Brief ↓"
                          : "Selected — Complete Brief Below ↓"
                        : lang === "id"
                          ? `Pilih ${pkg.name.id}`
                          : `Select ${pkg.name.en}`}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Feature Comparison Table */}
        <section id="compare" className="scroll-mt-24">
          <SectionHeading color={C.blue}>
            {lang === "id" ? "Perbandingan Fitur Paket" : "Package Scope Comparison"}
          </SectionHeading>
          <div
            className="overflow-x-auto rounded-[24px]"
            style={{ background: C.card, border: `1px solid ${C.border}`, boxShadow: "0 12px 32px rgba(15,23,42,0.04)" }}
          >
            <table className="w-full min-w-[640px] text-left border-collapse">
              <thead>
                <tr style={{ background: "#faf6fc", borderBottom: `1px solid ${C.border}` }}>
                  <th className="p-4 sm:p-5 font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: C.sub }}>
                    {lang === "id" ? "Aspek / Fitur" : "Deliverable"}
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] font-bold" style={{ color: C.blue }}>
                    Starter Presence
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] font-bold" style={{ color: C.purple }}>
                    Dynamic + Database
                  </th>
                  <th className="p-4 sm:p-5 font-mono text-[11px] font-bold" style={{ color: C.pink }}>
                    Full-Stack Pro
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.label.en}
                    style={{ borderBottom: idx < COMPARISON_ROWS.length - 1 ? `1px solid ${C.border}` : "none" }}
                  >
                    <td className="p-4 sm:p-5 text-xs font-bold" style={{ color: C.text }}>
                      {row.label[lang]}
                    </td>
                    <td className="p-4 sm:p-5 text-xs" style={{ color: C.sub }}>
                      {row.starter[lang]}
                    </td>
                    <td className="p-4 sm:p-5 text-xs font-medium" style={{ color: C.text }}>
                      {row.dynamic[lang]}
                    </td>
                    <td className="p-4 sm:p-5 text-xs font-semibold" style={{ color: C.text }}>
                      {row.pro[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Workflow */}
        <section id="workflow" className="scroll-mt-24">
          <SectionHeading color={C.pink}>
            {lang === "id" ? "Alur Pemesanan & Pengerjaan" : "How Ordering & Delivery Works"}
          </SectionHeading>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW.map((item, idx) => {
              const accent = [C.blue, C.purple, C.pink, C.blue][idx];
              return (
                <div
                  key={item.step}
                  className="rounded-2xl p-5"
                  style={{ background: C.card, border: `1px solid ${C.border}` }}
                >
                  <span
                    className="inline-block rounded-lg px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest mb-3"
                    style={{ background: `${accent}12`, color: accent }}
                  >
                    Step {item.step}
                  </span>
                  <h3 className="text-sm font-bold mb-1.5" style={{ color: C.text }}>
                    {item.title[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: C.sub }}>
                    {item.desc[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Interactive Order Brief Builder */}
        <section id="order-brief" className="scroll-mt-24">
          <SectionHeading color={C.purple}>
            {lang === "id" ? "Formulir Pemesanan & Custom Brief" : "Order & Custom Scope Brief"}
          </SectionHeading>

          <div
            className="rounded-[28px] p-6 sm:p-8 lg:p-10"
            style={{
              background: C.card,
              border: `1.5px solid ${C.border}`,
              boxShadow: "0 20px 60px rgba(15,23,42,0.06)",
            }}
          >
            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              {/* Form Left */}
              <form onSubmit={handleMailto} className="space-y-5">
                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: C.text }}>
                    {lang === "id" ? "1. Pilih Paket Utama" : "1. Select Primary Package"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PACKAGES.map((pkg) => {
                      const active = selectedPkgId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setSelectedPkgId(pkg.id)}
                          aria-pressed={active}
                          className="cursor-pointer flex items-center justify-between rounded-xl px-3.5 py-3 text-left transition-all duration-200 focus-visible:outline-2"
                          style={{
                            background: active ? `${pkg.accent}12` : "#faf6fc",
                            border: `1.5px solid ${active ? pkg.accent : C.border}`,
                            outlineColor: pkg.accent,
                          }}
                        >
                          <span className="text-xs font-bold" style={{ color: C.text }}>
                            {pkg.name[lang]}
                          </span>
                          <span
                            className="h-4 w-4 rounded-full flex items-center justify-center shrink-0"
                            style={{
                              background: active ? pkg.accent : "transparent",
                              border: `1.5px solid ${active ? pkg.accent : C.border}`,
                            }}
                          >
                            {active && (
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden>
                                <path d="m5 12 4 4L19 6" />
                              </svg>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: C.text }}>
                    {lang === "id" ? "2. Fitur Tambahan / Request Khusus (Opsional)" : "2. Optional Features / Add-Ons"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ADD_ONS.map((addon) => {
                      const active = selectedAddOns.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddOn(addon.id)}
                          aria-pressed={active}
                          className="cursor-pointer rounded-xl p-3 text-left transition-all duration-200 focus-visible:outline-2"
                          style={{
                            background: active ? `${C.purple}10` : "#ffffff",
                            border: `1px solid ${active ? C.purple : C.border}`,
                            outlineColor: C.purple,
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold" style={{ color: C.text }}>
                              {addon.label[lang]}
                            </span>
                            <span
                              className="h-4 w-4 shrink-0 rounded flex items-center justify-center"
                              style={{
                                background: active ? C.purple : "transparent",
                                border: `1.5px solid ${active ? C.purple : C.border}`,
                              }}
                            >
                              {active && (
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" aria-hidden>
                                  <path d="m5 12 4 4L19 6" />
                                </svg>
                              )}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-snug" style={{ color: C.sub }}>
                            {addon.desc[lang]}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="client-name" className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: C.text }}>
                      {lang === "id" ? "Nama / Nama Brand" : "Your Name / Brand"}
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={lang === "id" ? "Contoh: Studio Kopi Manado" : "e.g., Acme Studio"}
                      className="w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-colors focus:ring-2"
                      style={{ background: "#faf6fc", border: `1px solid ${C.border}`, color: C.text }}
                    />
                  </div>
                  <div>
                    <label htmlFor="client-contact" className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: C.text }}>
                      {lang === "id" ? "Email / WhatsApp / IG Anda" : "Your Email / IG Handle"}
                    </label>
                    <input
                      id="client-contact"
                      type="text"
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      placeholder="name@email.com / @username"
                      className="w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-colors focus:ring-2"
                      style={{ background: "#faf6fc", border: `1px solid ${C.border}`, color: C.text }}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="project-topic" className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: C.text }}>
                    {lang === "id" ? "Jenis Website yang Diinginkan" : "Website Purpose / Category"}
                  </label>
                  <input
                    id="project-topic"
                    type="text"
                    value={projectTopic}
                    onChange={(e) => setProjectTopic(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Contoh: Website organisasi dengan galeri & admin login"
                        : "e.g., Organization portal with gallery & admin login"
                    }
                    className="w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-colors focus:ring-2"
                    style={{ background: "#faf6fc", border: `1px solid ${C.border}`, color: C.text }}
                  />
                </div>

                <div>
                  <label htmlFor="project-notes" className="block font-mono text-[10px] font-bold uppercase tracking-wider mb-1.5" style={{ color: C.text }}>
                    {lang === "id" ? "Catatan Detail & Target Waktu" : "Project Details & Target Timeline"}
                  </label>
                  <textarea
                    id="project-notes"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder={
                      lang === "id"
                        ? "Ceritakan halaman atau fitur spesifik yang Anda inginkan..."
                        : "Share pages, visual references, or target launch date..."
                    }
                    className="w-full rounded-xl px-3.5 py-2.5 text-xs outline-none transition-colors focus:ring-2 resize-y"
                    style={{ background: "#faf6fc", border: `1px solid ${C.border}`, color: C.text }}
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-white transition-opacity duration-200 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2"
                    style={{ background: C.grad, outlineColor: C.purple }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    {lang === "id" ? "Kirim Brief via Email" : "Send Brief via Email"}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 hover:bg-slate-50 focus-visible:outline-2"
                    style={{ color: C.text, border: `1.5px solid ${C.border}`, background: C.card, outlineColor: C.purple }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <rect x="9" y="9" width="11" height="11" rx="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    {lang === "id" ? "Salin Ringkasan Brief" : "Copy Brief Summary"}
                  </button>

                  <a
                    href={DATA.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors duration-200 hover:opacity-85 focus-visible:outline-2"
                    style={{ color: C.pink, background: `${C.pink}10`, border: `1px solid ${C.pink}30`, outlineColor: C.pink }}
                  >
                    IG DM {DATA.instagram}
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </form>

              {/* Live Summary Preview Right */}
              <div
                className="flex flex-col justify-between rounded-2xl p-5 sm:p-6"
                style={{ background: "#faf6fc", border: `1px solid ${C.border}` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: C.purple }}>
                      {lang === "id" ? "Ringkasan Pesanan" : "Order Summary"}
                    </span>
                    <span className="font-mono text-[10px] font-semibold" style={{ color: C.pink }}>
                      {selectedPkg.tier} · Custom Quote
                    </span>
                  </div>

                  <div className="rounded-xl bg-white p-4 mb-4" style={{ border: `1px solid ${C.border}` }}>
                    <p className="text-[10px] font-mono uppercase tracking-wider mb-1" style={{ color: C.sub }}>
                      {lang === "id" ? "Paket Terpilih" : "Selected Package"}
                    </p>
                    <p className="text-base font-extrabold" style={{ color: C.text }}>
                      {selectedPkg.name[lang]}
                    </p>
                    <p className="text-xs mt-1 leading-relaxed" style={{ color: C.sub }}>
                      {selectedPkg.idealFor[lang]}
                    </p>
                  </div>

                  <div className="rounded-xl bg-white p-4 mb-4" style={{ border: `1px solid ${C.border}` }}>
                    <p className="text-[10px] font-mono uppercase tracking-wider mb-2" style={{ color: C.sub }}>
                      {lang === "id" ? "Fitur Tambahan Dipilih" : "Selected Add-ons"}
                    </p>
                    {selectedAddOns.length === 0 ? (
                      <p className="text-xs" style={{ color: C.sub }}>
                        {lang === "id" ? "Belum ada add-on tambahan dipilih." : "No extra add-ons selected."}
                      </p>
                    ) : (
                      <ul className="space-y-1.5">
                        {ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map((a) => (
                          <li key={a.id} className="flex items-center gap-2 text-xs font-medium" style={{ color: C.text }}>
                            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: C.purple }} />
                            {a.label[lang]}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="rounded-xl p-4 text-xs leading-relaxed" style={{ background: `${C.blue}08`, border: `1px solid ${C.blue}20`, color: C.text }}>
                  <p className="font-bold mb-1">
                    {lang === "id" ? "Catatan Rate Card" : "Rate Card Note"}
                  </p>
                  <p style={{ color: C.sub }}>
                    {lang === "id"
                      ? `Setelah brief dikirim ke ${DATA.email} atau DM ${DATA.instagram}, saya akan membalas dengan estimasi waktu pengerjaan dan penawaran yang paling sesuai dengan cakupan fitur Anda.`
                      : `Once your brief is sent to ${DATA.email} or IG DM ${DATA.instagram}, I'll reply with a tailored timeline and scope breakdown.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24">
          <SectionHeading color={C.blue}>
            {lang === "id" ? "Pertanyaan Umum (FAQ)" : "Frequently Asked Questions"}
          </SectionHeading>
          <div className="space-y-3 max-w-[860px]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q.en}
                  className="rounded-2xl overflow-hidden transition-colors duration-200"
                  style={{
                    background: C.card,
                    border: `1.5px solid ${isOpen ? C.purple + "45" : C.border}`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="cursor-pointer w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left focus-visible:outline-2"
                    style={{ outlineColor: C.purple }}
                  >
                    <span className="text-sm font-bold" style={{ color: C.text }}>
                      {item.q[lang]}
                    </span>
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={C.sub}
                      strokeWidth="2"
                      className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 sm:px-5 pb-5 text-xs sm:text-[13px] leading-relaxed" style={{ color: C.sub }}>
                          {item.a[lang]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-5 mt-8"
        style={{ background: "rgba(251,248,252,0.94)", borderTop: `1px solid ${C.border}` }}
      >
        <p className="text-[11px] font-mono font-medium" style={{ color: C.sub }}>
          {DATA.name}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${DATA.email}`}
            className="text-[11px] font-mono hover:opacity-75 transition-opacity"
            style={{ color: C.sub }}
          >
            {DATA.email}
          </a>
          <Link
            to="/"
            className="text-[11px] font-mono font-semibold hover:opacity-75 transition-opacity"
            style={{ color: C.purple }}
          >
            ← Portfolio
          </Link>
        </div>
      </footer>
    </div>
  );
}
