export default function Page() {
  return (
    <>
      <p className="label">RINGKASAN</p>
      <h1 className="h1 mb-10">Permintaan konsultasi</h1>
      <div className="grid border-y border-line sm:grid-cols-3">
        {["Baru", "Terjadwal", "Selesai"].map((x, index) => (
          <div className={`py-6 sm:px-6 ${index ? "border-t border-line sm:border-l sm:border-t-0" : ""}`} key={x}>
            <p className="text-xs uppercase tracking-widest text-ink/55">{x}</p>
            <strong className="mt-6 block font-serif text-5xl font-normal text-plum">0</strong>
          </div>
        ))}
      </div>
    </>
  );
}
