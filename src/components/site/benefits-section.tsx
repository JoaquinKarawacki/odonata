import { HeartHandshake, Microscope, Sparkles, Sprout } from "lucide-react";
import { ScrollReveal, SectionEyebrowHeading } from "./scroll-reveal";

const BENEFITS = [
  {
    icon: Microscope,
    title: "Diagnóstico profesional",
    description: "Un análisis profesional es el primer paso para saber qué necesita realmente tu piel.",
  },
  {
    icon: HeartHandshake,
    title: "Protocolos personalizados",
    description: "Cada tratamiento se adapta a tu piel para que evolucione de forma saludable.",
  },
  {
    icon: Sparkles,
    title: "Tecnología y técnicas avanzadas",
    description: "Equipamiento de vanguardia con resultados reales, no promesas.",
  },
  {
    icon: Sprout,
    title: "Método cabina + casa",
    description: "50% en cabina, 50% en casa: sostenemos juntas lo logrado en cada sesión.",
  },
];

export function BenefitsSection() {
  return (
    <section id="beneficios" className="relative bg-blush-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionEyebrowHeading
          eyebrow="Por qué elegirnos"
          title="Cuidamos cada detalle de tu experiencia"
        />

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((benefit, i) => (
            <ScrollReveal key={benefit.title} delay={i * 0.08} className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-400/40 bg-cream-50 text-gold-600">
                <benefit.icon className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-display text-lg text-ink-900">{benefit.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-700/60">
                {benefit.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
