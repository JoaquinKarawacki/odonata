import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { ScrollReveal, SectionEyebrowHeading } from "./scroll-reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BRAND } from "@/lib/constants";

const PROMOS = [
  {
    slug: "limpieza-facial",
    badge: "Promo bienvenida",
    title: "Facial",
    copy: "Tu piel, tratada con criterio profesional, con",
    discount: "15% OFF",
    note: "en tu primera sesión",
    highlight: "Tu piel tratada con criterio profesional",
  },
  {
    slug: "drenaje-corporal-brasileno",
    badge: "Promo bienestar",
    title: "Drenaje Corporal",
    copy: "Activá tu circulación y reducí la retención con",
    discount: "10% OFF",
    note: "en tu primer drenaje",
    highlight: "¿Y si no es grasa, sino retención?",
  },
  {
    slug: "depilacion-laser",
    badge: "Promo especial",
    title: "Láser & Beauty",
    copy: "Sumate a la tecnología láser con",
    discount: "10% OFF",
    note: "en tu primera sesión",
    highlight: "Detalles que elevan todo",
  },
];

export function PromosSection() {
  return (
    <section id="promos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionEyebrowHeading
          eyebrow="Promos de lanzamiento"
          title="Es tu momento — agenda abierta"
          description="Beneficios pensados para que empieces tu tratamiento al mejor precio. Cupos limitados."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROMOS.map((promo, i) => (
            <ScrollReveal
              key={promo.slug}
              delay={i * 0.1}
              className="relative overflow-hidden rounded-[2rem] border border-gold-400/20 bg-gradient-to-br from-cream-50 via-cream-100 to-burgundy-700/20 p-9"
            >
              <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-burgundy-500/15 blur-3xl" />

              <Badge tone="gold" className="relative">
                {promo.badge}
              </Badge>

              <h3 className="relative mt-5 font-display text-2xl text-ink-900 uppercase">
                {promo.title}
              </h3>

              <p className="relative mt-4 text-sm text-ink-700/75">{promo.copy}</p>

              <div className="relative mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl text-ink-900">{promo.discount}</span>
                <span className="text-xs tracking-[0.15em] text-ink-700/45 uppercase">{promo.note}</span>
              </div>

              <p className="relative mt-5 font-display italic text-lg text-gold-400">{promo.highlight}</p>

              <Button asChild variant="gold" className="relative mt-6 w-full sm:w-auto">
                <Link href={`/reservar?servicio=${promo.slug}`}>Reservá tu turno</Link>
              </Button>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          delay={0.2}
          className="mt-6 flex flex-col items-center justify-between gap-5 rounded-[2rem] border border-gold-400/20 bg-cream-50 p-8 text-center sm:flex-row sm:text-left"
        >
          <div>
            <p className="font-display italic text-2xl text-burgundy-400">Método cabina + casa</p>
            <p className="mt-1.5 text-[13.5px] text-ink-700/60">
              50% en cabina y 50% en casa: agendá tu primera valoración profesional gratis y
              armamos juntas tu protocolo. Cupos limitados.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild variant="whatsapp">
              <Link href="/reservar?servicio=limpieza-facial">Reservá tu turno</Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="shrink-0">
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Consultas por WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
