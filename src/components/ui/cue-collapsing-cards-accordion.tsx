import { useState } from "react";

export type CollapsingCardItem = {
  idx: number;
  wordmark: string;
  title: string;
  subtitle?: string;
  img: string;
  onSelect?: () => void;
};

type CollapsingCardsProps = {
  items: CollapsingCardItem[];
  ctaLabel?: string;
  className?: string;
};

const ArrowIcon = (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function CollapsingCards({
  items,
  ctaLabel = "View",
  className = "",
}: CollapsingCardsProps) {
  const [activeIdx, setActiveIdx] = useState(items[0]?.idx ?? 1);
  const total = String(items.length).padStart(2, "0");

  return (
    <>
      <style>{CSS}</style>
      <div className={`cc-cards ${className}`.trim()}>
        {items.map((c) => {
          const isActive = activeIdx === c.idx;
          return (
            <div
              key={c.idx}
              role="button"
              tabIndex={0}
              className={`cc-card ${isActive ? "active" : ""}`}
              onMouseEnter={() => setActiveIdx(c.idx)}
              onFocus={() => setActiveIdx(c.idx)}
              onClick={() => {
                if (isActive && c.onSelect) {
                  c.onSelect();
                } else {
                  setActiveIdx(c.idx);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  if (isActive && c.onSelect) {
                    c.onSelect();
                  } else {
                    setActiveIdx(c.idx);
                  }
                }
              }}
            >
              <div
                className="cc-img"
                style={{ backgroundImage: `url('${c.img}')` }}
              />
              <div className="cc-v-title">{c.wordmark}</div>
              <div className="cc-content">
                <div className="cc-idx">
                  {String(c.idx).padStart(2, "0")} / {total}
                </div>
                <div className="cc-meta">
                  <div>
                    <div className="cc-title">{c.title}</div>
                    {c.subtitle && <div className="cc-sub">{c.subtitle}</div>}
                  </div>
                  <button
                    type="button"
                    className="cc-cta"
                    onClick={(e) => {
                      e.stopPropagation();
                      c.onSelect?.();
                    }}
                  >
                    <span>{ctaLabel}</span>
                    {ArrowIcon}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

const CSS = `
.cc-cards {
  display: flex;
  gap: 10px;
  width: 100%;
  height: 460px;
}

.cc-card {
  position: relative;
  flex: 0.65;
  min-width: 72px;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: flex 0.72s cubic-bezier(0.2, 1, 0.3, 1), border-color 0.3s ease;
  will-change: flex;
  background: #171717;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.cc-card.active {
  flex: 3.1;
  border-color: rgba(249, 115, 22, 0.65);
}

.cc-img {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  transform: scale(1.04);
  transition: transform 0.85s cubic-bezier(0.2, 1, 0.3, 1),
              filter 0.7s cubic-bezier(0.2, 1, 0.3, 1);
  filter: grayscale(35%) brightness(0.68);
}

.cc-card.active .cc-img {
  transform: scale(1);
  filter: grayscale(0%) brightness(0.92);
}

.cc-card::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.82) 0%,
    rgba(0, 0, 0, 0.30) 40%,
    rgba(0, 0, 0, 0.12) 68%,
    rgba(0, 0, 0, 0.45) 100%
  );
  pointer-events: none;
}

.cc-content {
  position: relative;
  z-index: 2;
  height: 100%;
  padding: 20px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.cc-idx {
  font-size: 11px;
  letter-spacing: 0.14em;
  color: rgba(255, 255, 255, 0.78);
  font-weight: 600;
}

.cc-meta {
  margin-top: auto;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 14px;
}

.cc-title {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.2;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease 0.15s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.15s;
}

.cc-sub {
  margin-top: 4px;
  font-size: 12px;
  color: #fdba74;
  font-weight: 600;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease 0.18s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.18s;
}

.cc-card.active .cc-title,
.cc-card.active .cc-sub {
  opacity: 1;
  transform: translateY(0);
}

.cc-v-title {
  position: absolute;
  left: 50%;
  bottom: 22px;
  writing-mode: vertical-rl;
  transform: translateX(-50%) rotate(180deg);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.9);
  transition: opacity 0.25s ease;
  z-index: 2;
  white-space: nowrap;
}

.cc-card.active .cc-v-title {
  opacity: 0;
}

.cc-cta {
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #ffffff;
  background: #2563eb;
  border: none;
  border-radius: 999px;
  padding: 8px 14px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  shrink: 0;
  cursor: pointer;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.35s ease 0.2s,
              transform 0.5s cubic-bezier(0.2, 1, 0.3, 1) 0.2s,
              background 0.2s ease;
}

.cc-cta:hover {
  background: #3b82f6;
}

.cc-card.active .cc-cta {
  opacity: 1;
  transform: translateY(0);
}

.cc-cta svg {
  width: 12px;
  height: 12px;
}

@media (max-width: 900px) {
  .cc-cards {
    height: 400px;
  }
  .cc-title {
    font-size: 17px;
  }
}

@media (max-width: 640px) {
  .cc-cards {
    flex-direction: column;
    height: 620px;
    gap: 8px;
  }
  .cc-card {
    flex: 0.7;
    min-width: 0;
    min-height: 52px;
  }
  .cc-card.active {
    flex: 3.4;
  }
  .cc-v-title {
    writing-mode: horizontal-tb;
    transform: none;
    left: 16px;
    bottom: 14px;
  }
  .cc-content {
    padding: 14px 16px;
  }
  .cc-title {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cc-card,
  .cc-img,
  .cc-title,
  .cc-sub,
  .cc-cta,
  .cc-v-title {
    transition-duration: 0.15s !important;
  }
}
`;
