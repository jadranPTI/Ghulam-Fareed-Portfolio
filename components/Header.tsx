"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState("home");
  const home = usePathname() === "/";
  // A project page belongs to Projects. On the home page the pill follows the section on screen.
  const current = `/#${home ? section : "projects"}`;

  useEffect(() => {
    if (!home) return;
    const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
    const track = () => {
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const seen = atEnd ? sections.at(-1) : sections.findLast((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.4);
      setSection(seen?.id ?? "home");
    };
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [home]);

  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <div className="wrap header-row">
        <Link className="brand grad" href="/#home" aria-label="Ghulam Fareed, home" onClick={() => setOpen(false)}>
          Fareed&lt;/&gt;
        </Link>
        <nav id="nav" className={open ? "nav open" : "nav"} aria-label="Main">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} aria-current={href === current ? (home ? "location" : "page") : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </nav>
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
          </svg>
        </button>
      </div>
    </header>
  );
}
