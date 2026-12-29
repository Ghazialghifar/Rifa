import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
export function money(value: number | null, currency: string | null = "IDR") {
  if (value === null) return "Tarif akan dikonfirmasi";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: currency || "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
export function whatsappUrl(number: string, message: string) {
  const safe = number.replace(/\D/g, "");
  return safe
    ? `https://wa.me/${safe}?text=${encodeURIComponent(message)}`
    : "#";
}
