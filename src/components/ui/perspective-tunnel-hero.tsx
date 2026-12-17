"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  MotionValue,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

export interface TunnelItem {
  src: string;
  title: string;
  badge?: string;
  onClick?: () => void;
}

const DEFAULT_IMAGES: TunnelItem[] = [
  { src: "/projects/giro.webp", title: "Pelindo Treasury", badge: "Rp 350M+ Impact" },
  { src: "/projects/papan-pasar.webp", title: "Papan Pasar TCN", badge: "37.37% MAPE Cut" },
  { src: "/projects/tanicare.webp", title: "TaniCare ML", badge: "Top Graduate" },
  { src: "/projects/invoice.webp", title: "Imersa Invoice", badge: "65% Fewer Steps" },
  { src: "/projects/tracker.webp", title: "Automation Suite", badge: "80% Manual Cut" },
  { src: "/projects/sentiment.webp", title: "JIP NLP Paper", badge: "90% Accuracy" },
  { src: "/projects/audit.webp", title: "ISO 27001 Audit", badge: "FMEA & Gap" },
  { src: "/projects/corporate.webp", title: "Bank Indonesia", badge: "East Java Seasonal" },
  { src: "/projects/analytics.webp", title: "Data & BI Craft", badge: "SQL · Python · BI" },
];

interface TunnelCardData {
  item: TunnelItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({ card, progress, pointer, total, stage }: TunnelCardProps) {
  const staggerSpan = 0.55;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1200 : -1700;
  const nearZ = stage.isMobile ? 350 : 500;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(localProgress, [0, 0.16, 0.82, 0.98], [0, 1, 1, 0]);

  const cardWidth = stage.isMobile
    ? Math.max(130, Math.min(180, stage.width * 0.38))
    : Math.max(185, Math.min(270, stage.width * 0.18));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 20 : 45;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        zIndex: card.index + 1,
      }}
      onClick={card.item.onClick}
      className="pointer-events-auto absolute left-1/2 top-1/2 aspect-[4/5] will-change-transform select-none cursor-pointer"
    >
      <div className="group relative h-full w-full overflow-hidden rounded-2xl bg-neutral-900 shadow-2xl shadow-black/40 dark:shadow-black/90 ring-1 ring-neutral-900/15 dark:ring-white/15 transition-all duration-500 hover:ring-orange-500/80 dark:hover:ring-orange-400/80 hover:shadow-orange-500/25">
        <img
          src={card.item.src}
          alt={card.item.title}
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4 sm:p-5">
          {card.item.badge && (
            <span className="mb-1 inline-block w-fit px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-orange-500/90 text-white">
              {card.item.badge}
            </span>
          )}
          <span className="text-xs sm:text-sm font-mono tracking-widest uppercase text-white/95 drop-shadow-md">
            {card.item.title}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export interface PerspectiveTunnelHeroProps {
  items?: TunnelItem[];
  eyebrow?: string;
  headlineTop?: string;
  headlineBottom?: string;
  subtitle?: string;
}

export default function PerspectiveTunnelHero({
  items = DEFAULT_IMAGES,
  eyebrow = "Spatial Impact Corridor",
  headlineTop = "DATA INTO",
  headlineBottom = "IMPACT.",
  subtitle = "Scroll smoothly to fly through key analytics, AI, and engineering milestones.",
}: PerspectiveTunnelHeroProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const tunnelCards = useMemo<TunnelCardData[]>(
    () =>
      items.map((item, i) => {
        const goldenAngle = i * 137.5 * (Math.PI / 180);
        const radiusFactorX = 0.28 + (i % 3) * 0.08;
        const radiusFactorY = 0.26 + (i % 2) * 0.09;
        return {
          item,
          angleCos: Math.cos(goldenAngle),
          angleSin: Math.sin(goldenAngle),
          radiusFactorX,
          radiusFactorY,
          rotationZ: (i % 2 === 0 ? 1 : -1) * (3 + (i % 5) * 2),
          index: i,
        };
      }),
    [items]
  );

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0005,
  });

  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pointer = useCameraParallax(!reduce && inView);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.78, 1, 1.3]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.12, 0.85, 1], [0.35, 1, 1, 0.15]);
  const promptOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);

  return (
    <div ref={wrapperRef} className="relative h-[220vh] w-full">
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-white select-none flex items-center justify-center"
        style={{
          perspective: stage.isMobile ? "900px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Immersive Orange & Black Grid & Radial Glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,#000_60%,transparent_100%)] opacity-75 dark:opacity-70" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.16)_0%,transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.22)_0%,transparent_75%)]" />

        {/* Depth Ring Guides */}
        <div className="pointer-events-none absolute h-[48vmin] w-[48vmin] rounded-full border border-orange-500/20 dark:border-orange-400/15" />
        <div className="pointer-events-none absolute h-[76vmin] w-[76vmin] rounded-full border border-dashed border-neutral-400/40 dark:border-white/10" />

        {/* Central Anchor Typography */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-xl"
        >
          <p className="text-xs font-mono uppercase tracking-[0.4em] text-orange-600 dark:text-orange-400 mb-4">
            {eyebrow}
          </p>
          <h2 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-neutral-950 dark:text-white">
            <span>{headlineTop}</span>
            <br />
            <span className="text-orange-600 dark:text-orange-500">{headlineBottom}</span>
          </h2>
          <p className="mt-4 max-w-[38ch] text-sm sm:text-base font-light text-neutral-600 dark:text-neutral-400">
            {subtitle}
          </p>
        </motion.div>

        {/* Scroll Prompt */}
        <motion.div
          style={{ opacity: promptOpacity }}
          className="pointer-events-none absolute bottom-8 z-20 flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-neutral-500 dark:text-neutral-400"
        >
          <span>Scroll to Fly Through</span>
          <div className="h-6 w-px bg-gradient-to-b from-orange-500 to-transparent" />
        </motion.div>

        {/* 3D Z-Space Plane */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {tunnelCards.map((card, i) => (
            <TunnelCard
              key={i}
              card={card}
              progress={smoothProgress}
              pointer={pointer}
              total={tunnelCards.length}
              stage={stage}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
