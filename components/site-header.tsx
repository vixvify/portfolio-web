"use client";

import Link from "next/link";
import { useState } from "react";
import { PixelMark } from "./pixel-mark";

const sections = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Live preview", href: "#live-preview" },
  { label: "Toolkit", href: "#stack" },
  { label: "Experience", href: "#experience" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === "Escape") setOpen(false);
    }}>
      <div className="atlas-body header-inner">
        <a href="#top" aria-label="Vixvify home" className="brand" onClick={() => setOpen(false)}>
          <PixelMark name="cat" />
        </a>
        <nav id="main-links" aria-label="Main navigation" className="site-navigation" data-open={open}>
          {sections.map(({ label, href }) => (
            <a key={href} href={href} className="nav-link" onClick={() => setOpen(false)}>{label}</a>
          ))}
          <Link className="nav-link" href="/projects">All projects</Link>
        </nav>
        <a href="#contact" className="header-contact" onClick={() => setOpen(false)}>
          Let&apos;s talk <span aria-hidden="true">↗︎</span>
        </a>
        <button type="button" aria-expanded={open} aria-controls="main-links"
          aria-label={open ? "Close menu" : "Open menu"} className="menu-toggle"
          onClick={() => setOpen(!open)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
