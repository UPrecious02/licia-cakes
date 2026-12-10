"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type Slide = { src: string; alt: string };

/**
 * Endless photo strip. Drifts slowly on its own, the photo nearest the
 * centre grows and the rest shrink and fade. Drag or swipe to move it;
 * it pauses under the mouse and stays still for reduced-motion users.
 */
export default function PhotoCarousel({ slides, speed = 40 }: { slides: Slide[]; speed?: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let offset = 0;
    let velocity = 0; // px per second, for the glide after a drag
    let paused = false;
    let dragging = false;
    let dragX = 0;
    let lastMoveTime = 0;
    let last = 0;
    let raf = 0;

    const layout = () => {
      const els = slideRefs.current.filter(Boolean) as HTMLDivElement[];
      if (!els.length) return;
      const w = els[0].offsetWidth;
      const gap = w + Math.max(16, w * 0.1);
      const total = gap * els.length;
      const center = track.clientWidth / 2;
      els.forEach((el, i) => {
        let x = (((i * gap - offset) % total) + total) % total;
        if (x > total / 2) x -= total;
        const d = Math.min(Math.abs(x) / (gap * 1.6), 1);
        el.style.transform = `translate3d(${center + x - w / 2}px, -50%, 0) scale(${1.14 - 0.32 * d})`;
        el.style.opacity = String(1 - 0.35 * d);
        el.style.zIndex = String(100 - Math.round(d * 50));
      });
    };

    const tick = (t: number) => {
      const dt = last ? Math.min(t - last, 64) / 1000 : 0;
      last = t;
      if (!dragging) {
        if (Math.abs(velocity) > 5) {
          offset += velocity * dt;
          velocity *= Math.pow(0.04, dt); // ease out over ~1s
        } else {
          velocity = 0;
          if (!paused && !reduce) offset += speed * dt;
        }
      }
      layout();
      raf = requestAnimationFrame(tick);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      dragX = e.clientX;
      lastMoveTime = performance.now();
      track.setPointerCapture(e.pointerId);
      track.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - dragX;
      offset -= dx;
      const elapsed = Math.max(now - lastMoveTime, 1) / 1000;
      velocity = -dx / elapsed;
      dragX = e.clientX;
      lastMoveTime = now;
    };
    const onUp = () => {
      dragging = false;
      track.style.cursor = "";
      if (performance.now() - lastMoveTime > 80) velocity = 0; // held still before letting go
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") paused = true;
    };
    const onLeave = () => {
      paused = false;
    };

    track.addEventListener("pointerdown", onDown);
    track.addEventListener("pointermove", onMove);
    track.addEventListener("pointerup", onUp);
    track.addEventListener("pointercancel", onUp);
    track.addEventListener("pointerenter", onEnter);
    track.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("pointerdown", onDown);
      track.removeEventListener("pointermove", onMove);
      track.removeEventListener("pointerup", onUp);
      track.removeEventListener("pointercancel", onUp);
      track.removeEventListener("pointerenter", onEnter);
      track.removeEventListener("pointerleave", onLeave);
    };
  }, [speed]);

  return (
    <div
      ref={trackRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of cakes, small chops, yoghurt and more"
      className="relative h-[clamp(330px,40vw,500px)] cursor-grab touch-pan-y overflow-hidden select-none [mask-image:linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)]"
    >
      {slides.map((s, i) => (
        <div
          key={s.src + i}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          className="absolute top-1/2 left-0 w-[clamp(190px,24vw,300px)] will-change-transform"
          style={{ transform: `translate3d(${i * 324}px, -50%, 0)` }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border-[6px] border-icing bg-icing shadow-[0_18px_36px_rgba(42,23,18,0.25)]">
            <Image src={s.src} alt={s.alt} fill draggable={false} sizes="300px" className="pointer-events-none object-cover" priority={i < 4} />
          </div>
        </div>
      ))}
    </div>
  );
}
