import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  Briefcase,
  CheckCircle2,
  Wrench,
  FolderOpen,
  X,
} from "lucide-react";

const EXPERIENCE_GALLERY = {
  pelindo: [
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-20 at 12.58.29.jpeg",
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-20 at 12.58.30 (1).jpeg",
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-20 at 12.58.30 (2).jpeg",
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-20 at 12.58.31 (2).jpeg",
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-20 at 12.58.31 (3).jpeg",
    "/dokumentasi/pengalaman/pelindo-terminal-petikemas/WhatsApp Image 2026-12-21 at 09.39.11.jpeg",
  ],
  novoclub: [
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.24.jpeg",
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.24 (1).jpeg",
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.24 (2).jpeg",
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.24 (3).jpeg",
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.25.jpeg",
    "/dokumentasi/pengalaman/novoclub-paragon/WhatsApp Image 2026-12-21 at 09.46.25 (1).jpeg",
  ],
  yri: [
    "/dokumentasi/pengalaman/youth-ranger-indonesia/WhatsApp Image 2026-12-21 at 09.41.10.jpeg",
    "/dokumentasi/pengalaman/youth-ranger-indonesia/WhatsApp Image 2026-12-21 at 09.41.11.jpeg",
    "/dokumentasi/pengalaman/youth-ranger-indonesia/WhatsApp Image 2026-12-21 at 09.42.14.jpeg",
  ],
};

const CATEGORY_LABELS = {
  work: "Work Experience",
  leadership: "Leadership Experience",
  volunteer: "Volunteer Experience",
  training: "Training & Program",
};

export default function ExperienceDetailPage({
  exp,
  allExperiences = [],
  onBack,
  onSelectExperience,
}) {
  const [lightboxSrc, setLightboxSrc] = useState(null);
  const galleryPhotos = EXPERIENCE_GALLERY[exp.id] || [];
  const currentIdx = allExperiences.findIndex((e) => e.id === exp.id);
  const prevExp = currentIdx > 0 ? allExperiences[currentIdx - 1] : null;
  const nextExp =
    currentIdx >= 0 && currentIdx < allExperiences.length - 1
      ? allExperiences[currentIdx + 1]
      : null;

  return (
    <motion.main
      key={exp.id}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-screen pt-28 pb-20 px-5 sm:px-8 lg:px-12 bg-white dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50"
    >
      <div className="max-w-5xl mx-auto">
        {/* Top Back & Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:border-orange-500 hover:text-orange-600 dark:hover:text-orange-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Experience</span>
          </button>

          <div className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
            <button
              type="button"
              onClick={onBack}
              className="hover:text-orange-600 dark:hover:text-orange-400 cursor-pointer"
            >
              Experience
            </button>
            <span>/</span>
            <span className="text-neutral-900 dark:text-white font-semibold truncate max-w-[200px] sm:max-w-none">
              {exp.company}
            </span>
          </div>
        </div>

        {/* Hero Cover */}
        {exp.image && (
          <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] rounded-[2rem] overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl shadow-orange-500/5 bg-neutral-900 mb-10">
            <img
              src={exp.image}
              alt={`${exp.role} at ${exp.company}`}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-500 text-neutral-950 mb-3">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{CATEGORY_LABELS[exp.category] || exp.category}</span>
                </span>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                  {exp.role}
                </h1>
                <p className="mt-1.5 text-sm sm:text-lg font-semibold text-orange-300">
                  {exp.company}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Meta Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200">
            <Calendar className="w-4 h-4 text-orange-500" />
            <span>{exp.period}</span>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200">
            <MapPin className="w-4 h-4 text-orange-500" />
            <span>{exp.location}</span>
          </div>
        </div>

        {/* Summary */}
        <section className="rounded-3xl bg-neutral-50 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-3">
            Overview
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-200 leading-relaxed">
            {exp.summary}
          </p>
        </section>

        {/* Key Metrics */}
        {exp.metrics && exp.metrics.length > 0 && (
          <section className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-4">
              Key Impact &amp; Metrics
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {exp.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl p-6 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-orange-600 dark:text-orange-400">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Highlights & Achievements */}
        {exp.highlights && exp.highlights.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 mb-8 shadow-sm">
            <h2 className="text-lg sm:text-xl font-bold text-neutral-950 dark:text-white mb-5">
              Tanggung Jawab &amp; Pencapaian Utama
            </h2>
            <ul className="space-y-4">
              {exp.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed"
                >
                  <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Tools & Tech */}
        {exp.tools && exp.tools.length > 0 && (
          <section className="rounded-3xl bg-neutral-50 dark:bg-neutral-900/70 border border-neutral-200/80 dark:border-neutral-800 p-6 sm:p-8 mb-8">
            <h2 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-4 flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              <span>Tools &amp; Skills Used</span>
            </h2>
            <div className="flex flex-wrap gap-2">
              {exp.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Documentation Gallery */}
        {galleryPhotos.length > 0 ? (
          <section className="mb-12">
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-2">
                <FolderOpen className="w-4 h-4" />
                <span>Galeri Dokumentasi ({galleryPhotos.length} Foto)</span>
              </h2>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Klik foto untuk memperbesar
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryPhotos.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setLightboxSrc(src)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 shadow-sm cursor-pointer"
                >
                  <img
                    src={src}
                    alt={`${exp.company} dokumentasi ${idx + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              ))}
            </div>
          </section>
        ) : (
          <section className="rounded-2xl border border-dashed border-orange-300 dark:border-orange-800/70 bg-orange-50/50 dark:bg-orange-950/20 p-5 sm:p-6 mb-12 flex items-start gap-3.5">
            <FolderOpen className="w-5 h-5 text-orange-600 dark:text-orange-400 shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <strong className="text-neutral-950 dark:text-white">Galeri Dokumentasi:</strong>{" "}
              Foto kegiatan asli dapat ditambahkan ke folder{" "}
              <code className="px-1.5 py-0.5 rounded bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-orange-600 dark:text-orange-400">
                public/dokumentasi/pengalaman/
              </code>{" "}
              dan akan langsung tampil di halaman ini.
            </div>
          </section>
        )}

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxSrc && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxSrc(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLightboxSrc(null)}
                aria-label="Tutup foto"
                className="absolute top-5 right-5 flex size-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-orange-500 hover:text-neutral-950 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <motion.img
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                src={lightboxSrc}
                alt="Preview dokumentasi"
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Previous / Next Experience Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-neutral-200 dark:border-neutral-800">
          {prevExp ? (
            <button
              type="button"
              onClick={() => onSelectExperience(prevExp.id)}
              className="group cursor-pointer rounded-2xl p-5 text-left bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-orange-500 transition-all"
            >
              <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                <span>Pengalaman Sebelumnya</span>
              </div>
              <div className="mt-1.5 text-sm sm:text-base font-bold text-neutral-950 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
                {prevExp.role}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                {prevExp.company}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextExp && (
            <button
              type="button"
              onClick={() => onSelectExperience(nextExp.id)}
              className="group cursor-pointer rounded-2xl p-5 text-right bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-orange-500 transition-all"
            >
              <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 flex items-center justify-end gap-1.5">
                <span>Pengalaman Berikutnya</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="mt-1.5 text-sm sm:text-base font-bold text-neutral-950 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
                {nextExp.role}
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                {nextExp.company}
              </div>
            </button>
          )}
        </div>
      </div>
    </motion.main>
  );
}
