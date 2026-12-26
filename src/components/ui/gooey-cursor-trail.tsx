"use client";

import { useEffect, useRef } from "react";

export default function GooeyCursorTrail({
  color1 = "#3b82f6",
  color2 = "#06b6d4",
}: {
  color1?: string;
  color2?: string;
}) {
  const fieldRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const field = fieldRef.current;
    if (!field) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    const N = 14;
    const blobs: HTMLDivElement[] = [];
    const pts: Array<{ x: number; y: number }> = [];
    let tgt: { x: number; y: number } | null = null;
    let lastMove = -1e9;
    let raf = 0;

    for (let i = 0; i < N; i++) {
      const d = document.createElement("div");
      d.className = "oc-goo__blob";
      d.style.setProperty("--t", (i / (N - 1)).toFixed(3));
      field.appendChild(d);
      blobs.push(d);
      pts.push({ x: -200, y: -200 });
    }

    const onMove = (e: PointerEvent) => {
      tgt = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
    };

    window.addEventListener("pointermove", onMove, { passive: true });

    const frame = () => {
      const now = performance.now();
      const live = now - lastMove < 1400;
      const head = live && tgt ? tgt : { x: pts[0].x, y: pts[0].y };

      pts[0].x += (head.x - pts[0].x) * 0.34;
      pts[0].y += (head.y - pts[0].y) * 0.34;

      for (let i = 1; i < N; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * 0.38;
        pts[i].y += (pts[i - 1].y - pts[i].y) * 0.38;
      }

      for (let i = 0; i < N; i++) {
        const baseScale = live ? 0.62 - (i / (N - 1)) * 0.5 : 0;
        blobs[i].style.transform = `translate3d(${pts[i].x.toFixed(1)}px, ${pts[i].y.toFixed(1)}px, 0) scale(${baseScale.toFixed(3)})`;
        blobs[i].style.opacity = live ? "1" : "0";
      }

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      blobs.forEach((b) => b.remove());
    };
  }, []);

  return (
    <>
      <style>{`
        .oc-goo-overlay {
          position: fixed;
          inset: 0;
          z-index: 9990;
          pointer-events: none;
          overflow: hidden;
        }
        .oc-goo__field {
          position: absolute;
          inset: 0;
          filter: url(#oc-goo-filter);
          pointer-events: none;
          opacity: 0.42;
        }
        .oc-goo__blob {
          position: absolute;
          left: 0;
          top: 0;
          width: 44px;
          height: 44px;
          margin: -22px 0 0 -22px;
          border-radius: 50%;
          will-change: transform, opacity;
          transition: opacity 0.25s ease;
          background: color-mix(in oklab, var(--goo-c1, #3b82f6) calc(100% - var(--t) * 100%), var(--goo-c2, #06b6d4));
        }
        .oc-goo__svg {
          position: absolute;
          width: 0;
          height: 0;
          pointer-events: none;
        }
        @media (prefers-reduced-motion: reduce), (pointer: coarse) {
          .oc-goo-overlay {
            display: none;
          }
        }
      `}</style>
      <div
        className="oc-goo-overlay"
        aria-hidden="true"
        style={{
          ["--goo-c1" as string]: color1,
          ["--goo-c2" as string]: color2,
        }}
      >
        <div className="oc-goo__field" ref={fieldRef} />
        <svg className="oc-goo__svg" aria-hidden="true" focusable="false">
          <defs>
            <filter
              id="oc-goo-filter"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="b" />
              <feColorMatrix
                in="b"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              />
            </filter>
          </defs>
        </svg>
      </div>
    </>
  );
}
