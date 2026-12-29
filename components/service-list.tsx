import Link from "next/link";
import type { PublicService } from "@/config/services";
import { money } from "@/lib/utils";
export function ServiceList({ services }: { services: PublicService[] }) {
  return (
    <div className="border-t border-line">
      {services.map((s) => (
        <article
          key={s.id}
          className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_180px_180px_auto] md:items-center"
        >
          <div>
            <h3 className="font-serif text-2xl">{s.name}</h3>
            <p>{s.short_description}</p>
          </div>
          <p>
            {s.format} / {s.duration_minutes ?? "XXXXX"}
          </p>
          <p>
            {money(s.price_amount, s.currency)} / {s.price_unit}
          </p>
          <Link className="underline" href={`/layanan/${s.slug}`}>
            Lihat →
          </Link>
        </article>
      ))}
    </div>
  );
}
