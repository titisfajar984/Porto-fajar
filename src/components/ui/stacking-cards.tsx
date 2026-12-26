"use client";

import { useEffect, useRef } from "react";

export interface StackingCardItem {
  id: string;
  badge?: string;
  title: string;
  venue?: string;
  description: string;
  image: string;
  color: string;
  onSelect?: () => void;
}

type StackingCardsProps = {
  items: StackingCardItem[];
  heading?: string;
  subheading?: string;
  endWord?: string;
  ctaLabel?: string;
  darkMode?: boolean;
};

export default function StackingCards({
  items,
  heading = "Research & Publications",
  subheading = "Scroll to explore each paper, thesis, and audit stacked in depth",
  endWord = "research",
  ctaLabel = "Read Summary",
  darkMode = true,
}: StackingCardsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const cards = Array.from(root.querySelectorAll<HTMLElement>(".oc-sc__item"));
    const wraps = cards.map((it, i) => {
      const w = it.querySelector<HTMLElement>(".oc-sc__wrap");
      if (w) w.style.setProperty("--i", String(i));
      return w;
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const total = cards.length || 1;
    const scaleMul = 0.035;

    const update = () => {
      raf = 0;
      if (reduce) return;
      const r = root.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;

      wraps.forEach((w, i) => {
        if (!w) return;
        const from = i / total;
        const to = 1 - (total - i) * scaleMul;
        const t = p <= from ? 0 : Math.min(1, (p - from) / (1 - from || 1));
        w.style.transform = `scale(${(1 + (to - 1) * t).toFixed(4)})`;
      });
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [items.length]);

  return (
    <>
      <style>{CSS}</style>
      <div
        className={`oc-sc ${darkMode ? "oc-sc--dark" : "oc-sc--light"}`}
        ref={rootRef}
      >
        <div className="oc-sc__intro">
          <div className="oc-sc__intro-sub">{subheading}</div>
          <div className="oc-sc__intro-title">{heading}</div>
        </div>

        {items.map((item, idx) => (
          <div className="oc-sc__item" data-i={idx} key={item.id}>
            <div className="oc-sc__wrap">
              <article
                className="oc-sc__card"
                style={{ ["--c" as string]: item.color }}
              >
                <div className="oc-sc__copy">
                  {item.badge && (
                    <span className="oc-sc__badge">{item.badge}</span>
                  )}
                  <h3>{item.title}</h3>
                  {item.venue && (
                    <div className="oc-sc__venue">{item.venue}</div>
                  )}
                  <p>{item.description}</p>
                  {item.onSelect && (
                    <button
                      type="button"
                      className="oc-sc__btn"
                      onClick={item.onSelect}
                    >
                      <span>{ctaLabel}</span>
                      <span aria-hidden="true">&#8599;</span>
                    </button>
                  )}
                </div>
                <div className="oc-sc__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={720}
                    height={450}
                    loading="lazy"
                  />
                </div>
              </article>
            </div>
          </div>
        ))}

        <div className="oc-sc__end" aria-hidden="true">
          <span>{endWord}</span>
        </div>
      </div>
    </>
  );
}

const CSS = `
.oc-sc {
  --oc-sc-h: 72vh;
  --oc-sc-accent: #f97316;
  position: relative;
  width: 100%;
  color: #fff;
}

.oc-sc--light {
  --oc-sc-accent: #ea580c;
}

.oc-sc__intro {
  padding: 28px 16px 36px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.oc-sc__intro-sub {
  font-size: 13px;
  font-weight: 500;
  color: rgba(163, 163, 163, 0.95);
  margin-bottom: 10px;
}

.oc-sc--light .oc-sc__intro-sub {
  color: #525252;
}

.oc-sc__intro-title {
  font-weight: 800;
  font-size: clamp(28px, 5vw, 54px);
  line-height: 1.05;
  text-transform: uppercase;
  letter-spacing: -0.02em;
  background: linear-gradient(90deg, #fb923c, #f97316, #fed7aa);
  -webkit-background-clip: text;
  color: transparent;
}

.oc-sc__item {
  position: sticky;
  top: 76px;
  height: var(--oc-sc-h);
  min-height: 440px;
}

.oc-sc__wrap {
  position: relative;
  height: 100%;
  transform-origin: 50% 0;
  top: calc(var(--i, 0) * 18px);
  will-change: transform;
}

.oc-sc__card {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 24px;
  width: 100%;
  max-width: 1120px;
  min-height: 400px;
  margin: 0 auto;
  padding: 28px 24px;
  border-radius: 28px;
  background: var(--c);
  border: 1px solid rgba(255, 255, 255, 0.16);
  box-shadow: 0 24px 60px -18px rgba(0, 0, 0, 0.55);
}

.oc-sc__copy {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.oc-sc__badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #fff;
  margin-bottom: 14px;
}

.oc-sc__copy h3 {
  margin: 0 0 10px;
  font-weight: 700;
  font-size: clamp(20px, 2.5vw, 32px);
  line-height: 1.18;
  letter-spacing: -0.02em;
  color: #fff;
}

.oc-sc__venue {
  font-size: 13px;
  font-weight: 600;
  color: rgba(254, 215, 170, 0.95);
  margin-bottom: 12px;
}

.oc-sc__copy p {
  margin: 0;
  font-size: clamp(13.5px, 1.3vw, 16px);
  line-height: 1.6;
  max-width: 48ch;
  color: rgba(255, 255, 255, 0.88);
}

.oc-sc__btn {
  margin-top: 20px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.oc-sc__btn:hover {
  background: #fff;
  color: #0a0a0a;
  transform: translateY(-1px);
}

.oc-sc__media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 16px;
  overflow: hidden;
  flex: none;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(0, 0, 0, 0.25);
}

.oc-sc__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.oc-sc__end {
  position: relative;
  height: 140px;
  overflow: hidden;
  pointer-events: none;
}

.oc-sc__end span {
  position: absolute;
  left: 50%;
  bottom: 0;
  transform: translate(-50%, 30%);
  font-weight: 800;
  font-size: clamp(64px, 12vw, 156px);
  line-height: 1;
  letter-spacing: -0.04em;
  color: rgba(249, 115, 22, 0.16);
  white-space: nowrap;
}

@media (min-width: 768px) {
  .oc-sc__card {
    flex-direction: row;
    align-items: center;
    padding: 40px 38px;
    gap: 32px;
  }
  .oc-sc__media {
    width: 44%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .oc-sc__item {
    position: relative;
    top: auto;
    height: auto;
    margin-bottom: 20px;
  }
  .oc-sc__wrap {
    top: 0;
  }
}
`;
