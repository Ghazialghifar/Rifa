# Blueprint Tahap 1 — Website Pribadi Psikolog

Status: **menunggu persetujuan sebelum coding**  
Versi: 1.0

## Asumsi ruang lingkup

- Produk ini adalah prototype pitching yang tetap dirancang agar dapat dilanjutkan menjadi aplikasi produksi.
- Seluruh informasi profesional yang belum diterima memakai `XXXXX`; dokumen ini tidak mengasumsikan kompetensi, tarif, pendidikan, pengalaman, atau identitas psikolog.
- Jadwal, metode sesi final, lokasi final, dan pembayaran disepakati manual melalui WhatsApp.
- Tidak ada kalender booking otomatis.
- Klien tidak perlu membuat akun.
- Dashboard hanya untuk staf terautentikasi.
- Keluhan dan jawaban screening diperlakukan sebagai data sensitif.
- Harga layanan bersumber dari Supabase. `config/services.ts` hanya mendefinisikan tipe, label UI, dan fallback presentasi, bukan katalog harga aktif.

---

# 1. Sitemap

## Halaman publik

| Rute | Tujuan | Konten utama |
|---|---|---|
| `/` | Mengenalkan praktik dan mengarahkan pengunjung | Hero editorial, ringkasan pendekatan, area permasalahan, layanan unggulan dari database, alur konsultasi, FAQ, kontak, disclaimer darurat |
| `/profil` | Membantu calon klien mengenal psikolog | Foto placeholder, nama, gelar, quote, deskripsi, pendidikan, pengalaman, pendekatan, area kompetensi, nilai profesional, kerahasiaan, CTA |
| `/area-pendampingan` | Menjelaskan cakupan bantuan tanpa klaim fiktif | Daftar area berbasis konfigurasi dengan `title`, `description`, dan `points`; seluruh data awal `XXXXX` |
| `/layanan` | Menampilkan katalog layanan aktif | Daftar layanan dari Supabase, format, durasi, harga/fallback `XXXXX`, platform/lokasi, catatan, CTA |
| `/layanan/[slug]` | Menjelaskan satu layanan | Deskripsi lengkap, format, durasi, harga, platform/lokasi, catatan, CTA pilih layanan |
| `/konsultasi` | Menampung formulir multi-step | Pilih layanan, data diri, keluhan, persetujuan, review |
| `/konsultasi/berhasil/[registrationNumber]` | Konfirmasi dan handoff WhatsApp | Nomor pendaftaran, ringkasan non-sensitif, tombol WhatsApp, penjelasan langkah berikutnya |
| `/privasi` | Menjelaskan pemrosesan data | Jenis data, tujuan, dasar persetujuan, akses, retensi, hak pengguna, kontak `XXXXX` |
| `/syarat-ketentuan` | Ketentuan penggunaan dan layanan | Batas layanan, proses manual, tanggung jawab pengguna, perubahan ketentuan |
| `/kebijakan-pembatalan` | Menjelaskan pembatalan | Seluruh rincian kebijakan awal memakai `XXXXX` sampai disetujui psikolog |
| `/darurat` | Memberi arahan kondisi krisis | Disclaimer bahwa website bukan layanan darurat dan informasi bantuan resmi yang harus diverifikasi sebelum tayang |

## Authentication dan dashboard

| Rute | Akses | Tujuan |
|---|---|---|
| `/login` | Publik, khusus staf | Login Supabase Auth |
| `/dashboard` | Psikolog dan asisten | Ringkasan jumlah permintaan berdasarkan status, tanpa isi keluhan di kartu ringkasan |
| `/dashboard/permintaan` | Psikolog dan asisten | Daftar, pencarian, filter, dan pagination permintaan |
| `/dashboard/permintaan/[id]` | Berbasis role | Detail administrasi; bagian sensitif hanya untuk role yang memiliki izin |
| `/dashboard/layanan` | Psikolog; asisten bila diberi izin | Kelola katalog layanan |
| `/dashboard/staf` | Psikolog | Kelola role dan izin staf |
| `/dashboard/pengaturan` | Psikolog | Pengaturan operasional non-rahasia dan tautan kebijakan |

## API

| Endpoint | Akses | Fungsi |
|---|---|---|
| `GET /api/services` | Publik | Membaca layanan aktif dengan field publik saja |
| `POST /api/consultations` | Publik, dibatasi | Validasi, honeypot, rate limit, snapshot layanan, nomor pendaftaran, simpan transaksi |
| `GET /api/consultations/[id]` | Staf | Detail sesuai izin dan RLS |
| `PATCH /api/consultations/[id]` | Staf | Memperbarui status, pembayaran, jadwal, atau catatan sesuai izin |
| `GET/POST/PATCH /api/services/...` | Staf berizin | Pengelolaan katalog layanan |
| `GET/PATCH /api/staff/...` | Psikolog | Pengelolaan role dan izin |

