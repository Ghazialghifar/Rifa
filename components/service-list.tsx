import Link from "next/link";
import type { PublicService } from "@/config/services";
import { money } from "@/lib/utils";
export function ServiceList({ services, dark = false }: { services: PublicService[]; dark?: boolean }) {
  return <div className="mt-12 space-y-4">{services.map((s,i)=><article key={s.id} className={`grid gap-5 rounded-[3px_3px_22px_3px] p-6 md:grid-cols-[52px_1.3fr_.8fr_auto] md:items-center ${dark?"bg-white/8 text-paper":"bg-paper text-ink"}`}><span className="font-serif text-xl italic text-clay">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-serif text-2xl font-normal">{s.name}</h3><p className={`mt-2 max-w-md text-sm ${dark?"text-paper/70":"text-ink/65"}`}>{s.short_description}</p></div><div className={`text-sm ${dark?"text-paper/75":"text-ink/65"}`}><p>{s.format} · {s.duration_minutes?`${s.duration_minutes} menit`:"Durasi dikonfirmasi"}</p><p className="mt-1">{money(s.price_amount,s.currency)} / {s.price_unit}</p></div><Link className="w-fit border-b border-clay text-sm font-semibold" href={`/layanan/${s.slug}`}>Rincian ↗</Link></article>)}</div>;
}
