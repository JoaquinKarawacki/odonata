import { Clock, MapPin, MessageCircle } from "lucide-react";
import { ScrollReveal, SectionEyebrowHeading } from "./scroll-reveal";
import { BRAND, HOURS_DISPLAY } from "@/lib/constants";

export function LocationSection() {
  return (
    <section id="ubicacion" className="relative bg-blush-50/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionEyebrowHeading
          eyebrow="Visitanos"
          title="Dos espacios para estar más cerca tuyo"
          description="Elegí el local más cómodo para vos y reservá tu turno."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {BRAND.locations.map((loc, i) => (
            <ScrollReveal
              key={loc.city}
              delay={i * 0.08}
              className="flex flex-col rounded-[1.75rem] border border-ink-700/[0.06] bg-cream-50 p-7"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-100 text-burgundy-600">
                <MapPin className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <p className="mt-5 font-display text-lg text-ink-900">{loc.city}</p>
              <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-ink-700/60">
                {loc.address}
              </p>
              <a
                href={`https://www.google.com/maps?q=${encodeURIComponent(loc.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 text-[13px] font-medium text-burgundy-400 hover:underline"
              >
                Ver en Google Maps
              </a>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal
          delay={0.2}
          className="mt-6 grid grid-cols-1 gap-6 rounded-[2rem] bg-cream-50 p-8 sm:grid-cols-2"
        >
          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-100 text-burgundy-600">
              <Clock className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-medium text-ink-900">Horarios</p>
              <div className="mt-1 space-y-0.5">
                {HOURS_DISPLAY.map((h) => (
                  <p key={h.label} className="text-[13.5px] text-ink-700/60">
                    <span className="text-ink-700/80">{h.label}:</span> {h.value}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush-100 text-burgundy-600">
              <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div>
              <p className="text-sm font-medium text-ink-900">WhatsApp</p>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-[13.5px] text-burgundy-400 hover:underline"
              >
                {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}