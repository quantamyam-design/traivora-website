import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from './Icons'
import { corridors, corridorNodes, coverage } from '../data/site'

/** Signature section: live-styled NCR corridor dispatch board. */
export default function RouteBoard() {
  const [selectedId, setSelectedId] = useState(corridors[0].id)
  const selected = corridors.find((c) => c.id === selectedId) ?? corridors[0]

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Corridor board list */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-sharp border border-white/12 bg-ink-800">
            <div className="flex items-center justify-between border-b border-white/12 bg-ink-700/60 px-5 py-3">
              <span className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-gray-soft">
                Corridor Board · Delhi NCR
              </span>
              <span className="flex items-center gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-white">
                <span className="relative inline-block h-2 w-2 rounded-full bg-live text-live dot-ping" />
                Dispatch Ready
              </span>
            </div>

            <ul>
              {corridors.map((c) => {
                const active = c.id === selectedId
                return (
                  <li key={c.id} className="border-b border-white/10 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setSelectedId(c.id)}
                      aria-pressed={active}
                      className={`group w-full px-5 py-4 text-left transition-colors duration-150 ${
                        active ? 'bg-accent/15' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-accent-bright">
                          {c.code}
                        </span>
                        <span className="data-code text-xs text-gray-soft">
                          {c.km} km · ~{c.driveMin}–{c.driveMax} min
                        </span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <span className="text-[0.9375rem] font-semibold text-white">
                          {c.origin} <span className="text-accent-bright">→</span> {c.destination}
                        </span>
                        <span
                          className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.08em] ${
                            active
                              ? 'border-accent-bright/50 text-accent-bright'
                              : 'border-white/15 text-gray-soft'
                          }`}
                        >
                          {active ? 'Selected' : 'Select'}
                        </span>
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Selected corridor summary */}
          <div className="mt-4 rounded-sharp border border-white/12 bg-ink-800 p-5" aria-live="polite">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-gray-soft">
              Selected Assignment
            </p>
            <p className="mt-2 font-display text-lg font-medium uppercase tracking-[0.02em] text-white">
              {selected.origin} → {selected.destination}
            </p>
            <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="text-gray-soft">Via</dt>
                <dd className="mt-1 font-semibold text-white">{selected.via}</dd>
              </div>
              <div>
                <dt className="text-gray-soft">Est. Drive</dt>
                <dd className="data-code mt-1 font-semibold text-white">
                  {selected.driveMin}–{selected.driveMax} min
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-gray-soft">Recommended</dt>
                <dd className="mt-1 font-semibold text-white">{selected.vehicle}</dd>
              </div>
            </dl>
            <Link
              to="/contact"
              state={{
                prefilled: {
                  pickup: selected.origin,
                  destination: selected.destination,
                  service: selected.code.includes('OUTSTATION') ? 'Outstation' : 'City Ride',
                },
              }}
              className="btn btn--dark mt-5 w-full"
            >
              Book this corridor
              <Icon name="arrow-right" size={16} />
            </Link>
          </div>
        </div>

        {/* Schematic network map */}
        <div className="lg:col-span-7">
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-sharp border border-white/12 bg-ink-800 p-4 lg:min-h-[540px] lg:p-6">
            <svg
              viewBox="0 0 560 520"
              role="img"
              aria-label={`Schematic Delhi NCR network showing route from ${selected.origin} to ${selected.destination}`}
              className="h-full max-h-[520px] w-full"
            >
              <defs>
                <pattern id="ncr-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="560" height="520" fill="url(#ncr-grid)" />

              {/* Subtle expressway ring */}
              <circle
                cx="262"
                cy="230"
                r="150"
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="14"
              />

              {/* Base corridor lines */}
              {corridors.map((c) => (
                <path
                  key={c.id}
                  d={c.path}
                  fill="none"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="2"
                  strokeDasharray="4 5"
                />
              ))}

              {/* Active route */}
              <path
                key={selected.path}
                d={selected.path}
                fill="none"
                stroke="var(--color-accent-bright)"
                strokeWidth="4"
                strokeLinecap="round"
                className="route-line-draw"
              />

              {/* Nodes */}
              {corridorNodes.map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="10" fill="var(--color-ink)" stroke="rgba(255,255,255,0.5)" strokeWidth="2" />
                  <circle cx={n.x} cy={n.y} r="4" fill="#fdfeff" />
                  <text
                    x={n.x + 15}
                    y={n.y + 4}
                    fill="rgba(255,255,255,0.78)"
                    fontSize="12"
                    fontFamily="IBM Plex Mono, monospace"
                    letterSpacing="0.6"
                  >
                    {n.short}
                  </text>
                </g>
              ))}

              {/* Destination pin */}
              <circle
                cx={selected.endX}
                cy={selected.endY}
                r="12"
                fill="none"
                stroke="var(--color-accent-bright)"
                strokeWidth="2"
              />
            </svg>

            <div className="pointer-events-none absolute left-5 top-4 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-gray-soft lg:left-7 lg:top-6">
              Network Schematic · Not to Scale
            </div>
            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[0.6875rem] text-gray-soft lg:bottom-5 lg:left-7 lg:right-7">
              <span>28.6139° N · 77.2090° E</span>
              <span className="text-white">DELHI NCR OPERATIONS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Coverage chips preserved */}
      <div className="mt-10 border-t border-white/12 pt-8">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-gray-soft">
          Full NCR Coverage — all corridors &amp; sectors
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {coverage.map((area) => (
            <span key={area} className="chip chip--dark">
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
