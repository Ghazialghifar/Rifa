import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "sonner";
export const metadata: Metadata = {
  title: "Psikolog Rifa | Informasi & Permintaan Konsultasi",
  description: "Situs pribadi Psikolog Rifa untuk informasi dan pengajuan konsultasi.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only">
          Lewati ke konten
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Toaster richColors />
      </body>
    </html>
  );
}
