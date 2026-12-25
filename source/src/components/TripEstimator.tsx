import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from './Icons'
import { estimator } from '../data/site'

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

export default function TripEstimator() {
  const navigate = useNavigate()
  const [tripId, setTripId] = useState<(typeof estimator.tripTypes)[number]['id']>('airport')
  const [vehicleId, setVehicleId] = useState<(typeof estimator.vehicles)[number]['id']>('sedan')
  const [km, setKm] = useState<number>(35)

  const trip = estimator.tripTypes.find((t) => t.id === tripId)!
  const vehicle = estimator.vehicles.find((v) => v.id === vehicleId)!

  function chooseTrip(id: (typeof estimator.tripTypes)[number]['id']) {
    const next = estimator.tripTypes.find((t) => t.id === id)!
    setTripId(id)
    setKm(next.defaultKm)
  }

  const calc = useMemo(() => {
    const billableKm = Math.max(km, trip.minKm)
    const base = trip.base
    const distance = billableKm * vehicle.perKm
    const allowance =
      trip.id === 'outstation' || trip.id === 'intercity' ? estimator.driverAllowancePerDay : 0
    const total = base + distance + allowance
    return {
      billableKm,
      base,
      distance,
      allowance,
      total,
      low: Math.round((total * 0.92) / 10) * 10,
      high: Math.round((total * 1.08) / 10) * 10,
    }
  }, [km, trip, vehicle])

  function requestFirmQuote() {
    navigate('/contact', {
      state: {
        prefilled: {
          service: trip.label,
          notes: `Indicative estimate: ${vehicle.label}, ~${km} km (${trip.label}). Approx. ${inr(calc.low)}–${inr(calc.high)}. Please confirm final fare.`,
        },
      },
    })
  }

  return (
    <div id="estimator" className="card-dark w-full p-7 lg:p-9">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow eyebrow--plain text-accent-bright">Transparent Pricing</p>
          <h3 className="mt-3 text-xl text-white" style={{ fontWeight: 400 }}>
            Indicative fare estimator
          </h3>
        </div>
        <span className="chip chip--dark text-accent-bright">INR</span>
      </div>

      {/* Trip type */}
      <div className="mt-7">
        <span className="label label--dark">Trip type</span>
        <div className="flex flex-wrap gap-2">
          {estimator.tripTypes.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => chooseTrip(t.id)}
              aria-pressed={tripId === t.id}
              className={`chip transition-colors ${
                tripId === t.id ? 'chip--accent' : 'chip--dark hover:border-white/40'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vehicle class */}
      <div className="mt-6">
        <span className="label label--dark">Vehicle class</span>
        <div className="flex flex-wrap gap-2">
          {estimator.vehicles.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setVehicleId(v.id)}
              aria-pressed={vehicleId === v.id}
              className={`chip transition-colors ${
                vehicleId === v.id ? 'chip--accent' : 'chip--dark hover:border-white/40'
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      {/* Distance */}
      <div className="mt-7">
        <div className="flex items-baseline justify-between">
          <label className="label label--dark mb-0" htmlFor="est-km">
            Approximate distance
          </label>
          <span className="font-display text-2xl font-normal text-white">
            {km} <span className="text-sm text-gray-soft">km</span>
          </span>
        </div>
        <input
          id="est-km"
          type="range"
          min={trip.minKm}
          max={trip.maxKm}
          step={5}
          value={km}
          onChange={(e) => setKm(Number(e.target.value))}
          className="mt-3 w-full cursor-pointer"
          style={{ accentColor: '#1c69d4' }}
        />
        <div className="mt-1 flex justify-between text-[0.6875rem] text-gray-soft">
          <span>{trip.minKm} km</span>
          <span>{trip.maxKm} km</span>
        </div>
      </div>

      {/* Estimate */}
      <div className="mt-7 border-t border-white/12 pt-6">
        <p className="text-[0.6875rem] uppercase tracking-[0.16em] text-gray-soft">
          Indicative range
        </p>
        <p className="mt-2 font-display text-[clamp(2rem,4vw,2.75rem)] font-normal leading-none text-white">
          {inr(calc.low)} <span className="text-white/40">–</span> {inr(calc.high)}
        </p>

        <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs">
          <div className="flex justify-between gap-4">
            <dt className="text-gray-soft">Base fare</dt>
            <dd className="text-white">{inr(calc.base)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-gray-soft">
              Distance ({calc.billableKm} km × {inr(vehicle.perKm)})
            </dt>
            <dd className="text-white">{inr(calc.distance)}</dd>
          </div>
          {calc.allowance > 0 && (
            <div className="flex justify-between gap-4">
              <dt className="text-gray-soft">Driver allowance / day</dt>
              <dd className="text-white">{inr(calc.allowance)}</dd>
            </div>
          )}
        </dl>
      </div>

      <button type="button" onClick={requestFirmQuote} className="btn btn--primary mt-7 w-full">
        Get a firm quote
        <Icon name="arrow-right" size={16} />
      </button>

      <p className="mt-4 text-xs leading-relaxed text-gray-soft">
        Indicative only. Tolls, parking, wait time and GST are itemised on your final quote, which
        is confirmed before dispatch.
      </p>
    </div>
  )
}
