import Link from "next/link";
const links = [
  ["/dashboard", "Ringkasan"],
  ["/dashboard/permintaan", "Permintaan"],
  ["/dashboard/layanan", "Layanan"],
  ["/dashboard/staf", "Staf"],
  ["/dashboard/pengaturan", "Pengaturan"],
];
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container grid min-h-[70vh] gap-8 py-10 md:grid-cols-[220px_1fr]">
      <aside className="panel h-fit p-5">
        <p className="label">DASHBOARD / AREA STAF</p>
        <nav className="grid gap-1">
          {links.map(([href, label]) => (
            <Link className="border-b border-line py-3" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 rounded-[18px] border border-line bg-white/50 p-5 sm:p-8">{children}</main>
    </div>
  );
}
