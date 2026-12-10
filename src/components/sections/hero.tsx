import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "motion/react";
import { ArrowDownIcon, PhoneCallIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

// The waving clip of the portrait. It plays once on load and again on click; the still
// underneath covers loading and reduced motion.
const WAVE_VIDEO = { mp4: "/hero/wave.mp4", webm: "/hero/wave.webm" };

const STATUS = "Available for new projects";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

function useEastJavaTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Jakarta",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

const PORTRAIT_SRC = "/wave-full.webp";

// The nav avatar (36px) plus the gap (10px) before the name.
const SLOT_WIDTH = 46;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (e0: number, e1: number, x: number) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

interface MorphMetrics {
  startLeft: number;
  startTopDoc: number;
  startWidth: number;
  startHeight: number;
  startRadius: number;
  endLeft: number;
  endTop: number;
  endWidth: number;
  distance: number;
}

interface LenisLike {
  scroll: number;
  on: (event: "scroll", cb: (instance: { scroll: number }) => void) => () => void;
}

// Reads an element's viewport rect stripped of ancestor CSS translations (such as the
// .journey-enter rise animation), so measurements stay exact even right after page load.
function getUntransformedRect(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  let tx = 0;
  let ty = 0;
  let cur: HTMLElement | null = el;
  while (cur) {
    const transform = getComputedStyle(cur).transform;
    if (transform && transform !== "none") {
      const matrix = new DOMMatrix(transform);
      tx += matrix.m41;
      ty += matrix.m42;
    }
    cur = cur.parentElement;
  }
  return {
    left: rect.left - tx,
    top: rect.top - ty,
    width: rect.width,
    height: rect.height,
  };
}

/*
 * As the page scrolls, the hero portrait shrinks and glides smoothly into the nav avatar.
 * Layout geometry is cached on mount and resize (never read during scroll), the brand name
 * shifts via GPU transform (never mutating width), and an active video frame is snapshotted
 * once on lift-off rather than re-drawn every scroll tick.
 */
function usePortraitMorph(
  cardRef: React.RefObject<HTMLDivElement | null>,
  flyRef: React.RefObject<HTMLDivElement | null>,
  shadowRef: React.RefObject<HTMLDivElement | null>,
  videoRef: React.RefObject<HTMLVideoElement | null>,
  frameRef: React.RefObject<HTMLCanvasElement | null>,
  reduce: boolean | null,
  mounted: boolean,
) {
  useEffect(() => {
    if (!mounted) return;
    const card = cardRef.current;
    const fly = flyRef.current;
    const shadow = shadowRef.current;
    const target = document.getElementById("nav-avatar");
    const brandName = document.getElementById("nav-brand-name");
    if (!card || !fly || !shadow || !target || !brandName) return;

    if (reduce) {
      brandName.style.transform = "translate3d(0, 0, 0)";
      card.style.opacity = "";
      fly.style.opacity = "0";
      fly.style.visibility = "hidden";
      target.style.opacity = "1";
      return;
    }

    let metrics: MorphMetrics | null = null;
    let wasFlying = false;
    let hasSnapshot = false;
    let pausedByScroll = false;
    let lastAppliedY = -1;

    const getScrollY = () => {
      const lenis = (window as Window & { __lenis?: LenisLike | null }).__lenis;
      return typeof lenis?.scroll === "number" ? lenis.scroll : window.scrollY;
    };

    const measure = () => {
      const y = window.scrollY;
      const start = getUntransformedRect(card);
      const end = getUntransformedRect(target);
      if (start.width <= 0 || end.width <= 0) return;

      const startTopDoc = start.top + y;
      const startRadius = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 24;
      // Lands when the hero portrait's rest center has scrolled up to the nav avatar's center.
      const distance = Math.max(
        240,
        startTopDoc + start.height / 2 - (end.top + end.height / 2),
      );

      metrics = {
        startLeft: start.left,
        startTopDoc,
        startWidth: start.width,
        startHeight: start.height,
        startRadius,
        endLeft: end.left,
        endTop: end.top,
        endWidth: end.width,
        distance,
      };

      fly.style.width = `${start.width}px`;
      fly.style.height = `${start.height}px`;
      lastAppliedY = -1;
      apply(getScrollY());
    };

    const captureVideoOnce = () => {
      const video = videoRef.current;
      const frame = frameRef.current;
      if (
        !video ||
        !frame ||
        video.ended ||
        video.paused ||
        video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA
      ) {
        hasSnapshot = false;
        if (frame) frame.style.opacity = "0";
        return;
      }

      const size = Math.min(512, video.videoWidth || 512);
      if (frame.width !== size || frame.height !== size) {
        frame.width = size;
        frame.height = size;
      }
      frame.getContext("2d")?.drawImage(video, 0, 0, size, size);
      video.pause();
      pausedByScroll = true;
      hasSnapshot = true;
    };

    const apply = (y: number) => {
      if (!metrics) return;
      if (Math.abs(y - lastAppliedY) < 0.05) return;
      lastAppliedY = y;

      const t = clamp01(y / metrics.distance);
      const flying = t > 0 && t < 1;

      // Slide the brand name smoothly aside via GPU transform as the avatar docks beside it.
      const nameShift = -SLOT_WIDTH * (1 - smoothstep(0.18, 0.96, t));
      brandName.style.transform = `translate3d(${nameShift.toFixed(2)}px, 0, 0)`;

      const frame = frameRef.current;
      if (flying && !wasFlying && y < metrics.distance * 0.5) {
        // Lifting off from the hero card: snapshot mid-wave video once so there's zero pop.
        captureVideoOnce();
      } else if (t === 0 && wasFlying) {
        hasSnapshot = false;
        if (frame) frame.style.opacity = "0";
        if (pausedByScroll) {
          pausedByScroll = false;
          videoRef.current?.play().catch(() => {});
        }
      } else if (t >= 1 && wasFlying) {
        hasSnapshot = false;
        if (frame) frame.style.opacity = "0";
      }
      wasFlying = flying;

      card.style.opacity = t > 0 ? "0" : "";
      target.style.opacity = t >= 1 ? "1" : "0";
      fly.style.opacity = flying ? "1" : "0";
      fly.style.visibility = flying ? "visible" : "hidden";

      if (!flying) return;

      // Smooth ease-out curves compensate for the 12x scale change and trace a gentle arc
      // straight into the nav avatar with zero vertical overshoot and zero end-slam.
      const pScale = 1 - Math.pow(1 - t, 1.65);
      const pX = 1 - Math.pow(1 - t, 1.45);
      const pY = 1 - Math.pow(1 - t, 1.25);

      const size = lerp(metrics.startWidth, metrics.endWidth, pScale);
      const scale = size / metrics.startWidth;
      const x = lerp(metrics.startLeft, metrics.endLeft, pX);
      const top = lerp(metrics.startTopDoc, metrics.endTop, pY);
      const radius = lerp(metrics.startRadius, metrics.endWidth / 2, pScale);

      fly.style.transform = `translate3d(${x.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${scale.toFixed(5)})`;
      fly.style.borderRadius = `${(radius / scale).toFixed(2)}px`;
      shadow.style.opacity = `${Math.max(0, 1 - t * 2.8).toFixed(3)}`;

      if (frame) {
        // If we lifted off mid-wave, crossfade smoothly to the resting still before landing.
        frame.style.opacity = hasSnapshot
          ? `${(1 - smoothstep(0.35, 0.9, t)).toFixed(3)}`
          : "0";
      }
    };

    measure();

    // Sync directly inside Lenis's RAF tick for zero frame-lag on desktop wheel scrolling,
    // and fall back to native passive scroll for touch, scrollbar drag, and keyboard scrolling.
    let unbindLenis: (() => void) | null = null;
    const bindLenis = (lenis: LenisLike | null | undefined) => {
      unbindLenis?.();
      unbindLenis = lenis ? lenis.on("scroll", ({ scroll }) => apply(scroll)) : null;
    };

    bindLenis((window as Window & { __lenis?: LenisLike | null }).__lenis);

    const onLenisReady = (event: Event) => {
      bindLenis((event as CustomEvent<LenisLike | null>).detail);
      apply(getScrollY());
    };
    const onNativeScroll = () => apply(getScrollY());

    window.addEventListener("journey:lenis-ready", onLenisReady);
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    const ro = new ResizeObserver(measure);
    ro.observe(card);
    ro.observe(target);

    const enterCard = card.closest(".journey-enter");
    const header = target.closest("header");
    enterCard?.addEventListener("animationend", measure, { once: true });
    header?.addEventListener("animationend", measure, { once: true });

    return () => {
      unbindLenis?.();
      window.removeEventListener("journey:lenis-ready", onLenisReady);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      enterCard?.removeEventListener("animationend", measure);
      header?.removeEventListener("animationend", measure);
    };
  }, [cardRef, flyRef, shadowRef, videoRef, frameRef, reduce, mounted]);
}

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const flyRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  usePortraitMorph(
    cardRef,
    flyRef,
    shadowRef,
    videoRef,
    frameRef,
    reduce,
    mounted,
  );
  const time = useEastJavaTime();

  function wave() {
    const video = videoRef.current;
    if (!video || reduce) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  }

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-svh w-full max-w-6xl items-center px-6 pt-28 pb-20 md:px-10"
    >
      <div className="grid w-full items-center gap-10 md:grid-cols-5 md:gap-12">
        <div className="md:col-span-3">
          <p
            className="journey-enter inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium"
            style={step(0)}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            {STATUS}
          </p>

          <h1
            className="journey-enter mt-6 text-sm font-medium text-muted-foreground"
            style={step(0)}
          >
            Muhammad Ilzam Mulkhaq, AI-native software engineer for early-stage
            founders
          </h1>

          <p
            className="journey-enter mt-4 text-5xl leading-none font-light tracking-tight text-balance lg:text-7xl"
            style={step(1)}
          >
            Two AI agents and me. You{" "}
            <span className="brand-marker brand-marker-now font-normal">
              only pay for me
            </span>
            .
          </p>

          <p
            className="journey-enter mt-6 max-w-xl text-base leading-relaxed text-muted-foreground"
            style={step(2)}
          >
            I build new products for founders and fix apps that were rushed out
            with AI tools. The agents handle the typing, which keeps your bill
            low. Nothing ships until I have reviewed it, so your product holds
            up when real customers arrive.
          </p>

          <div
            className="journey-enter mt-8 flex flex-wrap gap-3"
            style={step(3)}
          >
            <Button
              variant="brand"
              size="lg"
              className="h-11 rounded-full px-5"
              render={
                <a
                  href="https://cal.com/ilzam/intro"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <PhoneCallIcon data-icon="inline-start" />
              Book a free 30-minute call
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 rounded-full px-5"
              render={<a href="#team" />}
            >
              See how it works
            </Button>
          </div>

          <div
            className="journey-enter mt-8 text-sm text-muted-foreground"
            style={step(4)}
          >
            <p>
              15+ products launched. Clients in the US, Europe, and Southeast
              Asia.
            </p>
            {/* Always rendered, so the column doesn't jump when the clock fills in. */}
            <p className="mt-1 min-h-4 font-mono text-xs">
              {time && `${time} in East Java`}
            </p>
          </div>
        </div>

        <div
          className="journey-enter order-first mx-auto aspect-square w-56 md:order-none md:col-span-2 md:w-full md:max-w-md"
          style={step(1)}
        >
          {/* The portrait is cut out of its background, so the card's blue shows around it and
              the card's own bottom and right edges crop the jacket. */}
          <div
            ref={cardRef}
            onClick={wave}
            className="relative size-full overflow-hidden rounded-3xl bg-brand-tint shadow-2xl ring-1 shadow-brand/15 ring-brand/10 md:rounded-4xl"
          >
            <img
              src={PORTRAIT_SRC}
              alt="Illustrated portrait of Ilzam waving hello"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="size-full object-cover"
            />
            {!reduce && (
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                poster="/wave-full.webp"
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover"
              >
                <source src={WAVE_VIDEO.webm} type="video/webm" />
                <source src={WAVE_VIDEO.mp4} type="video/mp4" />
              </video>
            )}
          </div>
        </div>
      </div>

      {mounted &&
        createPortal(
          <div
            ref={flyRef}
            aria-hidden="true"
            style={{ opacity: 0, visibility: "hidden" }}
            className="pointer-events-none fixed top-0 left-0 z-50 origin-top-left bg-brand-tint ring-1 ring-brand/10 will-change-transform"
          >
            <div
              ref={shadowRef}
              className="absolute inset-0 -z-10 rounded-[inherit] shadow-2xl shadow-brand/15"
            />
            <img
              src={PORTRAIT_SRC}
              alt=""
              className="relative size-full rounded-[inherit] object-cover"
            />
            <canvas
              ref={frameRef}
              style={{ opacity: 0 }}
              className="absolute inset-0 size-full rounded-[inherit]"
            />
          </div>,
          document.body,
        )}

      <a
        href="#team"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-muted-foreground md:flex"
      >
        Scroll to meet the team
        <ArrowDownIcon className="journey-nudge size-3.5" />
      </a>
    </section>
  );
}
