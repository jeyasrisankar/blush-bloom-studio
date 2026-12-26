import { Award, Flower2, Heart, Sparkles } from 'lucide-react';
import { STUDIO_PILLARS, type StudioPillar } from '../data/studioData';

function PillarIcon({ icon }: { icon: StudioPillar['icon'] }) {
  switch (icon) {
    case 'heart':
      return <Heart className="w-5 h-5" aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'flower':
      return <Flower2 className="w-5 h-5" aria-hidden="true" />;
  }
}

export function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-20 bg-blush-pink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
            The Studio Standard
          </span>
          <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[38px] font-medium text-deep-warm-brown">
            Why Guests Choose Blush &amp; Bloom
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {STUDIO_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white rounded-2xl border border-champagne-gold/45 p-6 flex flex-col gap-4 h-full"
            >
              <span className="w-12 h-12 rounded-full bg-warm-ivory flex items-center justify-center text-rose-deep border border-champagne-gold/60 shrink-0">
                <PillarIcon icon={pillar.icon} />
              </span>
              <h3 className="font-headline text-[21px] leading-snug font-medium text-deep-warm-brown">
                {pillar.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-surface-muted text-pretty">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
