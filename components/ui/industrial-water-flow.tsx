"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Cpu,
  Dna,
  Droplets,
  Factory,
  Wheat,
  Pause,
  Play,
} from "lucide-react";
import { Button } from "./button";
import { Link } from "react-router-dom";
import "./industrial-water-flow.css";

const industries = [
  {
    name: "반도체, 전자",
    quality: "Precision",
    color: "#2388ED",
    icon: Cpu,
    korean: "반도체·전자 · 정밀함을 위한 초순수",
    description:
      "High-purity water for the most demanding precision manufacturing processes.",
    short: "Every detail. Every process. Absolute precision.",
    image: "/images/industries/ultrapure-water-system.jpg",
    alt: "여과 탱크, 제어반, 배관으로 구성된 산업용 초순수 제조 설비",
  },
  {
    name: "제약, 바이오",
    quality: "Reliability",
    color: "#35D7CC",
    icon: Dna,
    korean: "제약·바이오 · 신뢰할 수 있는 흐름",
    description:
      "Controlled, reliable high-purity water supply for biopharmaceutical production.",
    short: "Consistent purity. Uninterrupted possibility.",
    image: "/images/industries/pharma-bio-water-system.jpg",
    alt: "여과 탱크, 제어반과 파란 저장 탱크로 구성된 순수·초순수 제조 설비",
  },
  {
    name: "화장품",
    quality: "Purity",
    color: "#C6E4F1",
    icon: Droplets,
    korean: "화장품 · 순수함의 시작",
    description:
      "Purified water engineered as the essential ingredient in cosmetic manufacturing.",
    short: "Pure at the source. Exceptional in every drop.",
    image: "/images/industries/cosmetics.jpg",
    alt: "화장품의 혼합과 균질화에 사용되는 산업용 생산 설비",
  },
  {
    name: "정밀·화학",
    quality: "Consistency",
    color: "#8AB7D4",
    icon: Factory,
    korean: "정밀·화학 · 일관된 공정 수질",
    description:
      "Consistent high-purity water for fine chemical formulation, synthesis, and process cleaning.",
    short: "Controlled water quality. Consistent processes.",
    image: "/images/industries/fine-chemical-water-system.jpg",
    alt: "여과 탱크, RO 모듈, 제어반과 저장 탱크로 구성된 산업용 수처리 설비",
  },
  {
    name: "식품",
    quality: "Hygiene",
    color: "#9FCDBB",
    icon: Wheat,
    korean: "식품 · 위생적인 생산을 위한 용수",
    description:
      "Purified process water for food and beverage production, ingredient preparation, and equipment cleaning.",
    short: "Clean water. Consistent food production.",
    image: "/images/industries/food.jpg",
    alt: "식음료 생산 공정에 사용되는 스테인리스 발효 탱크와 여과 설비",
  },
] as const;

const branchLevels = industries.map(
  (_, index) => 0.14 + (index / (industries.length - 1)) * 0.62,
);

type FlowCanvasProps = {
  active: number | null;
  paused: boolean;
  reduced: boolean;
};

