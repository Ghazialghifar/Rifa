import { getServices } from "@/lib/services";
import { ServiceList } from "@/components/service-list";
export default async function Page() {
  return (
    <section className="container py-16 md:py-24">
      <p className="label">LAYANAN</p>
      <h1 className="h1 mb-6">Katalog layanan</h1>
      <p className="mb-16 max-w-2xl">
        Informasi jadwal, format, lokasi, dan biaya akan dikonfirmasi sebelum layanan disepakati.
      </p>
      <ServiceList services={await getServices()} />
    </section>
  );
}
