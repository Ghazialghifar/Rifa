"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  consultationSchema,
  type ConsultationInput,
} from "@/lib/validations/consultation";
import type { PublicService } from "@/config/services";
import { Button } from "./ui/button";
import { money } from "@/lib/utils";
import { toast } from "sonner";
const stepFields: (keyof ConsultationInput)[][] = [
  ["serviceId", "preferredFormat", "generalAvailability"],
  ["fullName", "gender", "domicile", "age", "maritalStatus", "whatsappNumber"],
  [
    "presentingProblem",
    "problemDuration",
    "interferenceFrequency",
    "lastOccurrence",
    "problemOrigin",
    "copingAttempts",
    "priorProfessionalHelp",
    "serviceExpectations",
  ],
  ["consents"],
  [],
];
const intake: [keyof ConsultationInput, string][] = [
  ["presentingProblem", "Keluhan yang ingin diceritakan"],
  ["problemDuration", "Sudah berapa lama"],
  ["interferenceFrequency", "Seberapa sering mengganggu"],
  ["lastOccurrence", "Kapan terakhir terjadi"],
  ["problemOrigin", "Menurut Anda, apa pemicunya"],
  ["copingAttempts", "Apa yang sudah dicoba"],
  ["priorProfessionalHelp", "Pernah mendapat bantuan profesional"],
  ["serviceExpectations", "Harapan dari layanan"],
];
export function ConsultationForm({ services }: { services: PublicService[] }) {
  const [step, setStep] = useState(0);
  const form = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      serviceId: services[0]?.id,
      idempotencyKey: crypto.randomUUID(),
      consents: {
        dataProcessing: false as true,
        intakeUse: false as true,
        privacyPolicy: false as true,
        terms: false as true,
        cancellationPolicy: false as true,
      },
      honeypot: "",
    },
  });
  const {
    register,
    formState: { errors, isSubmitting },
    watch,
  } = form;
  const selected =
    services.find((s) => s.id === watch("serviceId")) ?? services[0];
  async function next() {
    if (await form.trigger(stepFields[step]))
      setStep((s) => Math.min(4, s + 1));
  }
  async function submit(data: ConsultationInput) {
    const response = await fetch("/api/consultations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) {
      toast.error(result.error ?? "Pengiriman gagal");
      return;
    }
    sessionStorage.setItem(
      `consultation:${result.registrationNumber}`,
      JSON.stringify({
        registrationNumber: result.registrationNumber,
        whatsappUrl: result.whatsappUrl,
      }),
    );
    window.location.assign(
      `/konsultasi/berhasil/${encodeURIComponent(result.registrationNumber)}`,
    );
  }
  return (
    <form
      onSubmit={form.handleSubmit(submit)}
      className="panel mx-auto max-w-3xl p-5 sm:p-8 md:p-10"
      noValidate
    >
      <div className="mb-10">
        <p className="label">TAHAP {step + 1} DARI 5</p>
        <div className="h-1 overflow-hidden rounded-full bg-line">
          <div
            className="h-full bg-berry"
            style={{ width: `${(step + 1) * 20}%` }}
          />
        </div>
      </div>
      {Object.keys(errors).length > 0 && (
        <p role="alert" className="error mb-5">
          Periksa kembali field yang ditandai.
        </p>
      )}
      {step === 0 && (
        <div className="grid gap-6">
          <Field label="Layanan" error={errors.serviceId?.message}>
            <select {...register("serviceId")}>
              {services.map((s) => (
                <option value={s.id} key={s.id}>
                  {s.name} — {money(s.price_amount, s.currency)}
                </option>
              ))}
            </select>
          </Field>
          <Field
            label="Format yang diinginkan"
            error={errors.preferredFormat?.message}
          >
            <input {...register("preferredFormat")} />
          </Field>
          <Field
            label="Preferensi waktu umum"
            error={errors.generalAvailability?.message}
          >
            <textarea {...register("generalAvailability")} />
          </Field>
          <Field label="Catatan jadwal (opsional)">
            <textarea {...register("scheduleNotes")} />
          </Field>
        </div>
      )}
      {step === 1 && (
        <div className="grid gap-6 md:grid-cols-2">
          <Text name="fullName" label="Nama lengkap" form={form} />
          <Text name="gender" label="Jenis kelamin" form={form} />
          <Text name="domicile" label="Domisili" form={form} />
          <Text name="age" label="Usia" type="number" form={form} />
          <Text name="maritalStatus" label="Status perkawinan" form={form} />
          <Text
            name="whatsappNumber"
            label="Nomor WhatsApp internasional"
            form={form}
          />
        </div>
      )}
      {step === 2 && (
        <div className="grid gap-6">
          {intake.map(([name, label]) => (
            <Field
              key={name}
              label={label}
              error={(errors[name] as { message?: string })?.message}
            >
              <textarea {...register(name as "presentingProblem")} />
            </Field>
          ))}
        </div>
      )}
      {step === 3 && (
        <div className="grid gap-4">
          {(
            [
              ["dataProcessing", "pemrosesan data"],
              ["intakeUse", "penggunaan jawaban intake"],
              ["privacyPolicy", "kebijakan privasi"],
              ["terms", "syarat dan ketentuan"],
              ["cancellationPolicy", "kebijakan pembatalan"],
            ] as const
          ).map(([key, label]) => (
            <label className="flex min-h-11 items-start gap-3" key={key}>
              <input
                type="checkbox"
                className="mt-1 size-5"
                {...register(`consents.${key}`)}
              />
              <span>Saya menyetujui {label} versi 1.0.</span>
            </label>
          ))}
        </div>
      )}
      {step === 4 && (
        <div>
          <h2 className="h2 mb-8">Review</h2>
          <dl className="border-t border-line">
            {[
              ["Layanan", selected?.name],
              [
                "Harga",
                money(selected?.price_amount ?? null, selected?.currency),
              ],
              ["Nama", watch("fullName")],
              ["Preferensi waktu", watch("generalAvailability")],
              ["Keluhan", watch("presentingProblem")],
            ].map(([k, v]) => (
              <div
                className="grid grid-cols-3 border-b border-line py-4"
                key={k}
              >
                <dt>{k}</dt>
                <dd className="col-span-2 whitespace-pre-wrap">{v}</dd>
              </div>
            ))}
          </dl>
          <input
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
            {...register("honeypot")}
          />
        </div>
      )}
      <div className="mt-10 flex justify-between gap-4">
        {step > 0 ? (
          <Button
            type="button"
            variant="secondary"
            onClick={() => setStep((s) => s - 1)}
          >
            Kembali
          </Button>
        ) : (
          <span />
        )}
        {step < 4 ? (
          <Button type="button" onClick={next}>
            Lanjut →
          </Button>
        ) : (
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Mengirim…" : "Kirim dan lanjut ke WhatsApp →"}
          </Button>
        )}
      </div>
    </form>
  );
}
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <span className="error">{error}</span>}
    </label>
  );
}
function Text({
  name,
  label,
  type = "text",
  form,
}: {
  name:
    | "fullName"
    | "gender"
    | "domicile"
    | "age"
    | "maritalStatus"
    | "whatsappNumber";
  label: string;
  type?: string;
  form: ReturnType<typeof useForm<ConsultationInput>>;
}) {
  const error = form.formState.errors[name]?.message;
  return (
    <Field label={label} error={error as string}>
      <input type={type} {...form.register(name)} />
    </Field>
  );
}
