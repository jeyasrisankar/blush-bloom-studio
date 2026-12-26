import { useState } from 'react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategory,
  type ServiceItem,
} from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

interface ServicesSectionProps {
  onSelectServiceDetails: (service: ServiceItem) => void;
  onBookService: (service: ServiceItem) => void;
}

export function ServicesSection({
  onSelectServiceDetails,
  onBookService,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Header + Interactive Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
              Curated Menu
            </span>
            <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[38px] font-medium text-deep-warm-brown">
              Signature Beauty Services
            </h2>
            <p className="font-body text-base leading-relaxed text-surface-muted text-pretty">
              Each ritual is performed in calm, private suites using nourishing botanical formulas
              and bespoke techniques.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter beauty services by category"
            className="flex items-center gap-1.5 p-1 bg-blush-pink/65 rounded-full border border-champagne-gold/35 self-start overflow-x-auto max-w-full"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-body text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-deep-warm-brown text-white shadow-sm'
                      : 'text-deep-warm-brown/80 hover:text-deep-warm-brown hover:bg-white/60'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-outline-soft/70 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col h-full animate-atelier-in"
            >
              <button
                type="button"
                onClick={() => onSelectServiceDetails(service)}
                className="aspect-[4/3] w-full overflow-hidden bg-blush-pink text-left cursor-pointer"
                aria-label={`View details for ${service.title}`}
              >
                <BotanicalVisual
                  image={service.image}
                  alt={service.imageAlt}
                  plateVariant={service.plateVariant}
                  plateCaption={service.plateCaption}
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                <header className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-headline text-[22px] leading-snug font-medium text-deep-warm-brown">
                      {service.title}
                    </h3>
                    <span className="font-body text-sm font-medium text-rose-deep tabular-nums shrink-0">
                      {service.priceLabel}
                    </span>
                  </div>
                  <p className="font-body text-sm leading-relaxed text-surface-muted text-pretty">
                    {service.summary}
                  </p>
                </header>

                <footer className="pt-4 border-t border-champagne-gold/40 flex items-center justify-between gap-4">
                  <span className="font-body text-xs font-medium text-surface-muted tabular-nums">
                    {service.duration}
                  </span>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectServiceDetails(service)}
                      className="font-body text-xs font-medium text-surface-muted hover:text-deep-warm-brown transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookService(service)}
                      className="font-body text-sm font-medium text-deep-warm-brown hover:text-rose-deep transition-colors cursor-pointer"
                    >
                      Book Service
                    </button>
                  </div>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
