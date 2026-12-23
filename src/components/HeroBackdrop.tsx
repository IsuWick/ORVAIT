"use client";
import { useEffect, useRef } from "react";

/**
 * Homepage hero background: a dot grid with a slow travelling wave, small "data packets"
 * moving along the grid lines, and dots that light up around the pointer.
 * Fills its positioned parent. Pauses when off screen; draws a single still frame
 * when the visitor prefers reduced motion.
 */
const GAP = 28;            // grid spacing in px
const DOT = 1.6;           // dot size in px
const GLOW_RADIUS = 170;   // pointer highlight radius in px

type Packet = { x: number; y: number; vx: number; vy: number; len: number };

export default function HeroBackdrop() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, running = false;
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    let packets: Packet[] = [];

    const spawn = (): Packet => {
      const speed = 0.5 + Math.random() * 0.8;
      const len = 60 + Math.random() * 90;
      if (Math.random() < 0.65) {
        const y = GAP / 2 + Math.floor(Math.random() * Math.max(1, h / GAP)) * GAP;
        const ltr = Math.random() < 0.5;
        return { x: ltr ? -len : w + len, y, vx: ltr ? speed : -speed, vy: 0, len };
      }
      const x = GAP / 2 + Math.floor(Math.random() * Math.max(1, w / GAP)) * GAP;
      const down = Math.random() < 0.5;
      return { x, y: down ? -len : h + len, vx: 0, vy: down ? speed : -speed, len };
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);

      // Ease the highlight toward the pointer
      if (pointer.tx < -999) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      else if (pointer.x < -999) { pointer.x = pointer.tx; pointer.y = pointer.ty; }
      else { pointer.x += (pointer.tx - pointer.x) * 0.12; pointer.y += (pointer.ty - pointer.y) * 0.12; }

      for (let x = GAP / 2; x < w; x += GAP) {
        for (let y = GAP / 2; y < h; y += GAP) {
          const wave = Math.sin(x * 0.01 + y * 0.006 - t * 0.0006) * 0.5 + 0.5;
          const dx = x - pointer.x, dy = y - pointer.y;
          const d2 = dx * dx + dy * dy;
          let size = DOT;
          if (d2 < GLOW_RADIUS * GLOW_RADIUS) {
            const k = 1 - Math.sqrt(d2) / GLOW_RADIUS;
            ctx.fillStyle = `rgba(0,160,134,${(0.14 + k * 0.6).toFixed(3)})`;
            size = DOT + k * 1.2;
          } else {
            ctx.fillStyle = `rgba(15,21,32,${(0.1 + wave * wave * 0.16).toFixed(3)})`;
          }
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }

      ctx.lineWidth = 1.2;
      packets.forEach((p, i) => {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        const tx = p.x - Math.sign(p.vx) * p.len;
        const ty = p.y - Math.sign(p.vy) * p.len;
        const grad = ctx.createLinearGradient(tx, ty, p.x, p.y);
        grad.addColorStop(0, "rgba(0,201,167,0)");
        grad.addColorStop(1, "rgba(0,201,167,0.55)");
        ctx.strokeStyle = grad;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        ctx.fillStyle = "rgba(0,201,167,0.9)";
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);

        const gone = p.x < -p.len - 10 || p.x > w + p.len + 10 || p.y < -p.len - 10 || p.y > h + p.len + 10;
        if (gone) packets[i] = spawn();
      });
    };

    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(loop); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };

    const resize = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      packets = Array.from({ length: Math.max(3, Math.round(w / 220)) }, spawn);
      if (reduce) {
        // Still frame: place packets inside the canvas instead of off-screen
        packets.forEach(p => { p.x = Math.min(Math.max(p.x, p.len), w); p.y = Math.min(Math.max(p.y, p.len), h); });
        draw(0);
      }
    };

    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
    };
    const onLeave = () => { pointer.tx = -9999; pointer.ty = -9999; };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(host);
    if (!reduce) {
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className="home-hero-canvas" aria-hidden="true" />;
}
