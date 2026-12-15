"use client";

import { useEffect, useRef, type CSSProperties, type KeyboardEvent } from "react";
import { useSlide } from "@/components/deck/SlideContext";

/* Cover Sharks behave like the Sharks on syntheticsharktank.vercel.app:
   hover or focus → a squash, 56 px hop and full spin, repeating, with a pulsing shadow underneath;
   press → a small squeeze; click → a burst (Parks: shopping bags, tags and boxes; Bucks: gold coins;
   Sparks: confetti and stars). Reduced motion: no hop, and the burst only fades in place. */

type Kind = "shop" | "coins" | "confetti";
type Props = {
  src: string; alt: string; kind: Kind; left: number; top: number; width: number; rotate?: number;
  /** ms after the cover opens to do one hop, spin and burst (while Snarks swims in). */
  introAt?: number;
};

const HOP = 56;
const RUN = 1.15; // s, one hop
const REST_GAP = 0.3; // s, pause between hops
const TIMES = [0, 0.14, 0.48, 0.74, 0.88, 1];
const Y = [0, 0.08 * HOP, -HOP, -0.55 * HOP, 0, 0];
const SPIN = [0, 0, 200, 360, 360, 360];
const SX = [1, 1.08, 0.96, 1, 1.07, 1];
const SY = [1, 0.88, 1.06, 1, 0.92, 1];
const SHADOW_SX = [1, 1.08, 0.55, 0.75, 1.1, 1];
const SHADOW_OP = [0.5, 0.6, 0.2, 0.3, 0.6, 0.5];
const EASE = "cubic-bezier(.42,0,.58,1)";