Catatan: endpoint dashboard menggunakan Supabase server client dan tetap tunduk pada RLS. Service role hanya boleh digunakan di server untuk kebutuhan yang tidak dapat diselesaikan dengan sesi pengguna, dengan cakupan sekecil mungkin.

---

# 2. User flow

## A. Calon klien

1. Pengunjung membuka Beranda.
2. Pengunjung membaca profil singkat, pendekatan, area pendampingan, dan layanan.
3. Pengunjung memilih `Mulai Konsultasi` atau layanan tertentu.
4. Sistem membuka formulir tahap 1; layanan terpilih boleh dipraisi melalui ID/slug non-sensitif.
5. Pengunjung memilih layanan dan memberi preferensi format, area, waktu umum, serta catatan jadwal. Tidak ada slot kalender.
6. Pengunjung mengisi data diri.
7. Pengunjung menjawab pertanyaan keluhan sebatas yang nyaman.
8. Pengunjung mencentang setiap persetujuan secara aktif. Tidak ada checkbox tercentang secara default.
9. Sistem menampilkan review dengan harga snapshot dan seluruh jawaban pengguna.
10. Saat tombol kirim ditekan, server menjalankan validasi Zod, honeypot, dan rate limit.
11. Dalam satu transaksi logis, sistem membuat nomor pendaftaran unik, menyimpan permintaan, snapshot layanan/harga, data klien, jawaban sensitif, dan versi persetujuan.
12. Sistem mengembalikan data handoff non-sensitif dan URL WhatsApp.
13. Browser menuju halaman konfirmasi lalu mencoba membuka WhatsApp. Tombol manual tetap tersedia jika pembukaan otomatis diblokir.
14. Pesan WhatsApp hanya berisi nama, nomor pendaftaran, layanan, harga, preferensi waktu, dan lokasi bila relevan.
15. Psikolog meninjau keluhan di dashboard lalu menghubungi klien.
16. Jadwal, metode/lokasi final, dan pembayaran disepakati manual.

### Kondisi gagal

- Validasi gagal: pertahankan input secara lokal dan arahkan fokus ke field pertama yang bermasalah.
- Rate limit: tampilkan pesan netral dan waktu mencoba kembali; jangan log isi keluhan.
- Supabase gagal: jangan membuka WhatsApp; tampilkan opsi mencoba lagi tanpa membuat duplikasi.
- WhatsApp gagal terbuka: data tetap tersimpan dan tombol `Buka WhatsApp` tersedia.
- Pengiriman ganda: gunakan idempotency key agar satu submit tidak menghasilkan dua permintaan.

## B. Psikolog

1. Login melalui `/login`.
2. Supabase Auth membuat sesi; middleware memeriksa sesi dan profil staf aktif.
3. Psikolog melihat ringkasan status.
4. Psikolog mencari berdasarkan nama, WhatsApp, atau nomor pendaftaran.
5. Psikolog membuka detail dan dapat melihat administrasi serta keluhan.
6. Psikolog membuka WhatsApp melalui tautan yang dibuat dari nomor klien.
7. Psikolog memperbarui status permintaan, status pembayaran, jadwal, dan catatan administratif.
8. Perubahan penting dicatat dalam audit log.

## C. Asisten

1. Asisten login dan hanya melihat menu yang diizinkan.
2. Secara default asisten melihat data administrasi minimum: nomor pendaftaran, nama, kontak, layanan, preferensi waktu, status, dan pembayaran.
3. Isi keluhan dan screening tidak dikirim ke browser asisten kecuali psikolog memberikan izin eksplisit `view_sensitive_intake`.
4. Asisten memperbarui data administratif bila memiliki izin terkait.
5. Semua pembacaan sensitif dan perubahan status penting masuk audit log.

---

# 3. Database schema

## Prinsip

- Gunakan UUID sebagai primary key internal.
- Gunakan nomor pendaftaran acak yang tidak mudah ditebak, misalnya `REG-YYYY-XXXXXXXX`; jangan gunakan urutan sederhana sebagai identifier publik.
- Pisahkan data administrasi dari keluhan sensitif agar kebijakan RLS lebih mudah diaudit.
- Simpan snapshot nama layanan dan harga pada permintaan agar perubahan katalog tidak mengubah histori.
- Simpan uang sebagai integer dalam satuan mata uang terkecil atau rupiah penuh sesuai keputusan implementasi; jangan gunakan floating point.
- Timestamp disimpan sebagai `timestamptz` dalam UTC.
- Soft deactivate layanan/staf; jangan menghapus histori transaksi.

## Enum

```text
staff_role: psychologist | assistant
request_status: new | contacted | scheduled | completed | cancelled
payment_status: unpaid | paid | refunded
session_format: online | chat | in_person | other
consent_type: data_processing | intake_use | privacy_policy | terms | cancellation_policy
```

