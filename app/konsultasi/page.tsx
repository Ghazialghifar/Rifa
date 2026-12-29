import { getServices } from "@/lib/services";
import { ConsultationForm } from "@/components/consultation-form";
export default async function Page() {
  return (
    <section className="container py-16 md:py-24">
      <p className="label">KONSULTASI</p>
      <h1 className="h1 mb-5">Mulai permintaan konsultasi</h1>
      <p className="mb-12 max-w-2xl">
        Isi informasi sebatas yang nyaman. Jadwal dan pembayaran disepakati
        manual setelah formulir tersimpan.
      </p>
      <ConsultationForm services={await getServices()} />
    </section>
  );
}
