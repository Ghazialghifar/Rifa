import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/services";
import { ServiceList } from "@/components/service-list";
export default async function Home() {
  const services = await getServices();
  return (
    <>
      <section className="container grid min-h-[75vh] items-center gap-12 py-16 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="label">01 / PRAKTIK PSIKOLOGI</p>
          <h1 className="display">{siteConfig.tagline}</h1>
          <p className="my-8 max-w-xl text-lg">{siteConfig.intro}</p>
          <div className="flex gap-5">
            <Link className="bg-moss px-5 py-3 text-white" href="/konsultasi">
              Mulai konsultasi →
            </Link>
            <Link className="py-3 underline" href="/layanan">
              Lihat layanan
            </Link>
          </div>
        </div>
        <figure>
          <Image
            src={siteConfig.photoUrl}
            alt="Placeholder foto profil"
            width={640}
            height={800}
            priority
            className="aspect-[4/5] w-full object-cover"
          />
          <figcaption className="mt-2 text-sm">
            {siteConfig.psychologistName} / {siteConfig.psychologistTitle}
          </figcaption>
        </figure>
      </section>
      <section className="section">
        <div className="container grid gap-8 md:grid-cols-3">
          <p className="label">02 / PENDEKATAN</p>
          <p className="h2 md:col-span-2">{siteConfig.approach}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="label">03 / AREA PENDAMPINGAN</p>
          {siteConfig.practiceAreas.map((a) => (
            <div
              key={a.id}
              className="grid border-t border-line py-5 md:grid-cols-3"
            >
              <span>0{a.id}</span>
              <h2 className="text-xl">{a.title}</h2>
              <p>{a.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="label">04 / LAYANAN</p>
          <ServiceList services={services} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <p className="label">05 / ALUR</p>
          <div className="grid gap-8 md:grid-cols-3">
            {["Isi formulir", "Lanjut ke WhatsApp", "Sepakati jadwal"].map(
              (x, i) => (
                <div key={x}>
                  <span>0{i + 1}</span>
                  <h2 className="mt-3 text-xl">{x}</h2>
                  <p>XXXXX</p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    </>
  );
}
