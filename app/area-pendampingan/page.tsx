import { siteConfig } from "@/config/site";
export default function Page() {
  return (
    <section className="container py-16">
      <p className="label">AREA PENDAMPINGAN</p>
      <h1 className="h1 mb-16">XXXXX</h1>
      {siteConfig.practiceAreas.map((a) => (
        <article
          key={a.id}
          className="grid gap-5 border-t border-line py-8 md:grid-cols-3"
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
