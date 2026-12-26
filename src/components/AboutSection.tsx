import { BadgeCheck, Leaf } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 lg:py-20 bg-white border-y border-champagne-gold/25"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interior Photograph */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl overflow-hidden border border-champagne-gold/45 shadow-md aspect-[4/3] bg-blush-pink">
              <BotanicalVisual
                image={STUDIO_IMAGES.interior}
                alt="Sunlit interior of Blush & Bloom Studio with arched gold mirrors and blush seating"
              />
            </div>
          </div>

          {/* Philosophy Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-5">
            <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
              Our Philosophy
            </span>

            <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[38px] font-medium text-deep-warm-brown">
              Beauty Is an Experience.
            </h2>

            <p className="font-body text-base leading-relaxed text-surface-muted max-w-prose">
              At Blush &amp; Bloom Studio, every appointment begins with stillness. Designed as an
              intimate beauty sanctuary, our boutique brings together personalised care, restorative
              rituals, and refined artistry to enhance your natural radiance.
            </p>

            <p className="font-body text-sm leading-relaxed text-surface-muted max-w-prose">
              From luminous bridal preparation to quiet afternoon skincare escapes, we take the time
              to listen—crafting tailored treatments that leave you feeling deeply relaxed and
              unmistakably yourself.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 mt-1 border-t border-champagne-gold/40">
              <div className="flex items-start gap-3">
                <BadgeCheck
                  className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-body text-sm font-medium text-deep-warm-brown">
                    Tailored Consultations
                  </p>
                  <p className="font-body text-xs leading-relaxed text-surface-muted mt-0.5">
                    Curated to your skin, hair, and occasion.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Leaf
                  className="w-5 h-5 text-champagne-gold shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-body text-sm font-medium text-deep-warm-brown">
                    Botanical Formulations
                  </p>
                  <p className="font-body text-xs leading-relaxed text-surface-muted mt-0.5">
                    Gentle, luxury-grade serums and pigments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
