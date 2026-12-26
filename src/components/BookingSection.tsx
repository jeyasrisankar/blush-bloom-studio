import { useEffect, useState } from 'react';
import {
  CalendarCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  SERVICES,
  STUDIO_CONTACT,
  TIME_SLOTS,
  type BookingRecord,
} from '../data/studioData';

interface BookingSectionProps {
  selectedServiceTitle: string;
  selectedAddOns: string[];
  onServiceChange: (title: string) => void;
  onClearPreselectedAddOns: () => void;
  onOpenConcierge: () => void;
}

const STORAGE_KEY = 'blush_bloom_enquiries_v1';

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  selectedServiceTitle,
  selectedAddOns,
  onServiceChange,
  onClearPreselectedAddOns,
  onOpenConcierge,
}: BookingSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTodayIso());
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[1]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [latestBooking, setLatestBooking] = useState<BookingRecord | null>(null);
  const [showSavedList, setShowSavedList] = useState(false);

  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedBookings]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const trimmedName = guestName.trim();
    const trimmedPhone = guestPhone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name so our concierge knows who to welcome.');
      return;
    }

    const digitCount = trimmedPhone.replace(/\D/g, '').length;
    if (digitCount < 7) {
      setError('Please enter a valid contact phone number (at least 7 digits).');
      return;
    }

    if (!preferredDate) {
      setError('Please choose your preferred appointment date.');
      return;
    }

    const code = Math.floor(1000 + Math.random() * 9000);
    const record: BookingRecord = {
      id: `${Date.now()}-${code}`,
      reference: `BB-${code}`,
      guestName: trimmedName,
      guestPhone: trimmedPhone,
      serviceTitle: selectedServiceTitle,
      preferredDate,
      preferredTime,
      addOns: [...selectedAddOns],
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setSavedBookings((prev) => [record, ...prev].slice(0, 10));
    setLatestBooking(record);
    setGuestName('');
    setGuestPhone('');
    setMessage('');
    onClearPreselectedAddOns();
  };

  const handleRemoveBooking = (id: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== id));
    if (latestBooking?.id === id) {
      setLatestBooking(null);
    }
  };

  return (
    <section id="booking" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Appointment Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-champagne-gold/55 p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
              <div className="flex flex-col gap-2">
                <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
                  Reservations
                </span>
                <h2 className="font-headline text-[30px] leading-[1.2] sm:text-[36px] font-medium text-deep-warm-brown">
                  Request Your Appointment
                </h2>
                <p className="font-body text-sm leading-relaxed text-surface-muted text-pretty">
                  Share your preferred treatment and date below. Our studio concierge will confirm
                  your private suite shortly.
                </p>
              </div>

              {savedBookings.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowSavedList((prev) => !prev)}
                  className="font-body text-xs font-medium text-rose-deep underline underline-offset-4 hover:text-deep-warm-brown whitespace-nowrap shrink-0 self-start cursor-pointer"
                >
                  {showSavedList
                    ? 'Hide Enquiries'
                    : `Saved Enquiries (${savedBookings.length})`}
                </button>
              )}
            </div>

            {showSavedList && savedBookings.length > 0 && (
              <div className="mb-8 rounded-2xl bg-warm-ivory border border-champagne-gold/45 p-5 flex flex-col gap-3 animate-atelier-in">
                <p className="font-body text-xs font-medium tracking-[0.1em] uppercase text-rose-deep">
                  Your Recent Requests
                </p>
                <ul className="flex flex-col divide-y divide-outline-soft/50">
                  {savedBookings.map((booking) => (
                    <li
                      key={booking.id}
                      className="py-3 first:pt-1 last:pb-1 flex items-start justify-between gap-4"
                    >
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <p className="font-body text-sm font-medium text-deep-warm-brown truncate">
                          {booking.serviceTitle} ·{' '}
                          <span className="tabular-nums text-rose-deep">{booking.reference}</span>
                        </p>
                        <p className="font-body text-xs text-surface-muted tabular-nums">
                          {booking.guestName} · {booking.preferredDate} at {booking.preferredTime}
                        </p>
                        {booking.addOns.length > 0 && (
                          <p className="font-body text-xs text-surface-muted">
                            Add-ons: {booking.addOns.join(', ')}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveBooking(booking.id)}
                        aria-label={`Remove enquiry ${booking.reference}`}
                        className="p-1.5 text-surface-muted hover:text-error-rose transition-colors shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6" noValidate>
              {/* Full Name */}
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Full Name
                </span>
                <input
                  type="text"
                  name="guestName"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Sophia Bennett"
                  className="w-full rounded-xl px-4 py-3 bg-warm-ivory text-deep-warm-brown placeholder:text-surface-muted/60 border border-outline-soft focus:border-champagne-gold focus:ring-2 focus:ring-champagne-gold/25 focus:outline-none font-body text-sm transition-colors"
                />
              </label>

              {/* Phone */}
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Phone Number
                </span>
                <div className="relative flex items-center">
                  <Phone
                    className="w-4 h-4 text-surface-muted absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="tel"
                    name="guestPhone"
                    required
                    inputMode="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="(555) 000-0000"
                    className="w-full rounded-xl pl-10 pr-4 py-3 bg-warm-ivory text-deep-warm-brown placeholder:text-surface-muted/60 border border-outline-soft focus:border-champagne-gold focus:ring-2 focus:ring-champagne-gold/25 focus:outline-none font-body text-sm transition-colors"
                  />
                </div>
              </label>

              {/* Service Selection */}
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Service Selection
                </span>
                <select
                  name="service"
                  value={selectedServiceTitle}
                  onChange={(e) => {
                    onServiceChange(e.target.value);
                    onClearPreselectedAddOns();
                  }}
                  className="w-full rounded-xl px-4 py-3 bg-warm-ivory text-deep-warm-brown border border-outline-soft focus:border-champagne-gold focus:ring-2 focus:ring-champagne-gold/25 focus:outline-none font-body text-sm transition-colors cursor-pointer"
                >
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title} ({service.priceLabel})
                    </option>
                  ))}
                </select>
              </label>

              {/* Preferred Date */}
              <label className="flex flex-col gap-1.5 w-full">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Preferred Date
                </span>
                <input
                  type="date"
                  name="preferredDate"
                  required
                  min={getTodayIso()}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-xl px-4 py-3 bg-warm-ivory text-deep-warm-brown border border-outline-soft focus:border-champagne-gold focus:ring-2 focus:ring-champagne-gold/25 focus:outline-none font-body text-sm tabular-nums transition-colors"
                />
              </label>

              {/* Preferred Time Slot */}
              <div className="sm:col-span-2 flex flex-col gap-2">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Preferred Arrival Time
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isSelected = preferredTime === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setPreferredTime(slot)}
                        className={`py-2.5 px-2 rounded-xl border font-body text-xs font-medium tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-deep-warm-brown text-white border-deep-warm-brown'
                            : 'bg-warm-ivory text-deep-warm-brown border-outline-soft hover:border-champagne-gold hover:bg-blush-pink/40'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pre-selected Add-Ons Notice */}
              {selectedAddOns.length > 0 && (
                <div className="sm:col-span-2 flex items-center justify-between gap-4 rounded-xl bg-blush-pink/45 border border-champagne-gold/45 px-4 py-2.5">
                  <p className="font-body text-xs text-deep-warm-brown">
                    Selected enhancements:{' '}
                    <span className="font-medium">{selectedAddOns.join(', ')}</span>
                  </p>
                  <button
                    type="button"
                    onClick={onClearPreselectedAddOns}
                    className="font-body text-xs text-rose-deep hover:text-deep-warm-brown underline underline-offset-2 shrink-0 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              )}

              {/* Message */}
              <label className="sm:col-span-2 flex flex-col gap-1.5 w-full">
                <span className="font-body text-xs font-medium tracking-[0.06em] text-deep-warm-brown">
                  Message or Preferences
                </span>
                <textarea
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share any skin sensitivities, bridal dates, or preferred stylist notes..."
                  className="w-full rounded-xl px-4 py-3 bg-warm-ivory text-deep-warm-brown placeholder:text-surface-muted/60 border border-outline-soft focus:border-champagne-gold focus:ring-2 focus:ring-champagne-gold/25 focus:outline-none font-body text-sm transition-colors resize-none"
                />
              </label>

              {error && (
                <p
                  role="alert"
                  className="sm:col-span-2 rounded-xl bg-rose-tint border border-error-rose/35 px-4 py-3 font-body text-xs font-medium text-error-rose"
                >
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-deep-warm-brown text-white font-body text-sm font-medium border border-deep-warm-brown hover:bg-rose-deep hover:border-rose-deep transition-colors duration-200 whitespace-nowrap cursor-pointer"
                >
                  Book Appointment
                </button>
                <span className="font-body text-xs text-surface-muted">
                  No payment required today
                </span>
              </div>

              {latestBooking && (
                <div
                  role="status"
                  className="sm:col-span-2 rounded-2xl bg-blush-pink/75 border border-champagne-gold p-5 text-rose-ink flex items-start gap-3 animate-atelier-in"
                >
                  <CalendarCheck
                    className="w-5 h-5 text-rose-deep shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-1">
                    <p className="font-body text-sm font-medium text-rose-ink">
                      Thank you, {latestBooking.guestName} — your appointment enquiry is saved.
                    </p>
                    <p className="font-body text-xs text-deep-warm-brown tabular-nums">
                      Reference {latestBooking.reference} · {latestBooking.serviceTitle} on{' '}
                      {latestBooking.preferredDate} at {latestBooking.preferredTime}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Studio Concierge Sidebar */}
          <aside
            id="contact"
            className="lg:col-span-5 bg-blush-pink rounded-3xl border border-champagne-gold/55 p-6 sm:p-8 flex flex-col gap-8"
          >
            <div className="flex flex-col gap-2">
              <span className="font-body text-xs font-medium tracking-[0.14em] uppercase text-rose-deep">
                Visit &amp; Connect
              </span>
              <h2 className="font-headline text-[28px] leading-snug font-medium text-deep-warm-brown">
                Studio Concierge
              </h2>
              <p className="font-body text-sm leading-relaxed text-surface-muted">
                Reach our team for bridal party suites, bespoke gift certificates, or treatment
                guidance.
              </p>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white border border-champagne-gold/50 flex items-center justify-center text-rose-deep shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body text-xs font-medium tracking-[0.08em] uppercase text-surface-muted">
                    Studio Address
                  </p>
                  <p className="font-body text-sm text-deep-warm-brown mt-0.5 leading-relaxed">
                    {STUDIO_CONTACT.addressLine1}
                    <br />
                    {STUDIO_CONTACT.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white border border-champagne-gold/50 flex items-center justify-center text-rose-deep shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body text-xs font-medium tracking-[0.08em] uppercase text-surface-muted">
                    Phone
                  </p>
                  <p className="font-body text-sm text-deep-warm-brown mt-0.5 tabular-nums">
                    {STUDIO_CONTACT.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-full bg-white border border-champagne-gold/50 flex items-center justify-center text-rose-deep shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-body text-xs font-medium tracking-[0.08em] uppercase text-surface-muted">
                    Opening Hours
                  </p>
                  <p className="font-body text-sm text-deep-warm-brown mt-0.5 tabular-nums">
                    {STUDIO_CONTACT.hoursLine1}
                  </p>
                  <p className="font-body text-sm text-deep-warm-brown tabular-nums">
                    {STUDIO_CONTACT.hoursLine2}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-champagne-gold/45 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onOpenConcierge}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-rose-deep text-white font-body text-sm font-medium hover:bg-deep-warm-brown transition-colors duration-200 w-full cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Chat with Concierge
              </button>
              <p className="font-body text-xs text-surface-muted text-center">
                Typical response within studio hours
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
