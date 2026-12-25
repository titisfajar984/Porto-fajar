"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

export function ParallaxComponent({
  title = "Data Into Impact",
  subtitle = "Scroll to experience layered depth",
}: {
  title?: string;
  subtitle?: string;
}) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const triggerElement = parallaxRef.current?.querySelector(
      "[data-parallax-layers]"
    );

    const ctx = gsap.context(() => {
      if (triggerElement) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        });

        const layers = [
          { layer: "1", yPercent: -18 },
          { layer: "2", yPercent: 16 },
          { layer: "3", yPercent: -28 },
          { layer: "4", yPercent: 24 },
        ];

        layers.forEach((layerObj, idx) => {
          tl.to(
            triggerElement.querySelectorAll(
              `[data-parallax-layer="${layerObj.layer}"]`
            ),
            {
              yPercent: layerObj.yPercent,
              ease: "none",
            },
            idx === 0 ? undefined : "<"
          );
        });
      }
    }, parallaxRef);

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div
      ref={parallaxRef}
      className="relative w-full overflow-hidden bg-neutral-950 text-white py-16 sm:py-24"
    >
      <div
        data-parallax-layers
        className="relative mx-auto max-w-6xl h-[340px] sm:h-[440px] lg:h-[500px] rounded-[2rem] overflow-hidden border border-neutral-800 shadow-2xl shadow-orange-500/10"
      >
        {/* Layer 1: Deep Background */}
        <img
          src="https://cdn.21st.dev/assets/mirror/a4/a43f4eae3459c461345ee676f12d6e1ddca65e8a5279a5af00d475b17ff83aea.webp"
          loading="lazy"
          data-parallax-layer="1"
          alt=""
          className="absolute inset-x-0 -top-[20%] h-[140%] w-full object-cover opacity-80 will-change-transform"
        />
        {/* Layer 2: Mid Atmosphere */}
        <img
          src="https://cdn.21st.dev/assets/mirror/50/50ca6a0d36d2780bfcb469d6db7eaec0be7e0d2961ba69a63d2a1473b040338d.webp"
          loading="lazy"
          data-parallax-layer="2"
          alt=""
          className="absolute inset-x-0 -top-[18%] h-[136%] w-full object-cover opacity-65 mix-blend-screen will-change-transform"
        />
        {/* Layer 3: Editorial Title */}
        <div
          data-parallax-layer="3"
          className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6 will-change-transform"
        >
          <span className="text-xs font-mono uppercase tracking-[0.35em] text-orange-400 mb-3">
            {subtitle}
          </span>
          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-2xl">
            {title}
          </h2>
        </div>
        {/* Layer 4: Foreground Accent */}
        <img
          src="https://cdn.21st.dev/assets/mirror/e1/e1c8137b5f971c3b3ec1a0f9e79b9c17018767005f844a10082b890472afecfb.webp"
          loading="lazy"
          data-parallax-layer="4"
          alt=""
          className="absolute inset-x-0 -bottom-[22%] h-[125%] w-full object-cover opacity-55 pointer-events-none will-change-transform"
        />

        {/* Soft bottom fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent z-20"
        />
      </div>
    </div>
  );
}

export default ParallaxComponent;
