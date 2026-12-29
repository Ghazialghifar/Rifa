import type { PublicService } from "@/config/services";
import { createClient } from "@/lib/supabase/server";

export const demoServices: PublicService[] = [
  {
    id: "00000000-0000-4000-8000-000000000001",
    name: "Layanan konsultasi (prototype)",
    slug: "prototype-service",
    short_description: "Informasi layanan sedang disiapkan dan belum merupakan penawaran final.",
    full_description: "Halaman ini menunjukkan alur informasi layanan. Bentuk layanan, kecocokan kebutuhan, dan ketentuan operasional akan dikonfirmasi sebelum penjadwalan.",
    format: "Format akan dikonfirmasi",
    duration_minutes: null,
    price_amount: null,
    currency: null,
    price_unit: "ketentuan menyusul",
    platform: "Platform akan dikonfirmasi",
    location: "Lokasi akan dikonfirmasi",
    notes: "Informasi belum final.",
  },
];

export async function getServices(): Promise<PublicService[]> {
  const db = await createClient();
  if (!db) return demoServices;

  const { data, error } = await db
    .from("services")
    .select(
      "id,name,slug,short_description,full_description,format,duration_minutes,price_amount,currency,price_unit,platform,location,notes",
    )
    .eq("is_active", true)
    .order("display_order");

  return error ? demoServices : (data as PublicService[]);
}

export async function getService(slug: string) {
  return (await getServices()).find((service) => service.slug === slug) ?? null;
}
