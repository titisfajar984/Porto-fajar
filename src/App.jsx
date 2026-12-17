import { useState, useEffect, useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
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
import fajarCutout from "./assets/fajar-cutout.png";
import Navbar from "./components/Navbar";
import DetailModal from "./components/DetailModal";
import GlassFolder from "@/components/ui/glass-folder-cards";
import PerspectiveTunnelHero from "@/components/ui/perspective-tunnel-hero";
import { LogoCloud } from "@/components/ui/logo-cloud-2";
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
  const [selectedItem, setSelectedItem] = useState(null);
  const [modalType, setModalType] = useState(null); // "experience" | "project"
  const [expFilter, setExpFilter] = useState("all");
  const [folderWidth, setFolderWidth] = useState(332);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setFolderWidth(mq.matches ? 292 : 332);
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
        src: "/projects/corporate.jpg",
        title: "Bank Indonesia",
        badge: "East Java Seasonal",
        onClick: () => biExp && openModal(biExp, "experience"),
      },
      {
        src: "/projects/analytics.jpg",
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

  const filteredExperiences =
    expFilter === "all"
      ? EXPERIENCES
      : expFilter === "volunteer_training"
        ? EXPERIENCES.filter(
            (e) => e.category === "volunteer" || e.category === "training"
          )
        : EXPERIENCES.filter((e) => e.category === expFilter);

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 transition-colors duration-300 overflow-x-clip">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* ================= HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative pt-24 sm:pt-32 pb-8 sm:pb-12 px-5 sm:px-8 lg:px-12 overflow-hidden"
      >
        {/* Atmospheric Orange & Obsidian Radial Glow with Scroll Parallax */}
        <motion.div
          style={{ y: glowY, scale: glowScale }}
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[90vw] max-w-[900px] h-[480px] rounded-full bg-gradient-to-tr from-orange-500/35 via-amber-500/20 to-neutral-900/15 dark:from-orange-500/30 dark:via-orange-600/20 dark:to-black/40 blur-[90px]"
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
                  className="w-full h-auto object-contain drop-shadow-[0_24px_45px_rgba(234,88,12,0.26)]"
                />
                {/* Soft bottom fade into page background */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-gradient-to-t from-white dark:from-neutral-950 via-white/85 dark:via-neutral-950/85 to-transparent" />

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

      {/* ================= COLLABORATED ORGANIZATIONS (LOGO CLOUD) ================= */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 overflow-x-clip">
        <div className="relative mx-auto max-w-5xl">
          <h2 className="mb-6 text-center font-medium text-base sm:text-xl text-neutral-500 dark:text-neutral-400 tracking-tight">
            Organizations &amp; Companies{" "}
            <span className="font-semibold text-neutral-950 dark:text-white">
              I&apos;ve collaborated with.
            </span>
          </h2>

          <LogoCloud />
        </div>
      </section>

      {/* ================= EXECUTIVE SUMMARY (LINKEDIN ABOUT) ================= */}
      <section id="about" className="pt-20 sm:pt-24 pb-8 px-5 sm:px-8 lg:px-12">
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
        <PerspectiveTunnelHero
          items={tunnelItems}
          eyebrow="Interactive 3D Archive"
          headlineTop="DATA INTO"
          headlineBottom="IMPACT."
          subtitle="Scroll to glide through key analytics, forecasting, and engineering milestones. Click any card to inspect details."
        />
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
              Arahkan kursor untuk efek kaca interaktif dan pratinjau dokumen, lalu klik folder atau judul proyek untuk langsung membuka detail studi kasus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-16 items-end justify-items-center pt-4">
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
                Klik setiap pengalaman di bawah ini untuk melihat detail metrik, pencapaian, dan tools.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="inline-flex flex-wrap p-1 rounded-2xl sm:rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 self-start">
              {[
                { id: "all", label: `All (${EXPERIENCES.length})` },
                { id: "work", label: "Work" },
                { id: "leadership", label: "Leadership" },
                { id: "volunteer_training", label: "Training & Volunteer" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setExpFilter(tab.id)}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    expFilter === tab.id
                      ? "bg-gradient-to-r from-orange-500 to-neutral-900 text-white shadow-sm"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clickable Experience List */}
          <div className="space-y-3">
            {filteredExperiences.map((exp, idx) => (
              <motion.button
                key={exp.id}
                type="button"
                onClick={() => openModal(exp, "experience")}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(idx, 6) * 0.04 }}
                whileHover={{ x: 4 }}
                className="w-full text-left group p-5 sm:p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 hover:border-orange-300 dark:hover:border-orange-700 shadow-sm hover:shadow-md hover:shadow-orange-500/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                      {exp.role}
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300">
                      {exp.category === "work"
                        ? "Work"
                        : exp.category === "leadership"
                          ? "Leadership"
                          : exp.category === "training"
                            ? "Training"
                            : "Volunteer"}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {exp.company} &bull; {exp.location}
                  </p>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <span className="text-sm font-semibold text-neutral-600 dark:text-neutral-300">
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-orange-600 dark:text-orange-400 opacity-80 group-hover:opacity-100">
                    <span className="hidden sm:inline">View Details</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= EDUCATION & ACHIEVEMENTS ================= */}
      <section id="education" className="py-20 sm:py-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-orange-50 dark:bg-orange-950/60 flex items-center justify-center text-orange-600 dark:text-orange-400 mb-5">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-950 dark:text-white">
              Education Background
            </h3>
            <div className="mt-4 space-y-3">
              {EDUCATION_ACHIEVEMENTS.schools.map((item) => (
                <div
                  key={item.school}
                  className="p-4 rounded-2xl bg-neutral-50/90 dark:bg-neutral-800/60 border border-neutral-200/70 dark:border-neutral-700/60"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base sm:text-lg font-bold text-neutral-950 dark:text-white">
                      {item.school}
                    </h4>
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-orange-500 to-neutral-900 text-white text-xs font-bold">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-orange-600 dark:text-orange-400 mt-1">
                    {item.degree} ({item.period})
                  </p>
                </div>
              ))}
            </div>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Academic Research &amp; Highlights
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-300">
              {EDUCATION_ACHIEVEMENTS.academicHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Certifications ({EDUCATION_ACHIEVEMENTS.certifications.length})
            </h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {EDUCATION_ACHIEVEMENTS.certifications.map((cert) => (
                <span
                  key={cert}
                  className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                >
                  {cert}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Achievements Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-7 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-neutral-900 dark:bg-orange-950/60 flex items-center justify-center text-orange-400 mb-5">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-neutral-950 dark:text-white">
              Honors &amp; Achievements
            </h3>
            <ul className="mt-5 space-y-3.5">
              {EDUCATION_ACHIEVEMENTS.achievements.map((ach, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300"
                >
                  <Sparkles className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                  <span>{ach}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-8 text-sm font-semibold uppercase tracking-wider text-neutral-400">
              Volunteer Experience
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-300">
              {EDUCATION_ACHIEVEMENTS.volunteer.map((vol, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span>{vol}</span>
                </li>
              ))}
            </ul>
          </motion.div>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.title}
                className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 border border-orange-200/70 dark:border-orange-800/60">
                    {pub.badge}
                  </span>
                  <h4 className="mt-3 text-base font-bold text-neutral-950 dark:text-white leading-snug">
                    {pub.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-semibold text-neutral-700 dark:text-orange-400">
                    {pub.venue}
                  </p>
                </div>
                <p className="mt-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {pub.summary}
                </p>
              </div>
            ))}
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

      {/* ================= FINAL CTA & OVERSIZED FOOTER ================= */}
      <footer id="contact" className="pt-10 pb-8 px-5 sm:px-8 lg:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Obsidian & Orange Gradient CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative rounded-[2.5rem] bg-gradient-to-br from-neutral-950 via-neutral-900 to-orange-600 p-10 sm:p-16 text-center text-white overflow-hidden shadow-2xl shadow-orange-500/20"
          >
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Let&apos;s Make It Happen
            </h2>
            <p className="mt-4 text-sm sm:text-base text-orange-100 max-w-xl mx-auto">
              Looking for a Data Analyst or BI Specialist to turn your data into clear decisions? Let&apos;s collaborate.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-neutral-950 font-semibold text-sm hover:bg-orange-50 transition-transform hover:scale-[1.03]"
              >
                <Mail className="w-4 h-4 text-orange-600" />
                <span>{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white font-semibold text-sm hover:bg-white/25 transition-transform hover:scale-[1.03]"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white font-semibold text-sm hover:bg-white/25 transition-transform hover:scale-[1.03]"
              >
                <AtSign className="w-4 h-4" />
                <span>{PROFILE.instagramHandle}</span>
              </a>
            </div>
          </motion.div>

          {/* Footer Links */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center gap-6">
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

      {/* Detail Modal for Experience & Projects */}
      <DetailModal
        item={selectedItem}
        type={modalType}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
}
