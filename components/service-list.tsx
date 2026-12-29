import Link from "next/link";
import type { PublicService } from "@/config/services";
import { money } from "@/lib/utils";
export function ServiceList({ services, dark = false }: { services: PublicService[]; dark?: boolean }) {
  return <div className={`border-t ${dark?"border-paper/25":"border-line"}`}>{services.map((s,i)=><article key={s.id} className={`grid gap-5 border-b py-7 md:grid-cols-[60px_1.3fr_1fr_auto] md:items-start ${dark?"border-paper/25":"border-line"}`}><span className={`font-serif text-xl italic ${dark?"text-[#ef9b80]":"text-clay"}`}>{String(i+1).padStart(2,"0")}</span><div><h3 className="font-serif text-3xl">{s.name}</h3><p className={`mt-2 max-w-md text-sm ${dark?"text-paper/65":"text-ink/65"}`}>{s.short_description}</p></div><div className={`text-sm ${dark?"text-paper/70":"text-ink/65"}`}><p>{s.format} · {s.duration_minutes?`${s.duration_minutes} menit`:"Durasi dikonfirmasi"}</p><p className="mt-1">{money(s.price_amount,s.currency)} / {s.price_unit}</p></div><Link className="w-fit border-b border-current text-sm font-semibold" href={`/layanan/${s.slug}`}>Rincian ↗</Link></article>)}</div>;
}
