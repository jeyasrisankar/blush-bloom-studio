import { GALLERY_ITEMS, type GalleryItem } from '../data/studioData';
import { BotanicalVisual } from './BotanicalVisual';

interface GallerySectionProps {
  onSelectImage: (item: GalleryItem) => void;
}

export function GallerySection({ onSelectImage }: GallerySectionProps) {
  return (
    <section id="gallery" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-xl flex flex-col gap-2">
            <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
              Inside the Atelier
            </span>
            <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[38px] font-medium text-deep-warm-brown">
              Moments of Quiet Luxury
            </h2>
          </div>
          <p className="font-body text-sm leading-relaxed text-surface-muted max-w-md text-pretty">
            A glimpse into our beauty treatments, bridal artistry, hair styling, and sunlit salon
            interiors. Select any frame to view closer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-champagne-gold/40 bg-blush-pink flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectImage(item)}
                className="relative aspect-[4/3] w-full overflow-hidden text-left cursor-pointer"
                aria-label={`Inspect ${item.title} — ${item.subtitle}`}
              >
                <BotanicalVisual
                  image={item.image}
                  alt={item.alt}
                  plateVariant={item.plateVariant}
                  plateCaption={item.plateCaption}
                  imgClassName="transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <figcaption className="px-4 py-3 bg-white border-t border-champagne-gold/30 flex items-center justify-between gap-3">
                <span className="font-body text-sm font-medium text-deep-warm-brown">
                  {item.title}
                </span>
                <span className="font-body text-xs font-medium text-rose-deep">
                  {item.subtitle}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
