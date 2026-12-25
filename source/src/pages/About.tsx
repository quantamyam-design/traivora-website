import { Link } from 'react-router'
import { Icon } from '../components/Icons'
import { Reveal, SectionHeading } from '../components/ui'
import {
  PageHero,
  StatsBand,
  CTABand,
  ProcessSteps,
} from '../components/blocks'
import { values, milestones, brand } from '../data/site'

export default function About() {
  return (
    <div className="page-in">
      <PageHero
        eyebrow="About TRAIVORA"
        title="A travel company built on operational discipline"
        lead="TRAIVORA is a travel, mobility and transportation business founded by Ayush Rai, based in Delhi NCR — serving corporate clients, business travellers, families and individual passengers with the same standard on every trip."
        image="/images/hero-highway"
      />

      {/* --------------------------------------------------------- Story */}
      <section className="section bg-white">
        <div className="shell">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <SectionHeading
                eyebrow="Our Story"
                title="Built to remove the chaos from ground travel"
              />
              <div className="mt-8 space-y-5 text-[1.0625rem] leading-relaxed text-gray-body">
                <p>
                  TRAIVORA began with a simple observation: the hardest part of corporate travel in
                  Delhi NCR is rarely the journey itself. It is the uncertainty around it — the
                  vehicle that arrives late, the fare that changes at the destination, the trip that
                  cannot be tracked while a team is in the field.
                </p>
                <p>
                  The company was founded by{' '}
                  <span className="font-semibold text-ink">{brand.founder}</span> to close that gap.
                  We set out to build a transportation network where punctuality is contractual,
                  pricing is published, and every vehicle on the road is tracked and accounted for.
                </p>
                <p>
                  Today TRAIVORA serves companies running employee rosters, executive teams and
                  business travellers across the National Capital Region — with outstation and
                  intercity operations extending that reach to Chandigarh, Jaipur, Lucknow and
                  beyond.
                </p>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <Reveal delay={120}>
                <figure className="border border-black/10 bg-paper p-8 lg:p-10">
                  <Icon name="quote" size={26} className="text-accent" />
                  <blockquote className="mt-5 font-display text-[clamp(1.25rem,2.4vw,1.6rem)] font-normal uppercase leading-[1.3] text-ink">
                    “At TRAIVORA, your journey is our responsibility.”
                  </blockquote>
                  <figcaption className="mt-8 border-t border-black/10 pt-6">
                    <p className="text-sm font-semibold text-ink">{brand.founder}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gray-muted">
                      Founder &amp; Managing Director
                    </p>
                  </figcaption>
                </figure>

                <div className="mt-6 grid gap-px border border-black/10 bg-black/10 sm:grid-cols-2">
                  <div className="bg-white p-6">
                    <p className="eyebrow eyebrow--plain text-accent">Founded</p>
                    <p className="mt-2 font-display text-2xl font-normal text-ink">{brand.founded}</p>
                  </div>
                  <div className="bg-white p-6">
                    <p className="eyebrow eyebrow--plain text-accent">Headquarters</p>
                    <p className="mt-2 font-display text-2xl font-normal text-ink">Delhi NCR</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------- Vision & Mission */}
      <section className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="Vision & Mission"
            title="Where we are going, and how we get there"
            tone="dark"
          />

          <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-6">
            <Reveal>
              <article className="card-dark flex h-full flex-col p-8 lg:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-sharp bg-accent text-white">
                  <Icon name="globe" size={24} />
                </span>
                <p className="mt-6 text-[0.6875rem] uppercase tracking-[0.2em] text-accent-bright">
                  Our Vision
                </p>
                <h3
                  className="mt-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-normal uppercase leading-[1.25] text-white"
                  style={{ fontWeight: 500 }}
                >
                  To become a trusted and recognised travel and mobility service provider across
                  Delhi NCR — and gradually expand to other cities across India.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-gray-soft">
                  Growth is not the goal; durable trust is. We will expand city by city, and only into
                  markets where we can operate to the same standard we run in the NCR today.
                </p>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="card-dark flex h-full flex-col p-8 lg:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-sharp bg-white/10 text-white">
                  <Icon name="compass" size={24} />
                </span>
                <p className="mt-6 text-[0.6875rem] uppercase tracking-[0.2em] text-accent-bright">
                  Our Mission
                </p>
                <h3
                  className="mt-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-normal uppercase leading-[1.25] text-white"
                  style={{ fontWeight: 500 }}
                >
                  To make every journey reliable, comfortable, accessible and professionally managed.
                </h3>
                <p className="mt-5 text-sm leading-relaxed text-gray-soft">
                  Because at TRAIVORA, your journey is our responsibility — from the moment the
                  request lands to the moment the passenger steps out.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="mt-4">
            <StatsBand />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- Values */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Our Values"
            title="Four commitments we do not trade away"
            lead="Values only count if they cost something. These are the ones we protect when it would be easier not to."
          />

          <div className="mt-14 grid gap-px border border-black/10 bg-black/10 md:grid-cols-2">
            {values.map((value, i) => (
              <div key={value.title} className="bg-white p-8 lg:p-10">
                <Reveal delay={i * 70}>
                  <p className="font-display text-sm tracking-[0.2em] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3
                    className="mt-4 text-[clamp(1.25rem,4.4vw,1.5rem)] font-normal uppercase text-ink"
                    style={{ fontWeight: 500 }}
                  >
                    {value.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-gray-body">
                    {value.body}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------- Milestones */}
      <section className="section bg-paper">
        <div className="shell">
          <div className="border-t border-black/10 pt-16 lg:pt-20">
            <SectionHeading
              eyebrow="Trajectory"
              title="From one fleet in Noida to a regional network"
              lead="We grow the network only as fast as we can staff it properly."
            />

            <ol className="mt-14">
              {milestones.map((item) => (
                <li key={item.year} className="relative">
                  <div className="grid gap-4 border-t border-black/10 py-8 lg:grid-cols-12 lg:gap-10">
                    <div className="lg:col-span-3">
                      <Reveal>
                        <p className="font-display text-[1.75rem] font-normal leading-none text-accent">
                          {item.year}
                        </p>
                      </Reveal>
                    </div>
                    <div className="lg:col-span-9">
                      <Reveal delay={70}>
                        <h3
                          className="text-[1.25rem] font-normal uppercase text-ink"
                          style={{ fontWeight: 400 }}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-gray-body">
                          {item.body}
                        </p>
                      </Reveal>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------ Process */}
      <section className="section bg-ink">
        <div className="shell">
          <SectionHeading
            eyebrow="How We Work"
            title="The same five steps, every single time"
            lead="It is the repetition that builds reliability — not the occasional good day."
            tone="dark"
          />
          <div className="mt-14">
            <ProcessSteps tone="dark" />
          </div>
        </div>
      </section>

      <CTABand
        title="Let's move your business forward."
        lead="A 15-minute conversation is usually enough to establish whether we can serve you well."
        primaryLabel="Talk to Us"
        secondaryLabel="Read Our Services"
        secondaryTo="/services"
      />

      <div className="bg-black py-14">
        <div className="shell flex flex-col items-center gap-6 text-center">
          <p className="eyebrow eyebrow--plain text-accent-bright">Get in touch</p>
          <p className="max-w-xl text-sm leading-relaxed text-gray-soft">
            Whether you are a corporate travel manager or an individual planning a journey, the same
            desk answers both: {brand.email} · {brand.phone}
          </p>
          <Link to="/contact" className="btn btn--primary">
            Contact TRAIVORA
            <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