// Rotation stays about the image centre (as in the static slide); the hop pivots on the bottom edge.
const pose = (r: number, y: number, spin: number, sx: number, sy: number) =>
  `rotate(${r}deg) translateY(50%) perspective(700px) translateY(${y}px) rotateY(${spin}deg) scaleX(${sx}) scaleY(${sy}) translateY(-50%)`;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function CoverShark({ src, alt, kind, left, top, width, rotate = 0, introAt }: Props) {
  const { active, playKey } = useSlide();
  const img = useRef<HTMLImageElement>(null);
  const shadow = useRef<HTMLSpanElement>(null);
  const hops = useRef<Animation[]>([]);

  const startHop = () => {
    const el = img.current;
    const sh = shadow.current;
    if (!el || !sh || hops.current.length || reduced()) return;
    const total = (RUN + REST_GAP) * 1000;
    const offs = TIMES.map((t) => (t * RUN) / (RUN + REST_GAP));
    const frames = TIMES.map((_, i) => ({ offset: offs[i], easing: EASE, transform: pose(rotate, Y[i], SPIN[i], SX[i], SY[i]) }));
    const shFrames = TIMES.map((_, i) => ({ offset: offs[i], easing: EASE, transform: `scaleX(${SHADOW_SX[i]})`, opacity: SHADOW_OP[i] }));
    frames.push({ ...frames[frames.length - 1], offset: 1 });
    shFrames.push({ ...shFrames[shFrames.length - 1], offset: 1 });
    hops.current = [el.animate(frames, { duration: total, iterations: Infinity }), sh.animate(shFrames, { duration: total, iterations: Infinity })];
  };

  const stopHop = (instant = false) => {
    const el = img.current;
    const sh = shadow.current;
    if (!el || !sh || !hops.current.length) return;
    const fromT = getComputedStyle(el).transform;
    const fromSh = getComputedStyle(sh);
    const shFrom = { transform: fromSh.transform, opacity: fromSh.opacity };
    hops.current.forEach((a) => a.cancel());
    hops.current = [];
    if (instant) return;
    el.animate([{ transform: fromT }, { transform: pose(rotate, 0, 0, 1, 1) }], { duration: 350, easing: "ease" });
    sh.animate([shFrom, { transform: "scaleX(1)", opacity: 0 }], { duration: 350, easing: "ease" });
  };

  useEffect(() => {
    const off = () => stopHop(true);
    window.addEventListener("beforeprint", off);
    return () => {
      window.removeEventListener("beforeprint", off);
      off();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const burst = () => {
    const el = img.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    spawnBurst(kind, r.left + r.width / 2, r.top + r.height * 0.45, reduced());
  };

  // Each time the cover opens: one hop + spin with a burst, timed so the three Sharks go in turn.
  useEffect(() => {
    if (!active || introAt === undefined || reduced()) return;
    const t = window.setTimeout(() => {
      const el = img.current;
      const sh = shadow.current;
      if (!el || !sh || hops.current.length) return; // already hopping under the pointer
      burst();
      const frames = TIMES.map((t, i) => ({ offset: t, easing: EASE, transform: pose(rotate, Y[i], SPIN[i], SX[i], SY[i]) }));
      const shFrames = TIMES.map((t, i) => ({
        offset: t,
        easing: EASE,
        transform: `scaleX(${SHADOW_SX[i]})`,
        opacity: i === TIMES.length - 1 ? 0 : SHADOW_OP[i],
      }));
      el.animate(frames, { duration: RUN * 1000 });
      sh.animate(shFrames, { duration: RUN * 1000 });
    }, introAt);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, playKey, introAt]);

  const press = (on: boolean) => img.current?.classList.toggle("is-pressed", on && !reduced());

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      burst();
    }
  };

  const h = width * (520 / 512);
  const shadowStyle: CSSProperties = { left: left + width * 0.22, width: width * 0.56, top: top + h * 0.91 };

  return (
    <>
      <span ref={shadow} className="cover-shark-shadow" style={shadowStyle} aria-hidden="true" data-added />
      {/* The hit box stays put (like the live site's <figure>) while the image inside hops and spins. */}
      <span
        className="cover-shark-hit"
        style={{ left: `${left}px`, top: `${top}px`, width: `${width}px` }}
        role="button"
        tabIndex={0}
        aria-label={alt}
        onPointerEnter={startHop}
        onPointerLeave={() => {
          press(false);
          stopHop();
        }}
        onFocus={startHop}
        onBlur={() => stopHop()}
        onPointerDown={() => press(true)}
        onPointerUp={() => press(false)}
        onClick={burst}
        onKeyDown={onKey}
      >
        <img
          ref={img}
          className="shark cover-shark"
          src={src}
          style={{ display: "block", width: "100%", ...(rotate ? { transform: `rotate(${rotate}deg)` } : {}) }}
          alt=""
          draggable={false}
        />
      </span>
    </>
  );
}

/* ---------- Click burst (drawn above everything, in window coordinates) ---------- */

const COUNT: Record<Kind, number> = { confetti: 34, coins: 18, shop: 16 };
const SHOP_COLOURS = ["#e2685a", "#3f86c4", "#7b70d6", "#4fa9a2"];
const CONFETTI_COLOURS = ["#4fa9a2", "#e2685a", "#3f86c4", "#7b70d6", "#3f8f55", "#f7b8b8", "#f5c542"];
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const rand = (a: number, b: number) => a + Math.random() * (b - a);

function shapeSvg(shape: string, c: string, s: number) {
  const svg = (inner: string, size = s) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24">${inner}</svg>`;
  switch (shape) {
    case "coin":
      return svg(
        `<circle cx="12" cy="12" r="11" fill="#d99a0b"/><circle cx="12" cy="12" r="9" fill="#f5c542"/><circle cx="12" cy="12" r="7.2" fill="none" stroke="#e0a81a" stroke-width="1"/><text x="12" y="16.2" text-anchor="middle" font-size="11" font-weight="700" fill="#a86f00" font-family="system-ui, sans-serif">$</text>`,
      );
    case "bag":
      return svg(
        `<path d="M8 8V6.5a4 4 0 0 1 8 0V8" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round"/><rect x="4" y="8" width="16" height="13" rx="2.5" fill="${c}"/><circle cx="9" cy="11" r="1" fill="white"/><circle cx="15" cy="11" r="1" fill="white"/>`,
      );
    case "tag":
      return svg(
        `<path d="M3 11.2V4.5A1.5 1.5 0 0 1 4.5 3h6.7a1.5 1.5 0 0 1 1 .44l8.4 8.4a1.5 1.5 0 0 1 0 2.12l-6.7 6.7a1.5 1.5 0 0 1-2.12 0l-8.4-8.4A1.5 1.5 0 0 1 3 11.2Z" fill="${c}"/><circle cx="7.5" cy="7.5" r="1.5" fill="white"/><text x="13.4" y="15.6" text-anchor="middle" font-size="8" font-weight="700" fill="white" font-family="system-ui, sans-serif" transform="rotate(45 13.4 13.4)">$</text>`,
      );
    case "box":
      return svg(
        `<rect x="3" y="6" width="18" height="14" rx="1.5" fill="#c8a072"/><path d="M3 10h18" stroke="#a97f52" stroke-width="1.2"/><rect x="10" y="6" width="4" height="14" fill="#e9d6b9"/>`,
      );
    case "star":
      return svg(`<path d="M12 2l2.6 6.6L21 9.3l-5 4.4 1.5 6.8L12 16.9 6.5 20.5 8 13.7 3 9.3l6.4-.7L12 2Z" fill="${c}"/>`, s + 4);
    default:
      return `<span style="display:block;width:${0.55 * s}px;height:${1.4 * s}px;background:${c};border-radius:1px"></span>`;
  }
}

function spawnBurst(kind: Kind, x: number, y: number, still: boolean) {
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;z-index:60;pointer-events:none;overflow:hidden";
  document.body.appendChild(layer);

  for (let i = 0; i < COUNT[kind]; i++) {
    const side = i % 2 ? 1 : -1;
    const dx = side * rand(20, kind === "confetti" ? 190 : 150);
    const rise = rand(80, kind === "coins" ? 200 : 170);
    const fall = rand(90, 220);
    let spin = side * rand(180, 720);
    const delay = rand(0, 0.12) * 1000;
    const duration = rand(1.2, 1.7) * 1000;
    let shape: string, colour: string, size: number;
    if (kind === "coins") [shape, colour, size] = ["coin", "#f5c542", rand(18, 28)];
    else if (kind === "shop") {
      [shape, colour, size] = [pick(["bag", "bag", "tag", "box"]), pick(SHOP_COLOURS), rand(26, 38)];
      spin = side * rand(40, 200);
    } else [shape, colour, size] = [pick(["strip", "strip", "strip", "star"]), pick(CONFETTI_COLOURS), rand(8, 14)];

    const p = document.createElement("span");
    p.style.cssText = `position:absolute;display:block;left:${x}px;top:${y}px;margin:${-size / 2}px 0 0 ${-size / 2}px;opacity:0`;
    p.innerHTML = shapeSvg(shape, colour, size);
    layer.appendChild(p);

    if (still) {
      p.style.translate = `${0.35 * dx}px ${-0.35 * rise}px`;
      p.animate({ opacity: [0, 1, 0] }, { duration: 800, easing: "ease-out" });
      continue;
    }
    const opts = { duration, delay, fill: "both" as const };
    const seg = (offsets: number[]) => offsets.map((offset) => ({ offset, easing: "ease-out" }));
    const k = seg([0, 0.35, 1]);
    p.animate(
      [
        { ...k[0], translate: "0 0", rotate: "0deg" },
        { ...k[1], translate: `${0.6 * dx}px ${-rise}px`, rotate: `${0.6 * spin}deg` },
        { ...k[2], translate: `${dx}px ${0.7 * fall}px`, rotate: `${spin}deg` },
      ],
      opts,
    );
    const ks = seg([0, 0.15, 0.8, 1]);
    p.animate([0.4, 1, 1, 0.9].map((v, j) => ({ ...ks[j], scale: `${v}` })), opts);
    const ko = seg([0, 0.08, 0.7, 1]);
    p.animate([0, 1, 1, 0].map((v, j) => ({ ...ko[j], opacity: v })), opts);
    if (kind === "coins") {
      (p.firstElementChild as HTMLElement | null)?.animate(
        [{ transform: "perspective(400px) rotateY(0deg)" }, { transform: "perspective(400px) rotateY(720deg)" }],
        { duration, delay, easing: "ease-out" },
      );
    }
  }
  window.setTimeout(() => layer.remove(), still ? 900 : 2000);
}
