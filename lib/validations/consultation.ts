import { z } from "zod";

const required = z.string().trim().min(1, "Wajib diisi").max(2_000);

export const consultationSchema = z.object({
  serviceId: z.string().uuid(),
  preferredFormat: required.max(50),
  inPersonArea: z.string().trim().max(200).optional(),
  generalAvailability: required.max(500),
  scheduleNotes: z.string().trim().max(1_000).optional(),
  fullName: required.max(150),
  gender: required.max(50),
  domicile: required.max(150),
  age: z.coerce.number().int().min(18, "Usia minimum 18 tahun").max(120),
  maritalStatus: required.max(50),
  whatsappNumber: z
    .string()
    .regex(/^\+?[1-9]\d{7,14}$/, "Gunakan nomor internasional"),
  presentingProblem: required,
  problemDuration: required,
  interferenceFrequency: required,
  lastOccurrence: required,
  problemOrigin: required,
  copingAttempts: required,
  priorProfessionalHelp: required,
  serviceExpectations: required,
  consents: z.object({
    dataProcessing: z.literal(true),
    intakeUse: z.literal(true),
    privacyPolicy: z.literal(true),
    terms: z.literal(true),
    cancellationPolicy: z.literal(true),
  }),
  honeypot: z.string().max(0).optional(),
  idempotencyKey: z.string().uuid(),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
