import { Link } from 'react-router'
import { Icon } from './Icons'
import SmartImage from './SmartImage'
import BookingPanel from './BookingPanel'
import { heroStats, brand } from '../data/site'

export default function Hero() {
  return (
    <section className="relative isolate min-h-[100dvh] overflow-hidden bg-ink">
      {/* Photography — layered scrim, negative space behind copy */}
      <div className="absolute inset-0 -z-10">
        <SmartImage
          src="/images/hero-highway"
          alt="Executive sedan on the Delhi NCR expressway at night"
          className="h-full w-full object-cover object-[64%_center]"
          priority
        />
        <div className="scrim-l absolute inset-0" />
        <div className="scrim-b absolute inset-0" />
      </div>

      <div className="shell flex min-h-[100dvh] flex-col justify-center pb-14 pt-[124px] lg:pt-[148px]">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Copy — orchestrated entrance */}
          <div className="lg:col-span-7">
            <p className="eyebrow hero-enter text-accent-bright">Travel &amp; Mobility · Delhi NCR</p>

            <h1
              className="hero-enter mt-6 text-hero font-medium uppercase leading-[1.06] tracking-[0.015em] text-white"
              style={{ animationDelay: '70ms' }}
            >
              Driven by Trust.
              <br />
              Defined by Excellence.
            </h1>

            <p
              className="hero-enter mt-6 max-w-[58ch] text-[1.0625rem] leading-relaxed text-gray-soft"
              style={{ animationDelay: '150ms' }}
            >
              {brand.promise} Corporate mobility, employee transport, airport transfers, outstation
              and intercity travel — delivered punctually, safely and at a transparent price.
            </p>

            <div
              className="hero-enter mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ animationDelay: '230ms' }}
            >
              <Link to="/contact" className="btn btn--dark w-full sm:w-auto">
                Book a Ride
                <Icon name="arrow-right" size={16} />
              </Link>
              <Link to="/services" className="btn btn--ghost w-full sm:w-auto">
                Corporate Solutions
              </Link>
            </div>

            <ul
              className="hero-enter mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 font-mono text-xs uppercase tracking-[0.1em] text-gray-soft"
              style={{ animationDelay: '310ms' }}
            >
              <li className="flex items-center gap-2">
                <Icon name="shield" size={15} className="text-accent-bright" />
                Verified chauffeurs
              </li>
              <li className="flex items-center gap-2">
                <Icon name="pin" size={15} className="text-accent-bright" />
                Live GPS tracking
              </li>
              <li className="flex items-center gap-2">
                <Icon name="tag" size={15} className="text-accent-bright" />
                No hidden charges
              </li>
            </ul>
          </div>

          {/* Booking panel */}
          <div className="hero-enter lg:col-span-5" style={{ animationDelay: '200ms' }}>
            <BookingPanel />
          </div>
        </div>

        {/* Operational stat strip — tabular mono */}
        <div className="mt-12 border-t border-white/12 pt-7 lg:mt-16">
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="data-code block text-[clamp(1.5rem,2.6vw,2.15rem)] font-medium leading-none text-white">
                    {stat.value}
                    {stat.unit && (
                      <>
                        {' '}
                        <span className="text-accent-bright">{stat.unit}</span>
                      </>
                    )}
                  </span>
                  <span className="mt-2 block text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-gray-soft">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
