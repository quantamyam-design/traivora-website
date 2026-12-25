/**
 * TRAIVORA — site content
 * ------------------------------------------------------------------
 * Everything the visitor reads lives here. Swap copy, numbers and
 * contact details in this one file to update the whole site.
 *
 * ⚠️  PLACEHOLDER CONTENT — flagged inline below. Replace the
 *     testimonial, stats and contact details with real information
 *     before publishing.
 */

export const brand = {
  name: 'TRAIVORA',
  legal: 'TRAIVORA Travel & Mobility Solutions',
  tagline: 'Driven by Trust. Defined by Excellence.',
  promise: 'Because at TRAIVORA, your journey is our responsibility.',
  founded: 2023,
  founder: 'Ayush Rai',
  base: 'Delhi NCR, India',
  // ⚠️ PLACEHOLDER — replace with the real business numbers
  phone: '+91 77530 39838',
  phoneHref: '+917753039838',
  whatsapp: '+91 77530 39838',
  email: 'hello@traivora.in',
  corporateEmail: 'corporate@traivora.in',
  // ⚠️ PLACEHOLDER — replace with the real registered address
  address: 'Sector 62, Noida, Uttar Pradesh 201309, India',
  gst: 'Corporate billing & invoicing desk',
}

/**
 * Optional server-side form delivery.
 * Set VITE_FORM_ENDPOINT in .env to a Formspree / Web3Forms / Getform / custom
 * API URL. When blank, the contact form hands the enquiry off via WhatsApp or
 * email with the details prefilled — so it works with zero backend.
 */
