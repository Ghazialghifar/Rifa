export const siteConfig = {
  // TODO: Ganti dengan data psikolog setelah data diterima.
  brandName: "XXXXX",
  psychologistName: "XXXXX",
  psychologistTitle: "XXXXX",
  tagline: "XXXXX",
  philosophy: "XXXXX",
  intro: "XXXXX",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "XXXXX",
  email: "XXXXX",
  instagramHandle: "XXXXX",
  instagramUrl: "XXXXX",
  practiceAreas: [
    {
      id: 1,
      title: "XXXXX",
      description: "XXXXX",
      points: ["XXXXX", "XXXXX"],
    },
    {
      id: 2,
      title: "XXXXX",
      description: "XXXXX",
      points: ["XXXXX", "XXXXX"],
    },
    {
      id: 3,
      title: "XXXXX",
      description: "XXXXX",
      points: ["XXXXX", "XXXXX"],
    },
  ],
  practiceAddress: "XXXXX",
  approach: "XXXXX",
  profileQuote: "XXXXX",
  professionalValues: "XXXXX",
  confidentiality: "XXXXX",
  photoUrl: "/images/placeholder-profile.svg",
} as const;