Label UI memakai Bahasa Indonesia, sedangkan nilai database stabil dalam Bahasa Inggris.

## Tabel inti

### `staff_profiles`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid PK/FK `auth.users.id` | Identitas staf |
| `role` | `staff_role` | Default paling terbatas |
| `display_name` | text | `XXXXX` bila belum ada |
| `is_active` | boolean | Default true setelah undangan disetujui |
| `created_at`, `updated_at` | timestamptz | Audit dasar |

### `staff_permissions`

| Kolom | Tipe | Catatan |
|---|---|---|
| `staff_id` | uuid FK | Composite PK |
| `permission` | text | Contoh `view_sensitive_intake`, `manage_services`, `update_payment` |
| `granted_by` | uuid FK | Harus psikolog |
| `created_at` | timestamptz | Jejak pemberian izin |

### `services`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid PK |  |
| `name` | text | Awalnya `XXXXX` |
| `slug` | text unique | Placeholder aman, misalnya slug internal sementara; diganti sebelum tayang |
| `short_description`, `full_description` | text | `XXXXX` |
| `format` | text | `XXXXX` sampai diterima |
| `duration_minutes` | integer nullable | Null bila belum ada; UI menampilkan `XXXXX` |
| `price_amount` | bigint nullable | Null bila belum ada; UI menampilkan `XXXXX` |
| `currency` | char(3) | `IDR` bila harga Indonesia telah dikonfirmasi; jangan diasumsikan saat seed pitching |
| `price_unit` | text | `XXXXX` |
| `platform`, `location`, `notes` | text | `XXXXX` |
| `is_active` | boolean | Hanya aktif yang tampil publik |
| `display_order` | integer | Urutan katalog |
| `created_at`, `updated_at` | timestamptz |  |

### `consultation_requests` (administratif)

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid PK | Tidak diekspos sebagai URL publik bila tidak perlu |
| `registration_number` | text unique | Acak dan tidak mudah ditebak |
| `service_id` | uuid FK nullable | Referensi katalog |
| `service_name_snapshot` | text | Histori layanan |
| `price_amount_snapshot` | bigint nullable | Histori harga; null tampil `XXXXX` |
| `price_unit_snapshot`, `currency_snapshot` | text nullable |  |
| `preferred_format` | text | Pilihan tahap 1 |
| `in_person_area` | text nullable | Hanya bila relevan |
| `general_availability` | text | Preferensi, bukan booking |
| `schedule_notes` | text nullable |  |
| `full_name` | text |  |
| `gender` | text | Nilai form yang disepakati saat implementasi |
| `domicile` | text |  |
| `age` | smallint | Validasi rentang wajar |
| `marital_status` | text |  |
| `whatsapp_number` | text | Normalisasi E.164; tampilkan masked di daftar |
| `request_status` | request_status | Default `new` |
| `payment_status` | payment_status | Default `unpaid` |
| `scheduled_at` | timestamptz nullable | Diisi setelah kesepakatan manual |
| `scheduled_format`, `scheduled_location` | text nullable | Hasil kesepakatan manual |
| `administrative_notes` | text nullable | Jangan menaruh catatan klinis di sini |
| `idempotency_key_hash` | text unique | Mencegah submit ganda; simpan hash |
| `created_at`, `updated_at` | timestamptz |  |

### `consultation_intakes` (sensitif)

Satu-ke-satu dengan `consultation_requests`.

| Kolom | Tipe | Catatan |
|---|---|---|
| `request_id` | uuid PK/FK | `ON DELETE RESTRICT` atau kebijakan retensi terkontrol |
| `presenting_problem` | text | Pertanyaan 1 |
| `problem_duration` | text | Pertanyaan 2 |
| `interference_frequency` | text | Pertanyaan 3 |
| `last_occurrence` | text | Pertanyaan 4, naratif bila bukan tanggal pasti |
| `problem_origin` | text | Pertanyaan 5 |
| `coping_attempts` | text | Pertanyaan 6 |
| `prior_professional_help` | text | Pertanyaan 7 |
| `service_expectations` | text | Pertanyaan 8 |
| `created_at`, `updated_at` | timestamptz |  |

### `request_consents`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid PK |  |
| `request_id` | uuid FK |  |
| `consent_type` | consent_type | Satu record per persetujuan |
| `accepted` | boolean | Harus true untuk submit |
| `document_version` | text | Versi teks yang diterima |
| `accepted_at` | timestamptz | Waktu server |
| `ip_hash` | text nullable | Hanya jika dibutuhkan dan kebijakan privasi menyebutkannya |

Unique constraint: `(request_id, consent_type)`.

### `request_status_history`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | uuid PK |  |
| `request_id` | uuid FK |  |
| `from_status`, `to_status` | request_status |  |
| `changed_by` | uuid FK | Staf |
| `note` | text nullable | Administratif |
| `created_at` | timestamptz |  |

