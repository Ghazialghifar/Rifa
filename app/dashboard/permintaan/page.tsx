import { createClient } from "@/lib/supabase/server";
export default async function Page() {
  const db = await createClient();
  const { data = [] } = db
    ? await db
        .from("consultation_requests")
        .select(
          "id,registration_number,full_name,service_name_snapshot,request_status,payment_status,created_at",
        )
        .order("created_at", { ascending: false })
        .limit(20)
    : { data: [] };
  return (
    <>
      <p className="label">PERMINTAAN</p>
      <h1 className="h1 mb-8">Daftar administrasi</h1>
      <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
        <table className="w-full text-left">
          <thead>
            <tr>
              {["Nomor", "Nama", "Layanan", "Status", "Bayar", "Tanggal"].map(
                (x) => (
                  <th className="p-3" key={x}>
                    {x}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {data?.map((r) => (
              <tr className="border-t border-line" key={r.id}>
                <td className="p-3">{r.registration_number}</td>
                <td className="p-3">{r.full_name}</td>
                <td className="p-3">{r.service_name_snapshot}</td>
                <td className="p-3">{r.request_status}</td>
                <td className="p-3">{r.payment_status}</td>
                <td className="p-3">
                  {new Date(r.created_at).toLocaleDateString("id-ID")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data?.length && (
          <p className="p-6">
            Belum ada data atau Supabase belum dikonfigurasi.
          </p>
        )}
      </div>
    </>
  );
}
