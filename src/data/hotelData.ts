export interface Room {
  id: string;
  name: string;
  category: 'Suite' | 'Villa' | 'Penthouse';
  tagline: string;
  description: string;
  pricePerNight: number;
  sizeSqM: number;
  maxGuests: number;
  view: string;
  primaryImage: string;
  gallery: string[];
  amenities: string[];
  features: string[];
}

export interface ExperienceItem {
  id: string;
  title: string;
  category: 'Wellness' | 'Gastronomy' | 'Expedition' | 'Leisure';
  subtitle: string;
  description: string;
  timing: string;
  image: string;
  details: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Interiors' | 'Gastronomy' | 'Wellness';
  image: string;
  caption: string;
  year: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  publication: string;
  location: string;
}

export const ROOMS_DATA: Room[] = [
  {
    id: 'sanctuary-suite',
    name: 'The Sanctuary Suite',
    category: 'Suite',
    tagline: 'Monolithic calm with private ocean-facing courtyard',
    description: 'Designed as an ode to modern brutalism framed by coastal serenity. Hand-carved granite bath, floor-to-ceiling Belgian glass, private teak pool, and bespoke linen bedding.',
    pricePerNight: 1250,
    sizeSqM: 145,
    maxGuests: 2,
    view: 'Bay of Bengal Horizon',
    primaryImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=1600'
    ],
    amenities: ['Private Heated Plunge Pool', '24h Personal Butler Service', 'Freestanding Stone Soaking Tub', 'Aesop Bath Products', 'Custom Sound System', 'Private Dining Terrace'],
    features: ['High-speed Wi-Fi', 'Custom Bar & Sommelier Selection', 'Daily Housekeeping & Turndown', 'Walk-in Dressing Room']
  },
  {
    id: 'monolith-penthouse',
    name: 'The Monolith Penthouse',
    category: 'Penthouse',
    tagline: 'Dual-level residence atop the coastal edge',
    description: 'Our flagship architectural residence. Features a 360-degree wraparound sky deck, private thermal spa, dining table for eight, and a floating cantilevered infinity edge.',
    pricePerNight: 2800,
    sizeSqM: 320,
    maxGuests: 4,
    view: 'Panoramic Coastal & Skyline',
    primaryImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1600'
    ],
    amenities: ['Private Rooftop Thermal Spa', 'Dedicated Master Chef on Call', 'Wraparound Ocean Terrace', 'Private Elevator Access', 'Integrated Bang & Olufsen Audio'],
    features: ['Chauffeur Service Included', 'Cellar Access', 'Dual Dressing Rooms', 'Custom Fragrance Bar']
  },
  {
    id: 'courtyard-villa',
    name: 'Courtyard Pavilion Villa',
    category: 'Villa',
    tagline: 'Secluded sanctuary encircled by indigenous flora',
    description: 'Enclosed within ancient black stone walls, this standalone villa features an open-air rain shower, private lily pond, double daybeds, and secluded dining grove.',
    pricePerNight: 1850,
    sizeSqM: 210,
    maxGuests: 3,
    view: 'Private Botanical Courtyard',
    primaryImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80&w=1600'
    ],
    amenities: ['Outdoor Open-air Rain Shower', 'Private Lily Pond & Daybed', 'Organic Herbal Tea Bar', 'Dyson Hair Care System', 'Bespoke Evening Elixirs'],
    features: ['Private Garden Path', 'Curated Art Collection', 'King Featherbed', 'Silent Climate Control']
  },
  {
    id: 'atelier-suite',
    name: 'The Atelier Suite',
    category: 'Suite',
    tagline: 'Minimalist studio designed for deep focus and repose',
    description: 'A study in quiet luxury. Dark smoked oak floors, brutalist concrete accents, custom reading daybed, and a curated library of design and architectural volumes.',
    pricePerNight: 950,
    sizeSqM: 95,
    maxGuests: 2,
    view: 'Reflecting Pool View',
    primaryImage: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1600',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1600'
    ],
    amenities: ['Curated Architectural Library', 'Analogue Vinyl Sound System', 'Espresso & Pour-over Bar', 'Custom Linen Loungewear', 'Walk-in Rainfall Shower'],
    features: ['Workspace Desk', 'Organic Cotton Robes', 'Zero-Noise Acoustic Insulation']
  }
];

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'thermal-baths',
    title: 'The Thermal Sanctuary',
    category: 'Wellness',
    subtitle: 'Cold plunges, herbal steam caves & basalt stone therapies',
    description: 'Carved directly into volcanic black granite, our subterranean wellness wing utilizes mineralized saltwater springs and ancient botanical hydrotherapy.',
    timing: '06:00 — 22:00 Daily',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1600',
    details: ['Subterranean Salt Pool', 'Cryo-Plunge (8°C)', 'Herbal Steam Vault', 'Custom Ayurvedic Oils']
  },
  {
    id: 'botanical-dining',
    title: 'NÒRA Gastronomy',
    category: 'Gastronomy',
    subtitle: 'Seasonal coastal hyper-local tasting menu by Chef Aris Thorne',
    description: 'An omakase-inspired journey through South Indian coastal produce, fire-roasted botanical infusions, and rare natural wines.',
    timing: '19:00 — 23:00 (Reservations Only)',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=1600',
    details: ['12-Course Seasonal Menu', 'Natural Wine Pairing', 'Private Chef Room', 'Zero-waste Philosophy']
  },
  {
    id: 'infinity-pool',
    title: 'The Obsidian Pool',
    category: 'Leisure',
    subtitle: 'Floating above the waves on a suspended basalt monolith',
    description: 'A 40-meter heated obsidian tile pool that merges seamlessly into the Bay of Bengal ocean line. Serves raw juices by day and natural wines at sunset.',
    timing: 'Sunrise — Midnight',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=1600',
    details: ['Heated Obsidian Water', 'Private Sun Cabanas', 'Sunset Cocktail Hour', 'Underwater Acoustics']
  },
  {
    id: 'coastal-expedition',
    title: 'Temple Coast Yachting',
    category: 'Expedition',
    subtitle: 'Private wooden cutter voyage to ancient shore monuments',
    description: 'Embark at dawn on our custom teak vessel toward the 7th-century rock temples of Mahabalipuram, accompanied by an resident architectural historian.',
    timing: 'Dawn & Dusk Excursions',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1600',
    details: ['Private Skipper & Historian', 'Champagne Breakfast on Board', 'Secluded Cove Snorkeling', 'Custom Photography Service']
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'arch-1',
    title: 'The Monolith Entrance',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    caption: 'Monolithic concrete entrance portal designed to frame coastal light.',
    year: '2025'
  },
  {
    id: 'int-1',
    title: 'Sanctuary Lounge',
    category: 'Interiors',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600',
    caption: 'Low-slung teak seating against hand-troweled plaster walls.',
    year: '2025'
  },
  {
    id: 'gast-1',
    title: 'NÒRA Kitchen Fire',
    category: 'Gastronomy',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=1600',
    caption: 'Open wood-fire hearth preparing coastal botanicals.',
    year: '2025'
  },
  {
    id: 'well-1',
    title: 'Subterranean Salt Pool',
    category: 'Wellness',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1600',
    caption: 'Quiet hydrotherapy vault illuminated by skylight aperture.',
    year: '2025'
  },
  {
    id: 'arch-2',
    title: 'Ocean Facade Cantilever',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
    caption: 'Black stone cantilever projecting over the tide line.',
    year: '2025'
  },
  {
    id: 'int-2',
    title: 'Penthouse Bath Sanctuary',
    category: 'Interiors',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1600',
    caption: 'Single-block granite bathtub facing the open horizon.',
    year: '2025'
  }
];

