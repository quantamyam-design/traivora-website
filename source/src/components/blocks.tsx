import { useState } from 'react'
import { Link } from 'react-router'
import { Icon, type IconName } from './Icons'
import SmartImage from './SmartImage'
import { Reveal, SectionHeading, CheckList } from './ui'
import {
  services,
  fleet,
  fleetOther,
  process,
  differentiators,
  stats,
  coverage,
  testimonials,
  faqs,
  outstationRoutes,
  safetyMeasures,
  engagementModels,
  onboardingSteps,
  brand,
} from '../data/site'

/* ========================================================== Page hero ==== */

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string
  title: string
  lead: string
  image: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <SmartImage src={image.replace(/\.webp$/, '')} alt="" className="h-full w-full object-cover" priority />
        <div className="absolute inset-0 bg-ink/78" />
        <div className="scrim-b absolute inset-0" />
      </div>

      <div className="shell pb-16 pt-[132px] lg:pb-24 lg:pt-[180px]">
        <div className="max-w-3xl">
          <p className="eyebrow text-accent-bright">{eyebrow}</p>
          <h1 className="mt-6 text-[clamp(1.9rem,6.5vw,3.8rem)] font-medium font-normal uppercase leading-[1.1] text-white">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-gray-soft">{lead}</p>
          {children && <div className="mt-9">{children}</div>}
        </div>
      </div>
    </section>
  )
}

/* ======================================================== Service grid ==== */

