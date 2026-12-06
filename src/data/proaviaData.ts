export type TourCategory =
  | 'all'
  | 'coast'
  | 'desert'
  | 'culture'
  | 'multi-day';

export interface TourItem {
  id: string;
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  category: Exclude<TourCategory, 'all'>;
  startingPriceUsd: number;
  duration: string;
  departureHub: string;
  availability: string;
  summary: string;
  description: string;
  overviewNote: string;
  beforeYouBook: string[];
  highlights: string[];
  inclusions: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceOption {
  id: string;
  route: string;
  title: string;
  subtitle: string;
  detail: string;
  startingNote: string;
  highlights: string[];
}

export interface ServiceDivision {
  id: string;
  route: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  rateHighlight?: string;
  options: ServiceOption[];
}

export interface ServiceSubpageData {
  route: string;
  kicker: string;
  title: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  whatWeProvideTitle: string;
  bullets: string[];
  whatWeNeed: string;
  pricingLabel: string;
  faqs: { q: string; a: string }[];
  relatedLinks?: { label: string; route: string; note: string }[];
}

export interface VehicleOption {
  id: string;
  name: string;
  category: string;
  passengers: string;
  luggage: string;
  transmission: string;
  idealFor: string;
  image: string;
  imageAlt: string;
}

export const PROAVIA_CONTACT = {
  companyName: 'ProAvia Travel & Tours',
  tagline: 'Your Journey. Our Priority.',
  legalName: 'Proavia Tour Car Hire and Transfers CC',
  ntbCategory: 'Namibia Tourism Board registered · Tour and safari operators in the Erongo Region',
  ntbDirectoryUrl: 'https://visitnamibia.com.na/directory/proavia-tour-car-hire-and-transfers-cc/',
  streetAddress: '678 Sam Nujoma Avenue, Walvis Bay, Erongo, Namibia',
  secondaryHub: 'Windhoek, Namibia',
  whatsappDisplay: '+264 81 810 9185',
  whatsappHref: 'https://wa.me/264818109185',
  phoneDisplay: '+264 83 675 9511',
  phoneHref: 'tel:+264836759511',
  email: 'bookings@proaviainc.com',
  facebookUrl: 'https://www.facebook.com/ProaviaHoldingsNamibia',
};

export const MEDIA = {
  logo: '/proavia-media/proavia-official-full-logo.webp',
  favicon: '/proavia-media/proavia-favicon.png',
  heroPoster: '/proavia-media/proavia-hero-video-poster.webp',
  heroVideo: '/proavia-media/proavia-hero-fpv-web-720p.mp4',
  vehicleFortuner: '/proavia-media/fleet-fortuner.webp',
  vehicleShuttle: '/proavia-media/fleet-shuttle.webp',
  vehicleCoastalSuv: '/proavia-media/fleet-suv.webp',
  airport: '/proavia-media/real-airport.webp',
  accommodation: '/proavia-media/accommodation-lodge.webp',
  sandwichHarbour: '/proavia-media/client-sandwich-harbour-dunes-aerial.webp',
  catamaran: '/proavia-media/client-catamaran-women-group-harbour.webp',
  spitzkoppeArch: '/proavia-media/client-spitzkoppe-rock-arch-man.webp',
  spitzkoppeSunset: '/proavia-media/client-spitzkoppe-sunset-man-sitting.webp',
  etosha: '/proavia-media/client-etosha-elephant-zebra-waterhole.webp',
  skeletonCoast: '/proavia-media/client-skeleton-coast-shipwreck.webp',
  moonValley: '/proavia-media/client-moon-valley-sunset-group.webp',
  swakopmund: '/proavia-media/client-swakopmund-jetty-sunset.webp',
  capeFurSeals: '/proavia-media/client-cape-fur-seals-colony.webp',
  flight: '/proavia-media/service-flight.webp',
};

export const FLEET_VEHICLES: VehicleOption[] = [
  {
    id: 'toyota-fortuner',
    name: 'Toyota Fortuner 4x4',
    category: '4x4 touring SUV',
    passengers: 'Up to 5 passengers',
    luggage: '4 large suitcases',
    transmission: 'Automatic, high and low range 4WD',
    idealFor: 'Built for gravel highways, Sossusvlei, Damaraland, and Etosha on self-drive or chauffeur bookings.',
    image: MEDIA.vehicleFortuner,
    imageAlt: 'Unbranded pearl-white Toyota Fortuner 4x4 SUV along the Namibian Atlantic coast road',
  },
  {
    id: 'expedition-4x4',
    name: 'Executive touring SUV',
    category: 'Highway and city SUV',
    passengers: 'Up to 5 passengers',
    luggage: 'Up to 4 large suitcases',
    transmission: 'Automatic, all-wheel drive',
    idealFor: 'Suited for Windhoek arrivals, Walvis Bay and Swakopmund transfers, and corporate schedules.',
    image: MEDIA.vehicleCoastalSuv,
    imageAlt: 'Unbranded white executive touring SUV in Windhoek with Namibian plate N 00021 W',
  },
  {
    id: 'executive-shuttle',
    name: 'Toyota HiAce passenger shuttle',
    category: 'Group shuttles and transfers',
    passengers: '6 to 12 passengers',
    luggage: 'Dedicated luggage bay',
    transmission: 'Chauffeur-driven',
    idealFor: 'Used for Walvis Bay WVB and Windhoek WDH airport pickups, group delegations, and city shuttles.',
    image: MEDIA.vehicleShuttle,
    imageAlt: 'Unbranded white Toyota HiAce airport shuttle van with Namibian plate N 00003 W',
  },
];

export const TOURS: TourItem[] = [
  {
    id: 'sandwich-harbour',
    slug: 'sandwich-harbour',
    route: '/services/tours/sandwich-harbour/',
    title: 'Sandwich Harbour expedition',
    shortTitle: 'Sandwich Harbour',
    categoryLabel: 'Dunes and coast',
    category: 'coast',
    startingPriceUsd: 179,
    duration: 'Half day, 4 to 5 hours',
    departureHub: 'Walvis Bay and Swakopmund',
    availability: 'Daily on request, tide dependent',
    summary: 'Explore where tall Namib sand dunes meet the Atlantic Ocean by 4x4.',
    description:
      'Drive south past the Kuiseb River Delta and Walvis Bay lagoon before climbing steep coastal sand dunes in a 4x4 vehicle with a local guide.',
    overviewNote:
      'This 4 to 5 hour expedition includes a certified guide, 4x4 transport, hotel or port pickup and drop-off, park entry permits, and coastal refreshments.',
    beforeYouBook: [
      'Ask our team about current tide timing and beach access for your preferred date.',
      'Bring a windbreaker for Atlantic sea mist and sunglasses for dune glare.',
    ],
    highlights: [
      'Walvis Bay lagoon flamingo and salt pan viewing',
      'Guided 4x4 dune driving above the Atlantic surf',
      'Sparkling wine and light Namibian snacks served on the dunes',
    ],
    inclusions: ['4x4 vehicle and certified guide', 'Namib-Naukluft Park permits', 'Refreshments and hotel pickup'],
    image: MEDIA.sandwichHarbour,
    imageAlt: 'Aerial view of golden Sandwich Harbour dunes meeting the Atlantic Ocean in Namibia',
  },
  {
    id: 'atlantic-catamaran',
    slug: 'atlantic-catamaran',
    route: '/services/tours/atlantic-catamaran/',
    title: 'Atlantic catamaran cruise',
    shortTitle: 'Atlantic catamaran',
    categoryLabel: 'Marine cruise',
    category: 'coast',
    startingPriceUsd: 69,
    duration: 'Morning, 3.5 hours',
    departureHub: 'Walvis Bay Waterfront',
    availability: 'Daily morning departures',
    summary: 'Sail across Walvis Bay lagoon to spot Cape fur seals, pelicans, and dolphins.',
    description:
      'Cruise across the sheltered waters of Walvis Bay lagoon toward Pelican Point lighthouse as wild Cape fur seals, white pelicans, and seasonal dolphins swim nearby.',
    overviewNote:
      'Morning marine excursion in Walvis Bay lagoon with fresh local oysters, savoury snacks, sparkling wine, and close wildlife viewing.',
    beforeYouBook: [
      'Confirm morning boarding times at the Walvis Bay Waterfront and request harbour transfers if needed.',
      'Wear warm layered clothing for ocean breezes.',
    ],
    highlights: [
      'Pelican Point seal colony and lighthouse pass',
      'Fresh Walvis Bay oysters and sparkling wine served onboard',
      'Calm lagoon waters suited to families and cruise guests',
    ],
    inclusions: ['Catamaran cruise ticket', 'Fresh oysters and savoury platters', 'Local harbour transfers on request'],
    image: MEDIA.catamaran,
    imageAlt: 'Guests onboard a catamaran excursion in Walvis Bay harbour',
  },
  {
    id: 'spitzkoppe-adventure',
    slug: 'spitzkoppe',
    route: '/services/tours/spitzkoppe/',
    title: 'Spitzkoppe day drive',
    shortTitle: 'Spitzkoppe drive',
    categoryLabel: 'Desert route',
    category: 'desert',
    startingPriceUsd: 139,
    duration: 'Full day, 8 hours',
    departureHub: 'Walvis Bay and Swakopmund',
    availability: 'On request',
    summary: 'Visit red granite peaks, natural rock arches, and ancient rock paintings.',
    description:
      'Travel inland across the Namib gravel plains to the Spitzkoppe granite massif. Walk beneath the stone arch, inspect prehistoric rock art, and watch late-afternoon sunlight on the rock faces.',
    overviewNote:
      'Full-day inland excursion with private touring transport, community conservancy entry, a guided rock-art walk, and picnic lunch.',
    beforeYouBook: [
      'Wear closed walking shoes for uneven granite slopes and desert trails.',
      'Tell us if you prefer a morning departure or late-afternoon sunset schedule.',
    ],
    highlights: [
      'Natural granite rock bridge and Bushman Paradise art sites',
      'Guided geology and local history walk',
      'Panoramic views across the Erongo plains',
    ],
    inclusions: ['Private return vehicle and guide', 'Community conservancy entry fees', 'Picnic lunch and cold drinks'],
    image: MEDIA.spitzkoppeArch,
    imageAlt: 'Traveller beneath the red granite rock arch at Spitzkoppe, Namibia',
  },
  {
    id: 'classic-namibia',
    slug: 'classic-namibia',
    route: '/services/tours/classic-namibia/',
    title: 'Classic Namibia circuit',
    shortTitle: 'Classic Namibia',
    categoryLabel: 'Multi-day circuit',
    category: 'multi-day',
    startingPriceUsd: 2490,
    duration: '7 to 10 days, custom route',
    departureHub: 'Windhoek or Walvis Bay',
    availability: 'Custom dates year-round',
    summary: 'Plan a longer itinerary connecting desert dunes, coast, and Etosha wildlife reserves.',
    description:
      'This multi-day cross-country route connects Sossusvlei dunes, the Atlantic coast at Swakopmund, and wildlife waterholes inside Etosha National Park.',
    overviewNote:
      'Custom itinerary arranged around your arrival airport WDH or WVB, preferred lodge level, and choice of guided or self-drive Toyota Fortuner 4x4.',
    beforeYouBook: [
      'Share your arrival and departure flights so we align daily driving distances.',
      'Let us know whether you want a private driver-guide or a self-drive 4x4.',
    ],
    highlights: [
      'Sossusvlei, Deadvlei, and Sesriem Canyon sunrise visit',
      'Coastal exploration across Walvis Bay and Swakopmund',
      'Etosha National Park game drives and pre-booked lodges',
    ],
    inclusions: ['Dedicated 4x4 vehicle or driver-guide', 'Pre-booked lodge stays', 'Park fees and route support'],
    image: MEDIA.etosha,
    imageAlt: 'Elephant and zebras gathered beside an Etosha National Park waterhole in Namibia',
  },
  {
    id: 'skeleton-coast',
    slug: 'skeleton-coast',
    route: '/services/tours/skeleton-coast/',
    title: 'Skeleton Coast expedition',
    shortTitle: 'Skeleton Coast',
    categoryLabel: 'Coastal drive',
    category: 'coast',
    startingPriceUsd: 79,
    duration: 'Half or full day, 4 to 7 hours',
    departureHub: 'Walvis Bay and Swakopmund',
    availability: 'On request',
    summary: 'Travel north past weathered shipwrecks, salt pans, and the Cape Cross seal colony.',
    description:
      'Drive northward along the cold Benguela current past coastal shipwrecks, lichen fields, and the Cape Cross fur seal reserve where salt pans meet the Atlantic surf.',
    overviewNote:
      'Guided coastal drive north along the Dorob and Skeleton Coast corridor, with shipwreck stops and Cape Cross reserve access.',
    beforeYouBook: [
      'Coastal mornings are often cool and misty, so pack a warm jacket.',
      'Pickup from Swakopmund and a Henties Bay lunch stop can be added on request.',
    ],
    highlights: [
      'Zelia shipwreck and coastal salt-pan views',
      'Cape Cross fur seal reserve boardwalk visit',
      'Optional coastal lunch stop in Henties Bay',
    ],
    inclusions: ['4x4 coastal transport and guide', 'Conservancy and reserve entrance permits', 'Bottled water and snacks'],
    image: MEDIA.skeletonCoast,
    imageAlt: 'Historic shipwreck resting on the misty Skeleton Coast shoreline',
  },
  {
    id: 'moon-valley',
    slug: 'moon-valley',
    route: '/services/tours/moon-valley/',
    title: 'Moon Valley and Welwitschia plains',
    shortTitle: 'Moon Valley',
    categoryLabel: 'Desert route',
    category: 'desert',
    startingPriceUsd: 169,
    duration: 'Half day, 4.5 hours',
    departureHub: 'Swakopmund and Walvis Bay',
    availability: 'On request',
    summary: 'See eroded river canyons and ancient Welwitschia mirabilis desert plants.',
    description:
      'Explore badlands eroded along the Swakop River valley alongside living Welwitschia desert plants estimated at over 1,500 years old.',
    overviewNote:
      'Half-day geology and plant excursion through Goanikontes Oasis, canyon viewpoints, and protected Welwitschia plains.',
    beforeYouBook: [
      'ProAvia arranges desert entry permits before departure.',
      'Late-afternoon departures give warm low-angle light across the canyon ridges.',
    ],
    highlights: [
      'Goanikontes Oasis and Swakop River canyon viewpoints',
      'Ancient Welwitschia mirabilis botanical specimens',
      'Golden-hour stops overlooking Moon Valley',
    ],
    inclusions: ['4x4 excursion vehicle and guide', 'Desert permit arrangements', 'Light desert refreshments'],
    image: MEDIA.moonValley,
    imageAlt: 'Travellers enjoying sunset over the Moon Valley desert canyon',
  },
  {
    id: 'swakopmund-heritage',
    slug: 'swakopmund',
    route: '/services/tours/swakopmund/',
    title: 'Swakopmund heritage and town tour',
    shortTitle: 'Swakopmund',
    categoryLabel: 'Culture and history',
    category: 'culture',
    startingPriceUsd: 59,
    duration: 'Morning or afternoon, 3 hours',
    departureHub: 'Swakopmund and Walvis Bay',
    availability: 'Daily on request',
    summary: 'Walk historic streets, visit Mondesa heritage sites, and see the coastal jetty.',
    description:
      'Take a guided walk and short drive through historic Swakopmund landmarks, the Atlantic promenade, museum highlights, and Mondesa community heritage sites.',
    overviewNote:
      'Easy 3-hour heritage tour suited for arrival days, families, or pairing with a morning lagoon cruise.',
    beforeYouBook: [
      'Pickup is available from Swakopmund hotels and Walvis Bay harbour.',
      'Ask our guide for local dining and craft market recommendations.',
    ],
    highlights: [
      'Swakopmund lighthouse, Woermannhaus, and coastal jetty',
      'Mondesa community and local heritage visit',
      'Selected local restaurant and craft tips',
    ],
    inclusions: ['Local cultural guide', 'Door-to-door coastal pickup', 'Landmark and museum orientation'],
    image: MEDIA.swakopmund,
    imageAlt: 'Sunset view along the historic Swakopmund wooden jetty',
  },
  {
    id: 'ultimate-walvis-day',
    slug: 'ultimate-walvis-bay-day',
    route: '/services/tours/ultimate-walvis-bay-day/',
    title: 'Ultimate Walvis Bay, sea and sand',
    shortTitle: 'Sea and sand',
    categoryLabel: 'Land and sea',
    category: 'coast',
    startingPriceUsd: 229,
    duration: 'Full day, 7.5 hours',
    departureHub: 'Walvis Bay Waterfront',
    availability: 'Daily on request',
    summary: 'Pair a morning catamaran cruise with an afternoon Sandwich Harbour 4x4 drive.',
    description:
      'Board a Pelican Point catamaran in the morning to watch seals and taste Walvis Bay oysters. Transfer at the waterfront to a 4x4 vehicle for an afternoon drive into Sandwich Harbour.',
    overviewNote:
      'Full-day combination of our morning marine cruise and afternoon Sandwich Harbour 4x4 dune excursion.',
    beforeYouBook: [
      'Built for cruise ship passengers and short coastal stays wanting both lagoon wildlife and desert dunes in one day.',
      'Our Walvis Bay team coordinates both marine boarding and desert permits.',
    ],
    highlights: [
      'Morning Pelican Point catamaran wildlife cruise',
      'Direct waterfront handover to 4x4 dune drivers',
      'Full afternoon Sandwich Harbour dune route',
    ],
    inclusions: ['Catamaran cruise and 4x4 excursion', 'Oysters, lunch, and park permits', 'Hotel or port transfers'],
    image: MEDIA.capeFurSeals,
    imageAlt: 'Cape fur seal colony along the Namibian Atlantic coastline',
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'service-tours',
    route: '/services/tours/',
    number: '01',
    title: 'Tours and experiences',
    shortLabel: 'Tours and experiences',
    summary:
      'Guided day tours and multi-day circuits across Sandwich Harbour, the Atlantic lagoon, Spitzkoppe, and Etosha.',
    image: MEDIA.sandwichHarbour,
    imageAlt: 'Sandwich Harbour sand dunes meeting the Atlantic Ocean',
    rateHighlight: 'Tours starting from US$59',
    options: [
      {
        id: 'day-expeditions',
        route: '/services/tours/',
        title: 'Coastal and desert day tours',
        subtitle: 'Sandwich Harbour, catamaran cruises, Spitzkoppe, and Moon Valley',
        detail: 'Half-day and full-day small-group or private departures from Walvis Bay and Swakopmund.',
        startingNote: 'From US$59 per person',
        highlights: ['Certified local guides', 'Park permits handled', 'Cruise-ship and hotel pickups'],
      },
      {
        id: 'multi-day-circuits',
        route: '/services/tours/classic-namibia/',
        title: 'Custom multi-day circuits',
        subtitle: 'Sossusvlei, Damaraland, Skeleton Coast, and Etosha',
        detail: 'Private safaris and self-drive routes planned around your arrival dates and travel pace.',
        startingNote: 'From US$2,490',
        highlights: ['Private vehicle or self-drive', 'Vetted lodge stays', '24/7 WhatsApp trip support'],
      },
    ],
  },
  {
    id: 'service-transport',
    route: '/services/transport-mobility/',
    number: '02',
    title: 'Transport and car hire',
    shortLabel: 'Transport',
    summary:
      'Self-drive and chauffeur-driven Toyota Fortuner 4x4 hire, airport pickups, and private group shuttles.',
    image: MEDIA.vehicleFortuner,
    imageAlt: 'Unbranded white Toyota Fortuner 4x4 touring SUV along the Namibian coast',
    options: [
      {
        id: 'car-hire',
        route: '/services/car-hire/',
        title: 'Car hire',
        subtitle: 'Self-drive and chauffeur-driven 4x4s and SUVs',
        detail: 'Unbranded Toyota Fortuner 4x4s, sedans, and touring SUVs maintained for Namibian coastal and gravel highways.',
        startingNote: 'Daily and multi-week rates',
        highlights: ['Walvis Bay and Windhoek handover', 'Self-drive or driver-guide', '24/7 roadside coordination'],
      },
      {
        id: 'airport-transfers',
        route: '/services/transfers/',
        title: 'Airport and city transfers',
        subtitle: 'Private pickups at Walvis Bay WVB and Windhoek WDH',
        detail: 'Meet-and-greet arrivals, port-to-hotel transfers, and punctual point-to-point travel.',
        startingNote: 'Fixed-route private quotes',
        highlights: ['Flight-tracked arrivals', 'Luggage assistance', 'Direct lodge drop-off'],
      },
      {
        id: 'shuttles-corporate',
        route: '/services/shuttles/',
        title: 'Shuttle services',
        subtitle: 'Scheduled transfers between Namibian destinations',
        detail: 'Coordinated transport between Windhoek, Swakopmund, Walvis Bay, and group venues.',
        startingNote: 'Individual and group charters',
        highlights: ['Multi-passenger vehicles', 'Corporate invoicing', 'Dedicated dispatch contact'],
      },
    ],
  },
  {
    id: 'service-accommodation',
    route: '/services/accommodation/',
    number: '03',
    title: 'Accommodation',
    shortLabel: 'Accommodation',
    summary:
      'Comfortable guesthouses, self-catering stays, and desert lodges in Walvis Bay, Swakopmund, and Sossusvlei.',
    image: MEDIA.accommodation,
    imageAlt: 'Sunlit Namibian boutique lodge suite overlooking desert dunes and the Atlantic coast',
    options: [
      {
        id: 'coastal-stays',
        route: '/services/accommodation/',
        title: 'Explore accommodation',
        subtitle: 'Walvis Bay, Swakopmund, desert lodges, and self-catering stays',
        detail: 'Vetted guesthouses, self-catering coastal residences, and desert lodges aligned with your driving route.',
        startingNote: 'Direct partner rates',
        highlights: ['Verified availability before deposit', 'Family and executive suites', 'Combined tour packaging'],
      },
    ],
  },
  {
    id: 'service-assistance',
    route: '/services/travel-concierge/',
    number: '04',
    title: 'Travel and airport assistance',
    shortLabel: 'Travel assistance',
    summary:
      'Clear domestic flight bookings, visa documentation checklists, and terminal support in Walvis Bay and Windhoek.',
    image: MEDIA.flight,
    imageAlt: 'Aircraft wing above clouds en route to Namibia',
    options: [
      {
        id: 'flight-ticketing',
        route: '/services/flight-ticketing/',
        title: 'Flight ticketing',
        subtitle: 'Domestic and regional flight reservations',
        detail: 'Routing through Windhoek WDH and Walvis Bay WVB plus domestic fly-in lodge connections.',
        startingNote: 'Clear fare quotes',
        highlights: ['Schedule synchronization', 'Rebooking assistance', 'Baggage allowance checks'],
      },
      {
        id: 'visa-handling',
        route: '/services/visa-handling/',
        title: 'Visa and immigration guidance',
        subtitle: 'Application and documentation checklists',
        detail: 'Practical guidance on Namibian entry requirements, booking confirmation letters, and transit rules.',
        startingNote: 'Included for trip clients',
        highlights: ['Current entry checklists', 'Confirmed booking letters', 'Corporate traveller support'],
      },
      {
        id: 'airport-concierge',
        route: '/services/airport-assistance/',
        title: 'Airport assistance',
        subtitle: 'Arrival, check-in, and baggage support',
        detail: 'Personal ground support for first-time visitors, VIP guests, and cruise or flight crews.',
        startingNote: 'WVB and WDH coverage',
        highlights: ['Terminal meet-and-greet', 'Transfer handover', 'Local helpline from touchdown'],
      },
    ],
  },
];

export const SERVICE_SUBPAGES: Record<string, ServiceSubpageData> = {
  '/services/': {
    route: '/services/',
    kicker: 'ProAvia · Namibia',
    title: 'All travel and mobility services',
    subtitle: 'Guided tours, unbranded transport, stays, and flight support coordinated by one local team.',
    heroImage: MEDIA.sandwichHarbour,
    heroAlt: 'Aerial view of Sandwich Harbour dunes and Atlantic Ocean',
    whatWeProvideTitle: 'Four connected travel divisions.',
    bullets: [
      'Guided coastal, desert, cultural, and multi-day safari tours.',
      'Unbranded Toyota Fortuner 4x4 rentals, airport transfers, and city shuttles.',
      'Self-catering apartments, coastal guesthouses, and desert lodges.',
      'Domestic flight tickets, visa entry checklists, and airport meet-and-greet.',
    ],
    whatWeNeed: 'Share your arrival dates, number of travellers, and destinations so we can send one written quote.',
    pricingLabel: 'Written quotes · No payment required to enquire',
    faqs: [
      {
        q: 'Can I combine tours, a Toyota Fortuner 4x4, and accommodation in one booking?',
        a: 'Yes. ProAvia coordinates every part under one schedule so pickups, permits, and lodge check-ins line up.',
      },
      {
        q: 'Is an enquiry a confirmed booking?',
        a: 'No. We confirm live availability, inclusions, and written pricing before asking for any deposit.',
      },
    ],
    relatedLinks: [
      { label: 'Tours and expeditions', route: '/services/tours/', note: '8 Namibian tours starting from US$59' },
      { label: 'Transport and mobility', route: '/services/transport-mobility/', note: '4x4 car hire, airport transfers, and shuttles' },
      { label: 'Accommodation', route: '/services/accommodation/', note: 'Walvis Bay, Swakopmund, and desert lodges' },
      { label: 'Travel concierge', route: '/services/travel-concierge/', note: 'Flights, visa guidance, and airport support' },
      { label: 'Corporate and group travel', route: '/services/corporate/', note: 'Delegations, VIP schedules, and group shuttles' },
    ],
  },
  '/services/transport-mobility/': {
    route: '/services/transport-mobility/',
    kicker: 'ProAvia · Transport and mobility',
    title: 'Move through Namibia your way.',
    subtitle: 'Unbranded 4x4 car hire, private airport and city transfers, and inter-city shuttles.',
    heroImage: MEDIA.vehicleFortuner,
    heroAlt: 'Unbranded white Toyota Fortuner 4x4 on the Namibian coastal road',
    whatWeProvideTitle: 'Reliable transport for every route.',
    bullets: [
      'Private flight-tracked pickups at Walvis Bay Airport WVB and Windhoek WDH.',
      'Unbranded Toyota Fortuner 4x4s, touring SUVs, and sedans for self-drive or chauffeur hire.',
      'Scheduled or private transfers between Walvis Bay, Swakopmund, and Windhoek.',
    ],
    whatWeNeed: 'Share your arrival airport or pickup town, dates, passenger count, luggage volume, and self-drive or driver preference.',
    pricingLabel: 'Custom pricing · Confirmed before booking',
    faqs: [
      {
        q: 'Are your rental and transfer vehicles unbranded?',
        a: 'Yes. All touring SUVs, Toyota Fortuners, and passenger shuttles have clean paintwork with zero exterior logos.',
      },
      {
        q: 'Can I request a chauffeur or driver-guide with my vehicle?',
        a: 'Yes. Every vehicle class can be booked either self-drive or with a local Namibian driver.',
      },
    ],
    relatedLinks: [
      { label: 'Car hire and 4x4 fleet', route: '/services/car-hire/', note: 'Toyota Fortuner 4x4 and touring SUVs' },
      { label: 'Airport and city transfers', route: '/services/transfers/', note: 'Walvis Bay and Windhoek pickups' },
      { label: 'Shuttle services', route: '/services/shuttles/', note: 'Coastal and Windhoek links' },
    ],
  },
  '/services/car-hire/': {
    route: '/services/car-hire/',
    kicker: 'ProAvia · Car hire',
    title: 'Unbranded 4x4 and SUV car hire',
    subtitle: 'Toyota Fortuner 4x4s, touring SUVs, and sedans for self-drive or chauffeur travel across Namibia.',
    heroImage: MEDIA.vehicleFortuner,
    heroAlt: 'Unbranded pearl-white Toyota Fortuner 4x4 on coastal gravel road',
    whatWeProvideTitle: 'Vehicles built for Namibian distances.',
    bullets: [
      'Clean, unbranded Toyota Fortuner 4x4s and expedition SUVs maintained for gravel and tar roads.',
      'Flexible self-drive or experienced local chauffeur-guide hire.',
      'Handover in Walvis Bay, Swakopmund, or Windhoek WDH with plain insurance and mileage terms.',
    ],
    whatWeNeed: 'Share your pickup and drop-off cities, travel dates, passenger count, and regions on your route.',
    pricingLabel: 'Daily and multi-week rates · Confirmed in writing',
    faqs: [
      {
        q: 'Can I hire a Toyota Fortuner 4x4 for Etosha and Sossusvlei?',
        a: 'Yes. Share your dates and route so our team can confirm 4x4 availability and gravel-road readiness.',
      },
      {
        q: 'What is included in the rental rate?',
        a: 'We confirm insurance excess choices, daily mileage limits, gravel terms, and deposit rules in writing before booking.',
      },
    ],
  },
  '/services/transfers/': {
    route: '/services/transfers/',
    kicker: 'ProAvia · Transfers',
    title: 'Airport and city transfers',
    subtitle: 'Private meet-and-greet pickups at Walvis Bay WVB, Hosea Kutako WDH, and coastal hotels.',
    heroImage: MEDIA.vehicleCoastalSuv,
    heroAlt: 'Unbranded white executive touring SUV in Windhoek',
    whatWeProvideTitle: 'Punctual private pickups and direct transfers.',
    bullets: [
      'Flight-tracked meet-and-greet at Walvis Bay Airport WVB and Windhoek Hosea Kutako WDH.',
      'Direct private transfers between Walvis Bay port, Swakopmund, and coastal properties.',
      'Unbranded SUVs and spacious MPVs matched to your passenger and luggage counts.',
    ],
    whatWeNeed: 'Send your airport or pickup address, flight number, arrival time, hotel name, and luggage count.',
    pricingLabel: 'Fixed private route quote',
    faqs: [
      {
        q: 'Do you track delayed flights?',
        a: 'Yes. Share your flight number and our dispatch adjusts pickup timing when flights change.',
      },
      {
        q: 'Can cruise passengers book Walvis Bay port pickups?',
        a: 'Yes. We run punctual port-gate pickups for both private transfers and coastal tours.',
      },
    ],
  },
  '/services/shuttles/': {
    route: '/services/shuttles/',
    kicker: 'ProAvia · Shuttle services',
    title: 'Connect with your next destination.',
    subtitle: 'Scheduled and on-demand shuttles along the Atlantic coast and to Windhoek.',
    heroImage: MEDIA.vehicleShuttle,
    heroAlt: 'Unbranded white passenger shuttle van outside airport arrivals',
    whatWeProvideTitle: 'Coast-to-capital and group shuttle logistics.',
    bullets: [
      'Door-to-door or central hub shuttles connecting Walvis Bay, Swakopmund, and Windhoek.',
      'Shared-seat bookings or private group charter options.',
      'Spacious unbranded multi-passenger vans with full luggage storage.',
    ],
    whatWeNeed: 'Share your travel date, departure town, destination, passenger count, and luggage volume.',
    pricingLabel: 'Price on request · Individual and group charters',
    faqs: [
      {
        q: 'Are there fixed departure times?',
        a: 'Ask ProAvia for current scheduled departure windows or request a private shuttle timed to your flight.',
      },
      {
        q: 'Can I arrange a group shuttle?',
        a: 'Yes. Share your group size and route so our team allocates the right vehicle.',
      },
    ],
  },
  '/services/accommodation/': {
    route: '/services/accommodation/',
    kicker: 'ProAvia · Accommodation',
    title: 'A comfortable place to land.',
    subtitle: 'Self-catering stays, coastal guesthouses, and desert lodges in Walvis Bay, Swakopmund, and beyond.',
    heroImage: MEDIA.accommodation,
    heroAlt: 'Sunlit Namibian boutique lodge suite opening onto golden sand dunes',
    whatWeProvideTitle: 'Stays matched to your route and budget.',
    bullets: [
      'Coastal guesthouses, apartments, and self-catering stays in Walvis Bay and Swakopmund.',
      'Desert camps and wildlife lodges in Sossusvlei, Damaraland, and Etosha aligned to driving times.',
      'Written confirmation of rooming, meals, check-in hours, and cancellation rules.',
    ],
    whatWeNeed: 'Send check-in and check-out dates, preferred towns or parks, guest count, room setup, and budget range.',
    pricingLabel: 'Partner property rates · Confirmed before deposit',
    faqs: [
      {
        q: 'Can I request self-catering accommodation in Walvis Bay or Swakopmund?',
        a: 'Yes. We arrange vetted self-catering apartments and family houses alongside serviced hotels and lodges.',
      },
      {
        q: 'Are nightly prices fixed?',
        a: 'Rates change by season, property, and room count. We confirm live availability and totals in writing first.',
      },
    ],
  },
  '/services/travel-concierge/': {
    route: '/services/travel-concierge/',
    kicker: 'ProAvia · Travel concierge',
    title: 'Everything arranged before you land.',
    subtitle: 'Domestic flight ticketing, visa checklists, and personal airport assistance.',
    heroImage: MEDIA.flight,
    heroAlt: 'Aircraft wing above clouds en route to Namibia',
    whatWeProvideTitle: 'Practical ground and air travel support.',
    bullets: [
      'Domestic and regional flight bookings through Windhoek WDH and Walvis Bay WVB.',
      'Up-to-date visa checklists and confirmed booking letters for entry applications.',
      'Personal terminal meet-and-greet, check-in support, and luggage coordination.',
    ],
    whatWeNeed: 'Send your travel dates, routing, passenger count, and which arrangements you need.',
    pricingLabel: 'Service quotes confirmed prior to booking',
    faqs: [
      {
        q: 'Can ProAvia guarantee visa approval?',
        a: 'No. ProAvia supplies entry checklists and confirmed itinerary letters, while immigration authorities make all approval decisions.',
      },
    ],
    relatedLinks: [
      { label: 'Flight ticketing', route: '/services/flight-ticketing/', note: 'Domestic and regional flights' },
      { label: 'Visa and immigration', route: '/services/visa-handling/', note: 'Entry checklists and booking letters' },
      { label: 'Airport assistance', route: '/services/airport-assistance/', note: 'Arrival, check-in, and baggage support' },
    ],
  },
  '/services/flight-ticketing/': {
    route: '/services/flight-ticketing/',
    kicker: 'ProAvia · Flight ticketing',
    title: 'Make the connections that matter.',
    subtitle: 'Assistance with domestic and regional flight reservations into Windhoek and Walvis Bay.',
    heroImage: MEDIA.flight,
    heroAlt: 'Aircraft wing in flight over clouds',
    whatWeProvideTitle: 'Synchronised regional and domestic air travel.',
    bullets: [
      'Domestic and regional flight reservations timed to your safari or coastal transfer schedule.',
      'Clear checks on baggage limits, routing options, and airline fare rules before ticketing.',
      'Help with rebooking and schedule changes when flights move.',
    ],
    whatWeNeed: 'Provide your departure and arrival airports, travel dates, passenger count, and baggage needs.',
    pricingLabel: 'Live airline fare quotes',
    faqs: [
      {
        q: 'Are airfares fixed?',
        a: 'Airfares depend on the airline, route, and seat availability at quoting time. We confirm current fares before issuing tickets.',
      },
    ],
  },
  '/services/visa-handling/': {
    route: '/services/visa-handling/',
    kicker: 'ProAvia · Visa and immigration',
    title: 'Prepare for entry requirements.',
    subtitle: 'Practical guidance and booking documents for Namibian visas and arrival checks.',
    heroImage: MEDIA.spitzkoppeArch,
    heroAlt: 'Spitzkoppe granite arch in Namibia',
    whatWeProvideTitle: 'Structured entry readiness.',
    bullets: [
      'Clear checklists covering Namibian visa-on-arrival or embassy document requirements.',
      'Confirmed accommodation and tour itinerary letters to support your application.',
      'Transparent separation between ProAvia handling fees and government visa charges.',
    ],
    whatWeNeed: 'Share your nationality, trip purpose, and dates. Do not send passport scans in an initial website form.',
    pricingLabel: 'Confirmed transparently with your quote',
    faqs: [
      {
        q: 'Can ProAvia guarantee a visa?',
        a: 'No. Only immigration authorities approve visas. We ensure your supporting travel confirmations are accurate.',
      },
    ],
  },
  '/services/airport-assistance/': {
    route: '/services/airport-assistance/',
    kicker: 'ProAvia · Airport assistance',
    title: 'Arrive with confidence.',
    subtitle: 'Terminal meet-and-greet, check-in help, and baggage coordination at WVB and WDH.',
    heroImage: MEDIA.airport,
    heroAlt: 'Walvis Bay International Airport arrivals and departures terminal exterior in Namibia',
    whatWeProvideTitle: 'Smooth ground handovers at WVB and WDH.',
    bullets: [
      'Arrival terminal meet-and-greet and direct escort to your waiting transfer or 4x4.',
      'Departure check-in and luggage coordination for families, elders, VIPs, and crews.',
      'Direct phone and WhatsApp contact from landing.',
    ],
    whatWeNeed: 'Send your airport WVB or WDH, flight number, travel date, traveller count, and assistance requests.',
    pricingLabel: 'Quoted per arrival or package',
    faqs: [
      {
        q: 'Can you combine airport assistance with an airport transfer?',
        a: 'Yes. Most guests pair terminal meet-and-greet with our private transfer or car hire handover.',
      },
    ],
  },
  '/services/corporate/': {
    route: '/services/corporate/',
    kicker: 'ProAvia · Corporate and group travel',
    title: 'Your purpose. Our logistics.',
    subtitle: 'Coordinated travel, unbranded fleet vehicles, and ground transport for companies and delegations.',
    heroImage: MEDIA.vehicleShuttle,
    heroAlt: 'Unbranded passenger shuttle and SUV fleet along the Namibian coast',
    whatWeProvideTitle: 'Discreet, accountable group logistics.',
    bullets: [
      'Multi-leg flight, transfer, and coastal or Windhoek accommodation scheduling for corporate teams.',
      'Coordinated ground movement for government and institutional delegations.',
      'Discreet unbranded SUVs, airport protocols, and coastal hosting for VIP schedules.',
    ],
    whatWeNeed: 'Provide your organisation name, group size, dates, towns such as Walvis Bay or Windhoek, and billing details.',
    pricingLabel: 'Corporate invoicing and dedicated dispatch',
    faqs: [
      {
        q: 'Do you provide formal quotes and corporate invoicing?',
        a: 'Yes. Proavia Tour Car Hire and Transfers CC, registered with the Namibia Tourism Board, issues formal written quotes and invoices.',
      },
    ],
  },
};

export const EXPERIENCE_FAQS = [
  {
    q: 'Where is ProAvia based?',
    a: 'We are based at 678 Sam Nujoma Avenue in Walvis Bay, Erongo Region, with ground operations in Windhoek.',
  },
  {
    q: 'How do I book a tour, car hire, or transfer?',
    a: 'Send your dates, group size, and service requests using our quote form or WhatsApp at +264 81 810 9185. We confirm availability and written prices before payment.',
  },
  {
    q: 'Can I combine tours, transfers, and a Toyota Fortuner 4x4?',
    a: 'Yes. Many travellers pair a Sandwich Harbour or catamaran tour in Walvis Bay with airport transfers and a multi-day unbranded 4x4 hire.',
  },
  {
    q: 'Are your vehicles unbranded?',
    a: 'Yes. All Toyota Fortuner 4x4s, touring SUVs, and passenger shuttles have clean exteriors with no decals.',
  },
  {
    q: 'Can ProAvia guarantee visa approval?',
    a: 'No. ProAvia supplies entry checklists and confirmed itinerary letters, while immigration authorities make all approval decisions.',
  },
  {
    q: 'Is an online enquiry a confirmed booking?',
    a: 'No. No payment is charged upfront, and ProAvia confirms booking terms and final prices in writing first.',
  },
];

export const PLANNER_ARRANGEMENTS = [
  { id: 'tours', label: 'Tours and expeditions', hint: 'Dunes, marine cruises, and safari drives' },
  { id: 'transport', label: 'Transfers and car hire', hint: 'Unbranded Toyota Fortuner 4x4, SUVs, and pickups' },
  { id: 'stays-flights', label: 'Accommodation and flights', hint: 'Lodges, coastal stays, and ticketing' },
  { id: 'corporate', label: 'Corporate and group travel', hint: 'Delegations, schedules, and group shuttles' },
];

export const PLANNER_INTERESTS = [
  { id: 'desert', label: 'Desert dunes and canyons', hint: 'Sandwich Harbour, Spitzkoppe, and Moon Valley' },
  { id: 'coast', label: 'Marine wildlife and coast', hint: 'Catamaran cruise, seals, and Skeleton Coast' },
  { id: 'wildlife', label: 'Etosha and multi-day safari', hint: 'Waterholes, game drives, and cross-country routes' },
  { id: 'culture', label: 'Culture and heritage', hint: 'Swakopmund streets and local communities' },
  { id: 'logistics', label: 'Airport and visa support', hint: 'Meet-and-greet, ticketing, and entry guidance' },
];

export const TRIP_LENGTHS = ['Flexible', '1 day', '2 to 3 days', '4 to 7 days', '8+ days'] as const;
