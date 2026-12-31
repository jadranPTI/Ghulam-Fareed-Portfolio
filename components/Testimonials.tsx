"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import type { Testimonial } from "@/data/site";

/** A row of quotes that moves by itself. The list is drawn three times, so after the last quote the first one follows. */
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const [current, setCurrent] = useState(0);
  const n = items.length;
  const loops = n >= 3;

  const step = () => {
    const [a, b] = track.current!.children as unknown as HTMLElement[];
    return b.offsetLeft - a.offsetLeft;
  };
  const go = (index: number) => track.current!.scrollTo({ left: index * step(), behavior: "smooth" });

  useEffect(() => {
    const el = track.current;
    if (!loops || !el) return;
    let settle: ReturnType<typeof setTimeout>;
    const index = () => Math.round(el.scrollLeft / step());
    el.scrollLeft = n * step();

    const onScroll = () => {
      setCurrent(index() % n);
      clearTimeout(settle);
      // Once it stops, return to the same quote in the middle copy, so it never runs out.
      settle = setTimeout(() => {
        const i = index();
        if (i < n || i >= 2 * n) el.scrollLeft = (n + (i % n)) * step();
      }, 150);
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = still ? undefined : setInterval(() => {
      if (!paused.current && !document.hidden) go(index() + 1);
    }, 4000);
    return () => {
      el.removeEventListener("scroll", onScroll);
      clearTimeout(settle);
      clearInterval(timer);
    };
  }, [loops, n]);

  const pause = (on: boolean) => () => { paused.current = on; };

  return (
    <div
      className="quotes"
      onPointerEnter={pause(true)}
      onPointerLeave={pause(false)}
      onFocus={pause(true)}
      onBlur={pause(false)}
    >
      <ul className={loops ? "quotes-track" : "quotes-track few"} ref={track}>
        {(loops ? [0, 1, 2] : [1]).flatMap((copy) => items.map((t, i) => (
          <li key={`${copy}-${i}`} className={i % 2 ? "quote tilt" : "quote"} aria-hidden={copy !== 1 || undefined}>
            <figure>
              <span className="quote-face"><Icon name="user" size={34} /></span>
              <figcaption><strong>{t.name}</strong><small>{t.role}</small></figcaption>
              <Icon name="quote" size={26} />
              <blockquote>{t.quote}</blockquote>
            </figure>
          </li>
        )))}
      </ul>
      {loops && (
        <div className="quotes-dots">
          {items.map((t, i) => (
            <button key={i} type="button" aria-label={`Show testimonial ${i + 1}`} aria-current={i === current || undefined} onClick={() => go(n + i)} />
          ))}
        </div>
      )}
    </div>
  );
}
