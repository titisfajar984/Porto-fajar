"use client";

/* Scroll focus list · Outclass Kit */

import { useEffect, useRef, useState } from "react";

export interface ScrollFocusItem {
  id: string;
  keyLabel: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  detailTitle: string;
  notes: string[];
}

type ScrollFocusListProps = {
  items: ScrollFocusItem[];
  ariaLabel?: string;
  darkMode?: boolean;
};

export default function ScrollFocusList({
  items,
  ariaLabel = "Honors and Achievements history",
  darkMode = true,
}: ScrollFocusListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const detailRef = useRef<HTMLDivElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [swapping, setSwapping] = useState(false);

  const stateRef = useRef({
    cur: -1,
    first: true,
    idle: 0 as ReturnType<typeof setTimeout> | number,
    token: 0,
    auto: false,
    swapTimer: 0 as ReturnType<typeof setTimeout> | number,
  });

  useEffect(() => {
    const sc = scrollRef.current;
    const buttons = buttonRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (!sc || buttons.length === 0) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = stateRef.current;
    st.cur = -1;
    st.first = true;

    const show = (i: number) => {
      st.cur = i;
      if (st.first) {
        st.first = false;
        setActiveIndex(i);
        return;
      }
      setSwapping(true);
      clearTimeout(st.swapTimer);
      st.swapTimer = window.setTimeout(() => {
        setActiveIndex(i);
        requestAnimationFrame(() => setSwapping(false));
      }, 24);
    };

    const paint = () => {
      const h = buttons[0]?.offsetHeight || 76;
      const mid = sc.scrollTop + sc.clientHeight / 2;
      let best = 0;
      let bd = 1e9;

      buttons.forEach((el, i) => {
        const a = Math.abs((el.offsetTop + h / 2 - mid) / h);
        if (a < bd) {
          bd = a;
          best = i;
        }
        el.style.setProperty("--k", Math.max(0, 1 - a).toFixed(3));
        if (calm) return;
        el.style.setProperty("--s", (1 - Math.min(a, 4) * 0.13).toFixed(3));
        el.style.setProperty("--o", (1 - Math.min(a, 3.4) * 0.27).toFixed(3));
        el.style.setProperty(
          "--w",
          String(Math.round(800 - Math.min(a, 2) * 160))
        );
      });

      if (best !== st.cur) {
        show(best);
      }
    };

    const scrollToIdx = (idx: number) => {
      const clamped = Math.max(0, Math.min(buttons.length - 1, idx));
      const el = buttons[clamped];
      if (!el) return;
      const from = sc.scrollTop;
      const goal = el.offsetTop + el.offsetHeight / 2 - sc.clientHeight / 2;
      const t0 = performance.now();
      const id = ++st.token;
      if (Math.abs(goal - from) < 1) return;
      st.auto = true;

      const step = (now: number) => {
        if (id !== st.token) return;
        const p = calm ? 1 : Math.min(1, (now - t0) / 420);
        sc.scrollTop = from + (goal - from) * (1 - Math.pow(1 - p, 3));
        if (p < 1) {
          requestAnimationFrame(step);
        } else {
          if (id === st.token) st.auto = false;
        }
      };

      requestAnimationFrame(step);
    };

    const stopAuto = () => {
      st.token++;
      st.auto = false;
    };

    const onScroll = () => {
      paint();
      if (!st.auto) {
        clearTimeout(st.idle);
        st.idle = window.setTimeout(() => scrollToIdx(st.cur), 160);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const deltaMap: Record<string, number> = {
        ArrowDown: 1,
        ArrowUp: -1,
        Home: -99,
        End: 99,
      };
      const delta = deltaMap[e.key];
      if (delta) {
        e.preventDefault();
        scrollToIdx((st.cur < 0 ? 0 : st.cur) + delta);
      }
    };

    const clickHandlers = buttons.map((el, i) => {
      const fn = () => scrollToIdx(i);
      el.addEventListener("click", fn);
      return fn;
    });

    sc.addEventListener("scroll", onScroll, { passive: true });
    sc.addEventListener("wheel", stopAuto, { passive: true });
    sc.addEventListener("pointerdown", stopAuto);
    sc.addEventListener("keydown", onKeyDown);

    paint();

    return () => {
      clearTimeout(st.idle);
      clearTimeout(st.swapTimer);
      stopAuto();
      sc.removeEventListener("scroll", onScroll);
      sc.removeEventListener("wheel", stopAuto);
      sc.removeEventListener("pointerdown", stopAuto);
      sc.removeEventListener("keydown", onKeyDown);
      buttons.forEach((el, i) => el.removeEventListener("click", clickHandlers[i]));
    };
  }, [items]);

  const current = items[activeIndex] || items[0];

  return (
    <>
      <style>{CSS}</style>
      <div className={`oc-sfl ${darkMode ? "oc-sfl--dark" : "oc-sfl--light"}`}>
        <div
          ref={scrollRef}
          className="oc-sfl__scroll"
          tabIndex={0}
          aria-label={ariaLabel}
        >
          <div className="oc-sfl__in">
            <ul className="oc-sfl__list">
              {items.map((item, idx) => (
                <li key={item.id}>
                  <button
                    type="button"
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    tabIndex={-1}
                    aria-current={activeIndex === idx ? "true" : undefined}
                  >
                    <b>{item.keyLabel}</b>
                    <span>
                      {item.title}
                      <small>{item.subtitle}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div
              ref={detailRef}
              className={`oc-sfl__detail ${swapping ? "is-swap" : ""}`}
              aria-live="polite"
            >
              {current && (
                <>
                  <span className="oc-sfl__eye">{current.eyebrow}</span>
                  <h3 className="oc-sfl__title">{current.detailTitle}</h3>
                  <ul className="oc-sfl__notes">
                    {current.notes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="oc-sfl__band" aria-hidden="true" />
      </div>

      {/* Compact mobile detail readout synced with centered picker item */}
      {current && (
        <div className="mt-3 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 md:hidden">
          <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-orange-600 dark:text-orange-400">
            {current.eyebrow}
          </div>
          <h4 className="mt-1.5 text-lg font-bold text-neutral-950 dark:text-white">
            {current.detailTitle}
          </h4>
          <ul className="mt-3 space-y-2 text-xs text-neutral-600 dark:text-neutral-300">
            {current.notes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-orange-500" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

const CSS = `
.oc-sfl {
  --ih: 76px;
  --h: min(560px, 78vh);
  --ac: #f97316;
  --ac-2: #fb923c;
  --mu: rgba(237, 237, 237, 0.58);
  --fg: #fafafa;
  --dp: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
  --surface: #111113;
  --line: #262626;
  position: relative;
  width: 100%;
  height: var(--h);
  border-radius: 28px;
  background: var(--surface);
  box-shadow: inset 0 0 0 1px var(--line), 0 24px 60px -24px rgba(249, 115, 22, 0.14);
  overflow: hidden;
  font-family: var(--font-sans, "Plus Jakarta Sans", system-ui, sans-serif);
  color: var(--fg);
}

.oc-sfl--light {
  --ac: #ea580c;
  --ac-2: #f97316;
  --mu: #525252;
  --fg: #0a0a0a;
  --surface: #ffffff;
  --line: #e5e5e5;
  box-shadow: inset 0 0 0 1px var(--line), 0 20px 50px -24px rgba(234, 88, 12, 0.12);
}

.oc-sfl__band {
  position: absolute;
  left: 20px;
  width: calc(50% - 30px);
  top: calc(50% - var(--ih) / 2);
  height: var(--ih);
  border-radius: 14px;
  background: color-mix(in srgb, var(--ac) 11%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ac) 34%, transparent);
  pointer-events: none;
}

.oc-sfl__scroll {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  scrollbar-width: none;
  outline: none;
  mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);
  -webkit-mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);
}

.oc-sfl__scroll::-webkit-scrollbar {
  display: none;
}

.oc-sfl__scroll:focus-visible + .oc-sfl__band {
  box-shadow: inset 0 0 0 2px var(--ac);
}

.oc-sfl__in {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.oc-sfl__list {
  list-style: none;
  margin: 0;
  padding: calc(var(--h) / 2 - var(--ih) / 2) 0 calc(var(--h) / 2 - var(--ih) / 2) 36px;
}

.oc-sfl__list button {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  height: var(--ih);
  padding: 0 16px 0 0;
  border: 0;
  background: none;
  font: inherit;
  text-align: left;
  cursor: pointer;
  outline: none;
  color: color-mix(in srgb, color-mix(in srgb, var(--ac) 82%, var(--fg)) calc(var(--k, 0) * 100%), var(--fg));
  transform-origin: 0 50%;
  transform: scale(var(--s, 1));
  opacity: var(--o, 1);
}

.oc-sfl__list button:focus-visible b {
  text-decoration: underline 2px;
}

.oc-sfl__list button b {
  font: var(--w, 600) 40px/1 var(--dp);
  letter-spacing: -0.045em;
  min-width: 3.2ch;
  flex-shrink: 0;
}

.oc-sfl__list button span {
  display: grid;
  gap: 4px;
  font-size: 14.5px;
  font-weight: 600;
  min-width: 0;
}

.oc-sfl small,
.oc-sfl__eye {
  font: 500 11.5px/1 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--mu);
}

.oc-sfl__detail {
  position: sticky;
  top: 0;
  height: var(--h);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 44px 0 36px;
  border-left: 1px solid var(--line);
}

.oc-sfl__detail > * {
  transition: opacity 0.35s, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.oc-sfl__detail.is-swap > * {
  opacity: 0;
  transform: translateY(10px);
  transition: none;
}

.oc-sfl__eye {
  color: var(--ac);
}

.oc-sfl__title {
  margin: 14px 0 20px;
  font: 700 clamp(24px, 2.8vw, 38px)/1.08 var(--dp);
  letter-spacing: -0.035em;
  color: var(--fg);
}

.oc-sfl__notes {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 13px;
  color: var(--mu);
  font-size: 14.5px;
  line-height: 1.55;
}

.oc-sfl__notes li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
}

.oc-sfl__notes li::before {
  content: "";
  flex-shrink: 0;
  width: 6px;
  height: 6px;
  margin-top: 0.52em;
  background: var(--ac-2);
}

@media (max-width: 760px) {
  .oc-sfl {
    --h: min(440px, 64vh);
  }
  .oc-sfl__in {
    grid-template-columns: 1fr;
  }
  .oc-sfl__detail {
    display: none;
  }
  .oc-sfl__band {
    width: calc(100% - 40px);
  }
  .oc-sfl__list {
    padding-left: 32px;
  }
  .oc-sfl__list button b {
    font-size: 34px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .oc-sfl__list button {
    transform: none;
    opacity: 1;
  }
  .oc-sfl__detail > * {
    transition: none;
  }
}
`;
