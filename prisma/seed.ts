import "dotenv/config";
import { addDays } from "date-fns";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../src/generated/prisma/client";
import { generateBookingCode } from "../src/lib/booking-code";
import { buildWhatsappPreview } from "../src/lib/whatsapp-preview";
import { montevideoDateTime, toMontevideoFields, toMontevideoDateStr, todayInMontevideo } from "../src/lib/timezone";

const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL ?? "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

const services = [
  {
    slug: "higiene-facial-profunda",
    name: "Higiene Facial Profunda",
    category: "faciales",
    description:
      "Limpieza facial completa que elimina impurezas y renueva la piel. Un análisis profesional es siempre el primer paso.",
    benefits: "Piel más luminosa,Poros limpios,Previene el acné,Glow inmediato",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "droplet",
    featured: false,
    order: 1,
  },
  {
    slug: "anti-age-personalizado",
    name: "Anti-Age Personalizado",
    category: "faciales",
    description: "Protocolo adaptado a tu piel para tratar flaccidez, máculas y textura de forma progresiva.",
    benefits: "Protocolo a medida,Mejora la firmeza,Reduce máculas,Resultados progresivos",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "sparkles",
    featured: false,
    order: 2,
  },
  {
    slug: "microneedling",
    name: "Microneedling",
    category: "faciales",
    description: "Estimula el colágeno y mejora la textura de la piel, las marcas y los poros.",
    benefits: "Estimula el colágeno,Mejora textura y poros,Reduce marcas,Piel más firme",
    durationMin: 45,
    price: 0,
    priceLabel: "Consultar",
    icon: "syringe",
    featured: true,
    order: 3,
  },
  {
    slug: "radiofrecuencia-facial",
    name: "Radiofrecuencia Facial",
    category: "faciales",
    description: "Tecnología que reafirma la piel del rostro y mejora su elasticidad de forma no invasiva.",
    benefits: "Reafirma la piel,Mejora la elasticidad,Sin cirugía,Tecnología avanzada",
    durationMin: 45,
    price: 0,
    priceLabel: "Consultar",
    icon: "zap",
    featured: false,
    order: 4,
  },
  {
    slug: "bioestimulacion-laser",
    name: "Bioestimulación Láser",
    category: "faciales",
    description: "Fototerapia de luz LED y láser que estimula la renovación celular con resultados reales.",
    benefits: "Estimula la renovación celular,Mejora la luminosidad,Técnica y método,Resultados reales",
    durationMin: 40,
    price: 0,
    priceLabel: "Consultar",
    icon: "flame",
    featured: false,
    order: 5,
  },
  {
    slug: "drenaje-corporal-brasileno",
    name: "Drenaje Corporal Brasileño",
    category: "corporal",
    description: "Activa la circulación y ayuda a tratar la retención de líquidos, no solo la grasa corporal.",
    benefits: "Mejora la circulación,Reduce la retención de líquidos,Piel más saludable,Técnica brasileña",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "waves",
    featured: true,
    order: 6,
  },
  {
    slug: "modelador-corporal",
    name: "Modelador Corporal",
    category: "corporal",
    description: "Reafirma la piel del cuerpo y ayuda a moldear la silueta con protocolos personalizados.",
    benefits: "Reafirma la piel,Moldea la silueta,Protocolo personalizado,Resultados progresivos",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "gem",
    featured: false,
    order: 7,
  },
  {
    slug: "masaje-relajante",
    name: "Masaje Relajante",
    category: "masajes",
    description: "Libera el estrés, relaja la mente y mejora tu bienestar general.",
    benefits: "Alivio del estrés,Relajación profunda,Mejora el bienestar,Mente en calma",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "heart",
    featured: false,
    order: 8,
  },
  {
    slug: "masaje-descontracturante",
    name: "Masaje Terapéutico Descontracturante",
    category: "masajes",
    description: "Alivia contracturas de cuello y espalda, reduce el dolor muscular y mejora la movilidad.",
    benefits: "Alivia contracturas,Reduce el dolor muscular,Mejora la movilidad,Músculos más sueltos",
    durationMin: 50,
    price: 0,
    priceLabel: "Consultar",
    icon: "activity",
    featured: false,
    order: 9,
  },
  {
    slug: "depilacion-laser",
    name: "Depilación Láser",
    category: "laser",
    description: "Depilación definitiva, segura y apta para todo tipo de piel, con resultados progresivos.",
    benefits: "Apto para todo tipo de piel,Resultados progresivos,Sesiones rápidas,Tecnología avanzada",
    durationMin: 30,
    price: 0,
    priceLabel: "Consultar",
    icon: "zap",
    featured: true,
    order: 10,
  },
  {
    slug: "depilacion-sistema-espanol",
    name: "Depilación Sistema Español",
    category: "laser",
    description: "Técnica de depilación con cera que deja la piel suave y prolija por más tiempo.",
    benefits: "Piel suave y pareja,Técnica prolija,Dura más que el rasurado,Apta para toda la piel",
    durationMin: 30,
    price: 0,
    priceLabel: "Consultar",
    icon: "scissors",
    featured: false,
    order: 11,
  },
  {
    slug: "bronceado-organico",
    name: "Bronceado Orgánico",
    category: "laser",
    description: "Bronceado natural con productos orgánicos, sin exposición solar ni rayos UV.",
    benefits: "Sin exposición solar,Producto orgánico,Resultado natural,Ideal para cualquier época",
    durationMin: 30,
    price: 0,
    priceLabel: "Consultar",
    icon: "sparkles",
    featured: false,
    order: 12,
  },
  {
    slug: "spa-de-pies",
    name: "Spa de Pies",
    category: "bienestar",
    description: "Un momento de bienestar completo para manos y pies, de la cabeza a los pies.",
    benefits: "Relajación total,Manos y pies cuidados,Momento de bienestar,Detalles que elevan todo",
    durationMin: 45,
    price: 0,
    priceLabel: "Consultar",
    icon: "flower",
    featured: false,
    order: 13,
  },
  {
    slug: "make-up",
    name: "Make Up",
    category: "bienestar",
    description: "Maquillaje profesional para tu evento o para sentirte en tu mejor versión.",
    benefits: "Maquillaje profesional,Producto de calidad,A tu medida,Para cualquier ocasión",
    durationMin: 60,
    price: 0,
    priceLabel: "Consultar",
    icon: "gift",
    featured: true,
    order: 14,
  },
];