export function ServiceGrid({ tone = 'light', limit }: { tone?: 'light' | 'dark'; limit?: number }) {
  const isDark = tone === 'dark'
  const list = limit ? services.slice(0, limit) : services

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {list.map((service, i) => (
        <Reveal key={service.slug} delay={i * 60}>
          <Link
            to={`/services#${service.slug}`}
            className={`group flex h-full flex-col p-7 lg:p-8 ${isDark ? 'card-dark' : 'card-light'}`}
          >
            <span
              className={`flex h-12 w-12 items-center justify-center rounded-sharp ${
                isDark ? 'bg-white/6 text-accent-bright' : 'bg-ink text-white'
              }`}
            >
              <Icon name={service.icon as IconName} size={24} />
            </span>

            <h3
              className={`mt-6 text-[1.375rem] leading-[1.25] ${
                isDark ? 'text-white' : 'text-ink'
              }`}
              style={{ fontWeight: 400 }}
            >
              {service.title}
            </h3>

            <p
              className={`mt-3 flex-1 text-sm leading-relaxed ${
                isDark ? 'text-gray-soft' : 'text-gray-body'
              }`}
            >
              {service.short}
            </p>

            <span
              className={`mt-6 inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.1em] transition-colors ${
                isDark
                  ? 'text-white group-hover:text-accent-bright'
                  : 'text-ink group-hover:text-accent'
              }`}
            >
              Learn more
              <Icon
                name="arrow-right"
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

/* ========================================================= Fleet showcase = */

export function FleetShowcase() {
  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
      {fleet.map((item, i) => (
        <Reveal key={item.name} delay={i * 80}>
          <article className="card-dark group flex h-full flex-col overflow-hidden">
            <div className="relative aspect-[4/3] overflow-hidden bg-ink">
              <SmartImage
                src={item.image.replace(/\.webp$/, '')}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute bottom-4 left-5 flex gap-2">
                <span className="chip chip--dark border-white/20">{item.seats}</span>
                <span className="chip chip--dark border-white/20">{item.luggage}</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-7">
              <h3 className="text-xl text-white" style={{ fontWeight: 400 }}>
                {item.name}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-soft">
                {item.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-accent-bright">
                  Best for
                </p>
                <p className="mt-1.5 text-sm text-white/80">{item.bestFor}</p>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

export function FleetSecondary() {
  return (
    <div className="grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
      {fleetOther.map((item, i) => (
        <Reveal key={item.name} delay={i * 60}>
          <div className="h-full bg-ink p-6">
            <p className="text-base text-white" style={{ fontWeight: 400 }}>
              {item.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-soft">{item.detail}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}

/* ========================================================= Process steps == */

export function ProcessSteps({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const isDark = tone === 'dark'
  return (
    <ol className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-5 lg:border-white/12 lg:bg-white/12">
      {process.map((step, i) => (
        <li key={step.step}>
          <Reveal delay={i * 70}>
            <div
              className={`flex h-full flex-col p-7 ${
                isDark ? 'bg-ink lg:bg-ink' : 'bg-white'
              }`}
            >
              {/* Step ordinal — accent keeps it legible (>=3:1 for large text)
                  rather than a near-invisible grey ghost. */}
              <span
                className={`font-display text-[2.5rem] font-normal leading-none ${
                  isDark ? 'text-accent-bright' : 'text-accent'
                }`}
              >
                {step.step}
              </span>
              <h3
                className={`mt-5 text-lg ${isDark ? 'text-white' : 'text-ink'}`}
                style={{ fontWeight: 400 }}
              >
                {step.title}
              </h3>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isDark ? 'text-gray-soft' : 'text-gray-body'
                }`}
              >
                {step.body}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

/* ============================================================ Stats band = */

export function StatsBand() {
  return (
    <div className="grid grid-cols-2 gap-px border border-white/12 bg-white/12 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <Reveal key={stat.label} delay={i * 70}>
          <dl className="flex h-full flex-col-reverse gap-3 bg-ink px-6 py-9 text-center lg:px-8 lg:py-11">
            <dt className="text-[0.6875rem] uppercase tracking-[0.16em] text-gray-soft">
              {stat.label}
            </dt>
            <dd className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] font-normal uppercase leading-none text-white">
              {stat.value}
            </dd>
          </dl>
        </Reveal>
      ))}
    </div>
  )
}

/* ========================================================== Differentiators */

export function WhySection() {
  return (
    <div className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-3">
      {differentiators.map((item, i) => (
        <div key={item.title} className="bg-white p-7 lg:p-8">
          <Reveal delay={i * 60}>
            <span className="flex h-11 w-11 items-center justify-center rounded-sharp bg-ink text-white">
              <Icon name={item.icon as IconName} size={22} />
            </span>
            <h3 className="mt-5 text-lg text-ink" style={{ fontWeight: 400 }}>
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-gray-body">{item.body}</p>
          </Reveal>
        </div>
      ))}
    </div>
  )
}

/* ============================================================ Testimonials */

export function Testimonials() {
  return (
    <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
      {testimonials.map((item, i) => (
        <Reveal key={item.name + i} delay={i * 80}>
          <figure className="card-light flex h-full flex-col p-7 lg:p-8">
            <Icon name="quote" size={26} className="text-accent" />
            <blockquote className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-gray-body">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-black/10 pt-5">
              <p className="text-sm font-semibold text-ink">{item.name}</p>
              <p className="mt-1 text-xs text-gray-muted">
                {item.role} · {item.company}
              </p>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}

/* =========================================================== Coverage ==== */

export function CoverageSection() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <SectionHeading
          eyebrow="Service Area"
          title="Delhi NCR, corridor by corridor"
          lead="We operate across the full National Capital Region — Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad and the IGI Airport corridor. Routes beyond the NCR are planned as outstation journeys with the same operating standards."
          tone="dark"
        />
        <Reveal delay={120}>
          <div className="mt-8 flex flex-wrap gap-2">
            {coverage.map((area) => (
              <span key={area} className="chip chip--dark">
                {area}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="lg:col-span-7">
        <div className="border border-white/12 bg-ink-800 p-7 lg:p-9">
          <p className="eyebrow eyebrow--plain text-accent-bright">Popular Outstation Routes</p>
          <div className="mt-6 divide-y divide-white/10">
            {outstationRoutes.map((route) => (
              <div key={route.city} className="flex items-center justify-between py-3.5">
                <span className="flex items-center gap-3 text-[0.9375rem] text-white">
                  <Icon name="pin" size={15} className="text-accent-bright" />
                  {route.city}
                </span>
                <span className="text-xs uppercase tracking-[0.14em] text-gray-soft">
                  {route.distance}
                </span>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="group mt-7 inline-flex items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:text-accent-bright"
          >
            Request a custom route
            <Icon
              name="arrow-right"
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

/* ================================================================= FAQ === */

export function FAQ({ limit }: { limit?: number }) {
  const [open, setOpen] = useState<number | null>(0)
  const list = limit ? faqs.slice(0, limit) : faqs

  return (
    <div className="border-t border-black/10">
      {list.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-b border-black/10">
            <h3>
              <button
                type="button"
                id={`faq-trigger-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                className="flex w-full items-start justify-between gap-6 py-6 text-left"
              >
                <span
                  className="text-[1.0625rem] text-ink transition-colors hover:text-accent"
                  style={{ fontFamily: 'Space Grotesk, sans-serif', fontWeight: 500 }}
                >
                  {item.q}
                </span>
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                    isOpen
                      ? 'rotate-180 border-accent bg-accent text-white'
                      : 'border-black/20 text-ink'
                  }`}
                >
                  <Icon name="chevron-down" size={16} />
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              role="region"
              aria-labelledby={`faq-trigger-${i}`}
              hidden={!isOpen}
              className="pb-6"
            >
              <p className="max-w-3xl text-sm leading-relaxed text-gray-body">{item.a}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/* ============================================================ CTA band === */

export function CTABand({
  title = 'Your journey is our responsibility.',
  lead = 'Tell us the trip, the route and the number of people. We will come back with a vehicle, a price and a promise.',
  primaryLabel = 'Get a Quote',
  primaryTo = '/contact',
  secondaryLabel = 'Corporate Proposal',
  secondaryTo = '/contact',
}: {
  title?: string
  lead?: string
  primaryLabel?: string
  primaryTo?: string
  secondaryLabel?: string
  secondaryTo?: string
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src="/images/business-transfer"
          alt=""
          className="h-full w-full object-cover object-right"
        />
        <div className="scrim-l absolute inset-0" />
      </div>

      <div className="shell py-20 lg:py-28">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-accent-bright">Ready when you are</p>
            <h2 className="mt-6 text-[clamp(1.85rem,4vw,2.9rem)] font-medium uppercase leading-[1.1] text-white">
              {title}
            </h2>
            <p className="mt-6 text-[1.0625rem] leading-relaxed text-gray-soft">{lead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to={primaryTo} className="btn btn--primary">
                {primaryLabel}
                <Icon name="arrow-right" size={16} />
              </Link>
              {/^(tel:|mailto:|https?:)/.test(secondaryTo) ? (
                <a href={secondaryTo} className="btn btn--ghost btn--wrap">
                  {secondaryLabel}
                </a>
              ) : (
                <Link to={secondaryTo} className="btn btn--ghost">
                  {secondaryLabel}
                </Link>
              )}
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-xs uppercase tracking-[0.14em] text-white/70">
              <a href={`tel:${brand.phoneHref}`} className="flex items-center gap-2 hover:text-white">
                <Icon name="phone" size={14} className="text-accent-bright" />
                {brand.phone}
              </a>
              <a
                href={`mailto:${brand.email}`}
                className="flex items-center gap-2 hover:text-white"
              >
                <Icon name="mail" size={14} className="text-accent-bright" />
                {brand.email}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ================================================= Corporate split block = */

export function CorporateSplit() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <div className="relative aspect-[4/3] overflow-hidden rounded-sharp border border-white/12 bg-ink">
          <SmartImage
            src="/images/business-transfer"
            alt="Chauffeur-driven corporate travel in Delhi NCR"
            className="h-full w-full object-cover"
          />
          <div className="scrim-b absolute inset-0" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-accent-bright">
              Corporate Mobility Desk
            </p>
            <p className="mt-2 text-sm text-gray-soft">
              One contact. One monthly invoice. Full trip visibility.
            </p>
          </div>
        </div>
      </Reveal>

      <div>
        <SectionHeading
          eyebrow="For Business"
          title="Mobility your operations team doesn't have to chase"
          lead="Corporate travel fails quietly — a late pick-up here, an unexplained invoice there. TRAIVORA runs ground movement the way a supply chain works: scheduled, tracked and reported."
          tone="dark"
        />
        <Reveal delay={100}>
          <div className="mt-8">
            <CheckList
              tone="dark"
              items={[
                'Dedicated, pooled and hybrid fleet models',
                'Monthly consolidated billing with GST',
                'Dedicated relationship manager and 24×7 desk',
                'Trip-wise statements your finance team can reconcile',
                'Punctuality reporting for HR and facilities',
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={160}>
          <Link to="/contact" className="btn btn--primary mt-9">
            Request a Proposal
            <Icon name="arrow-right" size={16} />
          </Link>
        </Reveal>
      </div>
    </div>
  )
}

/* ======================================================== Safety section = */

export function SafetySection({ tone = 'dark' }: { tone?: 'light' | 'dark' }) {
  const isDark = tone === 'dark'
  return (
    <div
      className={`grid gap-px border ${
        isDark ? 'border-white/12 bg-white/12' : 'border-black/10 bg-black/10'
      } md:grid-cols-2 lg:grid-cols-4`}
    >
      {safetyMeasures.map((item, i) => (
        <div key={item.title} className={`p-7 lg:p-8 ${isDark ? 'bg-ink' : 'bg-white'}`}>
          <Reveal delay={i * 70}>
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-sharp ${
                isDark ? 'bg-white/8 text-accent-bright' : 'bg-ink text-white'
              }`}
            >
              <Icon name={item.icon as IconName} size={22} />
            </span>
            <h3 className={`mt-5 text-lg ${isDark ? 'text-white' : 'text-ink'}`} style={{ fontWeight: 400 }}>
              {item.title}
            </h3>
            <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-gray-soft' : 'text-gray-body'}`}>
              {item.body}
            </p>
          </Reveal>
        </div>
      ))}
    </div>
  )
}

/* ======================================================= Pricing models == */

export function PricingSection() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {engagementModels.map((model) => (
        <Reveal key={model.name} className="h-full">
          <article className="card-light @container flex h-full flex-col p-7">
            <span className="inline-flex self-start rounded-full bg-paper px-3 py-1 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-gray-muted">
              {model.billing.split(' ')[0]}
            </span>
            <h3 className="mt-5 font-display text-[1.35rem] font-medium text-ink">{model.name}</h3>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-gray-muted">
              {model.fit}
            </p>
            <p className="mt-5 text-base leading-relaxed text-gray-body">{model.detail}</p>
            <p className="mt-5 border-t border-black/10 pt-4 text-sm font-bold text-ink">
              {model.billing}
            </p>
            <ul className="mt-4 flex-1 space-y-2.5">
              {model.includes.map((inc) => (
                <li key={inc} className="flex items-start gap-2.5 text-sm text-gray-body">
                  <Icon name="check" size={15} className="mt-0.5 shrink-0 text-accent" strokeWidth={2.5} />
                  {inc}
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn--dark mt-7 w-full">
              Get a quote
              <Icon name="arrow-right" size={15} />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

/* ======================================================= Onboarding ====== */

export function OnboardingSection({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const isDark = tone === 'dark'
  return (
    <ol className="grid gap-px border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-5">
      {onboardingSteps.map((item, i) => (
        <li key={item.step}>
          <Reveal delay={i * 70}>
            <div className={`h-full p-7 ${isDark ? 'bg-ink' : 'bg-white'}`}>
              <span className={`font-display text-[2.25rem] font-normal leading-none ${isDark ? 'text-accent-bright' : 'text-accent'}`}>
                {item.step}
              </span>
              <h3 className={`mt-5 text-lg ${isDark ? 'text-white' : 'text-ink'}`} style={{ fontWeight: 400 }}>
                {item.title}
              </h3>
              <p className={`mt-3 text-sm leading-relaxed ${isDark ? 'text-gray-soft' : 'text-gray-body'}`}>
                {item.body}
              </p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}

/* ================================================= Editorial service list = */

export function ServiceIndex() {
  return (
    <div className="border-t border-black/10">
      {services.map((service) => (
        <Reveal key={service.slug} delay={40}>
          <Link
            to={`/services#${service.slug}`}
            className="group grid items-center gap-4 border-b border-black/10 py-6 transition-colors duration-150 hover:bg-white md:grid-cols-12 md:gap-6 md:px-4 md:py-7"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sharp bg-ink text-white transition-colors duration-150 group-hover:bg-accent md:col-span-1">
              <Icon name={service.icon as IconName} size={22} />
            </span>
            <div className="md:col-span-6">
              <h3 className="font-display text-xl font-medium text-ink md:text-[1.35rem]">
                {service.title}
              </h3>
              <p className="mt-1.5 text-base leading-relaxed text-gray-body">{service.short}</p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-gray-muted md:col-span-4">
              {service.forWhom}
            </span>
            <span className="flex md:col-span-1 md:justify-end">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 transition-all duration-150 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                <Icon name="arrow-right" size={17} />
              </span>
            </span>
          </Link>
        </Reveal>
      ))}
    </div>
  )
}

/* ================================================== Typographic statement = */

export function StatementBand() {
  return (
    <section className="bg-ink py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="eyebrow eyebrow--plain text-accent-bright">Our Operating Principle</p>
          <p className="mt-7 font-display text-statement font-medium uppercase leading-[1.04] tracking-[0.01em] text-white">
            Punctuality is a contract.
            <br />
            {/* Muted second line — kept at 45% so it stays comfortably above
                the 3:1 large-text contrast floor. */}
            <span className="text-white/45">Not a promise.</span>
          </p>
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-gray-soft">
              Every vehicle is dispatched ahead of the pickup window, every chauffeur is verified,
              and every fare is confirmed before you travel.
            </p>
            <Link
              to="/about"
              className="group inline-flex shrink-0 items-center gap-2 text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:text-accent-bright"
            >
              Why we operate this way
              <Icon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
