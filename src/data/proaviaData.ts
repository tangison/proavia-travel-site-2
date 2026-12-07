export type TourCategory =
  | 'all'
  | 'wildlife'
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
  ntbCategory: 'Namibia Tourism Board registered · Nationwide tour, safari, VIP & staff transport operator',
  ntbDirectoryUrl: 'https://visitnamibia.com.na/directory/proavia-tour-car-hire-and-transfers-cc/',
  streetAddress: '678 Sam Nujoma Avenue, Walvis Bay, Namibia (Head Office)',
  secondaryHub: 'Nationwide across all 14 regions of Namibia — Windhoek, Etosha, Sossusvlei, Damaraland, Zambezi & Coast',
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
  cargoHandling: '/proavia-media/service-cargo-handling.webp',
  cargoHero: '/proavia-media/cargo-hero.webp',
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
    idealFor: 'Suited for nationwide VIP protocols, executive transfers, corporate delegations, and inter-city travel across Namibia.',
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
    idealFor: 'Built for staff & crew shuttles, airport/airstrip pickups nationwide, corporate teams, and group delegations.',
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
    id: 'etosha-safari',
    slug: 'etosha-safari',
    route: '/services/tours/etosha-safari/',
    title: 'Etosha National Park safari',
    shortTitle: 'Etosha safari',
    categoryLabel: 'Etosha & wildlife',
    category: 'wildlife',
    startingPriceUsd: 590,
    duration: '2 to 5 days, custom safari',
    departureHub: 'Nationwide (Windhoek, Coast, Etosha Gates, or Airstrips)',
    availability: 'Daily private & small-group departures',
    summary: 'Track elephant, lion, rhino, and plains wildlife across Etosha salt pans and floodlit waterholes.',
    description:
      'Explore Namibia’s premier wildlife sanctuary with guided or private 4x4 game drives from Andersson, Von Lindequist, King Nehale, or Galton gates—paired with lodges inside or beside the park.',
    overviewNote:
      'Flexible 2 to 5 day Etosha safaris with pickups anywhere in Namibia, private driver-guides or unbranded Toyota Fortuner 4x4s, and park permit coordination.',
    beforeYouBook: [
      'Choose self-drive 4x4, private chauffeur-guide, or fly-in lodge airstrip pickups.',
      'Share your preferred entry gate or departure town anywhere in Namibia.',
    ],
    highlights: [
      'Full-day Etosha Pan & waterhole game drives',
      'Option for night viewing at Okaukuejo, Halali, and Namutoni',
      'Nationwide door-to-door transfers or fly-in lodge handovers',
    ],
    inclusions: ['Private 4x4 safari vehicle or guide', 'Park entry permits & route coordination', 'Lodge stays & meal options on request'],
    image: MEDIA.etosha,
    imageAlt: 'Elephant and zebras gathered beside an Etosha National Park waterhole in Namibia',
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
    departureHub: 'Anywhere in Namibia (Windhoek, Coast, Etosha, or South)',
    availability: 'Custom dates year-round',
    summary: 'Plan a longer itinerary connecting desert dunes, coast, and Etosha wildlife reserves.',
    description:
      'This multi-day cross-country route connects Sossusvlei dunes, the Atlantic coast at Swakopmund, and wildlife waterholes inside Etosha National Park.',
    overviewNote:
      'Custom itinerary arranged around any Namibian arrival airport or lodge airstrip (WDH, WVB, OND, MPA, ERS), preferred lodge level, and choice of guided or self-drive Toyota Fortuner 4x4.',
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
      'Guided Etosha wildlife safaris, Sossusvlei & Spitzkoppe circuits, Sandwich Harbour 4x4s, and nationwide expeditions across Namibia.',
    image: MEDIA.sandwichHarbour,
    imageAlt: 'Sandwich Harbour sand dunes meeting the Atlantic Ocean',
    rateHighlight: 'Tours starting from US$59',
    options: [
      {
        id: 'day-expeditions',
        route: '/services/tours/',
        title: 'Coastal and desert day tours',
        subtitle: 'Sandwich Harbour, catamaran cruises, Spitzkoppe, and Moon Valley',
        detail: 'Half-day and full-day small-group or private departures across the coast, desert, and inland parks.',
        startingNote: 'From US$59 per person',
        highlights: ['Certified local guides', 'Park permits handled', 'Cruise-ship and hotel pickups'],
      },
      {
        id: 'multi-day-circuits',
        route: '/services/tours/classic-namibia/',
        title: 'Custom multi-day circuits',
        subtitle: 'Etosha National Park, Sossusvlei, Damaraland, Zambezi & Coast',
        detail: 'Private safaris, Etosha waterhole drives, and self-drive routes across every region of Namibia.',
        startingNote: 'From US$2,490',
        highlights: ['Private vehicle or self-drive', 'Vetted lodge stays', '24/7 WhatsApp trip support'],
      },
    ],
  },
  {
    id: 'service-transport',
    route: '/services/transport-mobility/',
    number: '02',
    title: 'Transport, 4x4s, VIP & staff',
    shortLabel: 'Transport & VIP',
    summary:
      'Nationwide unbranded Toyota Fortuner 4x4 hire, discreet VIP & diplomatic SUVs, staff & crew shuttles, and airport pickups anywhere in Namibia.',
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
        highlights: ['Nationwide delivery & handover', 'Self-drive or driver-guide', '24/7 Namibia-wide support'],
      },
      {
        id: 'airport-transfers',
        route: '/services/transfers/',
        title: 'Airport & VIP transfers',
        subtitle: 'Pickups at all Namibian airports, airstrips, ports & borders',
        detail: 'Flight-tracked VIP arrivals, lodge-to-airstrip transfers, and punctual point-to-point travel nationwide.',
        startingNote: 'Fixed-route private quotes',
        highlights: ['Flight-tracked arrivals', 'Luggage assistance', 'Direct lodge drop-off'],
      },
      {
        id: 'shuttles-corporate',
        route: '/services/shuttles/',
        title: 'Staff, crew & group shuttles',
        subtitle: 'Daily staff transport, crew rotations & inter-city shuttles',
        detail: 'Coordinated staff, crew, corporate, and group transport connecting towns, mines, ports, and lodges nationwide.',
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
      'Etosha wildlife lodges, Sossusvlei desert camps, Damaraland retreats, Zambezi river lodges, and coastal self-catering stays nationwide.',
    image: MEDIA.accommodation,
    imageAlt: 'Sunlit Namibian boutique lodge suite overlooking desert dunes and the Atlantic coast',
    options: [
      {
        id: 'coastal-stays',
        route: '/services/accommodation/',
        title: 'Explore accommodation',
        subtitle: 'Etosha lodges, Sossusvlei camps, Zambezi & coastal stays nationwide',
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
      'Domestic & charter flight bookings, visa documentation checklists, and VIP or staff terminal support across Namibia.',
    image: MEDIA.flight,
    imageAlt: 'Aircraft wing above clouds en route to Namibia',
    options: [
      {
        id: 'flight-ticketing',
        route: '/services/flight-ticketing/',
        title: 'Flight ticketing',
        subtitle: 'Domestic and regional flight reservations',
        detail: 'Nationwide routing through WDH, WVB, Ondangwa OND, Katima Mulilo MPA, Eros ERS, and private lodge airstrips.',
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
        detail: 'Dedicated ground protocols for VIPs, diplomatic delegations, corporate staff, and flight or marine crews.',
        startingNote: 'Nationwide airport & airstrip coverage',
        highlights: ['Terminal meet-and-greet', 'Transfer handover', 'Local helpline from touchdown'],
      },
    ],
  },
  {
    id: 'service-cargo',
    route: '/services/cargo-handling/',
    number: '05',
    title: 'Airport cargo handling',
    shortLabel: 'Cargo handling',
    summary:
      'Airport cargo handling supervision at Walvis Bay, Windhoek, and nationwide Namibian airports and airstrips: palletised freight, load-plan build-ups, documentation, and secure road feeder delivery.',
    image: MEDIA.cargoHandling,
    imageAlt: 'Ground handling officer in a high-visibility vest supervising a netted air cargo pallet on a loader at a Namibian airport apron',
    options: [
      {
        id: 'cargo-handling',
        route: '/services/cargo-handling/',
        title: 'Airport cargo handling services',
        subtitle: 'Palletised freight, airside supervision & documentation',
        detail: 'Supervised loading and offloading of palletised and loose cargo, netting and build-up to airline load plans, and handling documentation coordinated with airlines and clearing agents.',
        startingNote: 'Quoted per consignment and airport',
        highlights: ['Walvis Bay, Windhoek & nationwide airstrips', 'Netting, weighing & pallet build-up', 'Road feeder delivery nationwide'],
      },
    ],
  },
];

export const SERVICE_SUBPAGES: Record<string, ServiceSubpageData> = {
  '/services/': {
    route: '/services/',
    kicker: 'ProAvia · Namibia',
    title: 'All travel and mobility services',
    subtitle: 'Etosha safaris, guided tours, unbranded 4x4s, VIP & staff transport, cargo handling, stays, and flight support nationwide across Namibia.',
    heroImage: MEDIA.sandwichHarbour,
    heroAlt: 'Aerial view of Sandwich Harbour dunes and Atlantic Ocean',
    whatWeProvideTitle: 'Five connected travel divisions.',
    bullets: [
      'Etosha National Park safaris, guided desert & coastal tours, and nationwide multi-day expeditions.',
      'Unbranded Toyota Fortuner 4x4 rentals, VIP chauffeur SUVs, and staff/crew shuttles across all 14 regions.',
      'Wildlife lodges, desert camps, guesthouses, and self-catering stays from Etosha and Zambezi to the coast.',
      'Domestic & charter flight tickets, visa checklists, and VIP or crew airport meet-and-greet.',
      'Airport cargo handling supervision: palletised freight, documentation, and secure road feeder delivery.',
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
      { label: 'Tours and expeditions', route: '/services/tours/', note: '9 Namibia & Etosha tours starting from US$59' },
      { label: 'Transport and mobility', route: '/services/transport-mobility/', note: '4x4 car hire, airport transfers, and shuttles' },
      { label: 'Accommodation', route: '/services/accommodation/', note: 'Etosha, Sossusvlei, Zambezi & coastal lodges' },
      { label: 'Travel concierge', route: '/services/travel-concierge/', note: 'Flights, visa guidance, and airport support' },
      { label: 'VIP, staff & corporate travel', route: '/services/corporate/', note: 'VIP protocols, staff/crew shuttles & delegations' },
      { label: 'Airport cargo handling', route: '/services/cargo-handling/', note: 'Palletised freight, documentation & airside supervision' },
    ],
  },
  '/services/transport-mobility/': {
    route: '/services/transport-mobility/',
    kicker: 'ProAvia · Transport and mobility',
    title: 'Move through Namibia your way.',
    subtitle: 'Unbranded 4x4 car hire, discreet VIP transfers, and reliable staff & crew shuttles anywhere in Namibia.',
    heroImage: MEDIA.vehicleFortuner,
    heroAlt: 'Unbranded white Toyota Fortuner 4x4 on the Namibian coastal road',
    whatWeProvideTitle: 'Reliable transport for every route.',
    bullets: [
      'Private flight-tracked pickups across every Namibian airport, regional airstrip, town, lodge, and border post.',
      'Unbranded Toyota Fortuner 4x4s, executive VIP SUVs, and sedans for self-drive or chauffeur hire.',
      'Dedicated staff, crew, corporate, and inter-city shuttles operating across all 14 Namibian regions.',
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
      { label: 'Airport & VIP transfers', route: '/services/transfers/', note: 'Nationwide airport, airstrip & hotel pickups' },
      { label: 'Staff & group shuttles', route: '/services/shuttles/', note: 'Workforce, crew & nationwide links' },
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
      'Vehicle handover and recovery anywhere in Namibia (Windhoek, Etosha gates, Walvis Bay, Swakopmund, Ondangwa, Katima Mulilo, Lüderitz, or lodges) with clear terms.',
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
    subtitle: 'Private meet-and-greet & VIP transfers across every Namibian airport, regional airstrip, port, hotel, and safari lodge.',
    heroImage: MEDIA.vehicleCoastalSuv,
    heroAlt: 'Unbranded white executive touring SUV in Windhoek',
    whatWeProvideTitle: 'Punctual private pickups and direct transfers.',
    bullets: [
      'Flight-tracked meet-and-greet at WDH, Eros ERS, Walvis Bay WVB, Ondangwa OND, Katima Mulilo MPA, and lodge airstrips.',
      'Direct private & VIP point-to-point transfers between cities, mines, ports, lodges, and national parks nationwide.',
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
    title: 'Staff, crew & inter-city shuttles across Namibia.',
    subtitle: 'Scheduled and dedicated shuttles for corporate staff, field crews, delegations, and travellers nationwide.',
    heroImage: MEDIA.vehicleShuttle,
    heroAlt: 'Unbranded white passenger shuttle van outside airport arrivals',
    whatWeProvideTitle: 'Coast-to-capital and group shuttle logistics.',
    bullets: [
      'Contracted staff & crew shuttles, shift rotations, and inter-city routes connecting every major town and region in Namibia.',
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
    subtitle: 'Etosha safari camps, Sossusvlei desert lodges, Zambezi river stays, Damaraland retreats, and coastal properties across Namibia.',
    heroImage: MEDIA.accommodation,
    heroAlt: 'Sunlit Namibian boutique lodge suite opening onto golden sand dunes',
    whatWeProvideTitle: 'Stays matched to your route and budget.',
    bullets: [
      'Etosha, Sossusvlei, Damaraland, Zambezi, and Fish River Canyon safari lodges aligned to realistic driving times.',
      'Executive stays, coastal guesthouses, and self-catering residences for leisure guests, VIPs, and staff rotations nationwide.',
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
      'Domestic, regional, and fly-in safari charters across Windhoek, Walvis Bay, Ondangwa, Katima Mulilo, Lüderitz, and private airstrips.',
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
    subtitle: 'Assistance with domestic, regional, and lodge fly-in flight reservations across all of Namibia.',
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
    subtitle: 'VIP terminal meet-and-greet, staff/crew transit coordination, and baggage support at Namibian airports and airstrips.',
    heroImage: MEDIA.airport,
    heroAlt: 'Walvis Bay International Airport arrivals and departures terminal exterior in Namibia',
    whatWeProvideTitle: 'Smooth VIP, family & crew handovers nationwide.',
    bullets: [
      'Arrival terminal meet-and-greet and direct escort to your waiting transfer or 4x4.',
      'Departure check-in and luggage coordination for families, elders, VIPs, and crews.',
      'Direct phone and WhatsApp contact from landing.',
    ],
    whatWeNeed: 'Send your Namibian airport or airstrip, flight number, travel date, VIP/staff/guest count, and assistance requests.',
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
    kicker: 'ProAvia · VIP, Staff & Corporate Logistics',
    title: 'VIPs, staff, and delegations moved nationwide.',
    subtitle: 'Discreet executive VIP protocols, daily staff & crew shuttles, and corporate fleet logistics across all 14 regions of Namibia.',
    heroImage: MEDIA.vehicleShuttle,
    heroAlt: 'Unbranded passenger shuttle and executive SUV fleet serving all of Namibia',
    whatWeProvideTitle: 'Dedicated VIP protection-ready logistics & staff mobility.',
    bullets: [
      'Discreet unbranded executive SUVs & Toyota Fortuner 4x4s with vetted chauffeurs for VIPs, diplomats, and visiting principals.',
      'Contracted staff & workforce shuttles, aviation/marine/mining crew rotations, and site-to-site transfers across Namibia.',
      'Multi-leg flights, nationwide accommodation, airport/airstrip VIP protocols, and corporate invoicing for delegations.',
    ],
    whatWeNeed: 'Provide your organisation or protocol lead name, VIP or staff passenger count, dates, regions across Namibia, and billing instructions.',
    pricingLabel: 'Corporate invoicing and dedicated dispatch',
    faqs: [
      {
        q: 'Do you provide formal quotes and corporate invoicing?',
        a: 'Yes. Proavia Tour Car Hire and Transfers CC, registered with the Namibia Tourism Board, issues formal written quotes and invoices.',
      },
    ],
  },
  '/services/cargo-handling/': {
    route: '/services/cargo-handling/',
    kicker: 'ProAvia · Airport cargo handling',
    title: 'Airport cargo handling, watched from apron to receipt.',
    subtitle: 'Supervised palletised freight handling, netting and build-ups, handling documentation, and secure road feeder delivery at Walvis Bay, Windhoek, and nationwide Namibian airports and airstrips.',
    heroImage: MEDIA.cargoHero,
    heroAlt: 'Ground handling crew loading a netted cargo pallet into the open nose cargo door of a freighter aircraft on an airport apron',
    whatWeProvideTitle: 'Airside cargo support from apron to final delivery.',
    bullets: [
      'Supervised loading and offloading of palletised and loose cargo at Walvis Bay WVB, Windhoek WDH, and regional airports and airstrips nationwide.',
      'Netting, weighing, and build-up of air cargo pallets to the airline load plan, including segregation of sensitive consignments.',
      'Handling documentation coordinated with airlines, clearing agents, and shippers, from acceptance to delivery receipts.',
      'Secure road feeder connections between the airport, warehousing, and final delivery addresses anywhere in Namibia.',
    ],
    whatWeNeed: 'Send the origin or destination airport, cargo type and approximate weight, pickup or delivery address, and the required handling date.',
    pricingLabel: 'Quoted per consignment and airport',
    faqs: [
      {
        q: 'Which airports and airstrips do you cover for cargo handling?',
        a: 'We cover Walvis Bay WVB, Windhoek WDH and Eros ERS, Ondangwa OND, Katima Mulilo MPA, and regional airstrips nationwide, with road feeder links to towns, mines, ports, and lodges.',
      },
      {
        q: 'Can cargo handling be combined with road transport to the final address?',
        a: 'Yes. Most consignments pair airside handling with our nationwide road feeder delivery, so one team watches the freight from the apron to the receiving address.',
      },
    ],
    relatedLinks: [
      { label: 'Airport & VIP transfers', route: '/services/transfers/', note: 'Flight-tracked pickups at every Namibian airport' },
      { label: 'Staff, crew & group shuttles', route: '/services/shuttles/', note: 'Nationwide crew and workforce rotations' },
      { label: 'Airport assistance', route: '/services/airport-assistance/', note: 'Terminal meet-and-greet and baggage support' },
    ],
  },
};

export const EXPERIENCE_FAQS = [
  {
    q: 'Where does ProAvia operate?',
    a: 'We operate everywhere across all 14 regions of Namibia—from Etosha National Park, Damaraland, Zambezi, and Windhoek to Sossusvlei, Fish River Canyon, Swakopmund, and Walvis Bay (head office at 678 Sam Nujoma Avenue).',
  },
  {
    q: 'Do you handle VIP transfers and staff or crew shuttles?',
    a: 'Yes. We provide discreet unbranded executive SUVs and vetted chauffeurs for VIPs and delegations, plus reliable daily or rotational shuttles for corporate staff and field crews nationwide.',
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
  { id: 'corporate', label: 'VIP, staff & corporate travel', hint: 'Executive VIP SUVs, staff & crew shuttles, and delegations' },
  { id: 'cargo', label: 'Airport cargo handling', hint: 'Palletised freight, documentation, and road feeder delivery' },
];

export const PLANNER_INTERESTS = [
  { id: 'desert', label: 'Desert dunes and canyons', hint: 'Sandwich Harbour, Spitzkoppe, and Moon Valley' },
  { id: 'coast', label: 'Marine wildlife and coast', hint: 'Catamaran cruise, seals, and Skeleton Coast' },
  { id: 'wildlife', label: 'Etosha and multi-day safari', hint: 'Waterholes, game drives, and cross-country routes' },
  { id: 'culture', label: 'Culture and heritage', hint: 'Swakopmund streets and local communities' },
  { id: 'logistics', label: 'Airport and visa support', hint: 'Meet-and-greet, ticketing, and entry guidance' },
];

export const TRIP_LENGTHS = ['Flexible', '1 day', '2 to 3 days', '4 to 7 days', '8+ days'] as const;
