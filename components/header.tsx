"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
const links=[["/#tentang","Tentang"],["/#proses","Proses"],["/#layanan","Layanan"],["/#faq","FAQ"]];
export function Header(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{const close=()=>setOpen(false);window.addEventListener("resize",close);return()=>window.removeEventListener("resize",close)},[]);
  return <header className="sticky top-0 z-40 pt-3 pointer-events-none"><div className="container relative flex min-h-18 items-center justify-between gap-4 rounded-[3px_3px_18px_3px] bg-paper/97 px-5 shadow-[0_5px_18px_rgba(52,43,35,.07)] backdrop-blur-sm pointer-events-auto md:w-[min(1060px,calc(100%-80px))]">
    <Link href="/" onClick={()=>setOpen(false)} aria-label="Rifa Psikolog, beranda" className="group leading-none"><strong className="block font-serif text-[2rem] font-normal tracking-[-.06em] text-plum">rifa<span className="text-clay">.</span></strong><small className="ml-0.5 text-[8px] uppercase tracking-[.22em] text-ink/60">psikolog</small></Link>
    <button className="grid size-10 place-items-center md:hidden" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
    <nav aria-label="Utama" className={`${open?"grid":"hidden"} absolute right-0 top-[4.6rem] w-[min(260px,calc(100vw-2rem))] rounded-[3px_3px_16px_3px] border border-line bg-paper p-4 shadow-[0_10px_25px_rgba(52,43,35,.1)] md:static md:flex md:w-auto md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
      {links.map(([href,label])=><Link className="border-b border-line py-2.5 text-[13px] md:border-0 md:py-2 md:hover:underline" key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
      <Link className="mt-2 bg-plum px-4 py-2.5 text-[12px] font-semibold text-white rounded-[2px_2px_10px_2px] md:mt-0" href="/konsultasi" onClick={()=>setOpen(false)}>Ajukan konsultasi ↗</Link>
    </nav>
  </div></header>;
}
