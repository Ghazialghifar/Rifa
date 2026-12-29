import { notFound } from "next/navigation";
import Link from "next/link";
import { getService } from "@/lib/services";
import { money } from "@/lib/utils";
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) notFound();
  return (
    <section className="container py-16">
      <p className="label">LAYANAN / {s.name}</p>
      <h1 className="h1">{s.name}</h1>
      <p className="my-10 max-w-2xl text-lg">{s.full_description}</p>
      <dl className="max-w-2xl border-t border-line">
        {[
          ["Format", s.format],
          ["Durasi", s.duration_minutes ? `${s.duration_minutes} menit` : "Durasi akan dikonfirmasi"],
          ["Harga", money(s.price_amount, s.currency)],
          ["Platform", s.platform],
          ["Lokasi", s.location],
          ["Catatan", s.notes],
        ].map(([k, v]) => (
          <div className="grid grid-cols-2 border-b border-line py-4" key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <Link
        className="mt-10 inline-block bg-moss px-5 py-3 text-white"
        href={`/konsultasi?service=${s.slug}`}
      >
        Pilih layanan →
      </Link>
    </section>
  );
}
