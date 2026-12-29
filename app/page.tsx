import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/services";
import { ServiceList } from "@/components/service-list";

export default async function Home() {
  const services = await getServices();
  return <>
    <section className="container grid min-h-[82vh] items-center gap-12 py-14 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
      <div className="relative z-10"><span className="eyebrow">Praktik pribadi psikolog</span><h1 className="display mt-8">{siteConfig.tagline}</h1><p className="my-8 max-w-xl text-lg text-ink/70">{siteConfig.intro}</p><div className="flex flex-wrap gap-3"><Link className="btn btn-primary" href="/konsultasi">Ajukan konsultasi <ArrowRight size={17}/></Link><Link className="btn btn-secondary" href="/profil">Kenal lebih dekat</Link></div></div>
      <div className="relative mx-auto w-full max-w-[430px] pb-8 lg:translate-y-8"><div className="absolute -left-7 -top-7 hidden h-32 w-28 border border-rose md:block"/><div className="relative min-h-[500px] overflow-hidden rounded-[20px] bg-plum p-8 text-paper shadow-[0_24px_70px_rgba(75,37,59,.16)] sm:p-10"><div className="flex items-start justify-between"><span className="text-xs font-bold uppercase tracking-[.16em] text-paper/65">Psikolog Rifa</span><span className="monogram size-14 rounded-full text-2xl" aria-hidden="true">R</span></div><div className="absolute inset-x-8 bottom-9 sm:inset-x-10"><Quote className="mb-6 text-rose" size={34}/><p className="font-serif text-3xl leading-tight sm:text-4xl">“{siteConfig.profileQuote}”</p><p className="mt-7 border-t border-paper/20 pt-5 text-sm text-paper/65">Foto dan profil profesional akan ditambahkan setelah informasinya tersedia.</p></div></div><div className="absolute -bottom-1 -right-4 bg-sage px-5 py-4 text-sm text-plum shadow-sm">Ruang informasi pribadi Rifa</div></div>
    </section>

    <section className="soft-section section"><div className="container grid gap-10 md:grid-cols-[.7fr_1.3fr]"><div><p className="label">Cara memulai</p><p className="max-w-xs text-sm text-ink/60">Anda tidak perlu menyiapkan cerita yang sempurna sebelum menghubungi Rifa.</p></div><div><h2 className="h2 max-w-3xl">{siteConfig.approach}</h2><Link href="/profil" className="mt-8 inline-flex items-center gap-2 font-semibold text-berry underline">Tentang Rifa dan prosesnya <ArrowRight size={16}/></Link></div></div></section>

    <section className="section"><div className="container"><div className="mb-12 max-w-2xl"><p className="label">Alur awal</p><h2 className="h2">Mulai dengan ritme yang terasa nyaman.</h2></div><div className="grid gap-5 md:grid-cols-3">{siteConfig.practiceAreas.map((a,i)=><article key={a.id} className={`panel p-7 md:p-8 ${i===1?"md:translate-y-8":""}`}><span className="font-serif text-2xl text-rose">0{a.id}</span><h3 className="mt-10 font-serif text-2xl text-plum">{a.title}</h3><p className="mt-3 text-ink/68">{a.description}</p><ul className="mt-6 space-y-3">{a.points.map(p=><li className="flex gap-2 text-sm" key={p}><Check className="mt-1 shrink-0 text-moss" size={15}/>{p}</li>)}</ul></article>)}</div></div></section>

    <section className="section bg-plum text-paper"><div className="container"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="label !text-rose">Informasi layanan</p><h2 className="h2 max-w-2xl">Lihat informasi sebelum mengirim permintaan.</h2></div><Link href="/layanan" className="font-semibold underline">Lihat seluruh informasi</Link></div><ServiceList services={services} dark/></div></section>

    <section className="section"><div className="container grid gap-10 border-y border-line py-12 md:grid-cols-[.8fr_1.2fr]"><div><p className="label">Selanjutnya</p><h2 className="h2">Satu langkah pada satu waktu.</h2></div><ol className="space-y-0">{[["01","Isi formulir dengan nyaman"],["02","Tinjau informasi yang dikirim"],["03","Koordinasikan jadwal"]].map(([n,t])=><li className="flex gap-5 border-b border-line py-6 first:pt-0 last:border-0 last:pb-0" key={n}><span className="font-serif text-xl text-berry">{n}</span><div><h3 className="text-lg font-semibold text-plum">{t}</h3><p className="text-ink/60">Rincian operasional dikonfirmasi sebelum sesi disepakati.</p></div></li>)}</ol></div></section>
  </>;
}
