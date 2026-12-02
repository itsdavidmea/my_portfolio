"use client";

import { useEffect } from "react";

/**
 * All scroll animation lives here. Native scrolling only: nothing intercepts wheel or touch.
 * Effects are driven by IntersectionObserver and passive scroll reads, and are skipped
 * entirely when the user prefers reduced motion (the boot script only adds .motion otherwise).
 */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("hydrated");
    const motion = root.classList.contains("motion");
    const cleanups: (() => void)[] = [];

    // 1. reveal on enter (.rv and .disp headings)
    const revealIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            revealIO.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );
    document.querySelectorAll(".rv, .disp").forEach((el) => revealIO.observe(el));
    cleanups.push(() => revealIO.disconnect());

    // 2. count-up stats
    const fmt = (n: number, dec: number) => n.toFixed(dec);
    const countIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          countIO.unobserve(el);
          const to = parseFloat(el.dataset.count ?? "0");
          const dec = parseInt(el.dataset.dec ?? "0", 10);
          if (!motion) return;
          const t0 = performance.now();
          const dur = 1400;
          const tick = (now: number) => {
            const p = Math.min((now - t0) / dur, 1);
            const e = 1 - Math.pow(1 - p, 4);
            el.textContent = fmt(to * e, dec);
            if (p < 1) requestAnimationFrame(tick);
          };
          el.textContent = fmt(0, dec);
          requestAnimationFrame(tick);
        }),
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => countIO.observe(el));
    cleanups.push(() => countIO.disconnect());

    // 3. case-study counter ("01 / 03")
    const cases = Array.from(document.querySelectorAll<HTMLElement>("article.case"));
    const num = document.getElementById("case-n");
    const name = document.getElementById("case-name");
    const prog = document.getElementById("case-prog");
    const caseIO = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const i = cases.indexOf(en.target as HTMLElement);
          if (num) num.textContent = String(i + 1).padStart(2, "0");
          if (name) name.textContent = (en.target as HTMLElement).dataset.name ?? "";
          prog?.style.setProperty("--p", String((i + 1) / cases.length));
        }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    cases.forEach((c) => caseIO.observe(c));
    cleanups.push(() => caseIO.disconnect());

    if (motion) {
      // 4. statement words light up as the paragraph scrolls through the viewport
      const say = document.getElementById("say");
      const words = say ? Array.from(say.querySelectorAll<HTMLElement>(".w")) : [];
      const hero = document.getElementById("hero");
      let ticking = false;
      let heroVisible = true;
      const heroIO = new IntersectionObserver(([en]) => (heroVisible = en.isIntersecting));
      if (hero) heroIO.observe(hero);
      cleanups.push(() => heroIO.disconnect());
      if (say) say.classList.add("armed");

      const update = () => {
        ticking = false;
        const vh = window.innerHeight;
        if (say && words.length) {
          const r = say.getBoundingClientRect();
          // 0 when the paragraph top hits 85% of the viewport, 1 when its bottom reaches 45%
          const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4);
          const lit = Math.round(Math.max(0, Math.min(1, p)) * words.length);
          words.forEach((w, i) => w.classList.toggle("on", i < lit));
        }
        if (hero && heroVisible) hero.style.setProperty("--sy", String(Math.min(window.scrollY, vh)));
      };
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      });
    }

    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