/** A continuous trunk opens into industry ribbons; particles follow the same field. */
function FlowCanvas({ active, paused, reduced }: FlowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const timeRef = useRef(0);
  const redrawRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    activeRef.current = active;
    redrawRef.current?.();
  }, [active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) return;
    let width = 0,
      height = 0,
      frame = 0,
      time = timeRef.current,
      last = 0;
    let visible = true;
    let disposed = false;
    const intensity = industries.map(() => 1);
    const emphasis = industries.map(() => 0);
    const point = (
      u: number,
      branch: number,
      strand: number,
      phase: number,
    ) => {
      const split = Math.max(0, (u - 0.26) / 0.74);
      const curve = split * split * (3 - 2 * split);
      const target = branchLevels[branch];
      const amplification = 1 + emphasis[branch] * 0.14;
      const envelope =
        Math.sin(Math.PI * u) * (0.032 + 0.026 * curve) * amplification;
      const frequency = 8 + ([9.4, 7.5, 5.8, 8.4, 6.8][branch] - 8) * curve;
      const twist = Math.sin(
        u * frequency - phase * 0.37 + branch * 0.35 * curve,
      );
      const precision =
        branch === 0
          ? Math.tanh(Math.sin(u * 22 - phase * 0.15) * 2) * 0.003 * curve
          : 0;
      const ripple =
        Math.sin(u * 15 - phase * 0.24 + strand * 0.12) *
        0.004 *
        Math.sin(Math.PI * u);
      return {
        x: width * (-0.08 + u * 0.96),
        y:
          height *
          (0.53 +
            (target - 0.53) * curve +
            strand * envelope * twist +
            ripple +
            precision +
            Math.sin(u * 6 - phase * 0.26) * 0.017 * Math.sin(Math.PI * u)),
      };
    };
    const draw = () => {
      if (!width || !height) return;
      context.clearRect(0, 0, width, height);
      for (let branch = 0; branch < industries.length; branch++) {
        const selected = activeRef.current;
        const target = selected === null || selected === branch ? 1 : 0.23;
        intensity[branch] +=
          (target - intensity[branch]) * (reduced || paused ? 1 : 0.055);
        emphasis[branch] +=
          ((selected === branch ? 1 : 0) - emphasis[branch]) *
          (reduced || paused ? 1 : 0.055);
        const color = industries[branch].color;
        const strength = intensity[branch];
        // Broad, transparent volume underneath fine water filaments.
        for (let strand = 0; strand < 30; strand++) {
          const offset = (strand - 14.5) / 14.5;
          context.beginPath();
          for (let step = 0; step <= 100; step++) {
            const p = point(step / 100, branch, offset, time);
            if (!step) context.moveTo(p.x, p.y);
            else context.lineTo(p.x, p.y);
          }
          const gradient = context.createLinearGradient(0, 0, width, 0);
          gradient.addColorStop(0, "#C6E4F100");
          gradient.addColorStop(0.18, `${color}40`);
          gradient.addColorStop(
            0.5,
            `${color}${strand % 4 === 0 ? "c0" : "60"}`,
          );
          gradient.addColorStop(0.88, `${color}88`);
          gradient.addColorStop(1, `${color}00`);
          context.strokeStyle = gradient;
          context.globalAlpha =
            strength * (0.65 + Math.sin(time * 0.7 - strand * 0.08) * 0.08);
          context.lineWidth = strand % 5 === 0 ? 1.2 : 0.65;
          context.stroke();
        }
        context.globalCompositeOperation = "lighter";
        for (let particle = 0; particle < 22; particle++) {
          const u =
            (particle * 0.6180339 + time * (0.025 + (particle % 3) * 0.003)) %
            1;
          const p = point(u, branch, Math.sin(particle * 7.13) * 0.85, time);
          const alpha = Math.sin(Math.PI * u) * strength;
          const glow = context.createRadialGradient(p.x, p.y, 0, p.x, p.y, 4);
          glow.addColorStop(0, `${color}c0`);
          glow.addColorStop(1, `${color}00`);
          context.globalAlpha = alpha * 0.6;
          context.fillStyle = glow;
          context.beginPath();
          context.arc(p.x, p.y, 4, 0, Math.PI * 2);
          context.fill();
          context.fillStyle = "#e5f7ff";
          context.globalAlpha = alpha * 0.85;
          context.beginPath();
          context.arc(
            p.x,
            p.y,
            particle % 4 === 0 ? 1.1 : 0.65,
            0,
            Math.PI * 2,
          );
          context.fill();
        }
        context.globalCompositeOperation = "source-over";
      }
      context.globalAlpha = 1;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
    };
    const tick = (now: number) => {
      if (disposed) return;
      time += last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      stop();
      draw();
      if (!paused && !reduced && visible && !document.hidden && !disposed)
        frame = requestAnimationFrame(tick);
    };
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(canvas);
    redrawRef.current = draw;
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", sync);
    resize();
    sync();
    return () => {
      timeRef.current = time;
      disposed = true;
      stop();
      observer.disconnect();
      intersection.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", sync);
      redrawRef.current = null;
    };
  }, [paused, reduced]);

  return <canvas ref={canvasRef} className="iwf-canvas" aria-hidden="true" />;
}

