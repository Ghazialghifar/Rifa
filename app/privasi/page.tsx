const sections = [
  "Jenis data",
  "Tujuan pemrosesan",
  "Persetujuan",
  "Akses",
  "Retensi",
  "Hak pengguna",
  "Kontak",
];
export default function Page() {
  return (
    <section className="container py-16">
      <p className="label">KEBIJAKAN PRIVASI / VERSI 1.0</p>
      <h1 className="h1 mb-12">Kebijakan privasi</h1>
      {sections.map((x) => (
        <section className="border-t border-line py-6" key={x}>
          <h2 className="text-xl font-semibold">{x}</h2>
          <p>XXXXX</p>
        </section>
      ))}
    </section>
  );
}
