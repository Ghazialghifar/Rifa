import Link from "next/link";
import { siteConfig } from "@/config/site";
export function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container grid gap-8 md:grid-cols-2">
        <div>
          <p className="label">KONTAK</p>
          <p>{siteConfig.email}</p>
          <p>{siteConfig.whatsappNumber}</p>
        </div>
        <div>
          <p className="font-semibold text-danger">
            Website ini bukan layanan darurat.
          </p>
          <p className="mt-2">
            Jika Anda berada dalam kondisi krisis, kunjungi halaman darurat
            untuk informasi yang telah diverifikasi.
          </p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm underline">
            <Link href="/darurat">Darurat</Link>
            <Link href="/privasi">Privasi</Link>
            <Link href="/syarat-ketentuan">Syarat</Link>
            <Link href="/kebijakan-pembatalan">Pembatalan</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
