import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/studioData';

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-20 bg-white border-y border-champagne-gold/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
          <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
            Guest Reflections
          </span>
          <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[38px] font-medium text-deep-warm-brown">
            Kind Words from Our Guests
          </h2>
          <p className="font-body text-sm leading-relaxed text-surface-muted">
            Reflections shared by guests who visited Blush &amp; Bloom Studio for bridal, skin, and
            hair rituals.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="bg-warm-ivory rounded-2xl border border-champagne-gold/60 p-8 flex flex-col justify-between gap-6 h-full"
            >
              <div className="flex flex-col gap-4">
                <div
                  className="flex items-center gap-1 text-champagne-gold"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-champagne-gold text-champagne-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="font-body text-base leading-relaxed text-deep-warm-brown text-pretty">
                  “{item.quote}”
                </p>
              </div>

              <footer className="flex items-center justify-between gap-4 pt-4 border-t border-outline-soft/60">
                <div>
                  <p className="font-body text-sm font-medium text-deep-warm-brown">
                    {item.guestName}
                  </p>
                  <p className="font-body text-xs text-surface-muted">{item.visitType}</p>
                </div>
                <span className="font-body text-xs font-medium text-rose-deep whitespace-nowrap shrink-0">
                  {item.service}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
