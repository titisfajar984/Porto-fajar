import { useState, useEffect, useRef, useMemo, lazy, Suspense } from "react";
import { motion, MotionConfig, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Sparkles,
  BarChart3,
  Mail,
  ExternalLink,
  Award,
  GraduationCap,
  ChevronRight,
  BookOpen,
  Languages,
  AtSign,
  Database,
  Code2,
  FileSpreadsheet,
  TrendingUp,
  BrainCircuit,
  PenTool,
  Megaphone,
  Smartphone,
  ShieldCheck,
  Workflow,
  Terminal,
} from "lucide-react";
import fajarCutout from "./assets/fajar-cutout.webp";
import Navbar from "./components/Navbar";
import { LogoCloud } from "@/components/ui/logo-cloud-2";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const DetailModal = lazy(() => import("./components/DetailModal"));
const ExperienceDetailPage = lazy(() => import("./components/ExperienceDetailPage"));
const GlassFolder = lazy(() => import("@/components/ui/glass-folder-cards"));
const PerspectiveTunnelHero = lazy(() => import("@/components/ui/perspective-tunnel-hero"));
const BackgroundCubesGrid = lazy(() =>
  import("@/components/ui/background-cubes-grid").then((m) => ({ default: m.BackgroundCubesGrid }))
);
const LampContainer = lazy(() =>
  import("@/components/ui/lamp").then((m) => ({ default: m.LampContainer }))
);
const StickyServicesStack = lazy(() => import("@/components/ui/sticky-services-stack"));
const TeamLanyardRail = lazy(() => import("@/components/ui/team-lanyard-rail"));
const TiltedGridHero = lazy(() => import("@/components/ui/tilted-grid-hero"));
const ArcGallery = lazy(() => import("@/components/ui/arc-gallery"));
const MicroSlats = lazy(() => import("@/components/ui/MicroSlats"));
import {
  PROFILE,
  SKILL_PILLS_LEFT,
  SKILL_PILLS_RIGHT,
  PROCESS_STEPS,
  SELECTED_WORKS,
  EXPERIENCES,
  PUBLICATIONS,
  EDUCATION_ACHIEVEMENTS,
  FULL_SKILLS,
} from "./data/portfolioData";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState("en");
  const isID = lang === "id";
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null); // "experience" | "project"
  const [expFilter, setExpFilter] = useState("all");
  const [folderWidth, setFolderWidth] = useState(332);
  const [isMobile, setIsMobile] = useState(false);
  const [activeExpId, setActiveExpId] = useState(() => {
    const m = window.location.hash.match(/^#\/experience\/([^/?#]+)/);
    return m ? decodeURIComponent(m[1]) : null;
  });

  useEffect(() => {
    const syncHash = () => {
      const m = window.location.hash.match(/^#\/experience\/([^/?#]+)/);
      setActiveExpId(m ? decodeURIComponent(m[1]) : null);
    };
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  const navigateToExperience = (id) => {
    window.location.hash = `#/experience/${encodeURIComponent(id)}`;
    setActiveExpId(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateBackToExperience = () => {
    window.location.hash = "#experience";
    setActiveExpId(null);
    setTimeout(() => {
      document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
    }, 60);
  };

  const activeExperience = useMemo(
    () => (activeExpId ? EXPERIENCES.find((e) => e.id === activeExpId) || null : null),
    [activeExpId]
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => {
      setIsMobile(mq.matches);
      setFolderWidth(mq.matches ? 292 : 332);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // Smooth 60fps scroll parallax transforms
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const heroCardY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [darkMode]);

  const openModal = (item, type) => {
    setSelectedItem(item);
    setModalType(type);
  };

  const tunnelItems = useMemo(() => {
    const biExp = EXPERIENCES.find((e) => e.id === "bi-seasonal");
    const angkasaExp = EXPERIENCES.find((e) => e.id === "angkasa");

    const projectCards = SELECTED_WORKS.map((project) => ({
      src: project.image,
      title: project.folderLabel || project.title,
      badge: project.folderMeta || project.impact,
      onClick: () => openModal(project, "project"),
    }));

    return [
      ...projectCards,
      {
        src: "/projects/corporate.webp",
        title: "Bank Indonesia",
        badge: "East Java Seasonal",
        onClick: () => biExp && openModal(biExp, "experience"),
      },
      {
        src: "/projects/analytics.webp",
        title: "Angkasa Agency CTO",
        badge: "30% Faster Delivery",
        onClick: () => angkasaExp && openModal(angkasaExp, "experience"),
      },
    ];
  }, []);

  const skillsMarquee = useMemo(
    () => [
      { label: "SQL & Relational DB", Icon: Database },
      { label: "Python (pandas, NumPy, SciPy)", Icon: Code2 },
      { label: "Power BI & Looker Dashboards", Icon: BarChart3 },
      { label: "SAP Data Extraction & Excel Pivot", Icon: FileSpreadsheet },
      { label: "Time-Series Forecasting (TCN)", Icon: TrendingUp },
      { label: "TensorFlow, PyTorch & SVM", Icon: BrainCircuit },
      { label: "UI/UX Wireframing & Figma", Icon: PenTool },
      { label: "Google Ads & Demand Generation", Icon: Megaphone },
      { label: "Kotlin & Android Studio", Icon: Smartphone },
      { label: "ISO/IEC 27001:2022 & FMEA Audit", Icon: ShieldCheck },
      { label: "Business Process Analysis", Icon: Workflow },
      { label: "Apps Script & JavaScript", Icon: Terminal },
    ],
    []
  );

  const certificationItems = useMemo(
    () => [
      { image: "/sertifikat-webp/01-bnsp-crm.webp", title: "JSQO - Junior Customer Relationship Management", issuer: "BNSP Certified" },
      { image: "/sertifikat-webp/02-bangkit-2024.webp", title: "Bangkit Academy 2024 Batch 2 Distinction", issuer: "Google, GoTo, Traveloka" },
      { image: "/sertifikat-webp/03-dicoding-sql.webp", title: "Belajar Dasar Structured Query Language (SQL)", issuer: "Dicoding Indonesia" },
      { image: "/sertifikat-webp/04-coursera.webp", title: "Coursera Specialization Certificate", issuer: "Coursera" },
      { image: "/sertifikat-webp/05-anthropic-ai.webp", title: "AI Fluency: Framework and Foundation", issuer: "Anthropic" },
      { image: "/sertifikat-webp/06-alibaba-cloud.webp", title: "Alibaba Cloud Certification", issuer: "Alibaba Cloud" },
      { image: "/sertifikat-webp/07-google-demand-gen.webp", title: "Create and Convert Demand with Demand Gen", issuer: "Google" },
      { image: "/sertifikat-webp/08-simplilearn-pmp.webp", title: "Project Management 101: PMP Certification Training", issuer: "Simplilearn" },
      { image: "/sertifikat-webp/09-pm-certificate.webp", title: "Berkarir di Bidang Project Management", issuer: "Microsoft" },
      { image: "/sertifikat-webp/10-dicoding-git.webp", title: "Belajar Dasar Git dengan GitHub", issuer: "Dicoding Indonesia" },
      { image: "/sertifikat-webp/11-dicoding-course-237.webp", title: "Memulai Dasar Pemrograman Software", issuer: "Dicoding Indonesia" },
      { image: "/sertifikat-webp/12-simplilearn-uiux.webp", title: "Introduction to UI/UX Design", issuer: "Simplilearn" },
      { image: "/sertifikat-webp/13-myskill-hifi.webp", title: "Making Hi-Fi Design in Figma", issuer: "MySkill" },
      { image: "/sertifikat-webp/14-myskill-prototyping.webp", title: "Prototyping Using Figma", issuer: "MySkill" },
      { image: "/sertifikat-webp/15-oop-java.webp", title: "Object-Oriented Programming (Java)", issuer: "Academic / Course Certificate" },
      { image: "/sertifikat-webp/16-toefl-ept.webp", title: "TOEFL / English Proficiency Test (EPT)", issuer: "Language Center" },
      { image: "/sertifikat-webp/17-certificate-170.webp", title: "Verified Training Certificate", issuer: "Titis Fajar Nurdiansyah" },
      { image: "/sertifikat-webp/18-skill-academy-1.webp", title: "Skill Academy Certificate I", issuer: "Skill Academy" },
      { image: "/sertifikat-webp/19-skill-academy-2.webp", title: "Skill Academy Certificate II", issuer: "Skill Academy" },
      { image: "/sertifikat-webp/20-ziilearn-hicks.webp", title: "Hick's Law & UX Fundamentals", issuer: "Ziilearn" },
    ],
    []
  );

  const hallOfFameImages = useMemo(
    () => [
      // Real Documentation: PT Pelindo Terminal Petikemas
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-01.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 1" },
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-02.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 2" },
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-03.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 3" },
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-04.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 4" },
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-05.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 5" },
      { src: "/dokumentasi/pengalaman/pelindo-terminal-petikemas/pelindo-06.webp", alt: "PT Pelindo Terminal Petikemas - Dokumentasi 6" },
      // Real Documentation: Novo Club by ParagonCorp
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-01.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 1" },
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-02.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 2" },
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-03.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 3" },
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-04.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 4" },
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-05.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 5" },
      { src: "/dokumentasi/pengalaman/novoclub-paragon/novoclub-06.webp", alt: "Novo Club by ParagonCorp - Dokumentasi 6" },
      // Real Documentation: Youth Ranger Indonesia
      { src: "/dokumentasi/pengalaman/youth-ranger-indonesia/yri-01.webp", alt: "Youth Ranger Indonesia - Dokumentasi 1" },
      { src: "/dokumentasi/pengalaman/youth-ranger-indonesia/yri-02.webp", alt: "Youth Ranger Indonesia - Dokumentasi 2" },
      { src: "/dokumentasi/pengalaman/youth-ranger-indonesia/yri-03.webp", alt: "Youth Ranger Indonesia - Dokumentasi 3" },
      // Project & Experience Covers
      { src: "/experience/exp-pelindo.webp", alt: "PT Pelindo Terminal Petikemas - Treasury Data Analyst" },
      { src: "/projects/giro.webp", alt: "Giro Balance & Interest Return Dashboard" },
      { src: "/experience/exp-bi.webp", alt: "Bank Indonesia East Java - Seasonal Role" },
      { src: "/experience/exp-genbi.webp", alt: "GenBI UPNVJT - Leadership & Scholarship Community" },
      { src: "/projects/papan-pasar.webp", alt: "Papan Pasar - Food Price Forecasting (TCN)" },
      { src: "/experience/exp-angkasa.webp", alt: "Angkasa Agency - Co-Founder & CTO" },
      { src: "/projects/tanicare.webp", alt: "TaniCare - Bangkit Academy Capstone Project" },
      { src: "/experience/exp-academic.webp", alt: "UPN Veteran Jawa Timur - Academic & Informatics" },
      { src: "/projects/sentiment.webp", alt: "SVM Sentiment Analysis - JIP Journal Publication" },
      { src: "/experience/exp-community.webp", alt: "Youth Ranger Indonesia & Community Volunteering" },
      { src: "/projects/tracker.webp", alt: "Sales, Finance & Job Pipeline Trackers" },
      { src: "/projects/invoice.webp", alt: "Automated Invoice & Billing Workflow" },
      { src: "/projects/analytics.webp", alt: "Executive Analytics & BI Visualization" },
      { src: "/projects/audit.webp", alt: "ISO/IEC 27001:2022 & FMEA Security Audit" },
      { src: "/projects/corporate.webp", alt: "Corporate Strategy & Financial Analysis" },
    ],
    []
  );

  const expCounts = useMemo(
    () => ({
      all: EXPERIENCES.length,
      work: EXPERIENCES.filter((e) => e.category === "work").length,
      leadership: EXPERIENCES.filter((e) => e.category === "leadership").length,
      volunteer: EXPERIENCES.filter((e) => e.category === "volunteer").length,
      training: EXPERIENCES.filter((e) => e.category === "training").length,
    }),
    []
  );

  const filteredExperiences = useMemo(
    () =>
      expFilter === "all"
        ? EXPERIENCES
        : EXPERIENCES.filter((e) => e.category === expFilter),
    [expFilter]
  );

  const lanyardItems = useMemo(() => {
    const categoryLabel = {
      work: "Work",
      leadership: "Leadership",
      volunteer: "Volunteer",
      training: "Training",
    };
    const toneMap = {
      work: 1,
      leadership: 3,
      volunteer: 5,
      training: 2,
    };
    return filteredExperiences.map((exp, idx) => ({
      id: exp.id,
      name: exp.company,
      role: exp.role,
      team: `${categoryLabel[exp.category] || exp.category} · ${exp.period}`,
      image: exp.image,
      bio: exp.summary,
      tags: (exp.tools || []).slice(0, 3),
      tone: toneMap[exp.category] || ((idx % 5) + 1),
    }));
  }, [filteredExperiences]);

  const publicationStackItems = useMemo(() => {
    const covers = [
      "/projects/sentiment.webp",
      "/projects/papan-pasar.webp",
      "/projects/audit.webp",
    ];
    return PUBLICATIONS.map((pub, idx) => ({
      id: `pub-${idx}`,
      indexLabel: String(idx + 1),
      category: `(${pub.badge})`,
      headline: pub.title,
      description: `${pub.venue} - ${pub.summary}`,
      customPreview: (
        <div className="relative aspect-[16/9] w-full max-w-[360px] overflow-hidden rounded-2xl border border-neutral-200/70 dark:border-white/15 bg-neutral-900 shadow-lg">
          <img
            src={covers[idx % covers.length]}
            alt={pub.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      ),
    }));
  }, []);

  if (activeExperience) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 transition-colors duration-300 overflow-x-clip">
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} lang={lang} setLang={setLang} />
          <Suspense
            fallback={
              <div className="min-h-screen pt-32 px-6 text-center text-sm text-neutral-500">
                {isID ? "Memuat halaman pengalaman..." : "Loading experience details..."}
              </div>
            }
          >
            <ExperienceDetailPage
              exp={activeExperience}
              allExperiences={EXPERIENCES}
              onBack={navigateBackToExperience}
              onSelectExperience={navigateToExperience}
              lang={lang}
            />
          </Suspense>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 transition-colors duration-300 overflow-x-clip">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} lang={lang} setLang={setLang} />

      {/* ================= HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative isolate pt-24 sm:pt-32 pb-12 sm:pb-16 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Interactive 3D WebGL Cubes Grid Background */}
        <Suspense fallback={null}>
          {darkMode ? (
            <BackgroundCubesGrid
              key="cubes-dark"
              variant="perspective"
              className="-z-10"
              baseColor="#1c1c21"
              waveColor="#ff6a2b"
              backgroundColor="#0a0a0a"
              glow={0.95}
            />
          ) : (
            <BackgroundCubesGrid
              key="cubes-light"
              variant="isometric"
              className="-z-10"
              topColor="#fafaf9"
              leftColor="#efeae6"
              rightColor="#e2dad3"
              glowColor="#f97316"
              glow={0.6}
            />
          )}
        </Suspense>

        {/* Subtle Atmospheric Orange Radial Glow with Scroll Parallax */}
        <motion.div
          style={{ y: glowY, scale: glowScale }}
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[90vw] max-w-[820px] h-[420px] rounded-full bg-gradient-to-tr from-orange-500/20 via-amber-500/12 to-transparent dark:from-orange-500/20 dark:via-orange-600/10 dark:to-transparent blur-[90px]"
        />

        {/* Soft bottom transition into next section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white dark:from-neutral-950 via-white/60 dark:via-neutral-950/60 to-transparent z-[5]"
        />

        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Availability Pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-orange-200/80 dark:border-orange-800/50 shadow-sm mb-5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-500 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-r from-orange-500 to-orange-600" />
            </span>
            <span className="text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-10 tracking-tight leading-[1.03]"
          >
            <span className="block text-4xl sm:text-6xl lg:text-7xl font-bold text-neutral-950 dark:text-white">
              {PROFILE.roleLine1}
            </span>
            <span className="block font-serif-editorial italic text-5xl sm:text-7xl lg:text-8xl font-normal bg-gradient-to-r from-orange-500 via-orange-600 to-neutral-900 dark:from-orange-400 dark:via-orange-500 dark:to-amber-200 bg-clip-text text-transparent mt-1">
              {PROFILE.roleLine2}
            </span>
          </motion.h1>

          {/* Hero Centerpiece + Floating Elements */}
          <div className="mt-4 sm:mt-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left Floating Info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="lg:col-span-3 flex flex-col items-center lg:items-start gap-4 order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 dark:bg-neutral-900/90 border border-neutral-200 dark:border-neutral-800 shadow-sm text-sm font-medium text-neutral-700 dark:text-neutral-200">
                <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                <span>{PROFILE.location}</span>
              </div>

              <div className="p-4 rounded-2xl bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-neutral-200/80 dark:border-neutral-800 shadow-sm text-left max-w-xs">
                <div className="text-xs font-semibold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  Academic &amp; Impact
                </div>
                <div className="mt-1 text-lg font-bold text-neutral-950 dark:text-white">
                  {PROFILE.gpa}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">
                  {PROFILE.badgeHighlight}
                </div>
              </div>
            </motion.div>

            {/* Center Portrait Cutout (Full Scale, Reference Style) */}
            <motion.div
              style={{ y: heroCardY }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6 flex justify-center order-1 lg:order-2 relative -mt-6 sm:-mt-12 lg:-mt-16 z-20"
            >
              <div className="relative w-[330px] sm:w-[420px] lg:w-[500px] flex justify-center">
                <img
                  src={fajarCutout}
                  alt={PROFILE.name}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-auto object-contain drop-shadow-[0_24px_45px_rgba(234,88,12,0.26)]"
                  style={{
                    maskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                    WebkitMaskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
                  }}
                />

                {/* Floating 2D/3D-style Mini Badge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-orange-200/80 dark:border-orange-700/60 shadow-lg flex items-center gap-1.5 text-xs font-semibold text-orange-600 dark:text-orange-400"
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Rp 350M+ Impact</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Floating Bio & CTA */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right gap-4 order-3"
            >
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 max-w-xs leading-relaxed">
                {PROFILE.shortBio}
              </p>
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-neutral-950 dark:bg-orange-500 dark:text-neutral-950 hover:bg-orange-600 dark:hover:bg-orange-400 shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>View Selected Works</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= COLLABORATED ORGANIZATIONS (LOGO CLOUD SLIDER) ================= */}
      <section className="pt-4 pb-3 sm:pt-6 sm:pb-4 overflow-x-clip">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <h2 className="mb-4 text-center font-medium text-base sm:text-xl text-neutral-500 dark:text-neutral-400 tracking-tight">
            Organizations &amp; Companies{" "}
            <span className="font-semibold text-neutral-950 dark:text-white">
              I&apos;ve collaborated with.
            </span>
          </h2>
        </div>

        <LogoCloud />
      </section>

      {/* ================= EXECUTIVE SUMMARY (LINKEDIN ABOUT) ================= */}
      <section id="about" className="pt-4 sm:pt-6 pb-8 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 p-7 sm:p-10 shadow-sm relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-8">
                <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
                  Summary
                </span>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white leading-snug">
                  {PROFILE.headline}
                </h2>
                <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {PROFILE.bio}
                </p>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 border border-orange-200/80 dark:border-orange-800/60 hover:bg-orange-100 dark:hover:bg-orange-900/60 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{PROFILE.email}</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>linkedin.com/in/tfajar</span>
                  </a>
                  <a
                    href={PROFILE.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
                  >
                    <AtSign className="w-3.5 h-3.5" />
                    <span>{PROFILE.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-5 lg:border-l lg:border-neutral-200/80 dark:lg:border-neutral-800 lg:pl-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-2.5">
                    Top Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {PROFILE.topSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-orange-400 mb-2.5 flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 text-orange-500" />
                    <span>Languages</span>
                  </h3>
                  <div className="space-y-2">
                    {PROFILE.languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex items-center justify-between text-xs sm:text-sm px-3 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800/70 border border-neutral-200/70 dark:border-neutral-700/60"
                      >
                        <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {lang.name}
                        </span>
                        <span className="text-neutral-500 dark:text-neutral-400">
                          {lang.level}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= SKILLS & TOOLS MARQUEE SLIDER ================= */}
      <section
        aria-label="Core Skills Slider"
        className="mt-10 py-6 border-y border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50/80 dark:bg-neutral-900/40 overflow-hidden"
      >
        <div className="animate-marquee flex items-center gap-4 whitespace-nowrap">
          {[...skillsMarquee, ...skillsMarquee].map(({ label, Icon }, idx) => (
            <div
              key={`${label}-${idx}`}
              className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 shadow-sm text-xs sm:text-sm font-semibold text-neutral-800 dark:text-neutral-200 hover:border-orange-500/60 dark:hover:border-orange-500/60 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/12 text-orange-600 dark:text-orange-400">
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ================= VALUE PROPOSITION & FLOATING SKILLS ================= */}
      <section className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 relative">
        <div className="max-w-5xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400"
          >
            What I Do
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-bold leading-snug text-neutral-950 dark:text-white"
          >
            My focus is on blending{" "}
            <span className="text-neutral-400 dark:text-neutral-500">
              clear data strategy, thoughtful analysis,
            </span>{" "}
            and business empathy to{" "}
            <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-neutral-900 dark:from-orange-400 dark:to-amber-200 bg-clip-text text-transparent">
              craft solutions that solve real problems.
            </span>
          </motion.h2>

          {/* Skill Pills Grid */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {[...SKILL_PILLS_LEFT, ...SKILL_PILLS_RIGHT].map((skill, idx) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -3, scale: 1.04 }}
                className="px-4 py-2 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-200"
              >
                <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${skill.color}`} />
                <span>{skill.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3D PERSPECTIVE TUNNEL SHOWCASE ================= */}
      <section id="showcase" aria-label="3D Project Corridor">
        <Suspense
          fallback={
            <div className="h-[100svh] w-full bg-neutral-50 dark:bg-neutral-950" />
          }
        >
          <PerspectiveTunnelHero
            items={tunnelItems}
            eyebrow="Interactive 3D Archive"
            headlineTop="DATA INTO"
            headlineBottom="IMPACT."
            subtitle="Scroll to glide through key analytics, forecasting, and engineering milestones. Click any card to inspect details."
          />
        </Suspense>
      </section>

      {/* ================= THE PROCESS ("Here's how it works") ================= */}
      <section
        id="process"
        className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12 bg-neutral-50/80 dark:bg-neutral-900/40 relative overflow-hidden"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
              The Process
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 dark:text-white">
              Here&apos;s how it works
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -6, rotate: 0 }}
                className={`p-7 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 shadow-lg shadow-orange-500/5 ${step.rotate} transition-all`}
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-neutral-900 dark:from-orange-400 dark:to-amber-200 bg-clip-text text-transparent">
                  {step.number}
                </div>
                <h3 className="mt-4 text-xl font-bold text-neutral-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SELECTED WORKS ================= */}
      <section
        id="works"
        className="relative py-20 sm:py-28 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 text-neutral-900 dark:text-orange-200 opacity-[0.07] dark:opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1.1px, transparent 1.4px)",
            backgroundSize: "22px 22px",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
              Selected Works
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 dark:text-white">
              Featured Projects
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              {isID
                ? "Arahkan kursor untuk efek kaca interaktif dan pratinjau dokumen, lalu klik folder atau judul proyek untuk langsung membuka detail studi kasus."
                : "Hover for the interactive glass preview, then click any folder or project title to open the full case study details."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-16 items-end justify-items-center pt-4">
            <Suspense fallback={null}>
            {SELECTED_WORKS.map((project, idx) => (
              <div
                key={project.id}
                className="flex flex-col items-center w-full max-w-[350px]"
              >
                <GlassFolder
                  label={project.folderLabel || project.title}
                  meta={project.folderMeta || project.impact}
                  tone={darkMode ? "dark" : "light"}
                  image={project.image}
                  seed={project.seed ?? idx + 3}
                  files={project.files}
                  action="more"
                  open={false}
                  onOpenChange={() => openModal(project, "project")}
                  labelPlacement={
                    idx % 3 === 1
                      ? "top-left"
                      : idx % 3 === 2
                        ? "top-right"
                        : "bottom-left"
                  }
                  width={folderWidth}
                  appearDelay={(idx % 3) * 120}
                  onFileSelect={() => openModal(project, "project")}
                  menu={[
                    {
                      label: "Inspect Case Study",
                      onSelect: () => openModal(project, "project"),
                    },
                    {
                      label: "View Impact & Tools",
                      onSelect: () => openModal(project, "project"),
                    },
                  ]}
                />

                <button
                  type="button"
                  onClick={() => openModal(project, "project")}
                  className="group mt-5 w-full text-center px-3 py-2 rounded-2xl hover:bg-white/85 dark:hover:bg-neutral-900/75 transition-colors cursor-pointer"
                >
                  <div className="inline-flex items-center justify-center gap-1.5">
                    <h3 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-neutral-400 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                    {project.subtitle}
                  </p>
                  <div className="mt-2.5 flex flex-wrap justify-center gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-white/90 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 group-hover:border-orange-300 dark:group-hover:border-orange-700 group-hover:text-orange-600 dark:group-hover:text-orange-300 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            ))}
            </Suspense>
          </div>

          <p className="mt-14 text-center font-mono text-[11px] tracking-[0.18em] text-neutral-500 dark:text-neutral-400 uppercase">
            Hover to lean &amp; preview · Click folder to open details
          </p>
        </div>
      </section>

      {/* ================= INTERACTIVE EXPERIENCE SECTION ================= */}
      <section
        id="experience"
        className="py-20 sm:py-28 px-5 sm:px-8 lg:px-12 bg-neutral-50/80 dark:bg-neutral-900/40"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
                About &amp; Journey
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 dark:text-white">
                Pushing Boundaries{" "}
                <span className="text-neutral-400 dark:text-neutral-500 font-normal">
                  since 2022
                </span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
                {isID
                  ? "Pilih kategori pengalaman di bawah, geser galeri atau klik badge lanyard untuk membalik kartu dan membuka detail lengkap."
                  : "Filter by category below, then click any lanyard badge to flip it and open the full experience page."}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 self-start shadow-sm">
              {[
                { id: "all", label: `All (${expCounts.all})` },
                { id: "work", label: `Work Experience (${expCounts.work})` },
                { id: "leadership", label: `Leadership Experience (${expCounts.leadership})` },
                { id: "volunteer", label: `Volunteer Experience (${expCounts.volunteer})` },
                { id: "training", label: `Training (${expCounts.training})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setExpFilter(tab.id)}
                  className={`px-3 sm:px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    expFilter === tab.id
                      ? "bg-orange-500 text-neutral-950 shadow-sm"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Lanyard Rail (Larger Badges) */}
          <div className="rounded-[2rem] overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-background shadow-xl shadow-orange-500/5">
            <Suspense
              fallback={
                <div className="h-[520px] w-full bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
              }
            >
              <TeamLanyardRail
                key={expFilter}
                items={lanyardItems}
                eyebrow={
                  expFilter === "all"
                    ? `All Experiences · ${filteredExperiences.length} Badges`
                    : expFilter === "work"
                      ? `Work Experience · ${filteredExperiences.length} Badges`
                      : expFilter === "leadership"
                        ? `Leadership Experience · ${filteredExperiences.length} Badges`
                        : expFilter === "volunteer"
                          ? `Volunteer Experience · ${filteredExperiences.length} Badges`
                          : `Training · ${filteredExperiences.length} Badges`
                }
                heading={isID ? "Balik badge mana pun untuk jelajahi perjalanan." : "Flip any badge to explore the journey."}
                caption={
                  isID
                    ? "Geser rail atau pakai panah, lalu klik badge untuk langsung flip."
                    : "Swipe the rail or use the arrows, then click any badge to flip."
                }
                detailLabel={isID ? "Lihat Detail" : "View Details"}
                autoplay={false}
                labels={
                  isID
                    ? {
                        flip: "Klik atau tekan Enter untuk membalik badge",
                        back: "Klik Lihat Detail untuk membuka halaman lengkap (Esc untuk kembali)",
                        show: "Tampilkan",
                      }
                    : {
                        flip: "Click or press Enter to flip the badge",
                        back: "Click View Details to open the full page (Esc to flip back)",
                        show: "Show",
                      }
                }
                onDetailClick={(_, idx) => {
                  const exp = filteredExperiences[idx];
                  if (exp) navigateToExperience(exp.id);
                }}
              />
            </Suspense>
          </div>

          {/* Simple How-to-Use Guide */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {(isID
              ? [
                  {
                    step: "1",
                    title: "Pilih & Geser Badge",
                    desc: "Filter kategori di atas, lalu geser rail atau pakai tombol panah untuk mencari pengalaman.",
                  },
                  {
                    step: "2",
                    title: "Klik Langsung Flip",
                    desc: "Cukup 1x klik pada badge mana pun agar kartu langsung berbalik ke tengah.",
                  },
                  {
                    step: "3",
                    title: "Klik Lihat Detail",
                    desc: "Tekan tombol Lihat Detail untuk membuka halaman penuh berisi metrik dan galeri foto asli.",
                  },
                ]
              : [
                  {
                    step: "1",
                    title: "Filter & Browse Badges",
                    desc: "Pick a category above, then swipe the rail or use the arrow buttons to browse experiences.",
                  },
                  {
                    step: "2",
                    title: "One-Click Flip",
                    desc: "Click any badge once to center and flip it to reveal the summary.",
                  },
                  {
                    step: "3",
                    title: "Open Full Page",
                    desc: "Press View Details to open the dedicated page with metrics and real photo gallery.",
                  },
                ]
            ).map((guide) => (
              <div
                key={guide.step}
                className="flex items-start gap-3 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/80 px-4 py-3.5 shadow-sm"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-orange-500/15 text-xs font-bold text-orange-600 dark:text-orange-400">
                  {guide.step}
                </span>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-neutral-950 dark:text-white">
                    {guide.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {guide.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDUCATION & ACHIEVEMENTS ================= */}
      <section id="education" className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
              Academic &amp; Credentials
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-950 dark:text-white">
              Education, Honors &amp; Certifications
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
              {isID
                ? "Arahkan kursor untuk efek 3D mengambang, lalu klik kartu untuk membuka detail lengkap."
                : "Hover for the floating 3D tilt effect, then click any card to inspect full details."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {/* 1. UPN "Veteran" Jawa Timur */}
            <CardContainer containerClassName="py-2 w-full" className="w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  openModal(
                    {
                      title: 'Universitas Pembangunan Nasional "Veteran" Jawa Timur',
                      subtitle: "S1 Informatics Engineering (Jun 2022 - Sep 2026)",
                      impact: "GPA 3.95 / 4.00",
                      description:
                        "Menempuh studi S1 Teknik Informatika di UPN Veteran Jawa Timur dengan fokus kuat pada Data Analytics, Machine Learning, Time-Series Forecasting, Business Intelligence, serta audit keamanan sistem informasi.",
                      highlights: EDUCATION_ACHIEVEMENTS.academicHighlights,
                      tools: [
                        "Data Analytics",
                        "Machine Learning",
                        "TCN Forecasting",
                        "NLP / SVM",
                        "ISO/IEC 27001:2022",
                        "Software Engineering",
                      ],
                    },
                    "education"
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
                className="w-full cursor-pointer text-left"
              >
                <CardBody className="bg-neutral-50 dark:bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-orange-500/15 dark:border-neutral-800 border-neutral-200 w-full h-full min-h-[340px] rounded-3xl p-6 sm:p-7 border flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <CardItem
                        translateZ="40"
                        className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-neutral-900 text-white"
                      >
                        GPA 3.95 / 4.00
                      </CardItem>
                      <CardItem
                        translateZ="40"
                        className="text-xs font-mono text-neutral-500 dark:text-neutral-400"
                      >
                        Jun 2022 - Sep 2026
                      </CardItem>
                    </div>
                    <CardItem
                      translateZ="55"
                      className="mt-4 text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover/card:text-orange-600 dark:group-hover/card:text-orange-400 transition-colors"
                    >
                      UPN &quot;Veteran&quot; Jawa Timur
                    </CardItem>
                    <CardItem
                      as="p"
                      translateZ="45"
                      className="text-sm font-medium text-neutral-600 dark:text-neutral-300 mt-1"
                    >
                      Bachelor of Informatics Engineering
                    </CardItem>
                    <CardItem translateZ="90" className="w-full mt-5">
                      <div className="h-36 w-full rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-800 flex items-center justify-center p-5 group-hover/card:shadow-xl transition-shadow">
                        <img
                          src="/logos/upn.webp"
                          alt='Logo UPN "Veteran" Jawa Timur'
                          className="h-24 w-auto object-contain"
                        />
                      </div>
                    </CardItem>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <CardItem
                      translateZ={25}
                      className="text-xs text-neutral-500 dark:text-neutral-400"
                    >
                      Thesis · JIP Paper · ISO Audit
                    </CardItem>
                    <CardItem
                      translateZ={30}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-950 dark:bg-orange-500 text-white dark:text-neutral-950 text-xs font-bold"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </CardItem>
                  </div>
                </CardBody>
              </div>
            </CardContainer>

            {/* 2. SMAN 2 Blitar */}
            <CardContainer containerClassName="py-2 w-full" className="w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  openModal(
                    {
                      title: "SMAN 2 Blitar",
                      subtitle: "Sekolah Menengah Atas (2019 - 2022)",
                      impact: "Kota Blitar, Jawa Timur",
                      description:
                        "Menyelesaikan pendidikan menengah atas di SMAN 2 Blitar sebelum melanjutkan studi S1 Teknik Informatika di UPN Veteran Jawa Timur.",
                      highlights: [
                        "Lulus pada tahun 2022 dari SMAN 2 Blitar, Kota Blitar, Jawa Timur.",
                        "Membangun fondasi akademik kuat di bidang logika, matematika, dan pemecahan masalah.",
                      ],
                      tools: ["Mathematics", "Logical Thinking", "Academic Foundation"],
                    },
                    "education"
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
                className="w-full cursor-pointer text-left"
              >
                <CardBody className="bg-neutral-50 dark:bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-orange-500/15 dark:border-neutral-800 border-neutral-200 w-full h-full min-h-[340px] rounded-3xl p-6 sm:p-7 border flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <CardItem
                        translateZ="40"
                        className="px-3 py-1 rounded-full text-xs font-bold bg-neutral-900 dark:bg-neutral-800 text-orange-400"
                      >
                        High School
                      </CardItem>
                      <CardItem
                        translateZ="40"
                        className="text-xs font-mono text-neutral-500 dark:text-neutral-400"
                      >
                        2019 - 2022
                      </CardItem>
                    </div>
                    <CardItem
                      translateZ="55"
                      className="mt-4 text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover/card:text-orange-600 dark:group-hover/card:text-orange-400 transition-colors"
                    >
                      SMAN 2 Blitar
                    </CardItem>
                    <CardItem
                      as="p"
                      translateZ="45"
                      className="text-sm font-medium text-neutral-600 dark:text-neutral-300 mt-1"
                    >
                      Kota Blitar, Jawa Timur
                    </CardItem>
                    <CardItem translateZ="90" className="w-full mt-5">
                      <div className="h-36 w-full rounded-2xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-orange-600/90 border border-neutral-800 flex flex-col items-center justify-center p-5 text-white group-hover/card:shadow-xl transition-shadow">
                        <GraduationCap className="w-12 h-12 text-orange-400 mb-2" />
                        <span className="text-xs font-mono uppercase tracking-widest text-orange-100">
                          Alumni 2019 - 2022
                        </span>
                      </div>
                    </CardItem>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <CardItem
                      translateZ={25}
                      className="text-xs text-neutral-500 dark:text-neutral-400"
                    >
                      Blitar · East Java
                    </CardItem>
                    <CardItem
                      translateZ={30}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-950 dark:bg-orange-500 text-white dark:text-neutral-950 text-xs font-bold"
                    >
                      <span>View Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </CardItem>
                  </div>
                </CardBody>
              </div>
            </CardContainer>

            {/* 3. Honors & Achievements */}
            <CardContainer containerClassName="py-2 w-full" className="w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  openModal(
                    {
                      title: "Honors, Awards & Volunteer",
                      subtitle: "National & Regional Recognitions",
                      impact: "BI Best Awardee & Bangkit Distinction",
                      description:
                        "Penghargaan beasiswa, prestasi karya ilmiah, lulusan terbaik program nasional, serta kontribusi sukarelawan sosial dan lingkungan.",
                      highlights: [
                        ...EDUCATION_ACHIEVEMENTS.achievements,
                        ...EDUCATION_ACHIEVEMENTS.volunteer,
                      ],
                      tools: [
                        "Bank Indonesia Scholarship",
                        "Bangkit Distinction",
                        "Best Paper",
                        "Community Impact",
                      ],
                    },
                    "achievements"
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
                className="w-full cursor-pointer text-left"
              >
                <CardBody className="bg-neutral-50 dark:bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-orange-500/15 dark:border-neutral-800 border-neutral-200 w-full h-full min-h-[300px] rounded-3xl p-6 sm:p-7 border flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <CardItem
                        translateZ="40"
                        className="w-11 h-11 rounded-2xl bg-neutral-950 dark:bg-orange-500/15 flex items-center justify-center text-orange-400"
                      >
                        <Award className="w-5 h-5" />
                      </CardItem>
                      <CardItem
                        translateZ="40"
                        className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 border border-orange-200/70 dark:border-orange-800/60"
                      >
                        {EDUCATION_ACHIEVEMENTS.achievements.length} Awards
                      </CardItem>
                    </div>
                    <CardItem
                      translateZ="55"
                      className="mt-4 text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover/card:text-orange-600 dark:group-hover/card:text-orange-400 transition-colors"
                    >
                      Honors &amp; Achievements
                    </CardItem>
                    <CardItem translateZ="45" className="mt-3 space-y-2 w-full">
                      {EDUCATION_ACHIEVEMENTS.achievements.slice(0, 3).map((ach, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300"
                        >
                          <Sparkles className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{ach}</span>
                        </div>
                      ))}
                    </CardItem>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <CardItem
                      translateZ={25}
                      className="text-xs text-neutral-500 dark:text-neutral-400"
                    >
                      + Volunteer Experience
                    </CardItem>
                    <CardItem
                      translateZ={30}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-950 dark:bg-orange-500 text-white dark:text-neutral-950 text-xs font-bold"
                    >
                      <span>View All</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </CardItem>
                  </div>
                </CardBody>
              </div>
            </CardContainer>

            {/* 4. Certifications */}
            <CardContainer containerClassName="py-2 w-full" className="w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={() =>
                  openModal(
                    {
                      title: `Certifications (${EDUCATION_ACHIEVEMENTS.certifications.length})`,
                      subtitle: "BNSP, Microsoft, Anthropic, Google, Dicoding & MySkill",
                      impact: "11 Verified Credentials",
                      description:
                        "Daftar lengkap sertifikasi kompetensi dan pelatihan profesional di bidang SQL, Data, CRM, Project Management, AI Fluency, UI/UX Design, dan Cloud.",
                      highlights: EDUCATION_ACHIEVEMENTS.certifications,
                      tools: [
                        "BNSP",
                        "Microsoft",
                        "Anthropic",
                        "Google",
                        "Alibaba Cloud",
                        "Dicoding",
                        "MySkill",
                      ],
                    },
                    "certifications"
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.currentTarget.click();
                  }
                }}
                className="w-full cursor-pointer text-left"
              >
                <CardBody className="bg-neutral-50 dark:bg-neutral-900 relative group/card hover:shadow-2xl hover:shadow-orange-500/15 dark:border-neutral-800 border-neutral-200 w-full h-full min-h-[300px] rounded-3xl p-6 sm:p-7 border flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <CardItem
                        translateZ="40"
                        className="w-11 h-11 rounded-2xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 dark:text-orange-400"
                      >
                        <ShieldCheck className="w-5 h-5" />
                      </CardItem>
                      <CardItem
                        translateZ="40"
                        className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-orange-500 to-neutral-900 text-white"
                      >
                        {EDUCATION_ACHIEVEMENTS.certifications.length} Total
                      </CardItem>
                    </div>
                    <CardItem
                      translateZ="55"
                      className="mt-4 text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white group-hover/card:text-orange-600 dark:group-hover/card:text-orange-400 transition-colors"
                    >
                      Certifications &amp; Licenses
                    </CardItem>
                    <CardItem translateZ="50" className="mt-3 flex flex-wrap gap-1.5 w-full">
                      {EDUCATION_ACHIEVEMENTS.certifications.slice(0, 5).map((cert) => (
                        <span
                          key={cert}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white dark:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300"
                        >
                          {cert}
                        </span>
                      ))}
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-orange-500/15 text-orange-600 dark:text-orange-400">
                        +{EDUCATION_ACHIEVEMENTS.certifications.length - 5} more
                      </span>
                    </CardItem>
                  </div>
                  <div className="mt-6 flex items-center justify-between">
                    <CardItem
                      translateZ={25}
                      className="text-xs text-neutral-500 dark:text-neutral-400"
                    >
                      BNSP · Microsoft · Google · AI
                    </CardItem>
                    <CardItem
                      translateZ={30}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neutral-950 dark:bg-orange-500 text-white dark:text-neutral-950 text-xs font-bold"
                    >
                      <span>View All</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </CardItem>
                  </div>
                </CardBody>
              </div>
            </CardContainer>
          </div>
        </div>

        {/* Landscape Certifications ArcGallery */}
        <div className="max-w-6xl mx-auto mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <span className="font-serif-editorial italic text-lg text-orange-600 dark:text-orange-400">
                Verified Credentials
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                Certifications Gallery (Landscape)
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
              {isID
                ? `Geser, scroll, atau gunakan tombol panah untuk menelusuri ${certificationItems.length} sertifikat. Klik untuk memperbesar.`
                : `Swipe, scroll, or use the arrows to browse ${certificationItems.length} certificates. Click any card to zoom.`}
            </p>
          </div>
          <div className="rounded-[2rem] border-2 border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 overflow-hidden shadow-lg shadow-orange-500/5">
            <Suspense
              fallback={
                <div className="h-[340px] sm:h-[400px] w-full bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
              }
            >
              <ArcGallery
                key={`cert-arc-${darkMode ? "dark" : "light"}`}
                items={certificationItems.map((cert, idx) => ({
                  id: `cert-${idx}`,
                  image: cert.image,
                  title: cert.title,
                  caption: cert.issuer,
                }))}
                curve={1}
                split={0.85}
                parallax={0.45}
                ratio={1.42}
                accent={darkMode ? "#fb923c" : "#ea580c"}
                ink={darkMode ? "rgba(255,255,255,0.75)" : "rgba(23,23,23,0.75)"}
                titleWeight={700}
                captionWeight={500}
                showArrows
                stageClassName="h-[350px] sm:h-[410px] lg:h-[440px]"
                onItemClick={(_, idx) => {
                  const cert = certificationItems[idx];
                  if (cert) setSelectedCert(cert);
                }}
                cursor={
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-neutral-950 shadow-[0_16px_36px_-12px_rgba(249,115,22,0.7)]">
                    Zoom ↗
                  </span>
                }
              />
            </Suspense>
          </div>
        </div>

        {/* Publications & Scientific Research */}
        <div className="max-w-6xl mx-auto mt-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 dark:text-orange-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                Publications &amp; Research
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
                JIP Journal Publication, Undergraduate Thesis &amp; ISO/IEC 27001:2022 IT Audit
              </p>
            </div>
          </div>
          <div className="rounded-[2rem] border border-neutral-200 dark:border-neutral-800 shadow-xl shadow-orange-500/5 overflow-clip">
            <Suspense
              fallback={
                <div className="h-[420px] w-full bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
              }
            >
              <StickyServicesStack
                theme={darkMode ? "dark" : "light"}
                sectionLabel="(Publications & Research)"
                sectionIntro="Peer-reviewed journal, undergraduate thesis, and ISO/IEC 27001:2022 IT governance audit."
                ctaLabel="Let's collaborate"
                ctaHref="#contact"
                items={publicationStackItems}
                enableStackDimming
                animatePreviews
              />
            </Suspense>
          </div>
        </div>

        {/* Full Skills Matrix */}
        <div className="max-w-6xl mx-auto mt-10 p-7 sm:p-8 rounded-3xl bg-neutral-50/90 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800">
          <h3 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white mb-6">
            Technical &amp; Professional Skills Matrix
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FULL_SKILLS.map((group) => (
              <div key={group.category}>
                <h4 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-3">
                  {group.category}
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/70 dark:border-neutral-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HALL OF FAME (TILTED GRID HERO) ================= */}
      <section id="hall-of-fame" className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <Suspense
            fallback={
              <div className="h-[380px] sm:h-[520px] lg:h-[580px] w-full rounded-[2rem] bg-neutral-100 dark:bg-neutral-900 animate-pulse" />
            }
          >
            <TiltedGridHero
              images={hallOfFameImages}
              speed={isMobile ? 3.2 : 3.6}
              tileHeight={isMobile ? 24 : 30}
              aspectRatio={isMobile ? 4 / 3 : 16 / 10}
              maxWidth={isMobile ? 34 : 55}
              gap={isMobile ? 8 : 6}
              curve={isMobile ? 64 : 76}
              fade={isMobile ? 8 : 14}
              axis={isMobile ? 53 : 54}
              className="h-[380px] sm:h-[520px] lg:h-[580px] w-full rounded-[2rem] border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 shadow-xl shadow-orange-500/5"
            >
              <div className="relative z-10 flex h-full flex-col items-center justify-between py-10 sm:py-12 text-center pointer-events-none">
                <div className="px-6">
                  <span className="font-serif-editorial italic text-xl text-orange-600 dark:text-orange-400">
                    Moments &amp; Milestones
                  </span>
                  <h2 className="mt-1.5 text-balance text-3xl sm:text-5xl font-bold tracking-tight text-neutral-950 dark:text-white">
                    Hall of Fame
                  </h2>
                </div>

                <div className="flex flex-col items-center gap-3 px-6">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {["Work", "College", "Projects", "Community"].map((label) => (
                      <span
                        key={label}
                        className="px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold bg-white/85 dark:bg-neutral-900/85 backdrop-blur-md border border-neutral-200/80 dark:border-neutral-800 text-neutral-700 dark:text-neutral-200 shadow-sm"
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                  <p className="max-w-lg text-balance text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                    {isID
                      ? "Kumpulan momen perjalanan karier, perkuliahan, proyek data, dan aktivitas komunitas dari waktu ke waktu."
                      : "A curated archive of career milestones, university life, data projects, and community moments."}
                  </p>
                </div>
              </div>
            </TiltedGridHero>
          </Suspense>
        </div>
      </section>

      {/* ================= FINAL CTA & OVERSIZED FOOTER ================= */}
      <footer id="contact" className="pt-10 pb-8 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Obsidian & Orange MicroSlats CTA Banner */}
          <div className="relative isolate min-h-[30rem] sm:min-h-[34rem] rounded-[2.5rem] border-2 border-neutral-300 dark:border-neutral-700 hover:border-orange-500/60 dark:hover:border-orange-500/60 transition-colors shadow-2xl shadow-orange-500/15 overflow-hidden flex flex-col items-center justify-center px-6 py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 opacity-55 dark:opacity-90">
              <Suspense fallback={null}>
                <MicroSlats
                  preset="swell"
                  color={darkMode ? "#f97316" : "#ea580c"}
                  glintColor={darkMode ? "#fff7ed" : "#fb923c"}
                  backgroundColor={darkMode ? "#0a0a0a" : "#fafaf9"}
                  slatWidth={10}
                  slatHeight={24}
                  gap={3}
                  roundness={0.75}
                  interactive
                  cursorStrength={1}
                  cursorSize={40}
                  swirl={0}
                  trail={1.4}
                  lean={0}
                  intro
                />
              </Suspense>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-[5] bg-gradient-to-b from-white/75 via-white/35 to-white/15 dark:from-neutral-950/70 dark:via-neutral-950/35 dark:to-neutral-950/20"
            />

            <motion.h2
              initial={{ opacity: 0.5, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.7, ease: "easeInOut" }}
              className="relative z-10 text-center text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-950 dark:text-white"
            >
              Let&apos;s Make It{" "}
              <span className="text-orange-600 dark:text-orange-400">Happen</span>
            </motion.h2>
            <p className="relative z-10 mt-4 text-center text-sm sm:text-base text-neutral-700 dark:text-neutral-200 max-w-xl mx-auto">
              Looking for a Data Analyst or BI Specialist to turn your data into clear decisions? Let&apos;s collaborate.
            </p>
            <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-orange-500 text-neutral-950 font-semibold text-sm hover:bg-orange-400 transition-transform hover:scale-[1.03] shadow-lg shadow-orange-500/25"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-neutral-300/80 dark:border-white/20 text-neutral-900 dark:text-white font-semibold text-sm hover:bg-white dark:hover:bg-white/20 transition-transform hover:scale-[1.03]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-neutral-300/80 dark:border-white/20 text-neutral-900 dark:text-white font-semibold text-sm hover:bg-white dark:hover:bg-white/20 transition-transform hover:scale-[1.03]"
              >
                <AtSign className="w-4 h-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Footer Links */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex flex-wrap justify-center items-center gap-6">
              <a href="#" className="hover:text-orange-600 dark:hover:text-orange-400">
                Home
              </a>
              <a href="#showcase" className="hover:text-orange-600 dark:hover:text-orange-400">
                Showcase
              </a>
              <a href="#works" className="hover:text-orange-600 dark:hover:text-orange-400">
                Works
              </a>
              <a href="#experience" className="hover:text-orange-600 dark:hover:text-orange-400">
                Experience
              </a>
              <a href="#education" className="hover:text-orange-600 dark:hover:text-orange-400">
                Education
              </a>
            </div>
            <div>&copy; 2026 {PROFILE.name}. All rights reserved.</div>
          </div>

          {/* Oversized Editorial Footer Typography */}
          <div className="mt-8 overflow-hidden select-none text-center">
            <div className="font-serif-editorial italic text-[clamp(4rem,15vw,12rem)] leading-none tracking-tighter text-neutral-950/90 dark:text-white/90">
              {PROFILE.shortName}
            </div>
          </div>
        </div>
      </footer>

      {/* Certificate Popup Lightbox */}
      {selectedCert && (
        <div
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  {selectedCert.issuer}
                </p>
                <h4 className="text-sm sm:text-lg font-bold text-neutral-950 dark:text-white leading-snug">
                  {selectedCert.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup sertifikat"
                className="shrink-0 flex size-9 items-center justify-center rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-white hover:bg-orange-500 hover:text-neutral-950 font-bold transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-4 sm:p-6 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain shadow-lg"
              />
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal for Experience & Projects */}
      <Suspense fallback={null}>
        <DetailModal
          item={selectedItem}
          type={modalType}
          onClose={() => setSelectedItem(null)}
        />
      </Suspense>
    </div>
    </MotionConfig>
  );
}