### `audit_logs`

| Kolom | Tipe | Catatan |
|---|---|---|
| `id` | bigint identity PK |  |
| `actor_id` | uuid nullable | Null untuk operasi publik terkontrol |
| `action` | text | Misalnya `intake.viewed` atau `request.updated` |
| `resource_type`, `resource_id` | text, uuid nullable |  |
| `metadata` | jsonb | Tidak boleh menyimpan isi keluhan, token, atau nomor WA lengkap |
| `created_at` | timestamptz | Append-only |

### `rate_limit_events` atau penyedia eksternal

Pilihan utama untuk Vercel adalah rate limiter berbasis penyimpanan terdistribusi. Jika memakai tabel Supabase, simpan fingerprint ter-hash, endpoint, window, dan count; jangan simpan isi request.

## Indeks

- Unique btree: `services.slug`, `consultation_requests.registration_number`, `consultation_requests.idempotency_key_hash`.
- Btree: `consultation_requests(created_at desc)`, `request_status`, `payment_status`, `service_id`.
- Pencarian: trigram index untuk `lower(full_name)` dan nilai WhatsApp ternormalisasi; pencarian nomor pendaftaran memakai exact/prefix match.
- Index `consultation_intakes.request_id` sudah tercakup PK.

## Batas transaksi submit

Gunakan satu server-side database function/RPC atau transaksi yang tervalidasi untuk membuat:

1. `consultation_requests`;
2. `consultation_intakes`;
3. lima `request_consents`;
4. audit event minimal tanpa payload sensitif.

Client anonim tidak boleh melakukan insert langsung ke tabel-tabel ini.

---

# 4. Role dan permission

## Matriks akses

| Kemampuan | Publik | Asisten default | Asisten + izin | Psikolog |
|---|---:|---:|---:|---:|
| Melihat layanan aktif | Ya | Ya | Ya | Ya |
| Mengirim formulir melalui API | Ya | Ya | Ya | Ya |
| Melihat daftar administrasi | Tidak | Ya | Ya | Ya |
| Melihat WhatsApp lengkap | Tidak | Ya, untuk tindak lanjut | Ya | Ya |
| Melihat isi keluhan/screening | Tidak | Tidak | `view_sensitive_intake` | Ya |
| Mengubah status permintaan | Tidak | `update_request_status` | Sesuai izin | Ya |
| Mengubah status pembayaran | Tidak | Tidak | `update_payment` | Ya |
| Mengisi jadwal administratif | Tidak | `update_schedule` | Sesuai izin | Ya |
| Mengelola layanan | Tidak | Tidak | `manage_services` | Ya |
| Mengelola staf/izin | Tidak | Tidak | Tidak | Ya |
| Melihat audit log | Tidak | Tidak | Tidak | Ya |

## RLS yang direncanakan

- `services`: anon/authenticated hanya `SELECT` baris `is_active = true`; psikolog atau staf dengan `manage_services` dapat CRUD terkontrol.
- `consultation_requests`: tidak ada akses anon langsung. Staf aktif dapat `SELECT` data administratif. Update dibatasi per kolom melalui RPC/server route dan pemeriksaan izin, bukan update tabel bebas.
- `consultation_intakes`: hanya psikolog aktif atau staf dengan `view_sensitive_intake` yang dapat `SELECT`. Tidak pernah tersedia untuk anon.
- `request_consents`: psikolog dapat melihat; asisten hanya metadata minimum bila benar-benar dibutuhkan.
- `staff_profiles` dan `staff_permissions`: pengguna dapat membaca profilnya sendiri; psikolog dapat mengelola seluruh staf. Asisten tidak dapat menaikkan izinnya sendiri.
- `audit_logs`: insert melalui fungsi `security definer` yang ketat; hanya psikolog dapat membaca; tidak ada update/delete dari aplikasi.
- Semua fungsi `security definer` menetapkan `search_path` eksplisit dan memvalidasi role, izin, serta input.

## Proteksi tambahan

- Middleware hanya menjadi pagar navigasi; RLS tetap menjadi sumber otorisasi utama.
- Daftar permintaan mengembalikan projection minimum, bukan `select *`.
- Endpoint detail sensitif memakai `Cache-Control: no-store`.
- Halaman dashboard tidak boleh masuk cache publik atau analytics session replay.
- Log server hanya memuat request ID/registration number yang sesuai, status, dan kode error; tidak memuat keluhan atau token.

---

# 5. Design direction

## Konsep: “Quiet Field Notes”

Arah visual berupa portfolio profesional dengan nuansa catatan editorial yang tenang. Komposisi mengandalkan tipografi, garis tipis, margin luas, penomoran section, dan satu foto asli psikolog saat tersedia. Tampilan tidak memakai kartu besar berulang atau dekorasi psikologi generik.

