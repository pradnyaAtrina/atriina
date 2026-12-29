"use client";
import { useEffect } from "react";

const SPRING = "cubic-bezier(.2,1.25,.35,1)", OUT = "cubic-bezier(.16,1,.3,1)";

/**
 * Entrance motion for every page. Nothing is hidden in the HTML: an element is only
 * animated at the moment it comes into view, so the page is complete without this script.
 */
export default function Motion() {
  useEffect(() => {
    const main = document.getElementById("main");
    if (!main || main.dataset.motion || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    main.dataset.motion = "on";
    const play = new Map<Element, () => void>();
    const bound = (e: Element) => e.closest("[data-bind],[data-if],[data-still]");

    // Headings: words swing up one after another.
    main.querySelectorAll<HTMLElement>("h1,h2").forEach((h) => {
      if (bound(h) || [...h.childNodes].some((n) => n.nodeType !== Node.TEXT_NODE)) return;
      const words = (h.textContent ?? "").trim().split(/\s+/);
      h.replaceChildren(...words.flatMap((w, i) => { const sp = document.createElement("span"); sp.textContent = w; sp.style.display = "inline-block"; return i ? [" ", sp] : [sp]; }));
      play.set(h, () => [...h.children].forEach((w, i) => w.animate({ opacity: [0, 1], translate: ["0 .9em", "0 0"], rotate: ["9deg", "0deg"] }, { duration: 750, delay: i * 55, easing: SPRING, fill: "backwards" })));
    });

    // Bars grow, large figures count up.
    const special = new Set<Element>();
    main.querySelectorAll<HTMLElement>("[style*='width:'][style*='background']").forEach((e) => {
      if (!/(^|;)\s*width:\s*[\d.]+%/.test(e.getAttribute("style") ?? "") || bound(e)) return;
      special.add(e); e.style.transformOrigin = "left";
      play.set(e, () => e.animate({ scale: ["0 1", "1 1"] }, { duration: 1300, delay: 150, easing: OUT, fill: "backwards" }));
    });
    main.querySelectorAll<HTMLElement>("div,p,span,strong").forEach((e) => {
      const text = e.textContent ?? "", m = e.children.length ? null : /^(\d+)(%\+?)$/.exec(text.trim());
      if (!m || bound(e) || parseFloat(getComputedStyle(e).fontSize) < 40) return;
      special.add(e);
      play.set(e, () => {
        const start = performance.now(), end = Number(m[1]);
        const step = (now: number) => { const k = Math.min(1, (now - start) / 1300); e.textContent = k < 1 ? Math.round(end * (1 - (1 - k) ** 4)) + m[2] : text; if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
    });

    // Everything else rises; cards also grow a little.
    const taken = new Set<Element>();
    main.querySelectorAll<HTMLElement>("p,h3,li,tr,form,input,a,[style*='border-radius']").forEach((e) => {
      if (special.has(e) || bound(e) || e.closest(".art,svg,h1,h2")) return;
      for (let p = e.parentElement; p && p !== main; p = p.parentElement) if (taken.has(p) || special.has(p)) return;
      taken.add(e);
      const card = parseFloat(getComputedStyle(e).borderTopLeftRadius) > 12;
      play.set(e, () => {
        const i = Math.min(6, [...(e.parentElement?.children ?? [])].indexOf(e));
        e.animate({ opacity: [0, 1], translate: [card ? "0 70px" : "0 28px", "0 0"], scale: [card ? ".92" : "1", "1"] }, { duration: card ? 900 : 700, delay: i * 80, easing: OUT, fill: "backwards" });
      });
    });

    // The picture beside the title draws itself, then drifts with the scroll and the pointer.
    const art = main.querySelector<SVGSVGElement>(".art svg");
    if (art) {
      const shapes = [...art.querySelectorAll<SVGElement>("path,line,circle,rect,text")];
      play.set(art, () => shapes.forEach((e, i) => {
        const timing = { duration: 900, delay: 200 + (i * 900) / shapes.length, easing: SPRING, fill: "backwards" as const };
        if (e.tagName === "text") return void e.animate({ opacity: [0, 1] }, { ...timing, delay: timing.delay + 350, easing: "ease" });
        const line = e.getAttribute("stroke") && !e.getAttribute("stroke-dasharray") && (e.tagName === "path" || e.tagName === "line");
        if (line) {
          e.setAttribute("pathLength", "1");
          e.animate({ strokeDasharray: ["1 1", "1 1"], strokeDashoffset: ["1", "0"], opacity: [0, 1, 1] }, { ...timing, easing: OUT }).onfinish = () => e.removeAttribute("pathLength");
        } else {
          e.style.transformBox = "fill-box"; e.style.transformOrigin = "center";
          e.animate({ scale: ["0", "1"] }, timing);
        }
      }));
    }
    let px = 0, py = 0;
    const drift = () => { if (art) art.style.translate = `${px * -16}px ${py * -12 + scrollY * 0.14}px`; };
    const point = (e: PointerEvent) => { if (e.pointerType === "mouse") { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5; drift(); } };
    if (art) { art.style.transition = "translate .35s ease-out"; art.style.overflow = "visible"; addEventListener("scroll", drift, { passive: true }); addEventListener("pointermove", point, { passive: true }); }

    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); play.get(e.target)?.(); } }));
    play.forEach((_, e) => io.observe(e));
  }, []);
  return null;
}