function nextBookableDate(baseOffsetDays: number, hour: number, minute: number) {
  let d = addDays(todayInMontevideo(), baseOffsetDays);
  if (toMontevideoFields(d).getUTCDay() === 0) d = addDays(d, 1); // domingo cerrado -> corre a lunes
  const time = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  return montevideoDateTime(toMontevideoDateStr(d), time);
}

async function main() {
  console.log("Limpiando datos existentes...");
  await prisma.notification.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.service.deleteMany();
  await prisma.availabilityRule.deleteMany();
  await prisma.blockedDate.deleteMany();

  console.log("Creando servicios...");
  const created: Record<string, string> = {};
  for (const s of services) {
    const service = await prisma.service.create({ data: s });
    created[s.slug] = service.id;
  }

  console.log("Creando reglas de disponibilidad...");
  const weekdayHours: [number, string, string][] = [
    [1, "09:00", "19:00"],
    [2, "09:00", "19:00"],
    [3, "09:00", "19:00"],
    [4, "09:00", "19:00"],
    [5, "09:00", "19:00"],
    [6, "09:00", "13:00"],
  ];
  for (const [weekday, startTime, endTime] of weekdayHours) {
    await prisma.availabilityRule.create({
      data: { weekday, startTime, endTime, active: true },
    });
  }

  console.log("Creando reservas de ejemplo...");
  const bookings = [
    {
      serviceSlug: "higiene-facial-profunda",
      date: nextBookableDate(0, 10, 0),
      clientName: "Ana Ramírez",
      clientPhone: "099123456",
      clientEmail: "ana.ramirez@gmail.com",
      note: "Primera vez, piel sensible.",
      status: "confirmed",
    },
    {
      serviceSlug: "drenaje-corporal-brasileno",
      date: nextBookableDate(0, 15, 0),
      clientName: "Lucía Fernández",
      clientPhone: "098234567",
      status: "confirmed",
    },
    {
      serviceSlug: "depilacion-laser",
      date: nextBookableDate(1, 11, 0),
      clientName: "Valentina Souza",
      clientPhone: "097345678",
      note: "Vino por promo de Instagram.",
      status: "confirmed",
    },
    {
      serviceSlug: "spa-de-pies",
      date: nextBookableDate(1, 16, 30),
      clientName: "Camila Rodríguez",
      clientPhone: "096456789",
      status: "confirmed",
    },
    {
      serviceSlug: "modelador-corporal",
      date: nextBookableDate(2, 9, 30),
      clientName: "Sofía Pereira",
      clientPhone: "095567890",
      status: "confirmed",
    },
    {
      serviceSlug: "masaje-relajante",
      date: nextBookableDate(2, 14, 0),
      clientName: "Martina Silva",
      clientPhone: "094678901",
      note: "Regalo de cumpleaños.",
      status: "confirmed",
    },
    {
      serviceSlug: "microneedling",
      date: nextBookableDate(3, 10, 30),
      clientName: "Guadalupe Acosta",
      clientPhone: "093789012",
      status: "cancelled",
    },
    {
      serviceSlug: "radiofrecuencia-facial",
      date: nextBookableDate(3, 17, 0),
      clientName: "Florencia Gómez",
      clientPhone: "092890123",
      status: "confirmed",
    },
    {
      serviceSlug: "depilacion-laser",
      date: nextBookableDate(-1, 12, 0),
      clientName: "Rocío Ibarra",
      clientPhone: "091901234",
      status: "completed",
    },
    {
      serviceSlug: "bronceado-organico",
      date: nextBookableDate(4, 11, 30),
      clientName: "Daniela Castro",
      clientPhone: "090012345",
      note: "Reagendó por trabajo.",
      status: "rescheduled",
    },
    {
      serviceSlug: "masaje-descontracturante",
      date: nextBookableDate(5, 10, 0),
      clientName: "Micaela Correa",
      clientPhone: "099888777",
      status: "confirmed",
    },
  ];

  for (const b of bookings) {
    const service = services.find((s) => s.slug === b.serviceSlug)!;
    const booking = await prisma.booking.create({
      data: {
        code: generateBookingCode(),
        serviceId: created[b.serviceSlug],
        date: b.date,
        durationMin: service.durationMin,
        clientName: b.clientName,
        clientPhone: b.clientPhone,
        clientEmail: "clientEmail" in b ? (b as { clientEmail?: string }).clientEmail : undefined,
        note: "note" in b ? (b as { note?: string }).note : undefined,
        status: b.status,
      },
    });

    const notifType =
      b.status === "cancelled" ? "cancelled" : b.status === "rescheduled" ? "rescheduled" : "new_booking";
    const preview = buildWhatsappPreview({
      type: notifType,
      clientName: b.clientName,
      clientPhone: b.clientPhone,
      serviceName: service.name,
      date: b.date,
    });

    await prisma.notification.create({
      data: {
        bookingId: booking.id,
        type: notifType,
        title: preview.title,
        message: preview.message,
        clientName: b.clientName,
        read: true,
      },
    });
  }

  console.log(`Listo: ${services.length} servicios, ${bookings.length} reservas.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
