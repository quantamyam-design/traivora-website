import { Link } from 'react-router'
import { Icon, type IconName } from '../components/Icons'
import { Reveal, SectionHeading, CheckList } from '../components/ui'
import {
  PageHero,
  FleetShowcase,
  FleetSecondary,
  ProcessSteps,
  FAQ,
  CTABand,
  WhySection,
  SafetySection,
  PricingSection,
  OnboardingSection,
} from '../components/blocks'
import { services, brand } from '../data/site'

export default function Services() {
  return (
    <div className="page-in">
      <PageHero
        eyebrow="Services"
        title="Mobility services built around your day"
        lead="Seven service lines, one operating standard. Every booking is handled by the same dispatch desk, with the same verified chauffeurs and the same transparent billing."
        image="/images/business-transfer"
      >
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <a
              key={service.slug}
              href={`#${service.slug}`}
              className="chip chip--dark transition-colors hover:border-white/40"
            >
              {service.title}
            </a>
          ))}
        </div>
      </PageHero>

      {/* ------------------------------------------------- Service detail */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Service Catalogue"
            title="Every journey type we operate"
            lead="Each service runs on its own playbook — the vehicles, the staffing and the reporting change; the standards do not."
          />

          <div className="mt-16 space-y-20 lg:space-y-28">
            {services.map((service, i) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 border-t border-black/10 pt-12 lg:pt-14"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
                  {/* Index + icon */}
                  <div className="lg:col-span-4">
                    <Reveal>
                      <div className="flex items-center gap-4">
                        <span className="flex h-14 w-14 items-center justify-center rounded-sharp bg-ink text-white">
                          <Icon name={service.icon as IconName} size={26} />
                        </span>
                        <span className="font-display text-sm tracking-[0.2em] text-gray-muted">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <h3
                        className="mt-6 text-[clamp(1.5rem,3vw,2rem)] font-normal uppercase leading-[1.15] text-ink"
                        style={{ fontWeight: 500 }}
                      >
                        {service.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-gray-body">{service.short}</p>
                      <p className="mt-5 text-[0.6875rem] uppercase tracking-[0.16em] text-accent">
                        Ideal for
                      </p>
                      <p className="mt-1.5 text-sm text-gray-body">{service.forWhom}</p>
                    </Reveal>
                  </div>

                  {/* Body */}
                  <div className="lg:col-span-8">
                    <Reveal delay={90}>
                      <p className="max-w-3xl text-[1.0625rem] leading-relaxed text-gray-body">
                        {service.body}
                      </p>
                      <div className="mt-8 grid gap-6 border-t border-black/10 pt-8 sm:grid-cols-2">
                        <div>
                          <p className="eyebrow eyebrow--plain text-accent">What's included</p>
                          <div className="mt-4">
                            <CheckList tone="light" items={service.points} />
                          </div>
                        </div>
                        <div className="flex flex-col justify-between gap-6 rounded-sharp border border-black/10 bg-paper p-6">
                          <div>
                            <p className="text-sm font-semibold text-ink">Need this quoted?</p>
                            <p className="mt-2 text-sm leading-relaxed text-gray-body">
                              Send us the route, the headcount and the dates. We will respond within
                              15 minutes with a vehicle recommendation and a confirmed fare.
                            </p>
                          </div>
                          <Link to="/contact" className="btn btn--dark self-start">
                            Request a quote
                            <Icon name="arrow-right" size={16} />
                          </Link>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Fleet */}
      <section className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Fleet"
            title="Vehicles matched to the assignment"
            lead="Every car is GPS-tracked, insured, serviced on schedule and cleaned before dispatch."
            tone="dark"
          />
          <div className="mt-14">
            <FleetShowcase />
          </div>
          <div className="mt-4">
            <FleetSecondary />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Why us */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Standard"
            title="The operating commitments behind every trip"
            lead="These are not features you pay extra for. They are the baseline."
          />
          <div className="mt-12">
            <WhySection />
          </div>
          <div className="mt-16 border-t border-black/10 pt-14">
            <SectionHeading
              eyebrow="Safety & Compliance"
              title="What protects every passenger"
              lead="Driver verification, vehicle standards, live oversight and records your compliance team can audit."
            />
            <div className="mt-10">
              <SafetySection tone="light" />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Pricing */}
      <section className="section bg-paper">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Engagement & Pricing"
              title="Transparent models, confirmed before dispatch"
              lead="Rates are quoted against your actual route, vehicle class and volume — and honoured on the invoice. No surge, no hidden tolls or parking add-ons."
            />
            <div className="mt-12">
              <PricingSection />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Process */}
      <section className="section bg-paper">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="How It Works"
              title="A process that does not change"
              lead="The same five steps whether you book once or contract with us for a year."
            />
            <div className="mt-12">
              <ProcessSteps />
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------- Onboarding */}
      <section className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="For Corporate Accounts"
            title="Start with a two-week pilot, not a leap of faith"
            lead="A clear path from first conversation to a running account — with measurement at every stage."
            tone="dark"
          />
          <div className="mt-14">
            <OnboardingSection tone="dark" />
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- FAQ */}
      <section id="faq" className="section scroll-mt-24 bg-white pt-0">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="FAQ"
              title="Questions we are asked most"
              lead="Still unanswered? Call the desk — a person answers, not a bot."
            />
            <div className="mt-12">
              <FAQ />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title="Let's plan the movement."
        lead={`Whether it is one airport transfer or a full employee transport contract, tell us the requirement and we will build the vehicle plan around it.`}
        primaryLabel="Get a Quote"
        secondaryLabel={`Call ${brand.phone}`}
        secondaryTo={`tel:${brand.phoneHref}`}
      />
    </div>
  )
}