export const integrations = {
  formEndpoint:
    (import.meta.env.VITE_FORM_ENDPOINT as string | undefined) ??
    'https://gdsqdpheypykquiyfkjm.supabase.co/functions/v1/submit-lead',
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export type Service = {
  slug: string
  title: string
  short: string
  body: string
  icon:
    | 'building'
    | 'users'
    | 'plane'
    | 'route'
    | 'map'
    | 'car'
    | 'compass'
  points: string[]
  forWhom: string
}

export const services: Service[] = [
  {
    slug: 'corporate-transportation',
    title: 'Corporate Transportation',
    short:
      'Contracted, managed ground movement for companies operating across Delhi NCR.',
    body: 'We run corporate fleets the way an operations team runs them — dedicated vehicles, named drivers, consolidated invoicing and a single point of contact. Pickup windows are locked to your shift plan, not to a driver’s availability.',
    icon: 'building',
    points: [
      'Dedicated and pooled fleet models',
      'Monthly consolidated billing with GST',
      'Dedicated relationship manager',
      'Service-level commitments on pickup punctuality',
    ],
    forWhom: 'Corporate offices, co-working spaces and campuses',
  },
  {
    slug: 'employee-transportation',
    title: 'Employee Transportation',
    short:
      'Shift-aligned rosters for staff movement, night drops and plant or site transfers.',
    body: 'Employee transport is a rota problem before it is a vehicle problem. We build rosters around your shift timings, publish them daily, and report on punctuality so HR and facilities teams can see exactly where the network stands.',
    icon: 'users',
    points: [
      'Shift-based rosters and attendance reporting',
      'Safe night-drop and late-shift protocols',
      'Site, plant and campus transfers',
      'Backup vehicles for every peak window',
    ],
    forWhom: 'Factories, BPOs, IT campuses and industrial estates',
  },
  {
    slug: 'airport-transfers',
    title: 'Airport Transfers',
    short:
      'On-time pickup and drop for IGI Airport — Terminal 1, 2 and 3.',
    body: 'We monitor your flight, stage the vehicle against landing time and have the driver at your terminal before you reach the kerb. Fixed airport rates mean the fare you approve is the fare you pay.',
    icon: 'plane',
    points: [
      'Flight monitoring and auto-re-scheduling',
      'Terminal-specific pickup assistance',
      'Fixed, transparent airport tariffs',
      'Meet-and-greet and porter support available',
    ],
    forWhom: 'Business travellers, families and tourists',
  },
  {
    slug: 'outstation-trips',
    title: 'Outstation Trips',
    short:
      'One-way and round-trip road journeys from Delhi NCR to every major city.',
    body: 'Long distances reward preparation. Vehicles are inspected and stocked before departure, routes are planned around rest stops and tolls, and you get one contact who knows where your car is at every hour of the journey.',
    icon: 'route',
    points: [
      'One-way and round-trip packages',
      'Jaipur, Agra, Chandigarh, Lucknow, Haridwar, Rishikesh and more',
      'Rest-stop-aware route planning',
      'Vehicle and driver assigned days in advance',
    ],
    forWhom: 'Leisure travellers, families and executive teams',
  },
  {
    slug: 'intercity-travel',
    title: 'Intercity Travel',
    short:
      'Comfortable, planned long-distance travel for individuals and small groups.',
    body: 'Intercity travel with TRAIVORA means a vehicle that is ready when you are, a driver who drives the distance properly, and a fare that does not move once you have accepted it.',
    icon: 'map',
    points: [
      'Comfortable sedans, SUVs and premium MPVs',
      'Confirmed fares before dispatch',
      'Chauffeur-verified long-haul drivers',
      '24×7 assistance en route',
    ],
    forWhom: 'Individual travellers and small business groups',
  },
  {
    slug: 'local-city-rides',
    title: 'Local City Rides',
    short:
      'Point-to-point, hourly and subscription rides across Delhi NCR.',
    body: 'The everyday layer of mobility — airport runs, client meetings, site visits and shopping, booked hourly or by the trip. Dispatch coverage spans every major corridor of the NCR.',
    icon: 'car',
    points: [
      'Point-to-point, hourly and subscription plans',
      'App, phone and corporate-portal booking',
      'Real-time GPS trip tracking',
      'Verified, uniformed chauffeurs',
    ],
    forWhom: 'Business travellers and individual passengers',
  },
  {
    slug: 'custom-packages',
    title: 'Custom Travel Packages',
    short:
      'Multi-day, group, event and wedding mobility designed around your itinerary.',
    body: 'Tell us the shape of your trip and we will build the vehicle plan to match — vehicle count, route order, standby cover and a single invoice for the whole itinerary.',
    icon: 'compass',
    points: [
      'Multi-day and multi-vehicle itineraries',
      'Event, conference and wedding movement',
      'Guest and family travel management',
      'Single-window billing for the full itinerary',
    ],
    forWhom: 'Families, event organisers and corporate travel teams',
  },
]

export type FleetClass = {
  name: string
  seats: string
  luggage: string
  image: string
  description: string
  bestFor: string
}

export const fleet: FleetClass[] = [
  {
    name: 'Executive Sedan',
    seats: '3 passengers',
    luggage: '2 large suitcases',
    image: '/images/fleet-sedan.webp',
    description:
      'Full-size executive saloons for senior travel — Mercedes-Benz E-Class, BMW 5 Series and equivalent, with rear privacy glass and a quiet cabin.',
    bestFor: 'Client meetings, airport transfers, outstation singles',
  },
  {
    name: 'Luxury SUV',
    seats: '6 passengers',
    luggage: '4 large suitcases',
    image: '/images/fleet-suv.webp',
    description:
      'High-roof luxury SUVs — BMW X5, Mercedes-Benz GLE and equivalent — with generous legroom, air suspension and a commanding road presence.',
    bestFor: 'Executive groups, VIP movement, family outstation travel',
  },
  {
    name: 'Premium MPV',
    seats: '6–7 passengers',
    luggage: '3 large suitcases',
    image: '/images/fleet-tempo.webp',
    description:
      'Premium MPVs and executive travellers — Toyota Innova Hycross, Kia Carnival and equivalent — with captain seats and flexible third-row seating.',
    bestFor: 'Employee transport, small groups, everyday corporate use',
  },
]

export const fleetOther = [
  { name: 'Airport Van', detail: '6 or 12 seats, fixed airport tariff' },
  { name: 'Group Traveller', detail: '12–26 seats, multi-day and event use' },
  { name: 'Corporate Coach', detail: '26–49 seats, employee movement at scale' },
  { name: 'On-call Fleet', detail: 'Standby vehicles held against peak windows' },
]

export const process = [
  {
    step: '01',
    title: 'Request',
    body: 'Book by phone, WhatsApp or the corporate portal. Corporate clients get a dedicated request desk.',
  },
  {
    step: '02',
    title: 'Match',
    body: 'The nearest suitable vehicle and a verified chauffeur are assigned against your route and timing.',
  },
  {
    step: '03',
    title: 'Track',
    body: 'Live GPS tracking, driver name and number shared before pickup. You always know where the car is.',
  },
  {
    step: '04',
    title: 'Travel',
    body: 'A professionally driven, insured and serviced vehicle — punctual, clean and climate-controlled.',
  },
  {
    step: '05',
    title: 'Settle',
    body: 'One transparent invoice. Corporate accounts are billed monthly against a single statement.',
  },
]

export const differentiators = [
  {
    icon: 'shield' as const,
    title: 'Verified chauffeurs',
    body: 'Every driver completes police-verified background checks, medical fitness and our own training protocol before taking a TRAIVORA trip.',
  },
  {
    icon: 'clock' as const,
    title: 'Punctuality as a commitment',
    body: 'Vehicles are dispatched ahead of the scheduled pickup window. We treat the roster as a contract, not an intention.',
  },
  {
    icon: 'tag' as const,
    title: 'Transparent pricing',
    body: 'Fares are confirmed before the trip and honoured on the invoice. No surge, no hidden toll or parking surprises.',
  },
  {
    icon: 'headset' as const,
    title: '24×7 dispatch desk',
    body: 'A real person answers at any hour — reschedules, live trip support, and one point of contact for corporate accounts.',
  },
  {
    icon: 'pin' as const,
    title: 'Live trip visibility',
    body: 'GPS tracking on every vehicle, shared with you or your travel desk for full oversight of employee movement.',
  },
  {
    icon: 'file' as const,
    title: 'Corporate-grade reporting',
    body: 'Monthly consolidated invoices, trip-wise statements and punctuality reporting your finance and HR teams can use directly.',
  },
]

export const stats = [
  { value: '24×7', label: 'Dispatch & Support' },
  { value: '100%', label: 'Verified Chauffeurs' },
  { value: 'ON-TIME', label: 'Pickup Commitment' },
  { value: 'ZERO', label: 'Hidden Charges' },
]

export const coverage = [
  'Connaught Place',
  'Gurugram',
  'Noida',
  'Greater Noida',
  'Ghaziabad',
  'Faridabad',
  'Dwarka',
  'Rohini',
  'Saket',
  'Okhla',
  'Nehru Place',
  'Cyber Hub',
  'Dholera',
  'IGI Airport',
  'Airport Expressway',
  'Yamuna Expressway',
]

export const outstationRoutes = [
  { city: 'Jaipur', distance: '280 km' },
  { city: 'Agra', distance: '200 km' },
  { city: 'Chandigarh', distance: '430 km' },
  { city: 'Lucknow', distance: '580 km' },
  { city: 'Haridwar', distance: '230 km' },
  { city: 'Rishikesh', distance: '250 km' },
  { city: 'Amritsar', distance: '450 km' },
  { city: 'Jodhpur', distance: '640 km' },
]

/**
 * Service commitments shown until real, attributable client
 * testimonials are available. No invented quotes or names.
 */
export const testimonials = [
  {
    quote:
      'Every enquiry gets a reference number and a named coordinator. You always know who is handling your trip and how to reach them.',
    name: 'One desk, one reference',
    role: 'Our commitment',
    company: 'TRAIVORA dispatch',
  },
  {
    quote:
      'The fare is confirmed before the trip starts. No surprise charges at the end of the journey — the quote you approve is the price you pay.',
    name: 'Confirmed fare upfront',
    role: 'Our commitment',
    company: 'TRAIVORA dispatch',
  },
  {
    quote:
      'Driver and vehicle details are shared before pickup, so you know exactly who is arriving and in which car.',
    name: 'Driver details before pickup',
    role: 'Our commitment',
    company: 'TRAIVORA dispatch',
  },
]

/** Operational proof for brief claims: safety, transparent pricing, long-term partnerships */
export const safetyMeasures = [
  {
    icon: 'shield' as const,
    title: 'Driver verification',
    body: 'Police-verified background checks, identity and address proof, medical fitness and a TRAIVORA induction before any driver is assigned to a trip.',
  },
  {
    icon: 'car' as const,
    title: 'Vehicle standards',
    body: 'Fitness-certified, comprehensively insured and serviced on schedule. Cleaned and inspected before dispatch, with GPS fitted as standard.',
  },
  {
    icon: 'pin' as const,
    title: 'Live oversight',
    body: 'Real-time GPS tracking on every trip, with driver name and number shared before pickup and an emergency contact at the dispatch desk.',
  },
  {
    icon: 'file' as const,
    title: 'Accountable records',
    body: 'Trip logs, driver records and incident reports retained for corporate accounts — so your compliance team has a paper trail, not a promise.',
  },
]

export const engagementModels = [
  {
    name: 'On-Demand',
    fit: 'Individual & occasional business travel',
    billing: 'Per trip, confirmed before dispatch',
    detail: 'Book a city ride, airport transfer or outstation trip as you need it. One fixed fare, one vehicle, no retainer.',
    includes: ['Fixed upfront fare', 'Verified chauffeur', 'Live GPS tracking', '24×7 dispatch support'],
  },
  {
    name: 'Corporate Retainer',
    fit: 'Executives, client meetings & frequent travel',
    billing: 'Monthly contract, dedicated vehicle',
    detail: 'A named vehicle and driver allocated to your organisation, with priority dispatch and a consolidated monthly GST invoice.',
    includes: ['Dedicated vehicle & driver', 'Priority dispatch', 'Consolidated monthly billing', 'Named relationship manager'],
  },
  {
    name: 'Employee Transport',
    fit: 'Shift-based workforces & campuses',
    billing: 'Monthly, per roster / per employee',
    detail: 'Shift-aligned rosters, published daily, with attendance and punctuality reporting for HR and facilities teams.',
    includes: ['Shift-based rostering', 'Night-drop safety protocol', 'Daily attendance & punctuality reports', 'Backup vehicles for peak windows'],
  },
  {
    name: 'Custom Packages',
    fit: 'Outstation, intercity, events & multi-day',
    billing: 'Fixed quote per itinerary',
    detail: 'Multi-day, multi-vehicle journeys planned around your route and timings, with one contact and a single invoice for the whole engagement.',
    includes: ['Route & rest-stop planning', 'Multi-vehicle coordination', 'Standby cover on request', 'Single itinerary invoice'],
  },
]

export const onboardingSteps = [
  {
    step: '01',
    title: 'Discovery',
    body: 'We map your routes, headcount, shift patterns and peak windows — and listen to what is currently failing.',
  },
  {
    step: '02',
    title: 'Proposal',
    body: 'You get a vehicle plan, a transparent pricing model, clear service levels and a start date. No mystery line items.',
  },
  {
    step: '03',
    title: 'Pilot',
    body: 'A two-week live run on real routes, with daily reporting so both teams can measure punctuality before committing.',
  },
  {
    step: '04',
    title: 'Go live',
    body: 'Dedicated vehicles, verified drivers, published rosters and one named contact for your operations team.',
  },
  {
    step: '05',
    title: 'Review',
    body: 'Monthly reviews of punctuality, cost per trip and exceptions — so the account improves instead of drifting.',
  },
]

/**
 * Indicative estimator factors (INR). This is a transparency aid, not a
 * billing engine — final quotes are confirmed by the dispatch desk against
 * route, tolls, parking, wait time and GST.
 */
export const estimator = {
  tripTypes: [
    { id: 'local', label: 'Local', base: 250, minKm: 10, maxKm: 120, defaultKm: 30 },
    { id: 'airport', label: 'Airport', base: 450, minKm: 15, maxKm: 80, defaultKm: 35 },
    { id: 'outstation', label: 'Outstation', base: 600, minKm: 100, maxKm: 700, defaultKm: 250 },
    { id: 'intercity', label: 'Intercity', base: 900, minKm: 100, maxKm: 800, defaultKm: 350 },
  ] as const,
  vehicles: [
    { id: 'sedan', label: 'Executive Sedan', perKm: 14 },
    { id: 'suv', label: 'Luxury SUV', perKm: 19 },
    { id: 'mpv', label: 'Premium MPV', perKm: 16 },
  ] as const,
  driverAllowancePerDay: 400,
}


/** NCR operational corridors for the Dispatch Board (indicative drive estimates) */
export type Corridor = {
  id: string
  code: string
  origin: string
  destination: string
  via: string
  km: number
  driveMin: number
  driveMax: number
  peak: 'offpeak' | 'peak'
  vehicle: string
  path: string
  endX: number
  endY: number
}

export const corridorNodes = [
  { id: 'cp', label: 'Connaught Place', short: 'CP', x: 250, y: 195 },
  { id: 'igi', label: 'IGI Airport T3', short: 'IGI T3', x: 152, y: 255 },
  { id: 'ggn', label: 'Gurugram', short: 'GURUGRAM', x: 118, y: 348 },
  { id: 'nd', label: 'Noida', short: 'NOIDA', x: 382, y: 222 },
  { id: 'gdn', label: 'Greater Noida', short: 'GR. NOIDA', x: 465, y: 318 },
  { id: 'fbd', label: 'Faridabad', short: 'FARIDABAD', x: 298, y: 336 },
  { id: 'gzbd', label: 'Ghaziabad', short: 'GHAZIABAD', x: 385, y: 98 },
]

export const corridors: Corridor[] = [
  {
    id: 'ggn-igi',
    code: 'NH-48 / AMBER',
    origin: 'Gurugram',
    destination: 'IGI Airport T3',
    via: 'NH-48 → Airport Expressway',
    km: 22,
    driveMin: 35,
    driveMax: 55,
    peak: 'peak',
    vehicle: 'Executive Sedan',
    path: 'M 118 348 C 112 305, 132 275, 152 255',
    endX: 152,
    endY: 255,
  },
  {
    id: 'nd-igi',
    code: 'DND / IGI EXP',
    origin: 'Noida',
    destination: 'IGI Airport T3',
    via: 'DND Flyway → Ring Road → IGI',
    km: 34,
    driveMin: 50,
    driveMax: 75,
    peak: 'peak',
    vehicle: 'Luxury SUV',
    path: 'M 382 222 C 330 220, 285 222, 250 195 C 210 200, 178 222, 152 255',
    endX: 152,
    endY: 255,
  },
  {
    id: 'cp-nd',
    code: 'NH-44 / BARAPULLAH',
    origin: 'Connaught Place',
    destination: 'Noida Sec-62',
    via: 'Barapullah Elevated → DND',
    km: 17,
    driveMin: 30,
    driveMax: 45,
    peak: 'offpeak',
    vehicle: 'Executive Sedan',
    path: 'M 250 195 C 292 182, 338 204, 382 222',
    endX: 382,
    endY: 222,
  },
  {
    id: 'nd-gdn',
    code: 'NSEZ EXP-01',
    origin: 'Noida',
    destination: 'Greater Noida',
    via: 'Noida–Greater Noida Expressway',
    km: 26,
    driveMin: 35,
    driveMax: 50,
    peak: 'offpeak',
    vehicle: 'Premium MPV',
    path: 'M 382 222 C 410 262, 438 286, 465 318',
    endX: 465,
    endY: 318,
  },
  {
    id: 'fbd-gzbd',
    code: 'FNG CORRIDOR',
    origin: 'Faridabad',
    destination: 'Ghaziabad',
    via: 'NH-44 → Eastern Peripheral / FNG',
    km: 38,
    driveMin: 55,
    driveMax: 80,
    peak: 'offpeak',
    vehicle: 'Corporate MPV',
    path: 'M 298 336 C 372 322, 405 215, 385 98',
    endX: 385,
    endY: 98,
  },
  {
    id: 'ggn-jaipur',
    code: 'NH-48 OUTSTATION',
    origin: 'Gurugram',
    destination: 'Jaipur (Outstation)',
    via: 'NH-48 → Kheda → Kotputli',
    km: 260,
    driveMin: 290,
    driveMax: 330,
    peak: 'offpeak',
    vehicle: 'Executive Sedan / SUV',
    path: 'M 118 348 C 70 385, 52 430, 34 468',
    endX: 34,
    endY: 468,
  },
]

export const values = [
  {
    title: 'Reliability',
    body: 'A promise kept on a Tuesday matters more than a promise made on launch day. We build our network around uptime, not headlines.',
  },
  {
    title: 'Safety',
    body: 'Verified people, insured vehicles, tracked trips and a support line that is answered. Safety is infrastructure, not a marketing line.',
  },
  {
    title: 'Transparency',
    body: 'The fare you approve is the fare you pay. No hidden charges, no post-trip surprises, no negotiation at the kerb.',
  },
  {
    title: 'Professionalism',
    body: 'Uniformed chauffeurs, clean vehicles, punctual arrival and courteous conduct — on every trip, not just the important ones.',
  },
]

export const milestones = [
  { year: '2023', title: 'Founded in Delhi NCR', body: 'TRAIVORA begins as a focused ground-mobility operator serving corporate travel desks across Noida and Gurugram.' },
  { year: '2024', title: 'Fleet and network scale-up', body: 'Dedicated corporate fleet division launched; coverage extended across Ghaziabad, Faridabad and the IGI Airport corridor.' },
  { year: '2025', title: 'Employee transport division', body: 'Shift-roster and employee-movement operations go live with dedicated reporting for HR and facilities teams.' },
  { year: '2026', title: 'Outstation and multi-city', body: 'Intercity, outstation and multi-day itinerary operations launch with single-window billing for corporate accounts.' },
  { year: 'Next', title: 'Beyond the NCR', body: 'A staged expansion into Chandigarh, Jaipur and Lucknow, with the same operating standards as Delhi NCR.' },
]

export const faqs = [
  {
    q: 'What areas of Delhi NCR does TRAIVORA cover?',
    a: 'We operate across the full NCR — Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad and the IGI Airport corridor — with airport transfers, outstation trips and intercity journeys on request. If a route is not on our standard map, tell us and we will quote it.',
  },
  {
    q: 'Do you handle corporate contracts?',
    a: 'Yes. Corporate mobility is a core division. We offer dedicated and pooled fleet models, monthly consolidated invoicing, a named relationship manager and service-level commitments on pickup punctuality. Contact our corporate desk for a proposal.',
  },
  {
    q: 'Are the drivers verified?',
    a: 'Every chauffeur completes police-verified background checks, medical fitness certification and TRAIVORA’s own training protocol before being assigned to a trip. Vehicles are insured, serviced on schedule and GPS-tracked.',
  },
  {
    q: 'How is pricing calculated?',
    a: 'Fares are confirmed before the trip and honoured on the invoice. Corporate accounts are billed monthly against a single consolidated statement with GST. Airport transfers and outstation packages run on fixed published tariffs, so there are no surprises.',
  },
  {
    q: 'What happens if my flight is delayed?',
    a: 'For airport transfers we monitor your flight and re-stage the vehicle automatically against the revised landing time. You are notified, and the pickup plan updates without you needing to call.',
  },
  {
    q: 'How quickly can you dispatch a vehicle?',
    a: 'Across the core NCR corridors we typically dispatch within 15 to 30 minutes of booking confirmation. For outstation and multi-day requirements we recommend booking 24 to 48 hours in advance so we can assign the right vehicle and driver.',
  },
]

export const heroStats = [
  { value: '15–30', unit: 'min', label: 'Typical dispatch time' },
  { value: '24×7', unit: '', label: 'Dispatch & support' },
  { value: '100%', unit: '', label: 'Verified chauffeurs' },
  { value: '0', unit: '', label: 'Hidden charges' },
]
