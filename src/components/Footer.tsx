import { STUDIO_CONTACT } from '../data/studioData';

interface FooterProps {
  onBookClick: () => void;
}

export function Footer({ onBookClick }: FooterProps) {
  return (
    <footer className="bg-deep-warm-brown text-white border-t border-champagne-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand Summary */}
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-headline text-[28px] leading-tight font-medium text-white">
              Blush &amp; Bloom Studio
            </span>
            <p className="font-body text-sm text-blush-pink">Where Beauty Blossoms.</p>
            <p className="font-body text-xs leading-relaxed text-white/80 max-w-sm text-pretty">
              A luxury feminine beauty boutique dedicated to personalised care, serene rituals, and
              natural radiance.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="md:col-span-4 flex flex-col gap-3">
            <span className="font-body text-xs font-medium tracking-[0.12em] uppercase text-champagne-gold">
              Explore
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="#home"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                About
              </a>
              <a
                href="#services"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Services
              </a>
              <a
                href="#gallery"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Gallery
              </a>
              <a
                href="#contact"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Contact
              </a>
              <button
                type="button"
                onClick={onBookClick}
                className="font-body text-sm text-left text-white/90 hover:text-champagne-gold transition-colors cursor-pointer"
              >
                Book Visit
              </button>
            </div>
          </nav>

          {/* Connect */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <span className="font-body text-xs font-medium tracking-[0.12em] uppercase text-champagne-gold">
              Connect
            </span>
            <div className="flex flex-col gap-2">
              <a
                href="#contact"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Instagram — {STUDIO_CONTACT.instagram}
              </a>
              <a
                href="#contact"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Pinterest — {STUDIO_CONTACT.pinterest}
              </a>
              <a
                href="#contact"
                className="font-body text-sm text-white/90 hover:text-champagne-gold transition-colors"
              >
                Facebook — {STUDIO_CONTACT.facebook}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-champagne-gold/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/80">
            © 2026 Blush &amp; Bloom Studio. All rights reserved.
          </p>
          <p className="font-body text-xs font-medium text-champagne-gold">
            Where Beauty Blossoms.
          </p>
        </div>
      </div>
    </footer>
  );
}
