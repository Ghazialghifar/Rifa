# Prototype website psikolog

Implementasi Tahap 3 berdasarkan `docs/tahap-1-blueprint.md`.

## Menjalankan lokal

1. Salin `.env.example` menjadi `.env.local` dan isi kredensial Supabase.
2. Jalankan migration `supabase/migrations/20260101000000_initial.sql` pada project Supabase.
3. Jalankan `npm install`, lalu `npm run dev`.

## Validasi

- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`
- `npm run test:e2e`

Semua data profesional dan operasional yang belum diberikan tetap ditampilkan sebagai `XXXXX`. Seed layanan hanya untuk demonstrasi layout dan tidak mengklaim layanan nyata.

## Keamanan

Browser tidak menulis langsung ke tabel konsultasi. Endpoint server memvalidasi payload, honeypot, rate limit, dan menggunakan RPC transaksional dengan idempotency hash. Pesan WhatsApp hanya memuat data administratif dan tidak memuat jawaban intake. Rate limiter in-memory pada prototype harus diganti penyimpanan terdistribusi sebelum deployment multi-instance.
