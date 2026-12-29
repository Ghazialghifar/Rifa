const sections=[
 ["Batas layanan","Website ini memfasilitasi permintaan awal. Pengiriman formulir tidak otomatis membentuk hubungan layanan atau menjamin jadwal."],
 ["Proses manual","Jadwal, format, tarif, pembayaran, dan ketentuan lain harus dikonfirmasi sebelum layanan berjalan."],
 ["Tanggung jawab pengguna","Berikan informasi yang benar dan jangan gunakan website ini untuk keadaan darurat."],
 ["Perubahan ketentuan","Versi final dan tanggal berlaku akan ditampilkan setelah seluruh ketentuan operasional disetujui."],
];
export default function Page(){return <section className="container py-16 md:py-24"><p className="label">Syarat dan ketentuan / prototype</p><h1 className="h1 mb-6">Batas proses yang mudah dipahami.</h1><p className="mb-14 max-w-2xl text-ink/70">Rancangan ini belum menjadi ketentuan layanan final dan harus ditinjau sebelum publikasi.</p><div className="max-w-3xl">{sections.map(([x,p])=><section className="prose-section" key={x}><h2 className="mb-3 text-xl font-semibold">{x}</h2><p className="text-ink/70">{p}</p></section>)}</div></section>}
