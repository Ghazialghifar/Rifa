import { siteConfig } from "@/config/site";
export default function Page() {
  return (
    <section className="container py-16 md:py-24">
      <p className="label">AREA PENDAMPINGAN</p>
      <h1 className="h1 mb-6 max-w-4xl">Memahami kebutuhan sebelum menentukan langkah.</h1><p className="mb-16 max-w-2xl text-lg text-ink/70">Bagian ini menjelaskan alur pendampingan secara umum. Cakupan profesional akan diperbarui setelah dikonfirmasi.</p>
      {siteConfig.practiceAreas.map((a) => (
        <article
          key={a.id}
          className="panel mb-5 grid gap-5 p-6 md:grid-cols-[80px_1fr_1.2fr] md:p-8"
        >
          <p>0{a.id}</p>
          <h2 className="h2">{a.title}</h2>
          <div>
            <p>{a.description}</p>
            <ul className="mt-4 list-disc pl-5">
              {a.points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