export function IndustrialWaterFlowHero() {
  const reduced = Boolean(useReducedMotion());
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const active = hovered ?? focused ?? selected;
  const detail = industries[active ?? 0];
  const onEnter = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    if (event.pointerType !== "touch") setHovered(index);
  };
  return (
    <>
      <section className="iwf-hero" aria-labelledby="iwf-title">
        <div className="iwf-atmosphere" aria-hidden="true" />
        <div className="iwf-main">
          <motion.div
            className="iwf-copy"
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="iwf-eyebrow">
              <span /> ULTRAPURE WATER SYSTEMS & ENGINEERING
            </div>
            <h1 id="iwf-title">
              The <span className="iwf-lifeblood">Lifeblood</span>
              <br />
              of <span>Industry.</span>
            </h1>
            <h2>산업을 움직이는 순수한 흐름</h2>
            <p className="iwf-experience">
              <strong>
                36<span>년</span>
              </strong>
              <span>수처리 엔지니어링 경력</span>
            </p>
            <p className="iwf-description">
              From semiconductors to biotechnology, cosmetics, fine chemicals,
              and food production, CleanWaterLabs engineers the essential water
              systems behind industrial progress.
            </p>
            <p className="iwf-korean">
              반도체부터 제약·바이오, 화장품, 정밀·화학, 식품까지.
              <br />
              산업의 핵심 공정을 연결하는 초순수 설비 솔루션.
            </p>
            <div className="iwf-actions flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href="/solutions">
                  Explore Our Solutions <ArrowUpRight size={16} />
                </a>
              </Button>
              <Button asChild variant="secondary">
                <a href="#iwf-industries">
                  Our Industries <ArrowDown size={15} />
                </a>
              </Button>
            </div>
            <div className="iwf-signature">
              <span /> ENGINEERED TO KEEP INDUSTRY FLOWING.
            </div>
          </motion.div>
          <div
            className="iwf-visual"
            role="group"
            aria-label="High-purity water flows from one production system to five industries: semiconductors and electronics, pharmaceuticals and biotechnology, cosmetics, fine chemicals, and food production"
          >
            <div className="iwf-visual-heading">
              <span>ONE SOURCE. INFINITE POSSIBILITIES.</span>
              <span>01 — {String(industries.length).padStart(2, "0")}</span>
            </div>
            <FlowCanvas active={active} paused={paused} reduced={reduced} />
            <div className="iwf-source">
              <span className="iwf-source-dot" />
              <span>
                HIGH-PURITY WATER<small>CleanWaterLabs</small>
              </span>
            </div>
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <button
                  key={industry.name}
                  type="button"
                  className={`iwf-node iwf-node-${index} ${active === index ? "is-active" : ""} ${active !== null && active !== index ? "is-dimmed" : ""}`}
                  style={
                    {
                      "--stream-color": industry.color,
                      top: `${(branchLevels[index] - 0.05) * 100}%`,
                    } as CSSProperties
                  }
                  aria-pressed={selected === index}
                  aria-label={`Select ${industry.name} — ${industry.quality}`}
                  aria-controls="iwf-detail"
                  onPointerEnter={(event) => onEnter(event, index)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setFocused(index)}
                  onBlur={() => setFocused(null)}
                  onClick={() => setSelected(index)}
                >
                  <span className="iwf-node-icon">
                    <Icon size={22} strokeWidth={1.35} />
                  </span>
                  <span>
                    <small>{industry.quality}</small>
                    <strong>{industry.name}</strong>
                  </span>
                  <ArrowUpRight className="iwf-node-arrow" size={14} />
                </button>
              );
            })}
            <div className="iwf-visual-footer">
              <span>
                <i /> CONTINUOUS FLOW · CONNECTED INDUSTRIES
              </span>
              <button
                type="button"
                disabled={reduced}
                onClick={() => setPaused(!paused)}
                aria-label={
                  reduced
                    ? "Water animation disabled by reduced-motion preference"
                    : paused
                      ? "Play water animation"
                      : "Pause water animation"
                }
                aria-pressed={paused || reduced}
              >
                {paused || reduced ? <Play size={13} /> : <Pause size={13} />}
              </button>
            </div>
          </div>
        </div>
      </section>
      <section
        className="iwf-industry-section"
        aria-labelledby="iwf-industry-title"
      >
        <div className="iwf-bottom">
          <div className="iwf-bottom-intro">
            <span className="iwf-eyebrow">PURE WATER. REAL IMPACT.</span>
            <h2 id="iwf-industry-title">
              산업의 기준에 맞춘
              <br />
              순수한 솔루션
            </h2>
            <p>
              Essential to your process.
              <br />
              <span>Engineered for your industry.</span>
            </p>
          </div>
          <div
            id="iwf-industries"
            className="iwf-industries"
            role="group"
            aria-label="Select your industry"
          >
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <article
                  key={industry.name}
                  className={`iwf-industry ${active === index ? "is-active" : ""}`}
                >
                  <img
                    src={industry.image}
                    alt={industry.alt}
                    width={720}
                    height={480}
                    loading="lazy"
                    decoding="async"
                  />
                  <button
                    type="button"
                    className="iwf-industry-select"
                    style={
                      { "--stream-color": industry.color } as CSSProperties
                    }
                    onClick={() => setSelected(index)}
                    onPointerEnter={(event) => onEnter(event, index)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setFocused(index)}
                    onBlur={() => setFocused(null)}
                    aria-pressed={selected === index}
                    aria-label={`Select ${industry.name} — ${industry.quality}`}
                    aria-controls="iwf-detail"
                  >
                    <div className="iwf-industry-top">
                      <Icon size={19} strokeWidth={1.4} />
                      <span>
                        0{index + 1} / {industry.quality.toUpperCase()}
                      </span>
                      <ArrowUpRight size={15} />
                    </div>
                    <h3>{industry.name}</h3>
                    <p className="iwf-industry-korean">{industry.korean}</p>
                    <p>{industry.short}</p>
                    <p>{industry.description}</p>
                  </button>
                  <Link
                    className="iwf-industry-link"
                    to="/solutions"
                    aria-label={`Explore ${industry.name} water solutions`}
                  >
                    {industry.name} solutions <ArrowRight size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
        <div
          className="iwf-detail"
          id="iwf-detail"
          aria-live="polite"
          aria-atomic="true"
        >
          <span>{detail.korean}</span>
          <p>{detail.description}</p>
          <a
            href="/solutions"
            aria-label={`Explore ${detail.name} water systems`}
          >
            Discover the flow <ArrowRight size={14} />
          </a>
        </div>
        <details className="iwf-photo-credits">
          <summary>Industry photo credits · 산업 참고 사진</summary>
          <p>
            반도체·전자, 제약·바이오 및 정밀·화학 카드에는 사용자 제공 설비
            사진을 사용했습니다. 그 외 사진은 산업 참고 이미지입니다.
          </p>
          <ul>
            <li>
              <a href="https://commons.wikimedia.org/wiki/File:Cosmetics_production_machine.jpg">
                Cosmetics production machine — Rodan61
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/4.0/">
                CC BY-SA 4.0
              </a>
              .
            </li>
            <li>
              <a href="https://commons.wikimedia.org/wiki/File:Stainless_steel_fermenters_and_pad_filtration_machine.jpg">
                Food and beverage fermentation tanks — Drew Cuddy
              </a>
              ,{" "}
              <a href="https://creativecommons.org/licenses/by-sa/2.0/">
                CC BY-SA 2.0
              </a>
              .
            </li>
          </ul>
          <p>
            Images are displayed with a cropped frame; original files are
            unmodified.
          </p>
        </details>
      </section>
    </>
  );
}
