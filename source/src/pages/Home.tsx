import Hero from '../components/Hero'
import TripEstimator from '../components/TripEstimator'
import FleetShowroom from '../components/FleetShowroom'
import RouteBoard from '../components/RouteBoard'
import { Icon } from '../components/Icons'
import { Reveal, SectionHeading } from '../components/ui'
import {
  ServiceIndex,
  StatementBand,
  ProcessSteps,
  StatsBand,
  Testimonials,
  CTABand,
  CorporateSplit,
  WhySection,
  SafetySection,
  PricingSection,
  OnboardingSection,
} from '../components/blocks'
import { brand, outstationRoutes } from '../data/site'

export default function Home() {
  return (
    <div className="page-in">
      <Hero />
      <StatementBand />

      {/* ---------------------------------------------------------- Services */}
      <section className="section bg-paper">
        <div className="shell">
          <SectionHeading
            eyebrow="What We Do"
            title="Every kind of journey, under one roof"
            lead="From a single airport drop to a year-long employee transport contract, TRAIVORA handles the movement of people with the same operating discipline."
            action={{ label: 'All services', to: '/services' }}
          />

          <div className="mt-14">
            <ServiceIndex />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- Why TRAIVORA */}
      <section className="section bg-paper pt-0">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Why TRAIVORA"
              title="Six commitments, kept operationally"
              lead="Trust is not a line in a brochure. It is a punctual pickup, a clean vehicle, an answered call and an invoice that matches the quote."
            />
            <div className="mt-12">
              <WhySection />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Fleet */}
      <section className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="The Fleet"
            title="The right car for every assignment"
            lead="A maintained, insured and GPS-tracked fleet — from executive saloons to full-size coaches — matched to the trip, the road and the people travelling."
            tone="dark"
            action={{ label: 'Discuss your requirement', to: '/contact' }}
          />
          <div className="mt-14">
            <FleetShowroom />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Stats */}
      <section className="bg-ink pb-20 lg:pb-28">
        <div className="shell">
          <StatsBand />

          <div className="mt-20 border-t border-white/12 pt-16 lg:mt-24 lg:pt-20">
            <SectionHeading
              eyebrow="Safety & Compliance"
              title="Proof, not just a promise"
              lead="Passenger safety is built into how we hire drivers, maintain vehicles and record trips — not into a slogan."
              tone="dark"
            />
            <div className="mt-12">
              <SafetySection />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Process */}
      <section className="section bg-paper">
        <div className="shell">
          <SectionHeading
            eyebrow="How It Works"
            title="From request to destination"
            lead="Five steps, the same way, every time. Whether it is a 40-kilometre airport run or a month-long fleet contract, the process does not change."
          />
          <div className="mt-14">
            <ProcessSteps />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Pricing */}
      <section className="section bg-paper pt-0">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Engagement & Pricing"
              title="Four ways to work with us"
              lead="The model changes with your requirement; the pricing does not change after the quote is confirmed. Rates depend on route, distance, vehicle class and volume."
              action={{ label: 'Request a quote', to: '/contact' }}
            />
            <div className="mt-12">
              <PricingSection />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Estimator */}
      <section className="section bg-ink">
        <div className="shell">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="Know Before You Go"
                title="See the numbers, not just the promise"
                lead="Transparent pricing means you should be able to sanity-check a fare before you ever call us. Pick a trip type, a vehicle and a distance to see how we build an estimate."
                tone="dark"
              />
              <Reveal delay={100}>
                <ul className="mt-9 space-y-4">
                  {[
                    'A clear base fare, a published per-kilometre rate and any driver allowance',
                    'Tolls, parking and GST are itemised separately — never folded into a mystery total',
                    'The figure you approve before dispatch is the figure on your invoice',
                  ].map((line) => (
                    <li key={line} className="flex items-start gap-3 text-sm leading-relaxed text-gray-soft">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                        <Icon name="check" size={12} strokeWidth={2.5} />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <TripEstimator />
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Testimonials */}
      <section className="section bg-paper pt-0">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Our Commitments"
              title="What you can hold us to"
              lead="Real client stories will appear here as they come in. Until then, these are the standards we work to on every trip."
            />
            <div className="mt-12">
              <Testimonials />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Corporate */}
      <section className="section bg-ink">
        <div className="shell">
          <CorporateSplit />

          <div className="mt-20 border-t border-white/12 pt-16 lg:mt-24 lg:pt-20">
            <SectionHeading
              eyebrow="Starting a Corporate Account"
              title="How a partnership begins"
              lead="We do not ask you to switch your entire fleet on faith. A two-week pilot on real routes lets both teams measure the difference first."
              tone="dark"
            />
            <div className="mt-12">
              <OnboardingSection tone="dark" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------- Network Dispatch Board */}
      <section id="network" className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Network & Coverage"
            title="Corridors we run every day"
            lead="Delhi NCR, corridor by corridor — from airport runs and employee rosters to intercity highways. Pick a corridor to see how we plan and dispatch it."
            tone="dark"
            action={{ label: 'Request a custom route', to: '/contact' }}
          />
          <div className="mt-12">
            <RouteBoard />
          </div>

          <div className="mt-10 rounded-sharp border border-white/12 bg-ink-800 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-gray-soft">
                Popular Outstation Routes from Delhi NCR
              </p>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:grid-cols-8">
              {outstationRoutes.map((r) => (
                <div key={r.city} className="border-l border-white/12 pl-3">
                  <dt className="text-sm font-semibold text-white">{r.city}</dt>
                  <dd className="data-code mt-1 text-xs text-gray-soft">{r.distance}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ CTA */}
      <CTABand
        primaryLabel="Get a Quote"
        primaryTo="/contact"
        secondaryLabel="Call the Desk"
        secondaryTo={`tel:${brand.phoneHref}`}
      />
    </div>
  )
}
