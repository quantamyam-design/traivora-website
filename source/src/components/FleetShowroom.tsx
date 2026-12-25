import { useState } from 'react'
import { Link } from 'react-router'
import SmartImage from './SmartImage'
import { Icon } from './Icons'
import { Reveal } from './ui'
import { fleet, fleetOther } from '../data/site'

/** Cinematic interactive fleet showroom — replaces the 3 equal cards on Home. */
export default function FleetShowroom() {
  const [active, setActive] = useState(0)
  const current = fleet[active]

  return (
    <div>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        {/* Large hero vehicle */}
        <div className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sharp border border-white/12 bg-ink-800 lg:aspect-[16/11]">
            <SmartImage
              key={current.name}
              src={current.image.replace(/\.webp$/, '')}
              alt={current.name}
              className="h-full w-full object-cover transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[0.6875rem] uppercase tracking-[0.2em] text-accent-bright">
                  {String(active + 1).padStart(2, '0')} / {String(fleet.length).padStart(2, '0')}
                </p>
                <p className="mt-1 font-display text-2xl font-normal uppercase text-white lg:text-3xl">
                  {current.name}
                </p>
              </div>
              <div className="flex gap-2">
                <span className="chip chip--dark border-white/20">{current.seats}</span>
                <span className="chip chip--dark border-white/20">{current.luggage}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selectable class list */}
        <div className="flex flex-col lg:col-span-5">
          <div className="border-t border-white/12">
            {fleet.map((item, i) => {
              const isActive = active === i
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  className={`group relative block w-full border-b border-white/12 py-6 text-left transition-colors ${
                    isActive ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-[2px] transition-colors ${
                      isActive ? 'bg-accent' : 'bg-transparent'
                    }`}
                  />
                  <div className="flex items-start justify-between gap-4 px-5">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-display text-sm tracking-[0.16em] ${
                            isActive ? 'text-accent-bright' : 'text-gray-soft'
                          }`}
                        >
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-lg text-white" style={{ fontWeight: 400 }}>
                          {item.name}
                        </h3>
                      </div>
                      {isActive && (
                        <div className="mt-3 pl-8">
                          <p className="text-sm leading-relaxed text-gray-soft">{item.description}</p>
                          <p className="mt-3 text-[0.6875rem] uppercase tracking-[0.16em] text-accent-bright">
                            Best for
                          </p>
                          <p className="mt-1 text-sm text-white/80">{item.bestFor}</p>
                        </div>
                      )}
                    </div>
                    <Icon
                      name="arrow-up-right"
                      size={18}
                      className={`mt-1 shrink-0 transition-colors ${
                        isActive ? 'text-accent-bright' : 'text-white/30 group-hover:text-white'
                      }`}
                    />
                  </div>
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex items-center gap-4">
            <Link to="/contact" className="btn btn--primary">
              Request this vehicle
              <Icon name="arrow-right" size={16} />
            </Link>
            <span className="text-xs text-gray-soft">All classes GPS-tracked &amp; insured</span>
          </div>
        </div>
      </div>

      <Reveal delay={100}>
        <div className="mt-10 grid gap-px border border-white/12 bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
          {fleetOther.map((item) => (
            <div key={item.name} className="bg-ink p-6">
              <p className="text-base text-white" style={{ fontWeight: 400 }}>
                {item.name}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-gray-soft">{item.detail}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  )
}
