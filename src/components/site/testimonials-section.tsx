import { Quote } from "lucide-react";
import { ScrollReveal, SectionEyebrowHeading } from "./scroll-reveal";

const TESTIMONIALS = [
  {
    name: "Jorge M.",
    service: "Masajes terapéuticos",
    quote:
      "Llegué dolorido de cuello y omoplatos, los masajes increíbles que me hicieron me dejaron mucho más aliviado. Ya me agendé de nuevo, excelentes profesionales.",
  },
  {
    name: "María Cecilia R.",
    service: "Tratamientos faciales",
    quote:
      "Excelente servicio y atención. El trato es muy bueno y la calidad de los tratamientos y los productos, sorprendente. Gracias por atenderme.",
  },
  {
    name: "Lía P.",
    service: "Estética facial y corporal",
    quote:
      "Es un lugar divino y súper recomendable, profesionales que se capacitan todo el tiempo. Cuidan cada detalle para que tu estadía sea un mimo al alma.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionEyebrowHeading eyebrow="Lo que dicen de nosotras" title="Clientas que ya viven su mejor versión" />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.name}
              delay={i * 0.08}
              className="flex flex-col rounded-[1.75rem] border border-ink-700/[0.06] bg-cream-50 p-7"
            >
              <Quote className="h-7 w-7 text-gold-400" strokeWidth={1.25} />
              <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-ink-700/70">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-ink-700/[0.06] pt-4">
                <p className="text-sm font-medium text-ink-900">{t.name}</p>
                <p className="text-xs text-burgundy-400">{t.service}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