## Pembeda visual

- Hero menggunakan komposisi editorial dua kolom asimetris: headline dan pengantar di kiri, foto vertikal dengan caption faktual di kanan.
- Navigasi berupa wordmark teks dan daftar tautan sederhana dengan border bawah, bukan navbar berbentuk pill.
- Section memakai nomor kecil seperti `01`, `02`, serta garis aturan tipis.
- Area pendampingan ditampilkan sebagai daftar indeks/accordion datar, bukan grid kartu ikon.
- Layanan memakai baris katalog seperti daftar publikasi, dengan harga rata kanan dan detail yang dapat dipindai.
- CTA utama berbentuk persegi dengan radius kecil dan ikon panah fungsional; CTA sekunder berupa tautan bergaris bawah.
- Foto memakai rasio tetap dan `object-fit: cover`; placeholder buatan lokal netral tanpa foto stock.

## Mood

Tenang, personal, berpengetahuan, dan tidak klinis berlebihan. Hindari klaim emosional atau bahasa pemasaran sebelum copy psikolog tersedia.

## Palet awal

Nama warna ini adalah token desain, bukan identitas final:

| Token | Warna | Penggunaan |
|---|---|---|
| `paper` | `#F4F0E8` | Background utama hangat |
| `ink` | `#242A27` | Teks utama |
| `moss` | `#53675A` | CTA dan elemen aktif |
| `clay` | `#A66F55` | Aksen terbatas, fokus editorial |
| `line` | `#CFC8BB` | Border dan divider |
| `white` | `#FFFEFA` | Surface form/dashboard |
| `danger` | `#A33A32` | Error dan disclaimer penting |

Kontras warna akan diuji terhadap WCAG AA. Palet dapat diganti setelah identitas psikolog diterima.

## Tipografi

- Display/editorial: `Newsreader` atau serif open-source sejenis.
- UI/body: `Manrope` atau sans-serif open-source sejenis.
- Angka, label, dan status tetap memakai sans-serif untuk keterbacaan.
- Font di-host melalui mekanisme Next.js, bukan CDN runtime.

Kombinasi final perlu dibandingkan dengan website referensi agar tidak memakai font atau komposisi yang sama.

## Motion

- Hanya transisi fokus, accordion, menu mobile, progress form, dan feedback submit.
- Hormati `prefers-reduced-motion`.
- Tidak ada parallax, marquee, reveal dekoratif, atau animasi foto.

---

# 6. Wireframe

## Beranda desktop

```text
┌────────────────────────────────────────────────────────────────────┐
│ XXXXX                         Profil  Area  Layanan  [Konsultasi]  │
├────────────────────────────────────────────────────────────────────┤
│ 01 / PRAKTIK PSIKOLOGI                                             │
│                                                                    │
│ XXXXX, headline editorial         ┌─────────────────────────────┐  │
│ maksimal 2–3 baris.               │                             │  │
│                                   │ FOTO PLACEHOLDER            │  │
│ XXXXX                             │ /images/placeholder-...     │  │
│                                   │                             │  │
│ [Mulai konsultasi →]              └─────────────────────────────┘  │
│ Lihat layanan                                                     │
├────────────────────────────────────────────────────────────────────┤
│ 02 / PENDEKATAN      XXXXX (teks besar, ringkas)                  │
├────────────────────────────────────────────────────────────────────┤
│ 03 / AREA            XXXXX                 +                      │
│ PENDAMPINGAN          XXXXX                 +                      │
│                       XXXXX                 +                      │
├────────────────────────────────────────────────────────────────────┤
│ 04 / LAYANAN          XXXXX   XXXXX   XXXXX     XXXXX  [Pilih →]  │
│                       XXXXX   XXXXX   XXXXX     XXXXX  [Pilih →]  │
├────────────────────────────────────────────────────────────────────┤
│ 05 / ALUR             1 Isi form  2 WhatsApp  3 Sepakati jadwal  │
├────────────────────────────────────────────────────────────────────┤
│ 06 / FAQ              Pertanyaan XXXXX                      +     │
├────────────────────────────────────────────────────────────────────┤
│ KONTAK XXXXX          Disclaimer darurat dan tautan bantuan       │
└────────────────────────────────────────────────────────────────────┘
```

## Beranda mobile 320–390 px

