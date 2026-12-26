import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  onBookRelated: (serviceId: string) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
  onBookRelated,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onNavigate]);

  if (activeIndex === null) return null;
  const current = items[activeIndex];
  if (!current) return null;

  const handlePrev = () => onNavigate((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onNavigate((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-deep-warm-brown/75 backdrop-blur-sm animate-atelier-in"
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} gallery view`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-warm-ivory rounded-3xl border border-champagne-gold/65 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery lightbox"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/95 border border-outline-soft flex items-center justify-center text-deep-warm-brown hover:border-champagne-gold hover:bg-blush-pink transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-blush-pink overflow-hidden">
          <BotanicalVisual
            image={current.image}
            alt={current.alt}
            plateVariant={current.plateVariant}
            plateCaption={current.plateCaption}
          />

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery image"
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-champagne-gold/55 flex items-center justify-center text-deep-warm-brown hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery image"
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 border border-champagne-gold/55 flex items-center justify-center text-deep-warm-brown hover:bg-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border-t border-champagne-gold/35">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 font-body text-xs text-rose-deep font-medium">
              <span>{current.subtitle}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-surface-muted">
                {activeIndex + 1} / {items.length}
              </span>
            </div>
            <h3 className="font-headline text-2xl font-medium text-deep-warm-brown">
              {current.title}
            </h3>
            <p className="font-body text-xs text-surface-muted max-w-xl leading-relaxed">
              {current.note}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onBookRelated(current.serviceId)}
            className="px-6 py-3 rounded-full bg-deep-warm-brown text-white font-body text-xs font-medium hover:bg-rose-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book This Look
          </button>
        </div>
      </div>
    </div>
  );
}
