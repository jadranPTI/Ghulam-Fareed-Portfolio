"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Ties the journey to the scroll position: the line fills, each number lights up as the line reaches it,
 * and the two sides slide in from the left and right (on a phone they rise instead). Scrolling back up plays it all in reverse.
 * Without JavaScript, or with reduced motion, everything is simply shown.
 */
export default function JourneyScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || motion.matches) return;

    const steps = [...el.querySelectorAll<HTMLElement>(".path > li")].map((li) => ({
      li,
      dot: li.querySelector<HTMLElement>(".path-dot")!,
      sides: [...li.querySelectorAll<HTMLElement>(":scope > .path-text, :scope > .path-box")],
    }));
    let filled = -1;
    let last = 0;
    let frame = 0;

    const draw = (now: number) => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const target = Math.min(Math.max(window.innerHeight * 0.55 - box.top, 0), box.height);
      // The line eases towards its target, so a mouse wheel looks as smooth as a trackpad.
      const gap = target - filled;
      const settled = filled < 0 || Math.abs(gap) < 0.5;
      filled = settled ? target : filled + gap * (1 - Math.exp(-Math.min(now - last, 50) / 110));
      last = now;

      el.style.setProperty("--fill-y", `${filled}px`);
      el.style.setProperty("--fill-part", String(filled / box.height));
      for (const { li, dot, sides } of steps) {
        const top = li.getBoundingClientRect().top;
        const mark = dot.getBoundingClientRect();
        const reached = mark.top + mark.height / 2 <= box.top + filled + 1;
        li.classList.toggle("active", reached);
        // Side by side, both enter when the line reaches the number, near the middle of the screen.
        // Stacked on a phone, each waits until its own top gets there.
        // offsetTop and offsetLeft ignore the entrance transform, so nothing flickers at the threshold.
        const stacked = sides[0].offsetLeft === sides[1].offsetLeft;
        for (const side of sides) side.classList.toggle("in", stacked ? top + side.offsetTop < window.innerHeight * 0.62 : reached);
      }
      if (!settled) frame = requestAnimationFrame(draw);
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };

    el.classList.add("live");
    draw(performance.now());
    window.addEventListener("scroll", wake, { passive: true });
    const resized = new ResizeObserver(wake);
    resized.observe(el);
    resized.observe(document.documentElement);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      resized.disconnect();
      el.classList.remove("live");
    };
  }, []);

  return (
    <div className="path-track" ref={root}>
      <span className="path-beam" aria-hidden="true" />
      <span className="path-head" aria-hidden="true" />
      {children}
    </div>
  );
}