```text
┌──────────────────────────────┐
│ XXXXX                  Menu  │
├──────────────────────────────┤
│ 01 / PRAKTIK PSIKOLOGI       │
│ XXXXX                        │
│ headline editorial           │
│ XXXXX                        │
│ [Mulai konsultasi →]         │
│ Lihat layanan                │
│ ┌──────────────────────────┐ │
│ │ FOTO PLACEHOLDER         │ │
│ └──────────────────────────┘ │
├──────────────────────────────┤
│ 02 / PENDEKATAN              │
│ XXXXX                        │
├──────────────────────────────┤
│ 03 / AREA                    │
│ XXXXX                    +   │
│ XXXXX                    +   │
├──────────────────────────────┤
│ 04 / LAYANAN                 │
│ XXXXX                        │
│ XXXXX / XXXXX                │
│ XXXXX               [Pilih]  │
├──────────────────────────────┤
│ ALUR → FAQ → KONTAK          │
│ DISCLAIMER DARURAT           │
└──────────────────────────────┘
```

Tidak ada floating CTA persisten pada layar 320 px. CTA dapat menjadi sticky hanya selama form dan harus memperhitungkan safe area serta tidak menutupi field.

## Profil

```text
┌────────────────────────────────────────────────────────────────────┐
│ PROFIL                                                             │
│ ┌──────────────────────┐  XXXXX                                    │
│ │ FOTO                 │  XXXXX (gelar)                            │
│ │                      │  “XXXXX”                                  │
│ └──────────────────────┘  XXXXX (deskripsi personal)               │
├────────────────────────────────────────────────────────────────────┤
│ Pendidikan        │ Pengalaman        │ Nilai profesional          │
│ XXXXX             │ XXXXX             │ XXXXX                      │
├────────────────────────────────────────────────────────────────────┤
│ Pendekatan / Area kompetensi / Kerahasiaan                        │
│ [Mulai konsultasi →]                                               │
└────────────────────────────────────────────────────────────────────┘
```

## Form multi-step mobile

```text
┌──────────────────────────────┐
│ Kembali       Konsultasi     │
│ Tahap 2 dari 5               │
│ ━━━━━━━━────────────         │
├──────────────────────────────┤
│ DATA DIRI                    │
│ Nama lengkap                 │
│ [                          ] │
│ Jenis kelamin                │
│ [ Pilih                    ] │
│ Domisili                     │
│ [                          ] │
│ ...                          │
│                              │
│ [Lanjut →]                   │
│ Simpan lokal selama proses   │
└──────────────────────────────┘
```

- Satu kolom pada mobile.
- Label selalu terlihat, bukan placeholder-only.
- Target sentuh minimal 44×44 px.
- Error berada tepat di bawah field dan dirangkum di atas tahap.
- Navigasi mundur tidak menghapus jawaban.
- Progress menyebut tahap secara tekstual, bukan warna saja.

## Review dan konfirmasi

```text
┌──────────────────────────────┐
│ REVIEW                       │
│ Layanan               XXXXX  │
│ Harga                  XXXXX  │
│ Data diri             Ubah   │
│ Preferensi waktu      Ubah   │
│ Keluhan               Ubah   │
│ Persetujuan           Lengkap│
│                              │
│ [Kirim Formulir dan          │
│  Lanjut ke WhatsApp →]       │
└──────────────────────────────┘

┌──────────────────────────────┐
│ FORMULIR TERSIMPAN           │
│ Nomor: XXXXX                 │
│ [Buka WhatsApp →]            │
│ Jadwal dan pembayaran akan   │
│ disepakati secara manual.    │
└──────────────────────────────┘
```

## Dashboard desktop

```text
┌─────────────┬──────────────────────────────────────────────────────┐
│ XXXXX       │ Permintaan konsultasi                               │
│ Ringkasan   │ [Cari nama / WA / nomor] [Status ▼]                 │
│ Permintaan  ├──────────────────────────────────────────────────────┤
│ Layanan     │ Nomor   Nama    Layanan   Status   Bayar   Tanggal │
│ Staf        │ XXXXX   XXXXX   XXXXX     Baru     Belum   XXXXX   │
│ Pengaturan  │ XXXXX   XXXXX   XXXXX     ...      ...     XXXXX   │
│             ├──────────────────────────────────────────────────────┤
│ Keluar      │ Pagination                                            │
└─────────────┴──────────────────────────────────────────────────────┘
```

Pada mobile, sidebar menjadi menu sheet. Tabel berubah menjadi daftar baris terstruktur, bukan tabel yang dipaksa melebar. Keluhan sensitif tidak muncul di preview daftar.

---

# 7. Design system

## Token dasar

```text
Spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96 px
Radius: 0, 4, 8, 12 px (tanpa pill kecuali badge status)
Border: 1 px solid token line
Shadow: none secara default; satu shadow ringan untuk menu/dialog
Container: max 1200 px, gutter 16/24/32 px
Body line length: sekitar 60–72 karakter
Touch target: minimum 44×44 px
```

## Skala tipografi awal

