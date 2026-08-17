export const BRAND = {
  name: "Odonata",
  tagline: "Estética Facial y Corporal",
  phoneDisplay: "095 900 623",
  phoneRaw: "59895900623",
  whatsappUrl: "https://wa.me/59895900623",
  instagramUrl: "https://www.instagram.com/odonata_arteybelleza",
  facebookUrl: "https://www.facebook.com/OdonataArteyBelleza",
  address: "Pocitos, Montevideo, Uruguay",
  addressShort: "Pocitos · Punta Carretas",
  professional: "Mónica Morales",
  professionalTitle: "Cosmiatra",
  locations: [
    { city: "Pocitos", address: "Pocitos, Montevideo, Uruguay" },
    { city: "Punta Carretas", address: "Punta Carretas, Montevideo, Uruguay" },
  ],
  slogans: [
    "Piel saludable. Resultados reales.",
    "Tu piel tratada con criterio profesional",
    "Experiencias de bienestar de la cabeza a los pies",
    "Tecnología y técnicas con resultados reales",
    "Detalles que elevan todo",
  ],
  payments: ["Mercado Pago", "Transferencia", "Efectivo"],
} as const;

export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "odonata";
export const ADMIN_COOKIE_NAME = "odonata_admin_session";

export const CATEGORY_LABELS: Record<string, string> = {
  faciales: "Faciales",
  corporal: "Corporal",
  masajes: "Masajes",
  laser: "Láser & Beauty",
  bienestar: "Bienestar",
};

export const BUSINESS_HOURS: Record<number, { start: string; end: string } | null> = {
  0: null, // domingo — cerrado
  1: { start: "09:00", end: "19:00" },
  2: { start: "09:00", end: "19:00" },
  3: { start: "09:00", end: "19:00" },
  4: { start: "09:00", end: "19:00" },
  5: { start: "09:00", end: "19:00" },
  6: { start: "09:00", end: "13:00" },
};

export const HOURS_DISPLAY = [
  { label: "Lunes a viernes", value: "9:00 a 19:00" },
  { label: "Sábados", value: "9:00 a 13:00" },
  { label: "Domingos", value: "Cerrado" },
];

export const SLOT_STEP_MIN = 30;
