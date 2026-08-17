import { cn } from "@/lib/cn";

function Dragonfly({ className }: { className?: string }) {
  return (
    <g className={className} fill="none" stroke="var(--color-burgundy-400)" strokeLinecap="round">
      <line x1="60" y1="32" x2="60" y2="88" strokeWidth="2" />
      <circle cx="60" cy="27" r="3.5" fill="var(--color-burgundy-400)" stroke="none" />
      <path
        d="M60,44 C46,36 32,38 22,32 C30,44 36,52 60,54"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M60,44 C74,36 88,38 98,32 C90,44 84,52 60,54"
        strokeWidth="1.5"
        opacity="0.85"
      />
      <path
        d="M60,56 C48,52 34,54 26,50 C33,60 40,66 60,66"
        strokeWidth="1.5"
        opacity="0.65"
      />
      <path
        d="M60,56 C72,52 86,54 94,50 C87,60 80,66 60,66"
        strokeWidth="1.5"
        opacity="0.65"
      />
    </g>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={cn("h-10 w-10", className)}
      role="img"
      aria-label="Odonata Estética Facial y Corporal"
    >
      <Dragonfly />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  showTagline = true,
}: {
  className?: string;
  markClassName?: string;
  showTagline?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={markClassName} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl tracking-[0.08em] text-ink-900 uppercase">
          Odonata
        </span>
        {showTagline && (
          <span className="mt-1 flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-burgundy-400">
            estética facial y corporal
          </span>
        )}
      </span>
    </span>
  );
}

export function LogoBadge({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex aspect-square w-full max-w-[220px] flex-col items-center justify-center rounded-full border border-gold-400/40 bg-cream-50 p-8 text-center shadow-[0_20px_60px_-20px_rgba(74,59,44,0.35)]",
        className
      )}
    >
      <div className="absolute inset-3 rounded-full border border-gold-400/25" />
      <LogoMark className="h-16 w-16" />
      <span className="mt-4 font-display text-lg tracking-[0.08em] text-ink-900 uppercase">
        Odonata
      </span>
      <span className="mt-1.5 text-[9px] font-medium tracking-[0.18em] text-burgundy-400">
        estética facial y corporal
      </span>
    </div>
  );
}
