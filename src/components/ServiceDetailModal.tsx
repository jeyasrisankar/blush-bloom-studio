import { useEffect, useState } from 'react';
import { Check, Clock, X } from 'lucide-react';
import type { ServiceItem } from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onReserve: (service: ServiceItem, chosenAddOns: string[]) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onReserve,
}: ServiceDetailModalProps) {
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedAddOnIds([]);
  }, [service?.id]);

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const toggleAddOn = (id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const addOnTotal = service.addOns
    .filter((addOn) => selectedAddOnIds.includes(addOn.id))
    .reduce((sum, addOn) => sum + addOn.price, 0);

  const estimatedTotal = service.priceFrom + addOnTotal;

  const handleReserve = () => {
    const labels = service.addOns
      .filter((addOn) => selectedAddOnIds.includes(addOn.id))
      .map((addOn) => addOn.label);
    onReserve(service, labels);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-deep-warm-brown/55 backdrop-blur-[2px] animate-atelier-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-warm-ivory rounded-3xl border border-champagne-gold/65 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/95 border border-outline-soft flex items-center justify-center text-deep-warm-brown hover:border-champagne-gold hover:bg-blush-pink transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[16/9] w-full overflow-hidden bg-blush-pink">
          <BotanicalVisual
            image={service.image}
            alt={service.imageAlt}
            plateVariant={service.plateVariant}
            plateCaption={service.plateCaption}
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2 font-body text-xs text-rose-deep font-medium">
              <span>{service.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-surface-muted">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {service.duration}
              </span>
            </div>
            <h3
              id="service-detail-title"
              className="font-headline text-3xl font-medium text-deep-warm-brown"
            >
              {service.title}
            </h3>
            <p className="font-body text-sm leading-relaxed text-surface-muted">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-champagne-gold/35">
            <div>
              <p className="font-body text-xs font-medium tracking-[0.1em] uppercase text-rose-deep mb-3">
                The Ritual Sequence
              </p>
              <ol className="flex flex-col gap-2">
                {service.ritualSteps.map((step, idx) => (
                  <li
                    key={step}
                    className="font-body text-xs leading-relaxed text-deep-warm-brown flex items-start gap-2.5"
                  >
                    <span className="font-medium text-champagne-gold tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <p className="font-body text-xs font-medium tracking-[0.1em] uppercase text-rose-deep mb-3">
                Key Botanicals
              </p>
              <ul className="flex flex-col gap-2">
                {service.botanicals.map((botanical) => (
                  <li
                    key={botanical}
                    className="font-body text-xs text-deep-warm-brown flex items-center gap-2"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-champagne-gold shrink-0"
                      aria-hidden="true"
                    />
                    {botanical}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Optional Enhancements */}
          <div className="pt-4 border-t border-champagne-gold/35 flex flex-col gap-3">
            <p className="font-body text-xs font-medium tracking-[0.1em] uppercase text-rose-deep">
              Optional Enhancements
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {service.addOns.map((addOn) => {
                const active = selectedAddOnIds.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    type="button"
                    onClick={() => toggleAddOn(addOn.id)}
                    className={`px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      active
                        ? 'bg-blush-pink/70 border-champagne-gold text-deep-warm-brown'
                        : 'bg-white border-outline-soft text-deep-warm-brown hover:border-champagne-gold'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-body text-xs font-medium">
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                          active
                            ? 'bg-deep-warm-brown border-deep-warm-brown text-white'
                            : 'border-outline-mid'
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5" />}
                      </span>
                      {addOn.label}
                    </span>
                    <span className="font-body text-xs font-medium text-rose-deep tabular-nums shrink-0">
                      +${addOn.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-champagne-gold/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-body text-xs text-surface-muted">Estimated Total</p>
              <p className="font-headline text-2xl font-medium text-deep-warm-brown tabular-nums">
                From ${estimatedTotal}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReserve}
              className="px-7 py-3.5 rounded-full bg-deep-warm-brown text-white font-body text-sm font-medium hover:bg-rose-deep transition-colors cursor-pointer"
            >
              Reserve This Ritual
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
