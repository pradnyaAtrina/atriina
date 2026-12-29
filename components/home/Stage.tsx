"use client";
import { useEffect, useRef, useState } from "react";
import { COUNT, clamp, ease, mix, mixRgb, rand, scenes, type Box, type Cap, type View } from "./scenes";
import s from "./home.module.css";

/** Draws the 100 capsules over the page, between the section colours and the text. */
export default function Stage() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useRef(false);
  const [isPaused, setPaused] = useState(false);

  useEffect(() => {
    const el = canvas.current!, ctx = el.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const parts = [...document.querySelectorAll<HTMLElement>("[data-scene]")].map((section) => {
      const stage = section.querySelector<HTMLElement>("[data-stage]")!;
      return { section, stage, draw: scenes[section.dataset.scene!], pinned: "pin" in section.dataset, slots: [...stage.querySelectorAll<HTMLElement>("[data-slot]")], top: 0, height: 0, slack: 0, box: {} as Box, boxes: [] as Box[] };
    });
    let vw = 0, vh = 0, frame = 0, last = performance.now(), t = 0, run = 0, hold = 0, age = scrollY > 80 ? 9 : 0, still = "";
    const mouse = { x: -999, y: -999 };
    const size = () => {
      vw = document.documentElement.clientWidth; vh = innerHeight; still = "";
      const d = Math.min(devicePixelRatio || 1, 2);
      el.width = vw * d; el.height = vh * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { mouse.x = e.clientX; mouse.y = e.clientY; } };
    // Positions are measured only when the layout changes, and moved with the scroll in between.
    const measure = () => {
      still = "";
      for (const p of parts) {
        const inner = p.section.firstElementChild!.getBoundingClientRect(), r = p.section.getBoundingClientRect();
        const from = p.pinned ? inner : r;
        const box = (n: HTMLElement): Box => { const q = n.getBoundingClientRect(); return { x: q.left, y: q.top - from.top, w: q.width, h: q.height }; };
        p.top = r.top + scrollY; p.height = r.height; p.slack = p.pinned ? Math.max(0, r.height - inner.height) : 0;
        p.box = box(p.stage); p.boxes = p.slots.map(box);
      }
    };
    const watch = new ResizeObserver(measure);
    parts.forEach((p) => { for (let n: Element | null | undefined = p.section, d = 0; n && d < 3; d++, n = n.firstElementChild) watch.observe(n); watch.observe(p.stage); });

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const quiet = reduce.matches || paused.current;
      const held = document.querySelector("[data-hold]:is(:hover,:focus-visible)") ? 1 : 0;
      const y = scrollY, tops = parts.map((p) => ({ top: p.top - y, height: p.height }));
      if (quiet) {
        age = 9; hold = held;
        // Nothing moves by itself, so draw only when the page has changed.
        const key = tops.map((r) => r.top + "," + r.height).join() + held + parts.map((p) => p.stage.dataset.picked).join();
        if (key === still) return;
        still = key;
      } else {
        still = ""; t += dt; age += dt; hold += (held - hold) * Math.min(1, dt * 7);
        run += dt * (document.querySelector("[data-busy=true]") ? 6 : 1);
      }

      let b = 0;
      tops.forEach((r, n) => { if (r.top < vh * 0.85) b = n; });
      const into = b === 0 ? 1 : clamp((vh * 0.85 - tops[b].top) / (vh * 0.7));
      const view = (n: number): View => {
        const p = parts[n], r = tops[n];
        const q = p.pinned && r.height > vh * 1.2 ? clamp(-r.top / (r.height - vh)) : n === b ? into : 1;
        const dy = r.top + Math.min(p.slack, Math.max(0, -r.top)), at = (o: Box): Box => ({ ...o, y: o.y + dy });
        return { ...at(p.box), slots: p.boxes.map(at), q: reduce.matches ? 1 : q, t, run, hold, picked: Number(p.stage.dataset.picked ?? -1) };
      };
      const to = view(b), from = b > 0 && into < 1 ? view(b - 1) : null;

      // Many pieces rest on exactly the same spot; only the top one of each pile is drawn.
      const seen = new Map<string, { c: Cap; alpha: number }>();
      for (let i = 0; i < COUNT; i++) {
        let c: Cap = parts[b].draw(i, to), flying = 0;
        if (from) {
          const k = reduce.matches ? Math.round(into) : ease(clamp(into * 1.45 - rand(i) * 0.45));
          if (k < 1) {
            const a = parts[b - 1].draw(i, from), bend = Math.sin(k * Math.PI) * (rand(i, 3) - 0.5) * vw * 0.22;
            c = [mix(a[0], c[0], k) + bend, mix(a[1], c[1], k), mix(a[2], c[2], k) + bend, mix(a[3], c[3], k), mix(a[4], c[4], k), mixRgb(a[5], c[5], k)];
            flying = Math.sin(k * Math.PI);
          }
        }
        // On arrival the pieces drop in and build the mark.
        const drop = age > 2.2 ? 0 : 1 - (1 - (1 - clamp((age - rand(i) * 0.9) / 1.2)) ** 3);
        if (drop > 0) {
          const dx = (rand(i, 4) - 0.5) * vw * 0.7 * drop, dy = -vh * (0.5 + rand(i, 5)) * drop;
          c = [c[0] + dx, c[1] + dy, c[2] + dx, c[3] + dy, c[4], c[5]];
          flying = Math.max(flying, Math.min(1, drop * 2.5));
        }
        // In flight a piece shrinks to a small bead, so the text it passes stays readable.
        if (flying > 0) {
          const f = Math.min(1, flying * 1.5), mx = (c[0] + c[2]) / 2, my = (c[1] + c[3]) / 2, l = f * 0.92;
          c = [mix(c[0], mx, l), mix(c[1], my, l), mix(c[2], mx, l), mix(c[3], my, l), mix(c[4], Math.min(c[4], 9 + 13 * rand(i, 6)), f), c[5]];
        }
        if (!quiet && c[4] < 44) {
          const dx = (c[0] + c[2]) / 2 - mouse.x, dy = (c[1] + c[3]) / 2 - mouse.y, d = Math.hypot(dx, dy) || 1, push = clamp(1 - d / 130) ** 2 * 46;
          if (push) c = [c[0] + (dx / d) * push, c[1] + (dy / d) * push, c[2] + (dx / d) * push, c[3] + (dy / d) * push, c[4], c[5]];
        }
        const key = c.join();
        seen.delete(key); seen.set(key, { c, alpha: vw < 1000 ? 1 - 0.55 * flying : 1 });
      }
      ctx.clearRect(0, 0, vw, vh); ctx.lineCap = "round";
      seen.forEach(({ c, alpha }) => {
        ctx.globalAlpha = alpha; ctx.lineWidth = Math.max(0.01, c[4]);
        ctx.strokeStyle = `rgb(${c[5].map(Math.round).join()})`;
        ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(c[2] + 0.01, c[3]); ctx.stroke();
      });
    };
    size(); measure(); frame = requestAnimationFrame(tick);
    addEventListener("resize", size); addEventListener("pointermove", move, { passive: true });
    return () => { cancelAnimationFrame(frame); watch.disconnect(); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);

  return (
    <>
      <canvas ref={canvas} className={s.canvas} aria-hidden="true" />
      <button type="button" className={s.pause} aria-label={isPaused ? "Play motion" : "Pause motion"} onClick={() => { paused.current = !isPaused; setPaused(!isPaused); }}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d={isPaused ? "M8 5L19 12L8 19Z" : "M8 5V19M16 5V19"} fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </>
  );
}