| Peran | Mobile | Desktop | Catatan |
|---|---:|---:|---|
| Display | 44/46 | 76/76 | Serif, maksimal beberapa baris |
| H1 internal | 36/40 | 56/60 |  |
| H2 | 28/34 | 40/46 |  |
| H3 | 22/28 | 26/32 |  |
| Body large | 18/29 | 20/32 |  |
| Body | 16/25 | 16/26 | Tidak di bawah 16 px pada form |
| Small/label | 13/18 | 13/18 | Kontras cukup |

## Komponen UI reusable

- `Button`: `primary`, `secondary`, `text`, `danger`; ukuran `sm`, `md`, `lg`.
- `LinkButton`: navigasi semantik yang tampak seperti CTA.
- `Input`, `Textarea`, `Select`, `RadioGroup`, `Checkbox` berbasis Radix bila sesuai.
- `Field`, `FieldError`, `FormErrorSummary`.
- `Accordion` untuk area dan FAQ.
- `Dialog`/`AlertDialog` untuk aksi dashboard yang perlu konfirmasi.
- `Sheet` untuk navigasi mobile dashboard.
- `StatusBadge` untuk request dan payment status; warna selalu disertai teks.
- `ServiceRow` untuk katalog, bukan kartu besar.
- `StepIndicator` dan `FormStepActions`.
- `DataList` untuk review dan detail dashboard.
- `Table` desktop dengan representasi list mobile.
- `Toast` melalui Sonner untuk feedback non-kritis; error form tetap inline.
- `EmergencyNotice` dengan treatment tegas tanpa ikon dekoratif.

## State wajib

Setiap kontrol interaktif memiliki state default, hover, focus-visible, active, disabled, loading, error, dan success bila relevan. Fokus memakai outline yang jelas, bukan hanya perubahan warna.

## Accessibility

- Struktur heading berurutan dan landmark semantik.
- Skip link ke konten utama.
- Semua field memiliki label, deskripsi, dan hubungan `aria-describedby`.
- Error diumumkan dengan live region yang tidak membocorkan data ke layanan pihak ketiga.
- Menu, dialog, accordion, dan checkbox mempertahankan keyboard navigation Radix.
- Foto memiliki alt faktual; placeholder memakai alt yang tidak mengklaim identitas.
- Pengujian viewport 320, 375, 390, tablet, laptop, dan desktop.

---

# 8. Daftar placeholder

Semua nilai berikut harus tetap `XXXXX` sampai data resmi diterima.

## `config/site.ts`

- `brandName`
- `psychologistName`
- `psychologistTitle`
- `tagline`
- `philosophy`
- `intro`
- `whatsappNumber`
- `email`
- `instagramHandle`
- `instagramUrl`
- `practiceAreas[]`
- `practiceAddress`
- `approach`
- Quote profil
- Nilai profesional
- Copy kerahasiaan yang memerlukan persetujuan profesional

`photoUrl` menggunakan `/images/placeholder-profile.jpg`, dengan komentar:

```ts
// TODO: Ganti dengan data psikolog setelah data diterima
```

Placeholder gambar harus berupa aset lokal netral yang jelas bertanda placeholder, bukan foto manusia fiktif atau stock psychologist.

## Konten profesional

- Pendidikan: institusi, program, gelar, tahun.
- Pengalaman: organisasi, posisi, durasi, uraian.
- Area kompetensi dan area permasalahan.
- Pendekatan konseling, termasuk penggunaan CBT.
- Seminar: judul, audiens, format, tarif, dokumentasi.
- Informasi registrasi/lisensi bila akan ditampilkan.

## Layanan (database)

- Nama dan slug publik final.
- Deskripsi pendek/panjang.
- Format.
- Durasi.
- Harga dan satuan.
- Platform.
- Lokasi.
- Catatan.
- Status aktif dan urutan.

## Operasional/legal

- Nomor WhatsApp tujuan.
- Email dan Instagram.
- Alamat praktik/area tatap muka.
- Jam respons WhatsApp.
- Kebijakan privasi final dan kontak pengendali data.
- Syarat dan ketentuan.
- Kebijakan pembatalan/refund.
- Masa retensi data.
- Informasi bantuan darurat resmi yang telah diverifikasi.
- Jadwal ketersediaan umum bila ingin disebutkan.

## Aturan fallback UI

- Teks yang belum ada: `XXXXX`.
- Harga null: `XXXXX`, bukan `Rp0`, `Gratis`, atau `Hubungi kami`.
- Durasi null: `XXXXX`.
- Foto: file placeholder lokal.
- Jangan membuat seed layanan seolah-olah nyata. Jika diperlukan untuk demonstrasi layout, record diberi nama dan seluruh detail `XXXXX`, serta ditandai sebagai data prototype.

---

# 9. Checklist data yang masih dibutuhkan

## Identitas dan brand

- [ ] Nama praktik.
- [ ] Nama lengkap psikolog dan gelar yang boleh dipublikasikan.
- [ ] Tagline, filosofi, intro, dan quote.
- [ ] Wordmark/logo bila ada.
- [ ] Favicon bila ada.
- [ ] Preferensi warna atau larangan visual.
- [ ] Foto asli resolusi tinggi dan izin penggunaannya.

