"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Confirmation = {
  registrationNumber: string;
  whatsappUrl: string | null;
};

export function ConsultationConfirmation({
  registrationNumber,
}: {
  registrationNumber: string;
}) {
  const [confirmation, setConfirmation] = useState<Confirmation | null>();

  useEffect(() => {
    const key = `consultation:${registrationNumber}`;
    const stored = sessionStorage.getItem(key);
    if (!stored) {
      setConfirmation(null);
      return;
    }

    try {
      const value = JSON.parse(stored) as Confirmation;
      setConfirmation(
        value.registrationNumber === registrationNumber ? value : null,
      );
    } catch {
      setConfirmation(null);
    }
  }, [registrationNumber]);

  if (confirmation === undefined) {
    return <p>Memuat konfirmasi…</p>;
  }

  if (confirmation === null) {
    return (
      <>
        <h1 className="h1">Konfirmasi tidak tersedia.</h1>
        <p className="mt-8">
          Halaman ini hanya dapat dibuka setelah formulir berhasil dikirim pada
          perangkat ini.
        </p>
        <Link href="/" className="mt-5 inline-block underline">
          Kembali ke beranda
        </Link>
      </>
    );
  }

  return (
    <>
      <p className="label">FORMULIR TERSIMPAN</p>
      <h1 className="h1">Terima kasih.</h1>
      <p className="my-8 text-xl">
        Nomor pendaftaran: <strong>{confirmation.registrationNumber}</strong>
      </p>
      {confirmation.whatsappUrl?.startsWith("https://wa.me/") ? (
        <a
          className="inline-block bg-moss px-5 py-3 text-white"
          href={confirmation.whatsappUrl}
          rel="noreferrer"
        >
          Buka WhatsApp →
        </a>
      ) : (
        <p>Nomor WhatsApp belum dikonfigurasi. Simpan nomor pendaftaran Anda untuk tindak lanjut.</p>
      )}
      <p className="mt-8">
        Jadwal dan pembayaran akan disepakati secara manual.
      </p>
      <Link href="/" className="mt-5 inline-block underline">
        Kembali ke beranda
      </Link>
    </>
  );
}
