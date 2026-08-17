import Link from "next/link";
import { AtSign, Link2, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "./logo";
import { BRAND } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="relative border-t border-ink-700/[0.06] bg-cream-50 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 sm:flex-row">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink-700/55">
              {BRAND.slogans[0]}. Depilación láser, faciales y masajes en {BRAND.addressShort}.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-[13.5px]">
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-ink-700/70 transition-colors hover:text-burgundy-400"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              {BRAND.phoneDisplay}
            </a>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-ink-700/70 transition-colors hover:text-burgundy-400"
            >
              <AtSign className="h-4 w-4" strokeWidth={1.5} />
              odonata_arteybelleza
            </a>
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-ink-700/70 transition-colors hover:text-burgundy-400"
            >
              <Link2 className="h-4 w-4" strokeWidth={1.5} />
              Odonata ArteyBelleza
            </a>
            <span className="flex items-center gap-2.5 text-ink-700/70">
              <MapPin className="h-4 w-4" strokeWidth={1.5} />
              {BRAND.addressShort}
            </span>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-ink-700/[0.06] pt-6 text-xs text-ink-700/40 sm:flex-row">
          <p>© {new Date().getFullYear()} Odonata Estética Facial y Corporal.</p>
          <div className="flex items-center gap-5">
            <Link href="/mis-turnos" className="transition-colors hover:text-burgundy-400">
              Mis turnos
            </Link>
            <Link href="/admin" className="transition-colors hover:text-burgundy-400">
              Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
