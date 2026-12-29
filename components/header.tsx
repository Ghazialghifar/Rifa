"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
const links=[["/profil","Tentang"],["/area-pendampingan","Proses"],["/layanan","Layanan"]];
export function Header(){
  const [open,setOpen]=useState(false);
  useEffect(()=>{const close=()=>setOpen(false); window.addEventListener("resize",close); return()=>window.removeEventListener("resize",close)},[]);
  return <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm"><div className="container flex min-h-24 items-center justify-between border-b border-line gap-4">
    <Link href="/" onClick={()=>setOpen(false)} aria-label="Rifa Psikolog, beranda" className="group leading-none"><strong className="block font-serif text-[2rem] font-normal tracking-[-.06em] text-plum">rifa<span className="text-clay">.</span></strong><small className="ml-0.5 text-[9px] uppercase tracking-[.24em] text-ink/60">psikolog</small></Link>
    <button className="grid size-10 place-items-center md:hidden" aria-label={open?"Tutup menu":"Buka menu"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X size={20}/>:<Menu size={20}/>}</button>
    <nav aria-label="Utama" className={`${open?"grid":"hidden"} absolute right-4 top-[5.5rem] w-[min(270px,calc(100%-2rem))] border border-line bg-paper p-5 shadow-[0_14px_35px_rgba(20,30,26,.12)] md:static md:flex md:w-auto md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
      {links.map(([href,label])=><Link className="border-b border-line py-3 text-sm hover:italic md:border-0 md:py-2 md:hover:underline" key={href} href={href} onClick={()=>setOpen(false)}>{label}</Link>)}
      <Link className="mt-2 border-b border-plum py-3 text-sm font-semibold text-plum md:mt-0 md:py-1" href="/konsultasi" onClick={()=>setOpen(false)}>Ajukan konsultasi ↗</Link>
    </nav>
  </div></header>;
}
