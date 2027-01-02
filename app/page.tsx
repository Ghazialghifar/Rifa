import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/services";
import { ServiceList } from "@/components/service-list";
import { TideNote } from "@/components/tide-note";

const needs = [
  ["Lorem ipsum dolor", "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."],
  ["Lorem ipsum dolor", "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."],
  ["Lorem ipsum dolor", "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."],
];

const flow = [
  ["01", "Isi formulir", "Pilih layanan lalu ceritakan kebutuhan dan ketersediaan waktu sebatas yang terasa nyaman."],
  ["02", "Konfirmasi WhatsApp", "Setelah formulir terkirim, rincian permintaan diteruskan melalui WhatsApp dengan aman."],
  ["03", "Sepakati jadwal", "Jadwal, format pertemuan, durasi, dan biaya dikonfirmasi sebelum sesi disepakati."],
  ["04", "Pembayaran manual", "Petunjuk pembayaran diberikan secara manual setelah jadwal dan informasi layanan sudah jelas."],
];

const faqs = [
  ["Apakah informasi profesional Rifa sudah lengkap?", "Belum. Rifa adalah psikolog dan situs ini adalah website pribadinya. Data pendidikan, pengalaman, area kompetensi, serta informasi praktik akan ditambahkan setelah dikonfirmasi."],
  ["Apakah mengisi formulir langsung berarti mendapat jadwal?", "Belum. Formulir adalah permintaan awal. Jadwal, kecocokan layanan, biaya, durasi, dan format perlu dikonfirmasi terlebih dahulu."],
  ["Apakah saya harus menceritakan semuanya?", "Tidak. Anda dapat memulai dari informasi yang terasa cukup untuk membantu memahami kebutuhan awal."],
  ["Apakah situs ini dapat digunakan saat darurat?", "Tidak. Situs dan formulir konsultasi tidak dipantau sebagai layanan darurat."],
];

export default async function Home() {
  const services = await getServices();
  return <>
    <section className="hero container">
      <div>
        <p className="eyebrow">Website pribadi Rifa · Psikolog</p>
        <h1 className="display">Lorem ipsum dolor <em>sit amet,</em> consectetur.</h1>
        <p className="hero-intro">{siteConfig.intro}</p>
        <div className="actions"><Link className="btn btn-primary" href="/konsultasi">Ajukan konsultasi <span>↗</span></Link><Link className="text-link" href="#layanan">Lihat layanan</Link></div>
      </div>
      <div className="hero-scene" aria-label="Ilustrasi abstrak garis pantai">
        <div className="coast-sun" aria-hidden="true" />
        <div className="portrait-placeholder"><span>R</span><p>Potret Rifa akan ditambahkan setelah tersedia.</p></div>
        <div className="tide-lines" aria-hidden="true"><i/><i/><i/></div>
        <aside className="portrait-note"><strong>Rifa</strong><span>Psikolog · praktik independen</span></aside>
      </div>
    </section>

    <section id="tentang" className="section scroll-mt-28"><div className="container about-layout">
      <div><p className="label">Tentang Rifa</p><h2 className="h2">Lorem ipsum <em>dolor sit.</em></h2></div>
      <div className="about-copy"><p className="lead">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p><div className="inset-note">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</div><Link className="text-link" href="/profil">Baca halaman profil</Link></div>
    </div></section>

    <div className="container"><TideNote /></div>

    <section id="proses" className="section process-section scroll-mt-28"><div className="container">
      <div className="section-heading"><p className="label">Pendekatan & proses</p><h2 className="h2">Lorem ipsum dolor sit amet consectetur.</h2><p>{siteConfig.approach}</p></div>
      <div className="process-path">{siteConfig.practiceAreas.map((item, i)=><article key={item.id} className="process-item"><span>0{item.id}</span><div><h3>{item.title}</h3><p>{item.description}</p></div>{i < siteConfig.practiceAreas.length-1 && <i aria-hidden="true"/>}</article>)}</div>
    </div></section>

    <section id="area" className="section scroll-mt-28"><div className="container needs-layout">
      <div className="needs-intro"><p className="label">Area kebutuhan</p><h2 className="h2">Lorem ipsum dolor sit amet.</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p></div>
      <div className="needs-list">{needs.map(([title, text], i)=><article key={i}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div></section>

    <section id="layanan" className="section services-section scroll-mt-28"><div className="container">
      <div className="section-heading split"><div><p className="label">Layanan</p><h2 className="h2">Informasi sebelum memilih.</h2></div><p>Daftar diambil dari katalog layanan. Harga, durasi, lokasi, atau format yang belum final akan ditandai untuk dikonfirmasi, bukan diperkirakan.</p></div>
      <ServiceList services={services}/><Link href="/layanan" className="text-link service-more">Lihat halaman layanan</Link>
    </div></section>

    <section id="alur" className="section scroll-mt-28"><div className="container flow-layout">
      <div className="flow-title"><p className="label">Alur konsultasi</p><h2 className="h2">Dari formulir hingga jadwal.</h2><p>Anda tetap memegang kendali sebelum jadwal dan pembayaran disepakati.</p></div>
      <ol className="flow-list">{flow.map(([n,title,text])=><li key={n}><span>{n}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </div></section>

    <section id="faq" className="section faq-section scroll-mt-28"><div className="container faq-layout"><div><p className="label">FAQ singkat</p><h2 className="h2">Sebelum Anda mengirim formulir.</h2></div><div>{faqs.map(([q,a], index)=><details key={`faq-${index}`}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>

    <section id="kontak" className="section contact-section scroll-mt-28"><div className="container contact-box"><div><p className="label">Mulai dari sini</p><h2 className="h2">Lorem ipsum dolor sit amet.</h2></div><div><p>Formulir membantu Rifa memahami kebutuhan awal Anda. Kontak WhatsApp digunakan setelah pengajuan sesuai alur yang tersedia.</p><div className="actions"><Link className="btn btn-primary" href="/konsultasi">Ajukan konsultasi <span>↗</span></Link><Link className="text-link" href="#layanan">Tinjau layanan</Link></div></div></div></section>

    <aside className="emergency-note"><div className="container"><strong>Situs ini bukan layanan darurat.</strong><p>Jika keselamatan Anda atau orang lain terancam, hubungi layanan darurat resmi di wilayah Anda.</p><Link href="/darurat">Baca informasi darurat ↗</Link></div></aside>
  </>;
}
