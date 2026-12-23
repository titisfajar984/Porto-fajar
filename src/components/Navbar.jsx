import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Navbar({ darkMode, setDarkMode, lang = "en", setLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isID = lang === "id";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: isID ? "Tentang" : "About", href: "#about" },
    { label: "Showcase", href: "#showcase" },
    { label: isID ? "Proyek" : "Works", href: "#works" },
    { label: isID ? "Pengalaman" : "Experience", href: "#experience" },
    { label: isID ? "Pendidikan" : "Education", href: "#education" },
  ];

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto max-w-5xl mx-auto rounded-full glass-nav transition-all duration-300 ${
          scrolled ? "px-4 py-2.5 shadow-lg" : "px-5 py-3"
        } flex items-center justify-between`}
      >
        {/* Brand */}
        <a
          href="#"
          className="font-serif-editorial italic text-2xl font-normal tracking-tight text-neutral-950 dark:text-white flex items-center gap-1.5"
        >
          <span>{PROFILE.shortName}</span>
          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-orange-600" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-neutral-600 hover:text-orange-600 dark:text-neutral-300 dark:hover:text-orange-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {setLang && (
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full bg-neutral-100/90 dark:bg-neutral-900/90 p-0.5 border border-neutral-200/80 dark:border-neutral-800 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  !isID
                    ? "bg-orange-500 text-neutral-950 shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("id")}
                className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                  isID
                    ? "bg-orange-500 text-neutral-950 shadow-sm"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                }`}
              >
                ID
              </button>
            </div>
          )}

          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle Night Mode"
            className="w-10 h-10 rounded-full flex items-center justify-center bg-neutral-100/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-200 hover:bg-orange-100 dark:hover:bg-orange-950/60 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-neutral-900 hover:from-orange-500 hover:to-orange-600 shadow-md shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <span>{isID ? "Hubungi" : "Let's Talk"}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="md:hidden w-10 h-10 rounded-full flex items-center justify-center bg-neutral-100/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto md:hidden max-w-5xl mx-auto mt-2 rounded-3xl glass-nav p-5 flex flex-col gap-3"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-xl text-base font-medium text-neutral-700 dark:text-neutral-200 hover:bg-orange-50 dark:hover:bg-orange-950/50 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-1 py-3 px-4 rounded-2xl text-center font-semibold text-white bg-gradient-to-r from-orange-500 to-neutral-900"
            >
              Let&apos;s Talk
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
