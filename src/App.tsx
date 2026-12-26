import { useState } from 'react';
import {
  GALLERY_ITEMS,
  SERVICES,
  type GalleryItem,
  type ServiceItem,
} from './data/studioData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { ConciergeModal } from './components/ConciergeModal';

export default function App() {
  const [selectedServiceTitle, setSelectedServiceTitle] = useState<string>(SERVICES[0].title);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [activeServiceDetail, setActiveServiceDetail] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookService = (service: ServiceItem, addOns: string[] = []) => {
    setSelectedServiceTitle(service.title);
    setSelectedAddOns(addOns);
    setActiveServiceDetail(null);
    scrollToBooking();
  };

  const handleSelectGalleryImage = (item: GalleryItem) => {
    const idx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const handleBookFromLightbox = (serviceId: string) => {
    const match = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
    setLightboxIndex(null);
    handleBookService(match);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-ivory text-deep-warm-brown">
      <Header onBookClick={scrollToBooking} />

      <main className="flex-1">
        <HeroSection onBookClick={scrollToBooking} />
        <AboutSection />
        <ServicesSection
          onSelectServiceDetails={setActiveServiceDetail}
          onBookService={(service) => handleBookService(service)}
        />
        <WhyChooseUsSection />
        <GallerySection onSelectImage={handleSelectGalleryImage} />
        <TestimonialsSection />
        <BookingSection
          selectedServiceTitle={selectedServiceTitle}
          selectedAddOns={selectedAddOns}
          onServiceChange={setSelectedServiceTitle}
          onClearPreselectedAddOns={() => setSelectedAddOns([])}
          onOpenConcierge={() => setConciergeOpen(true)}
        />
      </main>

      <Footer onBookClick={scrollToBooking} />

      <ServiceDetailModal
        service={activeServiceDetail}
        onClose={() => setActiveServiceDetail(null)}
        onReserve={handleBookService}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
        onBookRelated={handleBookFromLightbox}
      />

      <ConciergeModal open={conciergeOpen} onClose={() => setConciergeOpen(false)} />
    </div>
  );
}
