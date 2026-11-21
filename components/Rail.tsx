/** Fixed identity column. Nav tracks the section in view; clicks scroll the right column. */

"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { ContactIcons } from "./ContactIcons";

const links = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
];

export function Rail() {
  const [active, setActive] = useState(links[0].id);
  // While a click is scrolling, ignore the spy. Otherwise the highlight
  // hops through every section the page passes, and the marker bar shoves the label.
  const lock = useRef<string | null>(null);
  const moved = useRef(false);
  const markRef = useRef<() => void>(() => {});

  useEffect(() => {
    let idle = 0;
    const mark = () => {
      if (lock.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(links[links.length - 1].id);
        return;
      }
      // About is short. A probe a third of the way down already sits inside
      // Education, so the nav highlighted Education while the page was on About.
      const line = 120;
      let current = links[0].id;
      for (const link of links) {
        const node = document.getElementById(link.id);
        if (node && node.getBoundingClientRect().top <= line) current = link.id;
      }
      setActive(current);
    };
    const release = () => {
      if (!lock.current) return;
      lock.current = null;
      mark();
    };
    const onScroll = () => {
      if (!lock.current) {
        mark();
        return;
      }
      moved.current = true;
      window.clearTimeout(idle);
      idle = window.setTimeout(release, 150);
    };
    markRef.current = mark;
    mark();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", release);
    window.addEventListener("resize", mark);
    return () => {
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", release);
      window.removeEventListener("resize", mark);
    };
  }, []);

  const choose = (id: string) => {
    lock.current = id;
    moved.current = false;
    setActive(id);
    window.setTimeout(() => {
      if (lock.current === id && !moved.current) lock.current = null;
    }, 120);
  };

  return (
    <header className="rail">
      <div>
        <h1>{profile.name}</h1>
        <p className="rail-role">{profile.role}</p>
        <p className="rail-permit">{profile.permit}</p>
      </div>
      <nav className="nav" aria-label="Sections">
        {links.map((link) => (
          <a
            key={link.id}
            className={active === link.id ? "nav-link is-active" : "nav-link"}
            href={`#${link.id}`}
            aria-current={active === link.id ? "location" : undefined}
            onClick={() => choose(link.id)}
          >
            {link.label}
          </a>
        ))}
        <a
          className="rail-resume"
          href={profile.resumePdf}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open resume (PDF)"
        >
          Resume
          <svg
            className="rail-resume-icon"
            viewBox="0 0 24 24"
            width="12"
            height="12"
            aria-hidden="true"
            focusable="false"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </a>
      </nav>
      <div className="rail-meta">
        <p className="rail-place">{profile.location}</p>
        <ContactIcons />
      </div>
    </header>
  );
}
