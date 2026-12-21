"use client";

import React, { useId, useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export type StickyServicesTheme = "auto" | "light" | "dark";
export type ServicePreviewVariant =
  | "identities"
  | "systems"
  | "guidelines"
  | "toolkits"
  | "direction"
  | "prototyping"
  | "spatial"
  | "designops";

export interface CardColorPalette {
  lightSurface: string;
  darkSurface: string;
  lightGradient: string;
  darkGradient: string;
  spotlightColor: string;
  accentDot: string;
  badgeClasses: string;
  numberGlow: string;
}

export interface ServiceStackItem {
  id: string;
  indexLabel?: string;
  category: string;
  headline: string;
  description: string;
  previewVariant?: ServicePreviewVariant;
  customPreview?: React.ReactNode;
  palette?: CardColorPalette;
}

export interface StickyServicesStackProps
  extends React.ComponentPropsWithoutRef<"section"> {
  sectionLabel?: string;
  sectionIntro?: string;
  ctaLabel?: string;
  ctaHref?: string;
  onCtaClick?: React.MouseEventHandler<HTMLAnchorElement>;
  items?: ServiceStackItem[];
  cardCount?: number;
  theme?: StickyServicesTheme;
  enableStackDimming?: boolean;
  animatePreviews?: boolean;
}

const CARD_PALETTES: CardColorPalette[] = [
  // 1. Solar Orange & Obsidian
  {
    lightSurface: "bg-[#FFF8F3] text-neutral-950 border-black/10",
    darkSurface: "bg-[#0D0906] text-neutral-50 border-orange-500/20",
    lightGradient:
      "radial-gradient(80% 90% at 88% 12%, rgba(253, 186, 116, 0.55) 0%, rgba(255, 237, 213, 0.28) 52%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 14%, rgba(249, 115, 22, 0.20) 0%, rgba(234, 88, 12, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(249, 115, 22, 0.14)",
    accentDot: "bg-orange-500",
    badgeClasses:
      "border-orange-600/25 bg-orange-500/10 text-orange-950 dark:border-orange-400/25 dark:bg-orange-500/15 dark:text-orange-300",
    numberGlow: "dark:text-orange-50",
  },
  // 2. Warm Amber & Charcoal
  {
    lightSurface: "bg-[#FCF9F2] text-neutral-950 border-black/10",
    darkSurface: "bg-[#0E0C08] text-neutral-50 border-amber-400/20",
    lightGradient:
      "radial-gradient(80% 90% at 86% 14%, rgba(252, 211, 77, 0.52) 0%, rgba(254, 243, 199, 0.28) 52%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 86% 14%, rgba(245, 158, 11, 0.18) 0%, rgba(217, 119, 6, 0.08) 55%, transparent 100%)",
    spotlightColor: "rgba(245, 158, 11, 0.13)",
    accentDot: "bg-amber-400",
    badgeClasses:
      "border-amber-600/25 bg-amber-500/10 text-amber-950 dark:border-amber-400/25 dark:bg-amber-400/15 dark:text-amber-300",
    numberGlow: "dark:text-amber-50",
  },
  // 3. Obsidian Slate & Burnt Orange
  {
    lightSurface: "bg-[#F7F6F5] text-neutral-950 border-black/10",
    darkSurface: "bg-[#09090B] text-neutral-50 border-neutral-700/80",
    lightGradient:
      "radial-gradient(80% 90% at 88% 14%, rgba(212, 212, 216, 0.55) 0%, rgba(254, 215, 170, 0.28) 55%, transparent 100%)",
    darkGradient:
      "radial-gradient(75% 85% at 88% 14%, rgba(251, 146, 60, 0.16) 0%, rgba(64, 64, 64, 0.12) 55%, transparent 100%)",
    spotlightColor: "rgba(251, 146, 60, 0.12)",
    accentDot: "bg-orange-400",
    badgeClasses:
      "border-neutral-600/25 bg-neutral-900/10 text-neutral-900 dark:border-orange-400/25 dark:bg-orange-500/10 dark:text-orange-200",
    numberGlow: "dark:text-neutral-100",
  },
];

function NoiseTextureOverlay({
  isDarkForced,
  isLightForced,
}: {
  isDarkForced: boolean;
  isLightForced: boolean;
}) {
  const filterId = useId();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 z-[2] overflow-hidden mix-blend-overlay",
        isDarkForced
          ? "opacity-[0.22]"
          : isLightForced
            ? "opacity-[0.18]"
            : "opacity-[0.18] dark:opacity-[0.22]"
      )}
    >
      <svg className="h-full w-full">
        <filter id={filterId}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${filterId})`} />
      </svg>
    </div>
  );
}

export const DEFAULT_SERVICE_ITEMS: ServiceStackItem[] = [
  {
    id: "research-1",
    indexLabel: "1",
    category: "(Research)",
    headline: "Peer-reviewed publication and applied research.",
    description:
      "Analytical research projects built on real datasets and evaluated with rigorous statistical and machine learning benchmarks.",
    previewVariant: "identities",
  },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface StickyServiceCardProps {
  item: ServiceStackItem;
  index: number;
  total: number;
  enableStackDimming: boolean;
  animatePreviews: boolean;
  prefersReducedMotion: boolean;
  isDarkForced: boolean;
  isLightForced: boolean;
}

function StickyServiceCard({
  item,
  index,
  total,
  enableStackDimming,
  animatePreviews,
  prefersReducedMotion,
  isDarkForced,
  isLightForced,
}: StickyServiceCardProps) {
  const cardRef = useRef<HTMLLIElement>(null);
  const headingId = useId();
  const isLast = index === total - 1;

  const palette = item.palette ?? CARD_PALETTES[index % CARD_PALETTES.length];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const spotlightBg = useMotionTemplate`radial-gradient(520px circle at ${mouseX}px ${mouseY}px, ${palette.spotlightColor}, transparent 75%)`;

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.25,
  });

  const shouldDim = enableStackDimming && !prefersReducedMotion && !isLast;

  const overlayOpacity = useTransform(
    smoothProgress,
    [0.08, 0.88],
    shouldDim ? [0, 1] : [0, 0]
  );

  const cardScale = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [1, 0.968] : [1, 1]
  );

  const cardY = useTransform(
    smoothProgress,
    [0.08, 0.92],
    shouldDim ? [0, -14] : [0, 0]
  );

  const numberParallaxY = useTransform(
    smoothProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  const surfaceClasses = isDarkForced
    ? palette.darkSurface
    : isLightForced
      ? palette.lightSurface
      : `${palette.lightSurface} dark:${palette.darkSurface.split(" ").join(" dark:")}`;

  const mutedTextClasses = isDarkForced
    ? "text-neutral-400"
    : isLightForced
      ? "text-neutral-600"
      : "text-neutral-600 dark:text-neutral-400";

  const dimOverlayClasses = isDarkForced
    ? "bg-[#050507]/60 backdrop-blur-[1.5px]"
    : isLightForced
      ? "bg-neutral-900/10 backdrop-blur-[1px]"
      : "bg-neutral-900/10 backdrop-blur-[1px] dark:bg-[#050507]/60 dark:backdrop-blur-[1.5px]";

  return (
    <li
      ref={cardRef}
      className="sticky top-0 list-none"
      style={{ zIndex: index + 1 }}
    >
      <motion.article
        aria-labelledby={headingId}
        onMouseMove={handleMouseMove}
        style={{
          scale: cardScale,
          y: cardY,
          transformOrigin: "top center",
        }}
        className={cn(
          "group relative w-full overflow-hidden border-t will-change-transform",
          index > 0 &&
            "shadow-[0_-14px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_-18px_48px_rgba(0,0,0,0.72)]",
          surfaceClasses
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-px bg-gradient-to-r from-transparent via-orange-400/35 to-transparent opacity-70"
        />

        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "hidden"
              : isLightForced
                ? "block"
                : "block dark:hidden"
          )}
          style={{ background: palette.lightGradient }}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-[1]",
            isDarkForced
              ? "block"
              : isLightForced
                ? "hidden"
                : "hidden dark:block"
          )}
          style={{ background: palette.darkGradient }}
        />

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ background: spotlightBg }}
          />
        )}

        <NoiseTextureOverlay
          isDarkForced={isDarkForced}
          isLightForced={isLightForced}
        />

        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className={cn(
            "pointer-events-none absolute inset-0 z-20",
            dimOverlayClasses
          )}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-6 px-6 pt-8 pb-14 sm:px-10 sm:pt-10 sm:pb-20 md:grid-cols-12 md:gap-x-6">
          <div className="overflow-hidden md:col-span-2">
            <motion.span
              style={{ y: numberParallaxY }}
              initial={
                prefersReducedMotion
                  ? false
                  : { y: "45%", opacity: 0, filter: "blur(6px)" }
              }
              whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
              className={cn(
                "block text-[4rem] leading-[0.84] font-medium tracking-[-0.05em] tabular-nums select-none sm:text-[5.5rem] lg:text-[7.5rem]",
                palette.numberGlow
              )}
              aria-hidden="true"
            >
              {item.indexLabel ?? String(index + 1)}
            </motion.span>
          </div>

          <div className="overflow-hidden md:col-span-3 md:pt-1">
            <motion.span
              initial={prefersReducedMotion ? false : { y: "100%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.55,
                delay: 0.05,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold tracking-[-0.01em] backdrop-blur-xs",
                palette.badgeClasses
              )}
            >
              <motion.span
                animate={
                  animatePreviews && !prefersReducedMotion
                    ? { scale: [1, 1.35, 1], opacity: [0.8, 1, 0.8] }
                    : undefined
                }
                transition={{
                  duration: 2.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={cn("h-1.5 w-1.5 rounded-full", palette.accentDot)}
              />
              {item.category}
            </motion.span>
          </div>

          <div className="flex flex-col md:col-span-7">
            <div className="overflow-hidden">
              <motion.h3
                id={headingId}
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: "32%", opacity: 0, filter: "blur(4px)" }
                }
                whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="max-w-[600px] text-[1.4rem] leading-[1.16] font-bold tracking-[-0.025em] sm:text-[1.85rem] lg:text-[2.15rem]"
              >
                {item.headline}
              </motion.h3>
            </div>

            {item.customPreview && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { y: 18, scale: 0.96, opacity: 0 }
                }
                whileInView={{ y: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 24,
                  delay: 0.12,
                }}
                className="mt-6 mb-6"
              >
                {item.customPreview}
              </motion.div>
            )}

            <motion.p
              initial={prefersReducedMotion ? false : { y: 14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.62,
                delay: 0.18,
                ease: EDITORIAL_EASE,
              }}
              className={cn(
                "max-w-[560px] text-[13px] leading-[1.6] font-normal sm:text-[14.5px]",
                mutedTextClasses
              )}
            >
              {item.description}
            </motion.p>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export const StickyServicesStack = React.forwardRef<
  HTMLElement,
  StickyServicesStackProps
>(
  (
    {
      sectionLabel = "(Publications & Research)",
      sectionIntro = "Peer-reviewed journal, undergraduate thesis, and security governance audit.",
      ctaLabel = "Let's collaborate",
      ctaHref = "#contact",
      onCtaClick,
      items = DEFAULT_SERVICE_ITEMS,
      cardCount,
      theme = "dark",
      enableStackDimming = true,
      animatePreviews = true,
      className,
      ...rest
    },
    ref
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const sectionTitleId = useId();
    const containerRef = useRef<HTMLElement>(null);

    const isDarkForced = theme === "dark";
    const isLightForced = theme === "light";

    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ["start start", "end end"],
    });

    const scaleX = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 30,
      restDelta: 0.001,
    });

    const containerThemeClasses = isDarkForced
      ? "bg-[#09090B] text-neutral-50"
      : isLightForced
        ? "bg-white text-neutral-950"
        : "bg-white text-neutral-950 dark:bg-[#09090B] dark:text-neutral-50";

    const baseItems = items.length > 0 ? items : DEFAULT_SERVICE_ITEMS;
    const clampedCount =
      typeof cardCount === "number" && Number.isFinite(cardCount)
        ? Math.max(1, Math.min(baseItems.length, Math.round(cardCount)))
        : baseItems.length;
    const visibleItems = baseItems.slice(0, clampedCount);

    return (
      <section
        ref={(node) => {
          (containerRef as React.MutableRefObject<HTMLElement | null>).current =
            node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
        aria-labelledby={sectionTitleId}
        className={cn(
          "relative w-full font-sans antialiased",
          containerThemeClasses,
          className
        )}
        {...rest}
      >
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="sticky top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-neutral-900 opacity-85"
          />
        )}

        <header className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-y-4 px-6 pt-8 pb-10 sm:px-10 sm:pt-10 sm:pb-14 md:grid-cols-12 md:items-start md:gap-x-6">
          <div className="md:col-span-5">
            <h2
              id={sectionTitleId}
              className="text-[12.5px] font-semibold tracking-[-0.01em] text-orange-600 dark:text-orange-400 sm:text-[13px]"
            >
              {sectionLabel}
            </h2>
          </div>

          <div className="md:col-span-4">
            <p className="max-w-[300px] text-[12.5px] leading-[1.4] font-medium tracking-[-0.01em] sm:text-[13px]">
              {sectionIntro}
            </p>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            {ctaLabel && (
              <motion.a
                whileHover={prefersReducedMotion ? undefined : { x: 2 }}
                href={ctaHref}
                onClick={onCtaClick}
                className={cn(
                  "inline-flex items-center gap-1.5 border-b pb-0.5 text-[12.5px] font-medium tracking-[-0.01em] transition-opacity duration-200 hover:opacity-75 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:text-[13px]",
                  isDarkForced
                    ? "border-neutral-50 focus-visible:ring-orange-400 focus-visible:ring-offset-[#09090B]"
                    : isLightForced
                      ? "border-neutral-950 focus-visible:ring-orange-500 focus-visible:ring-offset-white"
                      : "border-neutral-950 focus-visible:ring-orange-500 focus-visible:ring-offset-white dark:border-neutral-50 dark:focus-visible:ring-orange-400 dark:focus-visible:ring-offset-[#09090B]"
                )}
              >
                <span>{ctaLabel}</span>
                <span aria-hidden="true">&#8599;</span>
              </motion.a>
            )}
          </div>
        </header>

        <ol className="relative m-0 flex flex-col p-0">
          {visibleItems.map((item, idx) => (
            <StickyServiceCard
              key={item.id}
              item={item}
              index={idx}
              total={visibleItems.length}
              enableStackDimming={enableStackDimming}
              animatePreviews={animatePreviews}
              prefersReducedMotion={prefersReducedMotion}
              isDarkForced={isDarkForced}
              isLightForced={isLightForced}
            />
          ))}
        </ol>
      </section>
    );
  }
);

StickyServicesStack.displayName = "StickyServicesStack";

export {
  StickyServicesStack as component,
  StickyServicesStack as Component,
};
export default StickyServicesStack;
