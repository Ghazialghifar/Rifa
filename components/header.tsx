"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  ["/#tentang", "Tentang", "tentang"],
  ["/#proses", "Proses", "proses"],
  ["/#layanan", "Layanan", "layanan"],
  ["/#faq", "FAQ", "faq"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const close = () => setOpen(false);
    const updateProgress = () => {
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? Math.min(100, (window.scrollY / available) * 100) : 0);
    };
    window.addEventListener("resize", close);
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    const sections = links
      .map(([, , id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-28% 0px -58%", threshold: [0, 0.15, 0.4] },
    );
    sections.forEach((section) => observer.observe(section));

    return () => {
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", updateProgress);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="site-header">
      <div className="tide-progress" aria-hidden="true"><span style={{ width: `${progress}%` }} /></div>
      <div className="container header-shell">
        <Link href="/" onClick={() => setOpen(false)} aria-label="Rifa Psikolog, beranda" className="brand-mark">
          <strong>rifa<span>.</span></strong><small>psikolog</small>
        </Link>
        <button className="menu-toggle" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>{open ? <X size={19} /> : <Menu size={19} />}</button>
        <nav id="primary-navigation" aria-label="Utama" className={`primary-nav ${open ? "is-open" : ""}`}>
          {links.map(([href, label, id]) => <Link className="nav-link" aria-current={activeSection === id ? "location" : undefined} key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="header-cta" href="/konsultasi" onClick={() => setOpen(false)}>Ajukan konsultasi <span aria-hidden="true">↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
