import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/services";
import { ServiceList } from "@/components/service-list";
export default async function Home() {
  const services = await getServices();
  return <>
    <section className="container grid min-h-[82vh] items-center gap-12 py-12 md:grid-cols-[1.12fr_.88fr] md:py-20">
      <div><span className="eyebrow">Ruang konsultasi psikologi</span><h1 className="display mt-7">{siteConfig.tagline}</h1><p className="my-8 max-w-2xl text-lg text-ink/75">{siteConfig.intro}</p><div className="flex flex-wrap gap-3"><Link className="btn btn-primary" href="/konsultasi">Ajukan konsultasi <ArrowRight size={17}/></Link><Link className="btn border border-line hover:bg-cream" href="/profil">Kenali ruang ini</Link></div></div>
      <figure className="relative mx-auto w-full max-w-md"><div className="absolute -inset-3 -z-10 translate-x-4 translate-y-4 rounded-[30px] bg-sage"/><Image src={siteConfig.photoUrl} alt="Foto profil akan diperbarui" width={640} height={800} priority className="aspect-[4/5] w-full rounded-[26px] object-cover"/><figcaption className="mt-4 flex items-center justify-between gap-3 text-sm"><span>{siteConfig.psychologistName}</span><span className="text-ink/60">Profil segera diperbarui</span></figcaption></figure>
    </section>
    <section className="section bg-cream"><div className="container grid gap-10 md:grid-cols-[.75fr_1.25fr]"><div><p className="label">Pendekatan</p><p className="max-w-xs text-sm text-ink/65">Anda tidak perlu sudah memiliki semua jawaban untuk memulai.</p></div><div><h2 className="h2">{siteConfig.approach}</h2><Link href="/profil" className="mt-7 inline-flex items-center gap-2 font-semibold underline">Tentang proses pendampingan <ArrowRight size={16}/></Link></div></div></section>
    <section className="section"><div className="container"><p className="label">Sebelum memulai</p><div className="grid gap-5 md:grid-cols-3">{siteConfig.practiceAreas.map(a=><article key={a.id} className="panel p-6 md:p-8"><span className="text-sm text-clay">0{a.id}</span><h2 className="mt-8 font-serif text-2xl">{a.title}</h2><p className="mt-3 text-ink/70">{a.description}</p><ul className="mt-6 space-y-3">{a.points.map(p=><li className="flex gap-2 text-sm" key={p}><Check className="mt-1 shrink-0 text-moss" size={15}/>{p}</li>)}</ul></article>)}</div></div></section>
    <section className="section bg-sage"><div className="container"><div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="label">Layanan</p><h2 className="h2">Pilih titik awal yang tersedia</h2></div><Link href="/layanan" className="font-semibold underline">Lihat seluruh informasi</Link></div><ServiceList services={services}/></div></section>
    <section className="section"><div className="container panel grid gap-10 overflow-hidden p-7 md:grid-cols-[.8fr_1.2fr] md:p-12"><div><p className="label">Alur sederhana</p><h2 className="h2">Mulai tanpa harus menyiapkan semuanya.</h2></div><ol className="space-y-7">{[["01","Isi formulir dengan nyaman"],["02","Tinjau informasi yang dikirim"],["03","Lanjutkan koordinasi jadwal"]].map(([n,t])=><li className="flex gap-5 border-b border-line pb-7 last:border-0 last:pb-0" key={n}><span className="text-clay">{n}</span><div><h3 className="text-lg font-semibold">{t}</h3><p className="text-ink/65">Rincian operasional akan dikonfirmasi sebelum sesi disepakati.</p></div></li>)}</ol></div></section>
  </>;
}
