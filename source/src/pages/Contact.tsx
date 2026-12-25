import { useState, type FormEvent } from 'react'
import { useLocation } from 'react-router'
import { Icon, type IconName } from '../components/Icons'
import { Reveal, SectionHeading } from '../components/ui'
import { PageHero, FAQ, CTABand } from '../components/blocks'
import { brand, coverage, integrations } from '../data/site'
import {
  buildEnquiryText,
  whatsappUrl,
  mailtoUrl,
  type EnquiryPayload,
} from '../lib/enquiry'

type Tab = 'booking' | 'corporate'

const contactCards: { icon: IconName; label: string; value: string; href: string; note: string }[] = [
  {
    icon: 'phone',
    label: 'Call the desk',
    value: brand.phone,
    href: `tel:${brand.phoneHref}`,
    note: '24×7 dispatch & support',
  },
  {
    icon: 'chat',
    label: 'WhatsApp',
    value: brand.whatsapp,
    href: `https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, '')}`,
    note: 'Fastest for quick bookings',
  },
  {
    icon: 'mail',
    label: 'General enquiries',
    value: brand.email,
    href: `mailto:${brand.email}`,
    note: 'We reply within 15 minutes',
  },
  {
    icon: 'briefcase',
    label: 'Corporate desk',
    value: brand.corporateEmail,
    href: `mailto:${brand.corporateEmail}`,
    note: 'Contracts, proposals & SLAs',
  },
]

const rideServices = ['City Ride', 'Airport', 'Outstation', 'Intercity', 'Hourly / Subscription']
const fleetModels = ['Dedicated Fleet', 'Pooled Fleet', 'Employee Transport', 'Advisory Only']

function makeReference() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 6; i += 1) out += chars[Math.floor(Math.random() * chars.length)]
  return `TV-${out}`
}

