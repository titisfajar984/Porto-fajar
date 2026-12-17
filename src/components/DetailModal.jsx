import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar, Sparkles, CheckCircle2 } from "lucide-react";

export default function DetailModal({ item, type, onClose }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal / Bottom Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl shadow-orange-500/15 p-6 sm:p-8"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-orange-100 dark:hover:bg-orange-950 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Category Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-orange-50 dark:bg-orange-950/60 text-orange-600 dark:text-orange-300 border border-orange-200/70 dark:border-orange-800/60 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {type === "experience"
                  ? item.category === "work"
                    ? "Work Experience"
                    : item.category === "leadership"
                      ? "Leadership Experience"
                      : item.category === "training"
                        ? "Program & Training"
                        : "Volunteer Experience"
                  : type === "education"
                    ? "Education Background"
                    : type === "achievements"
                      ? "Honors & Achievements"
                      : type === "certifications"
                        ? "Certifications & Licenses"
                        : type === "publication"
                          ? "Publication & Research"
                          : "Featured Project"}
              </span>
            </div>

            {/* Title & Subtitle */}
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-950 dark:text-white pr-10 leading-tight">
              {type === "experience" ? item.role : item.title}
            </h3>
            <p className="mt-1.5 text-base font-semibold text-orange-600 dark:text-orange-400">
              {type === "experience" ? item.company : item.subtitle}
            </p>

            {/* Meta Info */}
            {type === "experience" && (
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-orange-500" />
                  {item.period}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-neutral-800 dark:text-orange-400" />
                  {item.location}
                </span>
              </div>
            )}

            {/* Summary / Description */}
            <p className="mt-5 text-neutral-600 dark:text-neutral-300 leading-relaxed">
              {type === "experience" ? item.summary : item.description}
            </p>

            {/* Visual Banner */}
            {item.image && (
              <div className="mt-5 relative aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={item.image}
                  alt={type === "experience" ? item.role : item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
              </div>
            )}

            {/* Impact Metrics (for Experience) */}
            {type === "experience" && item.metrics && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {item.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50/70 dark:from-orange-950/35 dark:to-neutral-900 border border-orange-200/70 dark:border-orange-900/50"
                  >
                    <div className="text-xl font-bold bg-gradient-to-r from-orange-600 to-neutral-900 dark:from-orange-400 dark:to-amber-300 bg-clip-text text-transparent">
                      {m.value}
                    </div>
                    <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400 mt-0.5">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Impact Banner (for Project / Education / Cards) */}
            {type !== "experience" && item.impact && (
              <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50/70 dark:from-orange-950/35 dark:to-neutral-900 border border-orange-200/70 dark:border-orange-900/50 flex items-center justify-between gap-4">
                <span className="text-sm font-medium text-neutral-600 dark:text-neutral-300">
                  {type === "education" ? "Highlight" : "Key Impact"}
                </span>
                <span className="text-base font-bold bg-gradient-to-r from-orange-600 to-neutral-900 dark:from-orange-400 dark:to-amber-300 bg-clip-text text-transparent text-right">
                  {item.impact}
                </span>
              </div>
            )}

            {/* Highlights */}
            <div className="mt-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-3">
                Key Achievements & Contributions
              </h4>
              <ul className="space-y-3">
                {item.highlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300"
                  >
                    <CheckCircle2 className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tools */}
            {item.tools && item.tools.length > 0 && (
              <div className="mt-6 pt-5 border-t border-neutral-100 dark:border-neutral-800">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-2.5">
                  {type === "education" || type === "certifications" ? "Topics & Focus" : "Tools & Technologies"}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200/70 dark:border-neutral-700"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
