import { ConsultationConfirmation } from "@/components/consultation-confirmation";

export const dynamic = "force-dynamic";

export default async function Page({
  params,
}: {
  params: Promise<{ registrationNumber: string }>;
}) {
  const { registrationNumber } = await params;

  return (
    <section className="container py-24">
      <ConsultationConfirmation registrationNumber={registrationNumber} />
    </section>
  );
}
