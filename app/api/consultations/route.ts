import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import { createClient } from "@/lib/supabase/server";
import { whatsappUrl } from "@/lib/utils";
import { consultationSchema } from "@/lib/validations/consultation";

type SubmissionResult = {
  registration_number: string;
  service_name: string;
  price_amount: number | null;
  currency: string | null;
  price_unit: string | null;
};

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const rate = checkRateLimit(ip);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Terlalu banyak percobaan. Coba lagi dalam ${rate.retryAfter} detik.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfter) },
      },
    );
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload tidak valid" }, { status: 400 });
  }

  const parsed = consultationSchema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Data tidak valid",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const input = parsed.data;
  if (input.honeypot) {
    return NextResponse.json({ error: "Data tidak valid" }, { status: 400 });
  }

  const db = await createClient();
  if (!db) {
    return NextResponse.json(
      { error: "Layanan penyimpanan belum dikonfigurasi." },
      { status: 503 },
    );
  }

  const { data, error } = await db.rpc("submit_consultation", {
    payload: input,
  });

  if (error || !data) {
    console.error("consultation.submit_failed", { code: error?.code });
    return NextResponse.json(
      { error: "Formulir belum dapat disimpan. Silakan coba lagi." },
      { status: 500 },
    );
  }

  const result = data as SubmissionResult;
  const price =
    result.price_amount === null
      ? "Tarif akan dikonfirmasi"
      : `${result.price_amount} ${result.currency ?? ""}`.trim();
  const message = [
    `Halo, saya ${input.fullName}.`,
    `Nomor pendaftaran: ${result.registration_number}.`,
    `Layanan: ${result.service_name}.`,
    `Harga: ${price} / ${result.price_unit ?? "Tarif akan dikonfirmasi"}.`,
    `Preferensi waktu: ${input.generalAvailability}.`,
    input.inPersonArea ? `Area: ${input.inPersonArea}.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  const targetNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

  return NextResponse.json(
    {
      registrationNumber: result.registration_number,
      whatsappUrl: targetNumber ? whatsappUrl(targetNumber, message) : null,
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
