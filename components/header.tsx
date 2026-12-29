"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
const links = [
  ["/profil", "Profil"],
  ["/area-pendampingan", "Area"],
  ["/layanan", "Layanan"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="border-b border-line">
      <div className="container flex min-h-20 items-center justify-between">
        <Link href="/" className="font-serif text-xl">
          {siteConfig.brandName}
        </Link>
        <button
          className="md:hidden"
          aria-label="Buka menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Utama"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-20 z-20 flex-col gap-5 border-b border-line bg-paper p-6 md:static md:flex md:flex-row md:items-center md:border-0 md:p-0`}
        >
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="bg-moss px-4 py-3 text-white" href="/konsultasi">
            Konsultasi →
          </Link>
        </nav>
      </div>
    </header>
  );
}
