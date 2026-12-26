export type ServiceCategory = 'all' | 'hair-bridal' | 'skin-spa' | 'nails-brows';

export type PlateVariant = 'spa' | 'brow-lash' | 'botanical';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  priceFrom: number;
  priceLabel: string;
  duration: string;
  summary: string;
  description: string;
  image?: string;
  plateVariant?: PlateVariant;
  plateCaption?: string;
  imageAlt: string;
  ritualSteps: string[];
  botanicals: string[];
  addOns: { id: string; label: string; price: number }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  plateVariant?: PlateVariant;
  plateCaption?: string;
  alt: string;
  serviceId: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  guestName: string;
  visitType: string;
  service: string;
  rating: number;
}

export interface StudioPillar {
  id: string;
  title: string;
  description: string;
  icon: 'heart' | 'award' | 'sparkles' | 'flower';
}

export interface BookingRecord {
  id: string;
  reference: string;
  guestName: string;
  guestPhone: string;
  serviceTitle: string;
  preferredDate: string;
  preferredTime: string;
  addOns: string[];
  message: string;
  createdAt: string;
}

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_luxury_salon_1798274072006.jpg',
  interior: '/src/assets/images/about_salon_interior_1798274072415.jpg',
  hair: '/src/assets/images/service_hair_styling_1798274073223.jpg',
  bridal: '/src/assets/images/service_bridal_makeup_1798274074830.jpg',
  facial: '/src/assets/images/service_facial_skincare_1798274074357.jpg',
  nails: '/src/assets/images/service_manicure_pedicure_1798274074842.jpg',
} as const;

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Rituals' },
  { id: 'hair-bridal', label: 'Hair & Bridal' },
  { id: 'skin-spa', label: 'Skin & Spa' },
  { id: 'nails-brows', label: 'Nails & Brows' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'hair-styling',
    title: 'Hair Styling & Treatments',
    category: 'hair-bridal',
    categoryLabel: 'Hair & Bridal',
    priceFrom: 95,
    priceLabel: 'From $95',
    duration: '60–90 min',
    summary:
      'Silk blowouts, sculptural waves, and deep botanical gloss masks for luminous, touchable hair.',
    description:
      'Each styling session begins with a warm camellia-oil scalp massage and purifying botanical cleanse before shaping glossy waves or a sleek silk blowout tailored to your natural texture.',
    image: STUDIO_IMAGES.hair,
    imageAlt: 'Soft glossy waves created during a Hair Styling & Treatments session',
    ritualSteps: [
      'Aromatherapy consultation & texture analysis',
      'Warm rosewater cleanse & camellia scalp massage',
      'Deep botanical gloss or keratin repair mask',
      'Precision blowout or sculpted editorial wave finish',
    ],
    botanicals: ['Cold-Pressed Camellia Oil', 'Damask Rose Hydrosol', 'Silk Amino Acids'],
    addOns: [
      { id: 'hair-scalp-elixir', label: 'Rosemary Scalp Elixir', price: 25 },
      { id: 'hair-bond-mask', label: 'Intensive Bond Repair Mask', price: 35 },
    ],
  },
  {
    id: 'bridal-makeup',
    title: 'Bridal Makeup',
    category: 'hair-bridal',
    categoryLabel: 'Hair & Bridal',
    priceFrom: 280,
    priceLabel: 'From $280',
    duration: '90–120 min',
    summary:
      'Soft-focus, long-wear bridal artistry including private preview trial and skin-prep hydration.',
    description:
      'Designed to photograph effortlessly from morning sunlight to midnight celebration, our bridal artistry balances luminous glass-skin preparation with weightless, enduring pigments.',
    image: STUDIO_IMAGES.bridal,
    imageAlt: 'Radiant soft-focus Bridal Makeup application',
    ritualSteps: [
      'Private bridal palette & veil-harmony consultation',
      'Illuminating lymphatic skin-prep & rose quartz mist',
      'Weightless luminous complexion & custom lash placement',
      'Setting ritual with take-home touch-up lip silk',
    ],
    botanicals: ['White Peony Extract', 'Squalane Radiance Drops', 'Chamomile Eye Serum'],
    addOns: [
      { id: 'bridal-trial', label: 'Extended 90-Min Preview Trial', price: 110 },
      { id: 'bridal-decollete', label: 'Illuminating Body & Shoulder Finish', price: 45 },
    ],
  },
  {
    id: 'facial-skincare',
    title: 'Facial & Skincare',
    category: 'skin-spa',
    categoryLabel: 'Skin & Spa',
    priceFrom: 140,
    priceLabel: 'From $140',
    duration: '60–75 min',
    summary:
      'Restorative rose-quartz sculpting, gentle enzyme resurfacing, and deeply hydrating botanical serums.',
    description:
      'An unhurried dermal ritual combining gentle botanical enzyme exfoliation, cooling rose-quartz gua sha drainage, and layered moisture infusion to restore calm, supple radiance.',
    image: STUDIO_IMAGES.facial,
    imageAlt: 'Calming botanical Facial & Skincare treatment with rose quartz',
    ritualSteps: [
      'Skin barrier assessment & steamed muslin compress',
      'Gentle hibiscus & oat enzyme resurfacing',
      'Sculpting rose-quartz gua sha lymphatic massage',
      'Custom bio-cellulose mask & botanical oil seal',
    ],
    botanicals: ['Rosehip Seed Oil', 'Hibiscus Flower Acids', 'Centella Asiatica'],
    addOns: [
      { id: 'facial-led', label: 'Warm Amber LED Light Therapy', price: 40 },
      { id: 'facial-neck', label: 'Neck & Décolleté Sculpting', price: 30 },
    ],
  },
  {
    id: 'manicure-pedicure',
    title: 'Manicure & Pedicure',
    category: 'nails-brows',
    categoryLabel: 'Nails & Brows',
    priceFrom: 75,
    priceLabel: 'From $75',
    duration: '50–75 min',
    summary:
      'Detailed cuticle care, warm shea butter massage, and sheer blush or classic French finishes.',
    description:
      'Clean, architectural nail grooming finished with sheer milky blushes, delicate micro-French tips, or high-gloss strengthening overlays alongside a warm mineral soak and hand massage.',
    image: STUDIO_IMAGES.nails,
    imageAlt: 'Minimalist blush-nude Manicure & Pedicure nail care',
    ritualSteps: [
      'Warm pink Himalayan salt & rose petal soak',
      'Precision cuticle refinement & nail shaping',
      'Whipped shea butter & sweet almond massage',
      'Breathable sheer blush or classic French polish',
    ],
    botanicals: ['Unrefined Shea Butter', 'Sweet Almond Oil', 'Rosewater Mineral Salts'],
    addOns: [
      { id: 'nail-paraffin', label: 'Warm Botanical Wax Treatment', price: 20 },
      { id: 'nail-french', label: 'Micro-French Tip Artistry', price: 15 },
    ],
  },
  {
    id: 'spa-relaxation',
    title: 'Spa & Relaxation',
    category: 'skin-spa',
    categoryLabel: 'Skin & Spa',
    priceFrom: 165,
    priceLabel: 'From $165',
    duration: '75–90 min',
    summary:
      'Aromatic warm-stone rituals, tension-melting scalp therapy, and quiet herbal tea service.',
    description:
      'Step into our hushed private sanctuary suite for a restorative full-body unwinding ritual featuring smooth basalt warm stones, tailored aromatherapy blends, and unhurried stillness.',
    plateVariant: 'spa',
    plateCaption: 'Sanctuary Suite IV',
    imageAlt: 'Editorial illustration representing the tranquil Spa & Relaxation sanctuary ritual',
    ritualSteps: [
      'Custom essential oil inhalation & herbal tea arrival',
      'Warm basalt stone back, shoulder & neck release',
      'Pressure-point scalp & temple tranquility therapy',
      'Quiet post-ritual rest with chamomile infusion',
    ],
    botanicals: ['French Lavender Oil', 'Bergamot Peel', 'Warm Basalt Minerals'],
    addOns: [
      { id: 'spa-dry-brush', label: 'Botanical Dry Brushing Prelude', price: 35 },
      { id: 'spa-foot-wrap', label: 'Heated Lavender Foot Wrap', price: 25 },
    ],
  },
  {
    id: 'brow-lash',
    title: 'Eyebrow & Lash Treatments',
    category: 'nails-brows',
    categoryLabel: 'Nails & Brows',
    priceFrom: 65,
    priceLabel: 'From $65',
    duration: '45–60 min',
    summary:
      'Bespoke brow mapping, keratin lash lifts, and nourishing tinting to frame your natural features.',
    description:
      'Thoughtfully proportioned brow shaping and conditioning keratin lash lifts that enhance your eye shape with effortless, wake-up-ready definition—no harsh lines or heavy residue.',
    plateVariant: 'brow-lash',
    plateCaption: 'Lash & Brow Atelier',
    imageAlt: 'Editorial illustration representing Eyebrow & Lash Treatments at Blush & Bloom Studio',
    ritualSteps: [
      'Golden-ratio brow mapping to complement bone structure',
      'Gentle shaping, feathering, & botanical tinting',
      'Nourishing keratin lash lift & curl calibration',
      'Conditioning castor & peptide finishing serum',
    ],
    botanicals: ['Organic Castor Peptide', 'Panthenol Silk Complex', 'Soothing Aloe Vera'],
    addOns: [
      { id: 'brow-lamination', label: 'Feather Brow Lamination', price: 35 },
      { id: 'lash-hydrogel', label: 'Cooling Rose Eye Mask', price: 18 },
    ],
  },
];

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: 'personalised',
    title: 'Personalised Beauty Care',
    description: 'Every visit opens with an unhurried consultation tailored to your features and goals.',
    icon: 'heart',
  },
  {
    id: 'professionals',
    title: 'Experienced Professionals',
    description: 'Senior stylists, bridal artists, and dermal therapists with years of editorial craft.',
    icon: 'award',
  },
  {
    id: 'products',
    title: 'Premium Products',
    description: 'Clean, skin-loving botanical elixirs and couture beauty formulations chosen for lasting glow.',
    icon: 'sparkles',
  },
  {
    id: 'atmosphere',
    title: 'Relaxing Atmosphere',
    description: 'Soft sunlit rooms, warm linens, and serene acoustics designed for complete restoration.',
    icon: 'flower',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'salon-interior',
    title: 'Salon Interior',
    subtitle: 'Main Suite',
    image: STUDIO_IMAGES.interior,
    alt: 'Sunlit salon suite with arched gold mirrors and blush velvet seating',
    serviceId: 'hair-styling',
    note: 'Sun-drenched limewash walls, travertine consoles, and arched champagne-gold mirrors define our calm atelier.',
  },
  {
    id: 'bridal-artistry',
    title: 'Bridal Artistry',
    subtitle: 'Luminous Glow',
    image: STUDIO_IMAGES.bridal,
    alt: 'Soft-focus bridal makeup artistry with warm veil lighting',
    serviceId: 'bridal-makeup',
    note: 'Soft-focus radiant skin and dusty-rose accents composed to endure every chapter of your celebration.',
  },
  {
    id: 'hair-styling-gallery',
    title: 'Hair Styling',
    subtitle: 'Editorial Waves',
    image: STUDIO_IMAGES.hair,
    alt: 'Glossy silk waves hair styling finish in sunlit studio',
    serviceId: 'hair-styling',
    note: 'Touchably soft sculpted movement sealed with our signature cold-pressed camellia gloss treatment.',
  },
  {
    id: 'beauty-treatments',
    title: 'Beauty Treatments',
    subtitle: 'Rose Quartz Facial',
    image: STUDIO_IMAGES.facial,
    alt: 'Botanical facial and rose quartz gua sha setup on travertine stone',
    serviceId: 'facial-skincare',
    note: 'Restorative enzyme resurfacing paired with chilled rose-quartz sculpting and layered floral oils.',
  },
  {
    id: 'nail-atelier',
    title: 'Nail Atelier',
    subtitle: 'Sheer Blush',
    image: STUDIO_IMAGES.nails,
    alt: 'Blush-nude manicure resting on warm cream travertine marble',
    serviceId: 'manicure-pedicure',
    note: 'Minimalist milky-blush finishes, precise cuticle grooming, and warm shea butter hand care.',
  },
  {
    id: 'botanical-rituals',
    title: 'Botanical Rituals',
    subtitle: 'Curated Care',
    plateVariant: 'botanical',
    plateCaption: 'Apothecary Archive',
    alt: 'Editorial plate of curated botanical serums, rose hydrosol, and silk studio rituals',
    serviceId: 'spa-relaxation',
    note: 'Small-batch floral hydrosols, calming essential oils, and organic linen wraps prepared fresh for each suite.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Every detail felt unhurried and deeply personal—from the warm herbal tea on arrival to my bridal glow that lasted until midnight.',
    guestName: 'Camille Laurent',
    visitType: 'Bridal Client',
    service: 'Bridal Makeup',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'The rose-quartz facial left my skin calm and luminous for days. The studio truly feels like a quiet sanctuary away from the city.',
    guestName: 'Elena Vance',
    visitType: 'Regular Guest',
    service: 'Facial & Skincare',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'My blowout and botanical gloss treatment gave my hair effortless movement without feeling over-styled. Thoughtful care from start to finish.',
    guestName: 'Nadia Moreau',
    visitType: 'Salon Guest',
    service: 'Hair Styling',
    rating: 5,
  },
];

export const TIME_SLOTS = [
  '9:30 AM',
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
] as const;

export const STUDIO_CONTACT = {
  addressLine1: '248 Blossom Row, Suite 3B',
  addressLine2: 'Garden Quarter, San Francisco, CA',
  phone: '+1 (555) 014-8920',
  hoursLine1: 'Tue – Sat: 9:30 AM – 7:00 PM',
  hoursLine2: 'Sun: 10:00 AM – 4:00 PM (Mon Closed)',
  instagram: '@blushandbloom.studio',
  pinterest: 'Blush & Bloom Atelier',
  facebook: 'Blush & Bloom Studio',
} as const;
