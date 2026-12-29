export default function Page() {
  return (
    <section className="container py-16">
      <p className="label">SYARAT DAN KETENTUAN / VERSI 1.0</p>
      <h1 className="h1">Syarat dan ketentuan</h1>
      {[
        "Batas layanan",
        "Proses manual",
        "Tanggung jawab pengguna",
        "Perubahan ketentuan",
      ].map((x) => (
        <div className="border-t border-line py-6 mt-8" key={x}>
          <h2 className="text-xl">{x}</h2>
          <p>XXXXX</p>
        </div>
      ))}
    </section>
  );
}
