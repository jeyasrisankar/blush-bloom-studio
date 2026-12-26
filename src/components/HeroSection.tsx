import { Sparkles } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <p className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep flex items-center gap-3">
              <span className="w-8 h-px bg-champagne-gold" aria-hidden="true" />
              Where Beauty Blossoms.
            </p>

            <h1 className="font-headline text-[38px] leading-[1.14] sm:text-[52px] lg:text-[60px] lg:leading-[1.12] font-medium tracking-[-0.015em] text-deep-warm-brown text-balance">
              Discover Your Most Beautiful Self.
            </h1>

            <p className="font-body text-base leading-relaxed text-surface-muted max-w-lg text-pretty">
              Indulge in exceptional beauty experiences designed to make you feel confident,
              radiant and beautiful.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#services"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white text-deep-warm-brown font-body text-sm font-medium border border-champagne-gold hover:bg-blush-pink/70 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                Explore Our Services
              </a>

              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-deep-warm-brown text-white font-body text-sm font-medium border border-deep-warm-brown hover:bg-rose-deep hover:border-rose-deep transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Your Visit
              </button>
            </div>
          </div>

          {/* Hero Editorial Photograph */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-champagne-gold/55 shadow-lg bg-blush-pink aspect-[4/3]">
              <BotanicalVisual
                image={STUDIO_IMAGES.hero}
                alt="Woman enjoying a serene luxury facial treatment at Blush & Bloom Studio"
              />
            </div>

            <div className="hidden sm:flex items-center gap-4 bg-white border border-champagne-gold/60 rounded-2xl px-6 py-4 shadow-md mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:left-6">
              <span className="w-10 h-10 rounded-full bg-blush-pink flex items-center justify-center text-rose-deep shrink-0">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-body text-sm font-medium text-deep-warm-brown">
                  Private Sanctuary Rituals
                </p>
                <p className="font-body text-xs text-surface-muted">
                  Bespoke hair, bridal, skin &amp; spa care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