export default function Contact() {
  const location = useLocation()
  const prefill = (location.state as { prefilled?: Record<string, string> } | null)?.prefilled

  const [tab, setTab] = useState<Tab>('booking')
  const [rideService, setRideService] = useState(prefill?.service ?? 'City Ride')
  const [fleetModel, setFleetModel] = useState('Dedicated Fleet')
  const [enquiry, setEnquiry] = useState<EnquiryPayload | null>(null)
  const [delivered, setDelivered] = useState(false)
  const [sending, setSending] = useState(false)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    pickup: prefill?.pickup ?? '',
    destination: prefill?.destination ?? '',
    date: '',
    passengers: '1',
    notes: prefill?.notes ?? '',
    company: '',
    designation: '',
    headcount: '',
    message: '',
  })

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const [errors, setErrors] = useState<Record<string, string>>({})

  function validate() {
    const next: Record<string, string> = {}
    if (form.name.trim() === '') next.name = 'Please enter your full name.'
    if (form.phone.trim() === '') next.phone = 'Please enter a phone number for the dispatch desk.'
    else if (form.phone.replace(/\D/g, '').length < 8) next.phone = 'Enter a valid phone number (at least 8 digits).'
    if (form.email.trim() !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address, e.g. name@company.com.'
    if (tab === 'corporate' && form.company.trim() === '') next.company = 'Please enter your company name.'
    return next
  }

  function clearError(key: string) {
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (sending) return
    const nextErrors = validate()
    setErrors(nextErrors)
    const firstKey = Object.keys(nextErrors)[0]
    if (firstKey) {
      const fieldMap: Record<string, string> = {
        name: tab === 'corporate' ? 'c-cname' : 'c-name',
        phone: tab === 'corporate' ? 'c-cphone' : 'c-phone',
        email: tab === 'corporate' ? 'c-cemail' : 'c-email',
        company: 'c-company',
      }
      document.getElementById(fieldMap[firstKey])?.focus()
      return
    }
    const reference = makeReference()
    const type = tab === 'booking' ? 'Ride booking' : 'Corporate proposal'
    const fields =
      tab === 'booking'
        ? [
            { label: 'Name', value: form.name },
            { label: 'Phone', value: form.phone },
            { label: 'Email', value: form.email },
            { label: 'Service', value: rideService },
            { label: 'Pickup', value: form.pickup },
            { label: 'Destination', value: form.destination },
            { label: 'Travel date', value: form.date },
            { label: 'Passengers', value: form.passengers },
            { label: 'Notes', value: form.notes },
          ]
        : [
            { label: 'Company', value: form.company },
            { label: 'Designation', value: form.designation },
            { label: 'Contact person', value: form.name },
            { label: 'Phone', value: form.phone },
            { label: 'Work email', value: form.email },
            { label: 'Fleet model', value: fleetModel },
            { label: 'Employees to be moved', value: form.headcount },
            { label: 'Locations', value: form.pickup },
            { label: 'Requirement', value: form.message },
          ]

    setDelivered(false)
    setCopied(false)
    setSending(true)

    let finalReference = reference
    if (integrations.formEndpoint) {
      try {
        const res = await fetch(integrations.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(
            tab === 'booking'
              ? {
                  type: 'ride',
                  service: rideService,
                  name: form.name,
                  phone: form.phone,
                  email: form.email || undefined,
                  pickup: form.pickup,
                  destination: form.destination,
                  travelDate: form.date || undefined,
                  passengers: Number(form.passengers) || undefined,
                  message: form.notes,
                  sourcePage: '/contact',
                }
              : {
                  type: 'corporate',
                  service: fleetModel,
                  name: form.name,
                  phone: form.phone,
                  email: form.email || undefined,
                  company: form.company,
                  designation: form.designation,
                  headcount: form.headcount,
                  locations: form.pickup,
                  message: form.message,
                  sourcePage: '/contact',
                },
          ),
        })
        if (res.ok) {
          const data = (await res.json().catch(() => null)) as { reference?: string } | null
          if (data?.reference) finalReference = data.reference
          setDelivered(true)
        }
      } catch {
        // Network failure — fall back to WhatsApp / email handoff.
      }
    }

    setEnquiry({ reference: finalReference, type, fields })

    setSending(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function copySummary() {
    if (!enquiry) return
    try {
      await navigator.clipboard.writeText(buildEnquiryText(enquiry))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="page-in">
      <PageHero
        eyebrow="Contact"
        title="Book a journey or open a conversation"
        lead="One desk handles both. Tell us the trip and we will confirm the vehicle, the driver and the fare — usually within 15 minutes."
        image="/images/fleet-sedan"
      />

      {/* ------------------------------------------------ Contact methods */}
      <section className="bg-ink pb-20 lg:pb-28">
        <div className="shell">
          <div className="grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card, i) => (
              <a
                key={card.label}
                href={card.href}
                target={card.label === 'WhatsApp' ? '_blank' : undefined}
                rel={card.label === 'WhatsApp' ? 'noreferrer' : undefined}
                className="group bg-ink p-7 transition-colors hover:bg-ink-800"
              >
                <Reveal delay={i * 60}>
                  <span className="flex h-11 w-11 items-center justify-center rounded-sharp bg-white/8 text-accent-bright transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon name={card.icon} size={21} />
                  </span>
                  <p className="mt-5 text-[0.6875rem] uppercase tracking-[0.16em] text-gray-soft">
                    {card.label}
                  </p>
                  <p className="mt-2 text-[0.9375rem] text-white break-words">{card.value}</p>
                  <p className="mt-3 text-xs text-gray-soft/85">{card.note}</p>
                </Reveal>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- Forms */}
      <section className="section bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Form */}
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                eyebrow="Enquiry"
                title="Send us the requirement"
                lead="The more detail you give, the more accurate the first quote will be."
              />

              {/* Pill tabs */}
              <Reveal delay={80}>
                <div className="mt-9 inline-flex gap-2 rounded-full bg-chip p-1.5">
                  <button
                    type="button"
                    onClick={() => setTab('booking')}
                    className={`chip transition-colors ${
                      tab === 'booking' ? 'bg-ink text-white' : 'bg-transparent text-ink hover:bg-hover-gray'
                    }`}
                  >
                    Book a Ride
                  </button>
                  <button
                    type="button"
                    onClick={() => setTab('corporate')}
                    className={`chip transition-colors ${
                      tab === 'corporate'
                        ? 'bg-ink text-white'
                        : 'bg-transparent text-ink hover:bg-hover-gray'
                    }`}
                  >
                    Corporate Enquiry
                  </button>
                </div>
              </Reveal>

              {enquiry ? (
                <Reveal>
                  <div className="mt-8 border border-accent/40 bg-[#f4f8ff] p-8 lg:p-10">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
                      <Icon name={delivered ? 'check' : 'chat'} size={24} strokeWidth={2.5} />
                    </span>
                    <h3 className="mt-6 text-2xl font-normal uppercase text-ink">
                      {delivered ? 'Request received' : 'Your enquiry is ready'}
                    </h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed text-gray-body">
                      {delivered
                        ? 'Thank you — your enquiry has been logged with our dispatch desk. A coordinator will contact you on the number provided within 15 minutes during operating hours, and within 60 minutes outside them.'
                        : 'To finish sending, choose below. Your details and reference number are already filled in — no need to retype anything.'}
                    </p>
                    <dl className="mt-7 grid gap-4 border-t border-accent/20 pt-6 sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-gray-muted">
                          Reference
                        </dt>
                        <dd className="mt-1 font-display text-xl tracking-[0.1em] text-ink">
                          {enquiry.reference}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-gray-muted">
                          Enquiry type
                        </dt>
                        <dd className="mt-1 text-sm text-ink">{enquiry.type}</dd>
                      </div>
                    </dl>

                    {!delivered && (
                      <div className="mt-7 flex flex-wrap gap-3">
                        <a
                          href={whatsappUrl(buildEnquiryText(enquiry), brand.whatsapp)}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn--dark"
                        >
                          <Icon name="chat" size={16} />
                          Send via WhatsApp
                          <Icon name="arrow-up-right" size={15} />
                        </a>
                        <a
                          href={mailtoUrl(
                            tab === 'booking' ? brand.email : brand.corporateEmail,
                            `TRAIVORA ${enquiry.type} — ${enquiry.reference}`,
                            buildEnquiryText(enquiry),
                          )}
                          className="btn btn--outline"
                        >
                          <Icon name="mail" size={16} />
                          Send via Email
                        </a>
                        <button type="button" onClick={copySummary} className="btn btn--outline">
                          <Icon name={copied ? 'check' : 'file'} size={16} />
                          {copied ? 'Copied' : 'Copy details'}
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setEnquiry(null)
                        setDelivered(false)
                        setCopied(false)
                      }}
                      className="mt-7 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ink underline underline-offset-4 transition-colors hover:text-accent"
                    >
                      Submit another request
                    </button>
                  </div>
                </Reveal>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8" noValidate>
                  {tab === 'booking' ? (
                    <>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="c-name">
                            Full name *
                          </label>
                          <input
                            id="c-name"
                            className="field"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(ev) => { set('name')(ev); clearError('name'); }}
                            required
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'err-name' : undefined}
                          />
                          {errors.name && (
                            <p id="err-name" className="field-error" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="label" htmlFor="c-phone">
                            Phone *
                          </label>
                          <input
                            id="c-phone"
                            className="field"
                            placeholder="+91"
                            value={form.phone}
                            onChange={(ev) => { set('phone')(ev); clearError('phone'); }}
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'err-phone' : undefined}
                          />
                          {errors.phone && (
                            <p id="err-phone" className="field-error" role="alert">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label" htmlFor="c-email">
                            Email *
                          </label>
                          <input
                            id="c-email"
                            type="email"
                            className="field"
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(ev) => { set('email')(ev); clearError('email'); }}
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'err-email' : undefined}
                          />
                          {errors.email && (
                            <p id="err-email" className="field-error" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-7">
                        <span className="label">Service type</span>
                        <div className="flex flex-wrap gap-2">
                          {rideServices.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setRideService(option)}
                              className={`chip transition-colors ${
                                rideService === option
                                  ? 'chip--accent'
                                  : 'bg-chip hover:bg-hover-gray'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="c-pickup">
                            Pickup
                          </label>
                          <input
                            id="c-pickup"
                            className="field"
                            placeholder="e.g. Sector 62, Noida"
                            value={form.pickup}
                            onChange={set('pickup')}
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor="c-dest">
                            Destination
                          </label>
                          <input
                            id="c-dest"
                            className="field"
                            placeholder="e.g. IGI Airport, T3"
                            value={form.destination}
                            onChange={set('destination')}
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor="c-date">
                            Travel date
                          </label>
                          <input
                            id="c-date"
                            type="date"
                            className="field"
                            value={form.date}
                            onChange={set('date')}
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor="c-pax">
                            Passengers
                          </label>
                          <select
                            id="c-pax"
                            className="field"
                            value={form.passengers}
                            onChange={set('passengers')}
                          >
                            {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                              <option key={n} value={n}>
                                {n} {n === '1' ? 'passenger' : 'passengers'}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="mt-7">
                        <label className="label" htmlFor="c-notes">
                          Notes
                        </label>
                        <textarea
                          id="c-notes"
                          rows={4}
                          className="field"
                          placeholder="Flight number, child seat, luggage volume, preferred vehicle class…"
                          value={form.notes}
                          onChange={set('notes')}
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="c-company">
                            Company name *
                          </label>
                          <input
                            id="c-company"
                            className="field"
                            placeholder="Organisation"
                            value={form.company}
                            onChange={(ev) => { set('company')(ev); clearError('company'); }}
                            required
                            aria-invalid={Boolean(errors.company)}
                            aria-describedby={errors.company ? 'err-company' : undefined}
                          />
                          {errors.company && (
                            <p id="err-company" className="field-error" role="alert">
                              {errors.company}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="label" htmlFor="c-designation">
                            Designation
                          </label>
                          <input
                            id="c-designation"
                            className="field"
                            placeholder="Travel Manager / Facilities Head"
                            value={form.designation}
                            onChange={set('designation')}
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor="c-cname">
                            Contact person *
                          </label>
                          <input
                            id="c-cname"
                            className="field"
                            placeholder="Your name"
                            value={form.name}
                            onChange={(ev) => { set('name')(ev); clearError('name'); }}
                            required
                            aria-invalid={Boolean(errors.name)}
                            aria-describedby={errors.name ? 'err-name' : undefined}
                          />
                          {errors.name && (
                            <p id="err-name" className="field-error" role="alert">
                              {errors.name}
                            </p>
                          )}
                        </div>
                        <div>
                          <label className="label" htmlFor="c-cphone">
                            Phone *
                          </label>
                          <input
                            id="c-cphone"
                            className="field"
                            placeholder="+91"
                            value={form.phone}
                            onChange={(ev) => { set('phone')(ev); clearError('phone'); }}
                            required
                            aria-invalid={Boolean(errors.phone)}
                            aria-describedby={errors.phone ? 'err-phone' : undefined}
                          />
                          {errors.phone && (
                            <p id="err-phone" className="field-error" role="alert">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                        <div className="sm:col-span-2">
                          <label className="label" htmlFor="c-cemail">
                            Work email *
                          </label>
                          <input
                            id="c-cemail"
                            type="email"
                            className="field"
                            placeholder="you@company.com"
                            value={form.email}
                            onChange={(ev) => { set('email')(ev); clearError('email'); }}
                            required
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'err-email' : undefined}
                          />
                          {errors.email && (
                            <p id="err-email" className="field-error" role="alert">
                              {errors.email}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="mt-7">
                        <span className="label">Fleet model</span>
                        <div className="flex flex-wrap gap-2">
                          {fleetModels.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setFleetModel(option)}
                              className={`chip transition-colors ${
                                fleetModel === option
                                  ? 'chip--accent'
                                  : 'bg-chip hover:bg-hover-gray'
                              }`}
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label className="label" htmlFor="c-headcount">
                            Employees to be moved
                          </label>
                          <input
                            id="c-headcount"
                            className="field"
                            placeholder="e.g. 120 across 3 shifts"
                            value={form.headcount}
                            onChange={set('headcount')}
                          />
                        </div>
                        <div>
                          <label className="label" htmlFor="c-csites">
                            Locations
                          </label>
                          <input
                            id="c-csites"
                            className="field"
                            placeholder="e.g. Noida + Gurugram"
                            value={form.pickup}
                            onChange={set('pickup')}
                          />
                        </div>
                      </div>

                      <div className="mt-7">
                        <label className="label" htmlFor="c-message">
                          Requirement
                        </label>
                        <textarea
                          id="c-message"
                          rows={5}
                          className="field"
                          placeholder="Shift timings, vehicle class, current spend, contract start date, SLA expectations…"
                          value={form.message}
                          onChange={set('message')}
                        />
                      </div>
                    </>
                  )}

                  <div className="mt-9 flex flex-wrap items-center gap-5">
                    <button
                      type="submit"
                      className="btn btn--dark"
                      disabled={sending}
                    >
                      {sending
                        ? 'Preparing your request…'
                        : tab === 'booking'
                          ? 'Request this ride'
                          : 'Request a proposal'}
                      <Icon name="arrow-right" size={16} />
                    </button>
                    <p className="text-xs text-gray-muted">
                      No payment required · We respond within 15 minutes
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="min-w-0 lg:col-span-5">
              <Reveal delay={120}>
                <div className="border border-black/10 bg-paper p-7 lg:p-8">
                  <p className="eyebrow eyebrow--plain text-accent">Where we operate</p>
                  <h3
                    className="mt-4 text-xl font-normal uppercase text-ink"
                    style={{ fontWeight: 500 }}
                  >
                    Delhi NCR &amp; beyond
                  </h3>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {coverage.map((area) => (
                      <span key={area} className="chip bg-white">
                        {area}
                      </span>
                    ))}
                  </div>
                  <p className="mt-6 border-t border-black/10 pt-5 text-sm leading-relaxed text-gray-body">
                    Routes outside the NCR — including Chandigarh, Jaipur, Agra, Lucknow, Haridwar and
                    Rishikesh — are planned as outstation journeys with the same vehicle and driver
                    standards.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-4 border border-black/10 p-7 lg:p-8">
                  <p className="eyebrow eyebrow--plain text-accent">Head office</p>
                  <ul className="mt-5 space-y-4 text-sm text-gray-body">
                    <li className="flex items-start gap-3">
                      <Icon name="pin" size={16} className="mt-0.5 shrink-0 text-accent" />
                      {brand.address}
                    </li>
                    <li className="flex items-start gap-3">
                      <Icon name="clock" size={16} className="mt-0.5 shrink-0 text-accent" />
                      Dispatch desk open 24×7 · Office hours 09:00 – 19:00, Mon – Sat
                    </li>
                    <li className="flex items-start gap-3">
                      <Icon name="file" size={16} className="mt-0.5 shrink-0 text-accent" />
                      {brand.gst}
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={220}>
                <div className="mt-4 bg-ink p-7 lg:p-8">
                  <p className="eyebrow eyebrow--plain text-accent-bright">Corporate travel desk</p>
                  <p className="mt-4 text-sm leading-relaxed text-gray-soft">
                    Running employee rosters, executive movement or a multi-city requirement? Ask for
                    the corporate desk — we will put a proposal, a pricing model and an SLA in front
                    of you.
                  </p>
                  <a
                    href={`mailto:${brand.corporateEmail}`}
                    className="btn btn--primary btn--wrap mt-6 w-full"
                  >
                    <Icon name="mail" size={16} />
                    {brand.corporateEmail}
                  </a>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- FAQ */}
      <section className="section bg-paper">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Before You Write"
              title="Answers to the usual questions"
              action={{ label: 'All FAQs', to: '/services#faq' }}
            />
            <div className="mt-10">
              <FAQ limit={5} />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Prefer to talk it through?"
        lead="Call the dispatch desk directly. Someone will pick up, work out the trip with you and confirm the vehicle on the same call."
        primaryLabel="Book a Ride"
        secondaryLabel={`Call ${brand.phone}`}
        secondaryTo={`tel:${brand.phoneHref}`}
      />
    </div>
  )
}
