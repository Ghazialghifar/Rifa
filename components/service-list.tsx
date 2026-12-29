import Link from "next/link";
import type { PublicService } from "@/config/services";
import { money } from "@/lib/utils";
export function ServiceList({ services }: { services: PublicService[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {services.map((s) => (
        <article
          key={s.id}
          className="panel flex min-w-0 flex-col gap-4 p-6 transition-transform hover:-translate-y-1 md:p-8"
        >
          <div>
            <h3 className="font-serif text-2xl">{s.name}</h3>
            <p>{s.short_description}</p>
          </div>
          <p>
            {s.format} · {s.duration_minutes ? `${s.duration_minutes} menit` : "Durasi akan dikonfirmasi"}
          </p>
          <p>
            {money(s.price_amount, s.currency)} / {s.price_unit}
          </p>
          <Link className="mt-auto font-semibold underline" href={`/layanan/${s.slug}`}>
            Lihat →
          </Link>
        </article>
      ))}
    </div>
  );
}
