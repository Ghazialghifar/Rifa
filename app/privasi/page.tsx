const sections = [
  ["Data yang dikumpulkan", "Formulir meminta data identitas, kontak, preferensi jadwal, dan jawaban intake yang Anda isi secara sadar."],
  ["Tujuan pemrosesan", "Data digunakan untuk menerima permintaan, menilai kelengkapan administratif, dan mengoordinasikan tindak lanjut."],
  ["Persetujuan", "Pengiriman hanya dapat dilakukan setelah persetujuan yang tercantum pada formulir diberikan."],
  ["Akses", "Akses dibatasi berdasarkan peran. Staf administratif tidak mendapat akses ke informasi sensitif secara default."],
  ["Retensi", "Jangka waktu penyimpanan akan ditetapkan dalam kebijakan final sebelum layanan dipublikasikan."],
  ["Hak pengguna", "Mekanisme permintaan akses, koreksi, atau penghapusan data akan dicantumkan bersama kontak resmi."],
  ["Kontak", "Informasi kontak pengelola data akan diperbarui setelah dikonfirmasi."],
];
export default function Page(){return <section className="container py-16 md:py-24"><p className="label">Kebijakan privasi / prototype</p><h1 className="h1 mb-6">Privasi Anda perlu dijelaskan dengan terang.</h1><p className="mb-14 max-w-2xl text-ink/70">Dokumen ini adalah rancangan awal dan perlu ditinjau sebelum website digunakan secara operasional.</p><div className="max-w-3xl">{sections.map(([x,p])=><section className="prose-section" key={x}><h2 className="mb-3 text-xl font-semibold">{x}</h2><p className="text-ink/70">{p}</p></section>)}</div></section>}