export const PRESS_DATA: ReviewItem[] = [
  {
    id: 'vogue',
    quote: 'A breathtaking masterclass in brutalist luxury. L’Édition redefines coastal hospitality into a living work of editorial art.',
    author: 'Elena Rostova',
    publication: 'VOGUE LIVING',
    location: 'MILAN'
  },
  {
    id: 'ad',
    quote: 'Raw stone, light shadow games, and immense quiet. Quite simply the most extraordinary architectural hotel opened this decade.',
    author: 'Marcus Vance',
    publication: 'ARCHITECTURAL DIGEST',
    location: 'NEW YORK'
  },
  {
    id: 'wallpaper',
    quote: 'The intersection of high fashion restraint and coastal mysticism. Unforgettable in every single dimension.',
    author: 'Chloe Dupont',
    publication: 'WALLPAPER*',
    location: 'LONDON'
  }
];

// LocalStorage helpers for fully working booking persistence
export interface BookingRecord {
  id: string;
  createdAt: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  roomName: string;
  totalPrice: number;
  addons: string[];
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  specialRequests: string;
}

export const saveBookingToStorage = (booking: Omit<BookingRecord, 'id' | 'createdAt'>): BookingRecord => {
  const existingStr = localStorage.getItem('edition_bookings');
  const existing: BookingRecord[] = existingStr ? JSON.parse(existingStr) : [];
  
  const newBooking: BookingRecord = {
    ...booking,
    id: 'EDT-' + Math.floor(100000 + Math.random() * 900000),
    createdAt: new Date().toISOString()
  };
  
  existing.unshift(newBooking);
  localStorage.setItem('edition_bookings', JSON.stringify(existing));
  return newBooking;
};

export const getBookingsFromStorage = (): BookingRecord[] => {
  const existingStr = localStorage.getItem('edition_bookings');
  return existingStr ? JSON.parse(existingStr) : [];
};
