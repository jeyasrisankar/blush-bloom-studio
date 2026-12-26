import { useState } from 'react';
import type { PlateVariant } from '../data/studioData';

interface BotanicalVisualProps {
  image?: string;
  alt: string;
  plateVariant?: PlateVariant;
  plateCaption?: string;
  className?: string;
  imgClassName?: string;
}

function EditorialPlate({
  variant,
  caption,
  alt,
}: {
  variant: PlateVariant;
  caption?: string;
  alt: string;
}) {
  const palettes: Record<
    PlateVariant,
    { bg: string; eyebrow: string; title: string; detail: string }
  > = {
    spa: {
      bg: 'bg-gradient-to-br from-[#F7ECE6] via-[#F2DDE1] to-[#EBD8C3]',
      eyebrow: 'Quiet Restoration',
      title: 'Warm Stone & Tea',
      detail: 'Suite IV Ritual',
    },
    'brow-lash': {
      bg: 'bg-gradient-to-br from-[#FAF4EE] via-[#F5E4E4] to-[#EAD7CF]',
      eyebrow: 'Precision Framing',
      title: 'Silk Lash & Brow',
      detail: 'Atelier Artistry',
    },
    botanical: {
      bg: 'bg-gradient-to-br from-[#F5E8E3] via-[#F9F5F0] to-[#E9D9C2]',
      eyebrow: 'Small-Batch Elixirs',
      title: 'Rose & Camellia',
      detail: 'Apothecary Edit',
    },
  };

  const config = palettes[variant];

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full h-full flex flex-col items-center justify-center p-6 overflow-hidden select-none ${config.bg}`}
    >
      {/* Subtle architectural hairline inner frame */}
      <div className="w-full h-full rounded-lg border border-champagne-gold/55 flex flex-col items-center justify-center px-5 py-4 text-center relative bg-white/30">
        {/* Corner botanical ticks */}
        <span className="absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-champagne-gold/80" />
        <span className="absolute top-2.5 right-2.5 w-3 h-3 border-t border-r border-champagne-gold/80" />
        <span className="absolute bottom-2.5 left-2.5 w-3 h-3 border-b border-l border-champagne-gold/80" />
        <span className="absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-champagne-gold/80" />

        {/* Delicate custom inline SVG line-art motif */}
        <svg
          viewBox="0 0 120 72"
          fill="none"
          aria-hidden="true"
          className="w-24 h-14 text-rose-deep/75 mb-3 transition-transform duration-300 group-hover:scale-105"
        >
          {variant === 'spa' && (
            <>
              <ellipse cx="60" cy="48" rx="28" ry="10" stroke="#51413F" strokeWidth="1.2" />
              <ellipse cx="60" cy="36" rx="21" ry="8" stroke="#663A44" strokeWidth="1.2" />
              <ellipse cx="60" cy="25" rx="13" ry="5.5" stroke="#D6B779" strokeWidth="1.2" />
              <path
                d="M46 16C44 10 49 7 49 2M60 15C58 9 63 6 63 1M74 16C72 10 77 7 77 2"
                stroke="#C58D98"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </>
          )}
          {variant === 'brow-lash' && (
            <>
              <path
                d="M16 30C34 15 62 12 104 26"
                stroke="#51413F"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              <path
                d="M24 44C42 54 78 54 96 42"
                stroke="#663A44"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M34 49L29 59M47 52L45 63M60 53L60 65M73 52L75 63M86 48L91 58"
                stroke="#C58D98"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="60" cy="38" r="7" stroke="#D6B779" strokeWidth="1.1" />
            </>
          )}
          {variant === 'botanical' && (
            <>
              <path
                d="M60 64V18"
                stroke="#51413F"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <path
                d="M60 22C50 12 42 10 42 18C42 26 52 28 60 28C68 28 78 26 78 18C78 10 70 12 60 22Z"
                stroke="#663A44"
                strokeWidth="1.2"
              />
              <path
                d="M60 40C47 36 37 42 39 50C47 50 55 46 60 40Z"
                stroke="#C58D98"
                strokeWidth="1.2"
              />
              <path
                d="M60 46C73 42 83 48 81 56C73 56 65 52 60 46Z"
                stroke="#D6B779"
                strokeWidth="1.2"
              />
              <circle cx="60" cy="14" r="3.5" stroke="#D6B779" strokeWidth="1.2" />
            </>
          )}
        </svg>

        <span className="font-body text-[11px] tracking-[0.14em] uppercase text-rose-deep mb-1">
          {config.eyebrow}
        </span>
        <p className="font-headline text-xl text-deep-warm-brown leading-snug">
          {config.title}
        </p>
        <span className="mt-2 font-body text-xs text-surface-muted">
          {caption ?? config.detail}
        </span>
      </div>
    </div>
  );
}

export function BotanicalVisual({
  image,
  alt,
  plateVariant,
  plateCaption,
  className = '',
  imgClassName = '',
}: BotanicalVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (!image || hasError) {
    return (
      <div className={`w-full h-full ${className}`}>
        <EditorialPlate
          variant={plateVariant ?? 'botanical'}
          caption={plateCaption}
          alt={alt}
        />
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${imgClassName}`}
    />
  );
}
