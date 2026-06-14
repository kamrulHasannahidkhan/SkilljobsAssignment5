import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    id: 1,
    image: "/HeroImage.png",
    eyebrow: "New Arrivals · Summer 2026",
    headline: "Where Comfort And Style Hang Out",
    sub: "Cool Drapes And Unique Prints That Make You Feel At Home Forever.",
    cta: "Explore Collections",
  },
  {
    id: 2,
    image: "/HeroImage.png",
    eyebrow: "Signature Edit · Handcrafted Prints",
    headline: "Draped In Stories, Worn With Grace",
    sub: "Each Piece Carries A Narrative — Woven Into Every Thread And Fold.",
    cta: "Shop The Edit",
  },
  {
    id: 3,
    image: "/HeroImage.png",
    eyebrow: "Festive Collection · Limited Edition",
    headline: "Celebrate Every Moment In Full Colour",
    sub: "From Quiet Mornings To Grand Evenings — Dress The Life You Live.",
    cta: "View Festive Looks",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("left");

  const goTo = useCallback(
    (index: number, dir: "left" | "right" = "left") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 500);
    },
    [animating]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, "left");
  }, [current, goTo]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, "right");
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .hero-wrapper {
          padding: 16px;
          background: #f0f0f0;
          width: 100%;
        }

        .hero-root {
          font-family: 'Inter', sans-serif;
          width: 100%;
          height: clamp(200px, 38vw, 400px);
          position: relative;
          overflow: hidden;
          background: #111;
          border-radius: 10px;
        }

        /* ── Background image ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center top;
          will-change: opacity, transform;
        }
        .hero-bg::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            100deg,
            rgba(0,0,0,0.70) 0%,
            rgba(0,0,0,0.35) 55%,
            rgba(0,0,0,0.08) 100%
          );
        }

        .hero-bg.enter-left  { animation: slideInLeft  0.5s ease forwards; }
        .hero-bg.enter-right { animation: slideInRight 0.5s ease forwards; }
        .hero-bg.exit-left   { animation: slideOutLeft  0.5s ease forwards; }
        .hero-bg.exit-right  { animation: slideOutRight 0.5s ease forwards; }

        @keyframes slideInLeft  { from { opacity: 0; transform: translateX(40px);  } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideInRight { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes slideOutLeft  { from { opacity: 1; } to { opacity: 0; transform: translateX(-40px); } }
        @keyframes slideOutRight { from { opacity: 1; } to { opacity: 0; transform: translateX(40px);  } }

        /* ── Content ── */
        .hero-content {
          position: relative;
          z-index: 10;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 5% 3%;
          max-width: 520px;
        }

        .hero-eyebrow {
          font-size: 9px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #F5C518;
          margin-bottom: 8px;
          opacity: 0;
          animation: fadeUp 0.5s 0.1s ease forwards;
        }

        .hero-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(1.1rem, 2.8vw, 1.9rem);
          font-weight: 900;
          line-height: 1.1;
          color: #fff;
          margin-bottom: 8px;
          opacity: 0;
          animation: fadeUp 0.5s 0.2s ease forwards;
        }

        .hero-sub {
          font-size: clamp(0.65rem, 1.1vw, 0.78rem);
          font-weight: 300;
          line-height: 1.55;
          color: rgba(255,255,255,0.70);
          margin-bottom: 16px;
          max-width: 320px;
          opacity: 0;
          animation: fadeUp 0.5s 0.3s ease forwards;
        }

        .hero-cta {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #F5C518;
          color: #0a0a0a;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.04em;
          padding: 9px 16px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          opacity: 0;
          animation: fadeUp 0.5s 0.4s ease forwards;
          width: fit-content;
        }
        .hero-cta:hover { background: #e0b300; transform: translateY(-1px); }
        .hero-cta:active { transform: translateY(0); }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Nav arrows ── */
        .hero-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 20;
          width: 34px;
          height: 34px;
          border: 1.5px solid rgba(255,255,255,0.35);
          border-radius: 50%;
          background: rgba(0,0,0,0.28);
          color: #fff;
          font-size: 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.2s, background 0.2s;
          backdrop-filter: blur(6px);
        }
        .hero-arrow:hover { border-color: #F5C518; background: rgba(245,197,24,0.18); }
        .hero-arrow.left  { left: 14px; }
        .hero-arrow.right { right: 14px; }

        /* ── Dots ── */
        .hero-dots {
          position: absolute;
          bottom: 14px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 20;
          display: flex;
          gap: 6px;
          align-items: center;
        }
        .hero-dot {
          width: 5px;
          height: 5px;
          border-radius: 3px;
          background: rgba(255,255,255,0.35);
          border: none;
          cursor: pointer;
          transition: background 0.3s, width 0.3s;
          padding: 0;
        }
        .hero-dot.active { background: #F5C518; width: 18px; }

        /* ── Progress bar ── */
        .hero-progress {
          position: absolute;
          bottom: 0;
          left: 0;
          height: 3px;
          background: #F5C518;
          z-index: 20;
          animation: progress 4.5s linear infinite;
          border-radius: 0 2px 2px 0;
        }
        @keyframes progress {
          from { width: 0%; }
          to   { width: 100%; }
        }
      `}</style>

      <div className="hero-wrapper">
        <div className="hero-root" aria-label="Hero Slideshow">
          {/* Background */}
          <div
            key={`bg-${current}`}
            className={`hero-bg ${animating ? `exit-${direction}` : `enter-${direction}`}`}
            style={{ backgroundImage: `url(${slide.image})` }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="hero-content" key={`content-${current}`}>
            <p className="hero-eyebrow">{slide.eyebrow}</p>
            <h1 className="hero-headline">{slide.headline}</h1>
            <p className="hero-sub">{slide.sub}</p>
            <button className="hero-cta"><span>+</span> {slide.cta}</button>
          </div>

          {/* Arrows */}
          <button className="hero-arrow left" onClick={prev} aria-label="Previous slide">‹</button>
          <button className="hero-arrow right" onClick={next} aria-label="Next slide">›</button>

          {/* Dots */}
          <div className="hero-dots" role="tablist">
            {slides.map((s, i) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={i === current}
                aria-label={`Slide ${i + 1}`}
                className={`hero-dot ${i === current ? "active" : ""}`}
                onClick={() => goTo(i, i > current ? "left" : "right")}
              />
            ))}
          </div>

          {/* Progress bar */}
          <div key={`prog-${current}`} className="hero-progress" aria-hidden="true" />
        </div>
      </div>
    </>
  );
}