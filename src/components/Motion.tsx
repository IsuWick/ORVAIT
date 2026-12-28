"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * All scroll/pointer motion for the site, mounted once in layout.tsx. Styles: "Motion" in globals.css.
 * Everything animates transform/opacity only (GPU-composited: no layout, almost no paint), and
 * nothing runs per scroll event. Off for prefers-reduced-motion and Save-Data.
 *
 *  data-reveal[="tilt"|"zoom"|"left"|"right"]  fade in once when scrolled into view. Stagger: style {"--i": n}
 *  data-loop     CSS loop animations inside run only while this element is on screen
 *  data-tilt     3D tilt + light glare following the pointer (mouse/trackpad only, not touch)
 *  data-scrub    tied to scroll position by CSS scroll-driven animations (no JS; see globals.css)
 */
export default function Motion() {
  const pathname = usePathname();

  // Reveal on scroll + pause off-screen loops. Re-scans after each client-side navigation.
  useEffect(() => {
    if (!motionAllowed() || !("IntersectionObserver" in window)) return;
    document.documentElement.classList.add("reveal-on");

    const reveal = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            reveal.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    const loops = new IntersectionObserver(entries => {
      for (const e of entries) e.target.classList.toggle("is-live", e.isIntersecting);
    });

    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(el => reveal.observe(el));
    document.querySelectorAll("[data-loop]").forEach(el => loops.observe(el));
    return () => { reveal.disconnect(); loops.disconnect(); };
  }, [pathname]);

  // Pointer tilt: one delegated listener, at most one style write per animation frame.
  useEffect(() => {
    if (!motionAllowed() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;
    let x = 0, y = 0;

    const reset = (el: HTMLElement) => {
      el.classList.remove("is-tilting");
      el.style.removeProperty("--rx");
      el.style.removeProperty("--ry");
    };
    const paint = () => {
      frame = 0;
      if (!current) return;
      const r = current.getBoundingClientRect();
      const px = (x - r.left) / r.width;   // 0..1
      const py = (y - r.top) / r.height;
      const max = Number(current.dataset.tilt) || 6; // degrees
      current.style.setProperty("--rx", `${((0.5 - py) * max).toFixed(2)}deg`);
      current.style.setProperty("--ry", `${((px - 0.5) * max).toFixed(2)}deg`);
      current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    };
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]") ?? null;
      if (el !== current) {
        if (current) reset(current);
        current = el;
        current?.classList.add("is-tilting");
      }
      if (!current) return;
      x = e.clientX; y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => { if (current) reset(current); current = null; };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

function motionAllowed() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !saveData;
}
