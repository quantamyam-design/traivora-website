import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { brand } from '../data/site'

export type PageMeta = {
  title: string
  description: string
  keywords?: string
}

const META: Record<string, PageMeta> = {
  '/': {
    title: 'TRAIVORA — Travel & Mobility Solutions | Delhi NCR',
    description:
      'Reliable, punctual and professionally managed transportation for corporate clients, business travellers, families and individuals across Delhi NCR. Corporate mobility, employee transport, airport transfers, outstation and intercity travel.',
    keywords:
      'TRAIVORA, corporate transportation Delhi NCR, employee transport, airport transfer IGI, outstation car rental, business travel India, mobility solutions',
  },
  '/services': {
    title: 'Our Services — Corporate, Airport & Outstation Travel | TRAIVORA',
    description:
      'Explore TRAIVORA services: corporate transportation, employee transport, IGI airport transfers, outstation trips, intercity travel, local city rides and custom travel packages.',
    keywords:
      'corporate travel Delhi NCR, employee transportation service, IGI airport pickup, outstation car service, intercity cab, custom travel packages',
  },
  '/about': {
    title: 'About Us — Vision, Mission & Story | TRAIVORA',
    description:
      'Founded by Ayush Rai in Delhi NCR, TRAIVORA is a travel and mobility company built on punctuality, passenger safety, transparent pricing and long-term trust.',
    keywords: 'TRAIVORA Ayush Rai, about TRAIVORA, travel company Delhi NCR, mobility vision mission',
  },
  '/contact': {
    title: 'Book a Ride or Request a Corporate Proposal | TRAIVORA',
    description:
      'Book a ride or request a corporate mobility proposal with TRAIVORA. 24×7 dispatch desk serving Delhi NCR — call, WhatsApp or send an enquiry.',
    keywords: 'book cab Delhi NCR, corporate transport quote, airport transfer booking, TRAIVORA contact',
  },
}

/** JSON-LD structured data for local business / organization */
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://traivora.in/#business',
  name: brand.legal,
  alternateName: brand.name,
  description:
    'Travel, mobility and transportation solutions for corporate clients, business travellers, families and individuals across Delhi NCR.',
  url: 'https://traivora.in',
  telephone: brand.phone,
  email: brand.email,
  founder: { '@type': 'Person', name: brand.founder },
  foundingDate: String(brand.founded),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Noida',
    addressRegion: 'Uttar Pradesh',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'Gurugram' },
    { '@type': 'City', name: 'Noida' },
    { '@type': 'City', name: 'Ghaziabad' },
    { '@type': 'City', name: 'Faridabad' },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Travel & Mobility Services',
    itemListElement: [
      'Corporate Transportation',
      'Employee Transportation',
      'Airport Transfers',
      'Outstation Trips',
      'Intercity Travel',
      'Local City Rides',
      'Custom Travel Packages',
    ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export default function useDocumentMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = META[pathname] ?? META['/']
    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'keywords', page.keywords ?? META['/'].keywords!)
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', `https://traivora.in${pathname === '/' ? '/' : pathname}`)
    setMeta('property', 'og:image', 'https://traivora.in/og-image.jpg')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.rel = 'canonical'
      document.head.appendChild(canonical)
    }
    canonical.href = `https://traivora.in${pathname === '/' ? '/' : pathname}`

    let ld = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]')
    if (!ld) {
      ld = document.createElement('script')
      ld.type = 'application/ld+json'
      document.head.appendChild(ld)
    }
    ld.textContent = JSON.stringify(STRUCTURED_DATA)
  }, [pathname])
}
