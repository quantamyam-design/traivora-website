import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { Icon } from './Icons'

const SERVICE_OPTIONS = [
  'City Ride',
  'Airport',
  'Outstation',
  'Corporate',
]

export default function BookingPanel({
  tone = 'dark',
  compact = false,
}: {
  tone?: 'dark' | 'light'
  compact?: boolean
}) {
  const navigate = useNavigate()
  const [service, setService] = useState('City Ride')
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')

  const isDark = tone === 'dark'

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    navigate('/contact', {
      state: {
        prefilled: { service, pickup, destination },
      },
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`float-panel w-full rounded-sharp border p-6 lg:p-7 ${
        isDark
          ? 'border-white/12 bg-ink-800/95 backdrop-blur-xl'
          : 'border-black/10 bg-white'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p
            className={`eyebrow eyebrow--plain ${isDark ? 'text-accent-bright' : 'text-accent'}`}
          >
            Instant Enquiry
          </p>
          <h2
            className={`mt-3 text-xl ${isDark ? 'text-white' : 'text-ink'}`}
            style={{ fontWeight: 400 }}
          >
            Get a quote in 60 seconds
          </h2>
        </div>
      </div>

      {!compact && (
        <div className="mt-5 flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((option) => {
            const active = service === option
            return (
              <button
                key={option}
                type="button"
                onClick={() => setService(option)}
                className={`chip transition-colors ${
                  isDark
                    ? active
                      ? 'chip--accent'
                      : 'chip--dark hover:border-white/30'
                    : active
                      ? 'chip--accent'
                      : 'chip hover:bg-hover-gray'
                }`}
              >
                {option}
              </button>
            )
          })}
        </div>
      )}

      <div className="mt-5 space-y-3">
        <div>
          <label className={`label ${isDark ? 'label--dark' : ''}`} htmlFor="bp-pickup">
            Pickup location
          </label>
          <div className="relative">
            <Icon
              name="pin"
              size={17}
              className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${
                isDark ? 'text-white/60' : 'text-gray-muted'
              }`}
            />
            <input
              id="bp-pickup"
              className={`field pl-11 ${isDark ? 'field--dark' : ''}`}
              placeholder="e.g. Cyber Hub, Gurugram"
              value={pickup}
              onChange={(e) => setPickup(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className={`label ${isDark ? 'label--dark' : ''}`} htmlFor="bp-destination">
            Destination
          </label>
          <div className="relative">
            <Icon
              name="map"
              size={17}
              className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${
                isDark ? 'text-white/60' : 'text-gray-muted'
              }`}
            />
            <input
              id="bp-destination"
              className={`field pl-11 ${isDark ? 'field--dark' : ''}`}
              placeholder="e.g. IGI Airport, Terminal 3"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
          </div>
        </div>
      </div>

      <button type="submit" className={`btn mt-5 w-full ${isDark ? 'btn--primary' : 'btn--dark'}`}>
        Continue to Booking
        <Icon name="arrow-right" size={16} />
      </button>

      <p
        className={`mt-4 text-center text-xs ${
          isDark ? 'text-white/60' : 'text-gray-muted'
        }`}
      >
        No payment required · Response within 15 minutes
      </p>
    </form>
  )
}
