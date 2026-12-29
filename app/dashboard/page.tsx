export default function Page() {
  return (
    <>
      <p className="label">RINGKASAN</p>
      <h1 className="h1 mb-10">Permintaan konsultasi</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Baru", "Terjadwal", "Selesai"].map((x) => (
          <div className="border border-line bg-white p-6" key={x}>
            <p>{x}</p>
            <strong className="text-4xl">0</strong>
          </div>
        ))}
      </div>
    </>
  );
}