## Kredensial dan profil

- [ ] Pendidikan dan tahun yang boleh ditampilkan.
- [ ] Pengalaman profesional dan batas detail publik.
- [ ] Lisensi/nomor registrasi yang boleh ditampilkan.
- [ ] Pendekatan konseling.
- [ ] Konfirmasi apakah CBT digunakan dan redaksi yang disetujui.
- [ ] Area kompetensi yang dapat diklaim.
- [ ] Nilai profesional dan pernyataan kerahasiaan.

## Katalog layanan

Untuk setiap layanan:

- [ ] Nama.
- [ ] Deskripsi pendek dan lengkap.
- [ ] Format.
- [ ] Durasi.
- [ ] Harga.
- [ ] Satuan harga.
- [ ] Platform.
- [ ] Lokasi/area.
- [ ] Catatan persiapan atau batasan.
- [ ] Status aktif.
- [ ] Urutan tampil.
- [ ] Ketentuan khusus pasangan/pranikah/seminar bila ada.

## Kontak dan operasi

- [ ] Nomor WhatsApp dalam format internasional.
- [ ] Email.
- [ ] Instagram handle dan URL.
- [ ] Alamat atau area praktik.
- [ ] Estimasi waktu respons.
- [ ] Siapa yang melakukan follow-up: psikolog atau asisten.
- [ ] Data apa yang boleh dilihat asisten.
- [ ] Alur konfirmasi jadwal dan pembayaran manual.
- [ ] Metode pembayaran yang boleh disebutkan setelah kontak.

## Form dan screening

- [ ] Opsi jenis kelamin yang disetujui.
- [ ] Opsi status perkawinan yang disetujui.
- [ ] Batas usia layanan dan alur calon klien di bawah umur.
- [ ] Opsi frekuensi gangguan yang diinginkan.
- [ ] Apakah semua delapan jawaban wajib atau beberapa opsional.
- [ ] Batas panjang setiap jawaban.
- [ ] Apakah ada pertanyaan risiko keselamatan tambahan; perlu dirancang bersama profesional dan prosedur respons yang jelas.

## Legal, privasi, dan keamanan

- [ ] Identitas pengendali/pengelola data.
- [ ] Tujuan dan dasar pemrosesan data yang telah ditinjau.
- [ ] Masa retensi dan prosedur penghapusan.
- [ ] Prosedur permintaan akses/koreksi/penghapusan data.
- [ ] Kebijakan privasi final beserta versi dan tanggal berlaku.
- [ ] Syarat dan ketentuan final.
- [ ] Kebijakan pembatalan/refund final.
- [ ] Disclaimer darurat dan daftar kontak bantuan resmi yang telah diverifikasi.
- [ ] Persetujuan atas audit log dan informasi teknis minimum yang disimpan.
- [ ] Wilayah penyimpanan data Supabase yang disetujui.
- [ ] Persyaratan regulasi atau review hukum yang berlaku.

## Dashboard dan staf

- [ ] Email akun psikolog untuk Supabase Auth.
- [ ] Daftar asisten awal bila ada.
- [ ] Permission asisten per kemampuan.
- [ ] Siapa yang boleh mengelola layanan.
- [ ] Siapa yang boleh memperbarui pembayaran.
- [ ] Data dashboard yang perlu diekspor, bila ada.
- [ ] Kebutuhan notifikasi di luar WhatsApp, bila ada.

## Deployment

- [ ] Akun/project Supabase.
- [ ] Project Vercel dan domain.
- [ ] Domain final.
- [ ] Environment variables untuk setiap environment.
- [ ] Kebijakan analytics; sebaiknya tanpa session replay pada form/dashboard.
- [ ] Email pengirim bila nanti ada email transaksional.

---

# 10. Keputusan yang perlu disetujui sebelum Tahap 2

1. Sitemap dan batas halaman publik/dashboard.
2. Konsep visual “Quiet Field Notes”, palet, dan pasangan font.
3. Pemisahan tabel administrasi dan intake sensitif.
4. Asisten tidak dapat melihat keluhan secara default.
5. Daftar permission granular.
6. Nomor pendaftaran acak dan idempotency untuk submit.
7. Harga null ditampilkan tepat sebagai `XXXXX`.
8. Handoff WhatsApp otomatis disertai tombol fallback.
9. Tidak ada kalender booking otomatis.
10. Data minimum, retensi, dan dokumen legal harus diputuskan sebelum produksi.

## Gate

Tidak ada implementasi kode aplikasi, migration, atau setup project pada Tahap 1. Tahap 2 dimulai hanya setelah persetujuan eksplisit terhadap blueprint ini dan keputusan atas poin yang perlu direvisi.
