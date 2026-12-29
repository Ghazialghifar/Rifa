export type PublicService = {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  format: string;
  duration_minutes: number | null;
  price_amount: number | null;
  currency: string | null;
  price_unit: string;
  platform: string;
  location: string;
  notes: string;
};

export const serviceLabels = {
  duration: "Durasi",
  format: "Format",
  location: "Lokasi",
  platform: "Platform",
  price: "Harga",
} as const;

export const serviceFallback = "Informasi akan dikonfirmasi";
