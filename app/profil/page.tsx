import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
export default function Page() {
  return (
    <section className="container py-16 md:py-24">
      <p className="label">PROFIL</p>
      <div className="grid gap-12 md:grid-cols-2">
        <Image
          src={siteConfig.photoUrl}
          alt="Placeholder foto profil"
          width={640}
          height={800}
          className="rounded-[26px]"
        />
        <div>
          <h1 className="h1">{siteConfig.psychologistName}</h1>
          <p>{siteConfig.psychologistTitle}</p>
          <blockquote className="my-10 border-l-2 border-clay pl-6 font-serif text-3xl">“{siteConfig.profileQuote}”</blockquote>
          <p>{siteConfig.intro}</p>
          <Link
            href="/konsultasi"
            className="mt-8 inline-block bg-moss px-5 py-3 text-white"
          >
            Mulai konsultasi →
          </Link>
        </div>
      </div>
      {[
        "Pendidikan",
        "Pengalaman",
        "Nilai profesional",
        "Pendekatan",
        "Area kompetensi",
        "Kerahasiaan",
      ].map((x) => (
        <div className="grid border-t border-line py-7 md:grid-cols-3" key={x}>
          <h2>{x}</h2>
          <p className="md:col-span-2 text-ink/70">Informasi ini akan diperbarui setelah data profesional dikonfirmasi.</p>
        </div>
      ))}
    </section>
  );
}
